# Docker

## Architecture

```mermaid
flowchart LR
    visitor[Visitor] --> cfEdge[Cloudflare edge]
    cfEdge --> cloudflared[cloudflared container]
    subgraph webNet [Docker network web]
        cloudflared --> trainingHub["training-hub:3000"]
    end
```

- `Dockerfile`: two stages on `node:22-alpine` (matches `.nvmrc`).
  1. **build**: `npm ci` (uses `package-lock.json` and `.npmrc`), then `npm run build` (Nitro Node server).
  2. **runtime**: copies only `.output` (self-contained, no `node_modules`) and runs `node .output/server/index.mjs` as the non-root `node` user.
- `docker-compose.yml`: two services on the Docker network `web`.
  - `training-hub`: the Nuxt production server on `0.0.0.0:3000`, with a health check.
  - `cloudflared`: the Cloudflare Tunnel connector (`cloudflare/cloudflared:latest`). It starts only after `training-hub` is healthy.
  - Both use `restart: unless-stopped`.
- The tunnel is **outbound only**. cloudflared connects to Cloudflare, so no router port forwarding, no static public IP and no public host ports are needed.
- The only host port is `127.0.0.1:3000` (loopback, for local testing). It is not reachable from the LAN or internet and can be removed from `docker-compose.yml` if you don't need it.
- No Docker socket is mounted anywhere.

The app has no database, API or server secrets. Athlete progress lives in each browser's `localStorage` (separately per address, so `https://demo.your-domain` starts empty, separate from `localhost`). Containers are stateless and need no volumes.

## Cloudflare setup

### Manual (Cloudflare dashboard and `.env`)

Prerequisite: your domain is added to Cloudflare and its nameservers point to Cloudflare.

1. Open the Cloudflare Zero Trust dashboard at <https://one.dash.cloudflare.com>. On first use it asks for a team name and a plan. The free plan is enough.
2. Go to **Networks → Connectors → Cloudflare Tunnels** and click **Create a tunnel**.
3. Select **Cloudflared** as the connector type, name the tunnel (for example `home-server`) and save.
4. Under **Choose your environment**, select **Docker**.
5. Copy the token from the command shown (the long string after `--token`). Do not run that command, Compose runs it for you.
6. On the server, in the project folder:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set `TUNNEL_TOKEN=<your token>`. `.env` is git-ignored and excluded from the Docker image. Never commit or share the token.
7. Go to the tunnel's **Public Hostname** tab (shown as **Published application routes** in newer dashboards) and add a hostname:
   - **Subdomain**: for example `demo`
   - **Domain**: select your domain
   - **Path**: leave empty
   - **Service type**: `HTTP`
   - **URL**: `training-hub:3000` (the Compose service name, never `localhost`; the dashboard takes it without `http://`)
8. Save. Cloudflare creates the DNS record (a CNAME to the tunnel) and HTTPS automatically.

### Automatic (Docker)

Creating the shared network, starting Nuxt before the tunnel, connecting the tunnel to Cloudflare, and restarting both containers after Docker or the laptop restarts.

## Run

```bash
docker compose up -d --build   # build and start both services
docker compose ps              # status (both should be "healthy")
docker compose logs -f         # all logs
docker compose logs -f cloudflared
docker compose logs -f training-hub
docker compose down            # stop and remove (the tunnel goes offline)
```

Every `docker compose` command needs `TUNNEL_TOKEN` in `.env`. Compose stops with `Set TUNNEL_TOKEN in .env` otherwise.

Local test (on the server): <http://localhost:3000>. If port 3000 is taken, use `HOST_PORT=3100 docker compose up -d --build` (or set `HOST_PORT` in `.env`).

### Verify

1. `docker compose ps` shows `training-hub` and `cloudflared` as `healthy`.
2. `docker compose logs cloudflared` contains `Registered tunnel connection` (usually four lines).
3. In the dashboard, the tunnel status is **Healthy**.
4. Open `https://demo.<your-domain>` in a browser. A phone on mobile data is a good test.

Internal check from the server (does not need Cloudflare):

```bash
docker run --rm --network web alpine wget -qO- http://training-hub:3000/ | head -c 200
```

### After a laptop reboot

Nothing to do if Docker starts on boot (`sudo systemctl enable docker`): both containers come back by themselves. If the laptop sleeps or closes its lid, the tunnel goes offline, so disable suspend on lid close for always-on hosting. To start manually:

```bash
cd /path/to/athlete-workout
docker compose up -d
```

## Update

```bash
git pull
docker compose up -d --build
```

Weeks are baked in at build time, so a rebuild is required for a new week. Only `training-hub` is rebuilt, and the tunnel stays connected.

## Environment variables

The app reads no environment variables, and Nuxt `runtimeConfig` is not used.

| Variable | Where | Purpose |
| --- | --- | --- |
| `TUNNEL_TOKEN` | `.env` (required) | Cloudflare tunnel token, passed only to the `cloudflared` container |
| `HOST_PORT` | `.env` or shell (optional, default `3000`) | Local-only host port |
| `NODE_ENV`, `NITRO_HOST`, `NITRO_PORT` | `docker-compose.yml` | Production mode, listen on `0.0.0.0:3000` |

The token is passed as the `TUNNEL_TOKEN` environment variable, which `cloudflared tunnel run` reads directly. This is equivalent to `--token` but keeps the token out of the process arguments. If the app later needs secrets, add them to the `training-hub` service only (`NUXT_<NAME>` for private config, `NUXT_PUBLIC_<NAME>` for public config) so they stay server-side.

## Adding more applications to the same tunnel

One tunnel can serve many apps. Each app joins the `web` network and gets its own Public Hostname.

1. Give the new app a compose file where its web-facing service joins the existing network, with a unique service name:
   ```yaml
   services:
     laravel-api:
       build: .
       restart: unless-stopped
       networks: [web, internal]
     mysql:
       image: mysql:8
       restart: unless-stopped
       networks: [internal]   # never on web, never published

   networks:
     web:
       external: true
     internal:
   ```
   Do not publish host ports for it.
2. Start this project's stack first so the `web` network exists.
3. In the tunnel's **Public Hostname** tab, add one entry per app:

   | Hostname | Service type | URL |
   | --- | --- | --- |
   | `demo1.my-domain.dev` | HTTP | `training-hub:3000` |
   | `demo2.my-domain.dev` | HTTP | `nuxt-demo2:3000` |
   | `api.my-domain.dev` | HTTP | `laravel-api:80` |
   | `gymsync.my-domain.dev` | HTTP | `gymsync-web:3000` |

   Cloudflare creates a DNS record for each hostname. No Docker or tunnel restart is needed.

Because `cloudflared` lives in this project's compose file, `docker compose down` here takes the tunnel offline for every app. If that becomes a problem, move the `cloudflared` service to its own compose file with the same `web` network (`external: true`).

## Troubleshooting

| Symptom | Check |
| --- | --- |
| `Set TUNNEL_TOKEN in .env` | `.env` is missing or `TUNNEL_TOKEN` is empty. |
| `cloudflared` restarts, log says the token is not valid | Re-copy the full token from the dashboard (no quotes or spaces). |
| `address already in use` on `127.0.0.1:3000` | Another process (for example `npm run dev`) uses port 3000. Stop it or set `HOST_PORT=3100`. |
| Browser shows Cloudflare error 502 or 1033 | 502: the hostname URL is wrong (must be `training-hub:3000`) or Nuxt is down, check `docker compose ps`. 1033: the tunnel is not connected, check `docker compose logs cloudflared`. |
| `DNS_PROBE_FINISHED_NXDOMAIN` | The Public Hostname is not saved, or the domain is not on Cloudflare. DNS can take a few minutes. |
| Tunnel shows Down in the dashboard | Internet is down, or the laptop was asleep. Run `docker compose restart cloudflared`. |
| `training-hub` unhealthy | `docker compose logs training-hub`, then rebuild with `docker compose up -d --build`. |
| Network `web` not found | Start this stack first: `docker compose up -d`. |
| Old version after an update | The PWA updates on the next visit. Reload twice or clear site data. |
