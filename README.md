# Training Hub

Weekly training plan and personal progress log. Nuxt 3, Vue 3, TypeScript, Tailwind CSS 4. Static, no backend.

Created by [Louise Ishmael Virtudazo](https://lws-portfolio.vercel.app/).

## Run

```bash
nvm use        # Node 22
npm install
npm run dev
```

## Add a week

Copy the coach's Messenger message and ask your AI coding agent: *"Add this week"*. It follows [AGENTS.md](AGENTS.md) and creates `data/workouts/week-<number>.ts`. The week appears on the Weeks page and the dashboard automatically.

## Deploy (Vercel)

Import the repo. `vercel.json` sets `npm run generate` and `.output/public`. Progress is stored in each athlete's browser; use **Progress → Export** to back up or move devices.

## Scripts

| Command | |
| --- | --- |
| `npm test` | Vitest: data validation, progress and backup logic |
| `npm run typecheck` | Type-check app and data |
| `npm run generate` | Static build |
# athlete-workout
