# Training Hub – agent guide

Frontend-only Nuxt 3 app (static, Vercel). Workouts are data files; athlete progress lives in the browser (`localStorage`). No backend, no database.

## Adding a new training week

The coach's message is a markdown file in `.agents/weekly-workouts/`, named `week<number>.md` (for example `week3.md`). When the user adds one of these files, or asks to add the new week, that file is the whole request. Do not ask them to paste the message again.

0. Read every `week*.md` in `.agents/weekly-workouts/`. For each number that has no `data/workouts/week-<number>.ts` yet, create that week. If several are missing, add each one. Leave a week that already has a data file unchanged unless the user asks to correct a transcription.
1. Read `types/workout.ts` (schema) and `data/workouts/_template.ts` (every structure, annotated).
2. Create `data/workouts/week-<number>.ts` with `export default defineWeek({ ... })`. The number in the markdown name is the week `number`.
   - File name number must equal `number`.
 - A message that is its own week between two others (e.g. `week9-part2.md`) uses a one-decimal number, `9.5` (`week-9.5.ts`). Only when the user says so.
   - Files named `week-<number>.ts` register themselves; there is no index to edit.
3. Put the untouched message in `originalMessage`; write all other text in English (see "Language").
4. Run `npm test` (validates ids, dates, sets) and `npm run typecheck`. Use Node 22 (`.nvmrc`) if the default Node is older.
5. Do **not** touch components, pages, composables or styles. If the message needs a structure the schema cannot express, stop and tell the user what is missing instead of bending the data.

### Language: coach messages are in Tagalog

Everything in `.agents/weekly-workouts/` (and anything pasted from Messenger) is written in **Tagalog / Taglish**. The app UI and data are in **English**.

- Translate all user-facing text (`instructions`, `coachNotes`, `note` blocks, `original`, group `title`) into clear, natural English. **Same meaning only**: no added advice, no dropped details, no softening or sharpening. Keep numbers, times, units and order exactly.
- Keep exercise names as the coach wrote them when they are already English (`landmine squats`). Use the standard English name only for an obvious translation (e.g. "pulldown" stays "pulldown"); never swap in a different exercise.
- Always keep the untouched Tagalog message in `originalMessage` so the source can be checked later.
- If a Tagalog phrase is unclear, slang or a possible typo, **ask the user what it means before writing the file**, and say how you translated anything borderline.
- After writing the file, show the user the Tagalog line next to its English translation for any text you translated, so it can be verified.

### Team conventions

- **Every workout is done twice a week.** The app handles this automatically (`sessions` defaults to 2 in `utils/workout.ts`) and tracks each session separately. Only set `sessions` on a workout if the coach says it differs.
- **A–J warm-up** is shown before every workout from `data/warmups.ts`. Never copy it into weekly files. Only edit `data/warmups.ts` when the user provides the drill details/videos.
- **Exercise videos:** put the coach's link in the exercise's `videoUrl` (full `http(s)` URL, unchanged). YouTube links (watch, shorts, youtu.be) play embedded in the app with an "Open separately" link; other links just open in a new tab. If the coach shares a second video for the same exercise (e.g. cable and band), put it in `secondVideoUrl`.
- If the coach gives no workout name or training day, don't invent one: if the message is one workout, use `Week <number>` as `name` (e.g. `Week 8`); if it has several unnamed workouts, use `Workout 1`, `Workout 2`… instead. Omit `day` and tell the user. One message with no day split is one workout, done twice.

### Integrity rules (non-negotiable)

- Never invent exercises, sets, reps, weights, dates, blocks or instructions.
- Keep the coach's order and meaning (text is translated to English, see "Language" above). Values stay strings as written (`'60 kg'`, `'8/side'`, `'70% 1RM'`).
- Omit fields the coach did not give. Use `startDate`/`endDate` only if dates are in the message.
- Keep every instruction: put free text in `instructions`, `coachNotes`, a `note` block, or `original`.
- Supersets, circuits, AMRAP, EMOM and for-time work use `kind: 'group'` with the matching `format`. Never flatten them.
- Per-set variation (ramps, drop sets) uses `perSet`.
- **Ambiguous or unclear message → ask the user before writing the file.** Do not guess.

### Sessions and warm-ups

- Every workout is done **twice a week** by default. Do not duplicate the workout in the data; the app tracks `Session 1` and `Session 2` separately. Set `sessions: n` on a workout only if the coach says otherwise.
- The A–J warm-up routine appears before every workout and is defined once in `data/warmups.ts` (not per week). Videos and names are filled there.
- Exercise demo links go in `videoUrl` on the exercise they follow in the message.

### Ids are permanent

Progress is stored against `workout.id` (plus session number) and exercise/group/note `id`s. Keep them short, unique within the workout, and never renumber ids in an existing week (that would detach athletes' logged data). Convention: workouts `day-1`, `day-2`…; blocks `a`, `b`, `c`…; superset items `b1`, `b2`…

### Editing an existing week

Only correct genuine transcription mistakes, and keep existing ids unchanged.

## Existing athlete data (highest priority)

Athletes' progress exists only in their browser's `localStorage`. Before any change, check how it affects data already saved there. Athletes must never lose their progress.

- Don't delete, rename or move the storage keys (`training-hub:progress`, `training-hub:active-week`) or the backup `app` identifier. If one must change, add a migration that reads the old data.
- Never change ids of weeks, workouts, blocks, exercises or superset items. A changed id hides that athlete's logged data.
- Any change to the stored shape (`types/progress.ts`) or backup format must still read data saved by older versions. Bump the version and migrate; never reset progress.
- Don't write code that prunes, overwrites or clears stored progress without asking the user first.
- In your reply, state any change that could affect saved progress and how it is handled.

## Architecture

- `data/workouts/` – one file per week, auto-registered in `index.ts` (validated at build; invalid data fails the build).
- `types/` – `workout.ts` (shared plan), `progress.ts` (private athlete data, stored separately from the plan).
- `utils/` – pure logic (validation, progress maths, history, backup parse/merge); covered by `tests/`.
- `composables/useWorkoutProgress.ts` – the only place that touches `localStorage` (client-side, loaded in `onMounted` to avoid hydration mismatches). `useWeeks.ts` – week lookup and the athlete's active week.
- `components/` – one renderer for all workouts (`WorkoutView` → `BlockView` → `ExerciseCard` / `GroupCard`). No week-specific UI.
- PWA: `@vite-pwa/nuxt` (config under `pwa` in `nuxt.config.ts`) precaches every prerendered page so the app works offline, and updates itself on the next visit after a deploy. Icons are generated from `public/icon.svg` with `npm run generate-pwa-assets` (config in `pwa-assets.config.ts`). New weeks need no PWA changes.
- The athlete's week is the number they saved in this browser. If they have not chosen, or that week is gone, use week 1 (or the lowest week number that exists). Dates do not change the default. Do not add a week picker when adding a week.

## Commands

`npm run dev` · `npm test` · `npm run typecheck` · `npm run generate` (static build to `.output/public`). Node 22 (`.nvmrc`).
