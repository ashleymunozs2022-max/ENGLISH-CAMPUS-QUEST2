# English Campus Quest

**Learn English Through Adventure** — a CEFR A1→B2 RPG for Spanish-speaking
university students, built with Next.js, Firebase, and OpenAI.

See [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) for the full architecture,
design tokens, and build-phase log — read this first if you're picking the
project back up.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in Firebase + OpenAI credentials
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run lint` / `lint:fix` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test` | Unit tests (Vitest) |
| `npm run test:e2e` | E2E tests (Playwright) |
| `npm run emulators` | Local Firebase emulators |

## Firebase emulators (local dev)

```bash
npm run emulators        # starts auth/firestore/storage/functions + UI at :4000
npm run seed:emulator     # in a second terminal — seeds a demo player + content
```

`.env.example` defaults to `NEXT_PUBLIC_USE_FIREBASE_EMULATORS=true`, so a
fresh clone talks to the local emulator suite, not production, until you
flip that flag.

## Status

Phases 1-3 are complete (folder structure, Next.js configuration, Firebase
configuration). Next up: Phase 4, Authentication — awaiting approval to
start.
