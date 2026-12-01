# FitForge

FitForge is a private, browser-based fitness workspace for planning workouts, learning exercise and yoga form, logging nutrition, completing wellness check-ins, and reviewing progress. It is built as a client-side React application: there is no required backend, database, account server, or external API for storing personal records.

The application is designed around a calm “Clay & Ink” interface. Light mode is the default, dark mode is available in Settings, and the layout is responsive for desktop, tablet, and mobile screens.

## What the app includes

- A personalized four-week workout plan generated from onboarding information.
- Dashboard cards for streaks, workout progress, nutrition, fitness score, health metrics, and today’s check-in.
- Exercise library with search, category, difficulty, and muscle filters.
- Exercise cards with form photos, instructions, target muscles, equipment, sets, repetitions, duration, rest, completion state, and tutorial videos.
- Yoga library with pose photos, level, focus, benefits, alignment instructions, and tutorial videos.
- Nutrition tab with recipe cards, recipe photos, meal details, macro totals, and custom meal logging.
- Daily check-in for mood, sleep, water, energy, stress, and notes.
- Progress tracking for body measurements, weight, body fat, notes, workout logs, check-in history, and fitness score.
- Fitness tests with guided measurements, targets, scoring, level, and saved results.
- Browser voice assistant for navigation, tutorial playback, exercise completion, uncompletion, meal logging, summaries, explanations, and rest timers.
- Local account isolation using browser encryption, plus an optional guest mode for quick use on one device.
- Responsive card grids, expandable detail dialogs, keyboard-accessible controls, reduced-motion support, and graceful image fallbacks.

## Technology

- React 19 and React DOM
- TypeScript 5.9
- Vite 7
- Tailwind CSS 4 with `@tailwindcss/vite`
- React Router 7 using `HashRouter`
- Framer Motion for transitions
- Lucide React for icons
- Web Crypto API for encrypted local accounts
- Browser Web Speech APIs for speech recognition and speech synthesis
- `vite-plugin-singlefile` for producing a self-contained deployable HTML file

## Requirements

- Node.js 18 or newer (Node.js 20+ is recommended).
- npm.
- A modern browser such as Chrome, Edge, Brave, or Safari.
- HTTPS or `localhost` for encrypted account creation and microphone access. A directly opened `file://` page may not provide the browser APIs required by the app.

## Install and run locally

From the project directory:

```bash
npm install
npm run dev
```

Vite prints a local URL, normally `http://localhost:5173`. Open that address in the browser. The app uses hash routing, so routes work when the site is hosted as a static file without server rewrite rules.

To preview a production build:

```bash
npm run build
npm run preview
```

The current `package.json` contains these scripts:

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload. |
| `npm run build` | Bundle the app for production. |
| `npm run preview` | Serve the production build locally. |

There is no separate lint or test script in this copy of the project. TypeScript compilation and the Vite production build are the primary built-in verification checks.

## First-time use

1. Open the app at the local Vite URL.
2. Choose **Create a local account** to protect records with a password, or choose **Continue without an account** for guest mode.
3. For an encrypted account, use an account name containing 3–40 lowercase letters, numbers, underscores, or hyphens. The password must contain at least 12 characters.
4. Complete onboarding:
   - name, age, gender, weight, and height;
   - fitness goal;
   - activity level.
5. FitForge calculates BMI, BMR, TDEE, calorie target, macro targets, and a four-week plan.
6. Use the sidebar or mobile menu to move between the app sections.
7. Lock the account before allowing another person to use the same browser profile.

## Navigation and screens

### Dashboard

The Dashboard is the daily overview. It shows the current streak, workouts completed this week, calories, fitness score, today’s workout, health profile, daily check-in status, and nutrition progress. Select a card or action button to open the related section.

### Workout Plan

The plan contains four weeks of generated workouts. Each workout has a category, difficulty, estimated duration, required status, and exercise list. When workout progression enforcement is enabled, required workouts are unlocked in order. Completing a workout creates a dated workout log and updates the plan, streak-related progress, and dashboard metrics.

### Exercises

Use the search field and filters to find exercises by name, muscle group, category, or difficulty. Select a card to open its detail view. The detail view contains:

- the complete form image;
- a tutorial play button;
- category and difficulty;
- target muscles and equipment;
- sets, reps, duration, and rest;
- numbered instructions and pro tips;
- completion state.

Exercise cards use a two-column layout on larger screens. Their photos preserve the full form image. Expanded dialogs are wider than the cards but remain a moderate, approximately three-quarter-screen size. Tutorial videos are embedded through YouTube’s privacy-enhanced embed host.

### Nutrition

The Nutrition page displays calorie and macro targets, meals logged for the current day, meal totals, and recipe cards. Select a recipe to view its image, ingredients, preparation steps, and nutrition note. Use the meal form to enter a custom meal with calories, protein, carbohydrates, and fat. The voice assistant can open the meal form or log a matching built-in recipe directly.

### Daily Check-in

Save one check-in per date. The check-in stores mood, sleep, water, energy, stress, and optional notes. Saved check-ins appear in the history and contribute to streak and progress calculations. The assistant can also unmark today’s completed check-in while keeping the saved answers.

### Progress

Add dated progress entries for weight, body fat, body measurements, and notes. Review saved entries, workout history, check-in history, and the calculated fitness score.

### Fitness Test

Choose an available test, enter the requested repetitions or time for each exercise, and submit the result. FitForge calculates per-exercise scores, total score, level, and a saved result for later review.

### Yoga

Yoga cards show the complete pose image, pose level, focus, duration, and benefits. Select a card for alignment instructions and a tutorial. Exercise and Yoga expanded dialogs share the same responsive behavior: the media area is larger than the card, form images are contained without cropping, and the detail content scrolls when necessary.

### Settings

Settings includes:

- workout progression enforcement;
- daily check-in requirement setting;
- browser reminder notifications;
- completion sound effects;
- light/dark theme;
- metric or imperial unit preference;
- reset of all application data.

The theme is applied by toggling the `dark` class on the document root. The Clay & Ink tokens in `src/index.css` control both themes.

## Voice assistant

Open the assistant from the floating button in the lower-right corner. You can type commands in every supported browser. Voice input uses `SpeechRecognition` or `webkitSpeechRecognition` when the browser exposes it; speech output uses `speechSynthesis`.

Examples:

| Say or type | Result |
| --- | --- |
| `help` | Lists supported assistant actions. |
| `go to yoga` | Opens the Yoga tab. |
| `open nutrition` | Opens Nutrition. |
| `play tree pose` | Opens Yoga and starts the Tree Pose tutorial. |
| `play push ups` | Opens Exercises and starts the matching tutorial. |
| `how do I do it` | Explains the currently referenced exercise or pose. |
| `mark push ups complete` | Marks the matching exercise complete. |
| `unmark push ups` | Removes the matching exercise completion. |
| `unmark today's workout` | Reopens the current workout and removes its completion log. |
| `unmark today's check-in` | Marks today’s check-in incomplete while retaining its answers. |
| `add a meal` | Opens the Nutrition meal form. |
| `add breakfast` | Opens the breakfast form. |
| `log Greek yogurt oats for breakfast` | Logs a matching built-in recipe. |
| `my nutrition today` | Reads today’s meal count, calories, and protein. |
| `my day` | Summarizes workout progress, streak, and check-in status. |
| `start a 30 second timer` | Starts an in-app rest timer. |
| `cancel the timer` | Stops the active timer. |

If microphone access fails, allow microphone permission for the local site in the browser settings. The text input remains available as a fallback. Speech recognition support varies by browser and privacy mode.

## Privacy and local data storage

FitForge does not send fitness records to a project backend.

### Encrypted local accounts

When a local account is created:

1. The account name is normalized and hashed with SHA-256 to produce a storage identifier.
2. A random salt is created.
3. The password is converted into an AES-GCM key using PBKDF2 with SHA-256 and 310,000 iterations.
4. App state is encrypted with AES-256-GCM and a fresh random initialization vector on each save.
5. The encrypted record is stored in browser `localStorage` under the `fitforge_vault_v1:` prefix.

The password is never stored. There is no password recovery. Losing the password or clearing site data makes the encrypted records unrecoverable. Account records are local to that browser profile and do not sync between devices.

### Guest mode

Guest mode stores state in the unencrypted `fitforge_state` local-storage key. Use a local account when the browser may be shared or when records need protection at rest.

### Locking and isolation

Locking closes the active session and stops the account from being edited until it is unlocked again. Each local account has its own storage key and decrypted state, so the app displays only the records loaded for the active account. The browser profile itself remains responsible for protecting access to the device.

## Media and image behavior

Exercise photos are stored in `public/exercises/photos`. Yoga photos are stored in `public/yoga/photos`. Recipe photos are stored in `public/recipes/photos`.

The reusable `Photo` component:

- loads a local asset first;
- retries against the deployed FitForge asset host if the local asset fails;
- displays a branded fallback when both sources fail;
- supports full-image containment for form and pose images;
- supports lazy loading for library cards and eager loading for expanded media.

Exercise tutorials use the `exerciseVideos` map in `src/data/exercises.ts`. Yoga tutorials use `videoId` and `videoTitle` in `src/data/yoga.ts`. Embedded videos require network access to YouTube; the rest of the application remains local.

## Project structure

```text
.
├── public/
│   ├── exercises/photos/       Exercise form images
│   ├── yoga/photos/            Yoga pose images
│   └── recipes/photos/         Recipe images
├── src/
│   ├── components/             Shell, account gate, assistant, UI primitives
│   ├── data/                   Exercises, yoga, recipes, and fitness tests
│   ├── lib/                    State, calculations, assistant, and vault logic
│   ├── pages/                  Route-level screens
│   ├── App.tsx                 Routing and guarded page composition
│   ├── index.css               Design tokens, themes, components, and grid
│   └── main.tsx                React entry point
├── index.html                  Vite HTML entry point
├── vite.config.ts              Vite, Tailwind, alias, and single-file setup
├── package.json                Scripts and dependencies
└── README.md                   This guide
```

## State and calculations

The reducer in `src/lib/store.tsx` owns application state and persistence calls. Important actions include `SET_USER`, `SET_PLAN`, `COMPLETE_WORKOUT`, `UNCOMPLETE_WORKOUT`, `SET_CHECK_IN`, `ADD_MEAL`, `ADD_PROGRESS`, `ADD_TEST_RESULT`, `COMPLETE_EXERCISE`, `UNCOMPLETE_EXERCISE`, `UPDATE_SETTINGS`, and `RESET_STATE`.

Core calculations live in `src/lib/logic.ts`:

- BMI uses weight in kilograms and height in centimeters.
- BMR uses the Mifflin–St Jeor formula.
- TDEE applies an activity multiplier.
- Goal adjustments produce the calorie target.
- Goal-specific macro splits produce protein, carbohydrate, and fat targets.
- Streaks are calculated from completed dated check-ins.
- Fitness score combines recent workouts, check-ins, and the latest fitness test result.
- Workout plans are generated from the user goal, activity level, and available exercise pool.

## Adding or editing content

### Add an exercise

1. Add an `Exercise` object to `src/data/exercises.ts`.
2. Add a matching image at `public/exercises/photos/<id>.jpg`.
3. Add a matching entry to `exerciseVideos` if a verified tutorial exists.
4. Keep the ID lowercase and hyphenated so image paths and assistant matching remain predictable.

### Add a yoga pose

1. Add a `YogaPose` object to `src/data/yoga.ts`.
2. Add `public/yoga/photos/<id>.jpg`.
3. Add a verified YouTube `videoId` and descriptive `videoTitle` when available.

### Add a recipe

1. Add a `Recipe` object to `src/data/recipes.ts`.
2. Add its image under `public/recipes/photos`.
3. Keep the `imageUrl` rooted at `/recipes/photos/`.
4. Include ingredients, instructions, calories, protein, meal type, and a nutrition note.

## Deployment

Run:

```bash
npm run build
```

The Vite configuration includes `vite-plugin-singlefile`, so the production output is bundled into a self-contained HTML artifact. It can be hosted on a static host such as GitHub Pages, Vercel, Netlify, or any web server that serves the generated file. Because the app uses `HashRouter`, configure the host to serve the entry HTML for the root path and keep the generated assets available.

For microphone access and Web Crypto, deploy over HTTPS. Do not publish test account passwords or personal browser storage exports.

## Troubleshooting

### The app is blank after opening a generated file

Serve it through a local or hosted HTTP(S) server instead of opening it with `file://`. Use `npm run dev` or `npm run preview`.

### Voice input does not work

Use Chrome, Edge, or Brave over `localhost`/HTTPS, allow microphone permission, and check that another application is not using the microphone. Type the same command into the assistant if recognition is unavailable.

### A tutorial does not load

Confirm the device has internet access and that YouTube is available on the network. The app uses privacy-enhanced YouTube embeds; browser extensions, regional restrictions, or network policy can block an individual embed.

### Images are missing

Confirm the file name exactly matches the data ID and that the file is inside the corresponding `public` directory. Vite serves files in `public` from the root URL.

### Records seem missing

Check that the correct local account is unlocked. Guest records and encrypted account records use different storage locations. Do not clear site data unless you intend to delete local records.

### The build cannot write to `dist`

Check ownership and write permission for the project directory. For a read-only checkout, validate without changing the project with:

```bash
npx vite build --configLoader runner --outDir /tmp/fitforge-build-check
```

## Scope and limitations

- This is a local-first application, not a synchronized multi-device service.
- There is no server-side account recovery or administrator account.
- Browser notification support depends on permission and browser policy.
- Speech recognition depends on browser support and microphone permission.
- Tutorial playback depends on YouTube availability and network access.
- Health calculations are informational and should not replace advice from a qualified professional.

## License and content

This repository contains the FitForge application source and bundled media used by the project. Verify the licensing and attribution requirements for any replacement image, tutorial, font, or other third-party asset before distributing a modified build.
