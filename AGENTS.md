# Training Hub – agent guide

Frontend-only Nuxt 3 app (static, Vercel). Workouts are data files; athlete progress lives in the browser (`localStorage`). No backend, no database.

## Adding a new training week

The coach's Messenger message is pasted by the user. Your job is to turn it into **one new file** and nothing else.

0. Raw coach messages may be saved in `.agents/weekly-workouts/` (e.g. `week1.md`). Use the one the user points to.
1. Read `types/workout.ts` (schema) and `data/workouts/_template.ts` (every structure, annotated).
2. Create `data/workouts/week-<number>.ts` with `export default defineWeek({ ... })`.
   - File name number must equal `number`.
   - Files named `week-<number>.ts` register themselves; there is no index to edit.
3. Put the untouched (Tagalog) message in `originalMessage`; write all other text in English (see "Language").
4. Run `npm test` (validates ids, dates, sets) and `npm run typecheck`.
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
- **Exercise videos:** put the coach's link in the exercise's `videoUrl` (full `http(s)` URL, unchanged). YouTube links (watch, shorts, youtu.be) play embedded in the app with an "Open separately" link; other links just open in a new tab.
- Message source files may be dropped in `.agents/weekly-workouts/` (e.g. `week1.md`).
- If the coach gives no workout name or training day, don't invent one: use a neutral `Workout 1`, `Workout 2`… as `name`, omit `day`, and tell the user.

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

## Architecture

- `data/workouts/` – one file per week, auto-registered in `index.ts` (validated at build; invalid data fails the build).
- `types/` – `workout.ts` (shared plan), `progress.ts` (private athlete data, stored separately from the plan).
- `utils/` – pure logic (validation, progress maths, history, backup parse/merge); covered by `tests/`.
- `composables/useWorkoutProgress.ts` – the only place that touches `localStorage` (client-side, loaded in `onMounted` to avoid hydration mismatches). `useWeeks.ts` – week lookup and "current week".
- `components/` – one renderer for all workouts (`WorkoutView` → `BlockView` → `ExerciseCard` / `GroupCard`). No week-specific UI.
- Current week = week whose `startDate`–`endDate` contains today, otherwise the highest week number.

## Commands

`npm run dev` · `npm test` · `npm run typecheck` · `npm run generate` (static build to `.output/public`). Node 22 (`.nvmrc`).
