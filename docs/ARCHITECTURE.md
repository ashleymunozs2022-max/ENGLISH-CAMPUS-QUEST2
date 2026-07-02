# English Campus Quest — Architecture & Build Log

> **Purpose of this file:** Claude has no memory between separate chat
> sessions unless memory is explicitly enabled. Paste this file back into a
> new conversation to restore full project context before continuing a
> phase.

## Product

- **Name:** English Campus Quest — "Learn English Through Adventure"
- **Audience:** Spanish-speaking university students, CEFR A1 → A2 → B1 → B2
- **Feel:** Premium fantasy RPG (Riot/Blizzard/Supercell bar), not an edtech app
- **Mascot:** Rex, a lion, official brand character across UI/crest/HUD

## Stack

| Layer | Choice |
|---|---|
| Frontend | Next.js 15 (App Router) + React 19 + TypeScript (strict) |
| Styling | Tailwind CSS + Framer Motion |
| Backend | Firebase (Auth, Firestore, Storage, Cloud Functions) |
| AI | OpenAI API (tutor dialogue, grammar eval), Speech-to-Text, TTS |
| Deployment | Vercel (web), Firebase (functions/rules) |
| Architecture | Clean Architecture: `domain` → `application` → `infrastructure` → `app` (UI) |

## Clean Architecture layering

```
src/domain/           Pure business logic. No Next.js, no Firebase, no React.
  entities/            Player, Quest, VocabularyItem, GrammarChallenge, etc.
  value-objects/        Xp, CefrLevel-bound types, Score.
  repositories/          Interfaces only (PlayerRepository, QuestRepository...).
  use-cases/            e.g. AwardXpUseCase, CompleteQuestUseCase — orchestrate
                         entities + repository interfaces. Testable with zero mocatking
                         beyond fakes.

src/application/       Wires domain use-cases to the outside world for React.
  services/              Thin orchestration services consumed by hooks.
  hooks/                 useAuth, usePlayer, useQuest, etc. — the only place
                          components should reach for app state.
  state/                 Zustand stores (client-only ephemeral UI state,
                          NOT source of truth — Firestore is).

src/infrastructure/    Concrete implementations of domain repository interfaces.
  firebase/               client.ts (client SDK init), admin.ts (admin SDK init,
                           server-only), converters (Firestore <-> entity).
  repositories/            FirestorePlayerRepository implements PlayerRepository, etc.
  openai/                  OpenAI client wrapper, prompt templates, function-calling
                           schemas for the AI Tutor and pronunciation scoring.

src/app/                Next.js App Router — UI only. Route groups:
  (auth)/                 /login, /register
  (game)/                 /campus, /profile, /inventory, /quests, /leaderboard, /settings
  api/                    Route handlers that must run server-side (OpenAI calls,
                           signed Storage URLs) — never call OpenAI from the client.

src/components/        Presentational + composed UI, grouped by domain
  ui/                     Design-system primitives (Button, Card, ProgressBar...)
  game/                   Brand/world chrome (HeroCrest, CefrLadder, CampusMap...)
  hud/                    In-game HUD (XP bar, level badge, currency)
  dialogue/               NPC dialogue box, choice list, typewriter text
  quests/                 Quest log, quest card, objective tracker
  challenges/             Grammar/Listening/Writing/Speaking challenge UIs

src/content/            Structured CEFR content (vocabulary, grammar rules,
                         quest scripts, dialogue trees) as typed data, not
                         hardcoded in components — designers/content team can
                         edit these independent of UI code.

functions/               Firebase Cloud Functions (server-side triggers:
                          XP recalculation, leaderboard aggregation, moderation).
```

## Design tokens (do not duplicate — extend `tailwind.config.ts`)

- **Colors:** `ink` #12131C (bg), `parchment` #F3E6C8 (cards), `ember` #E8A33D
  (primary accent), `mane` #C9752B (mascot accent), `arcane` #2FB4A6 (success),
  `rose` #D14C4C (error)
- **Type:** `font-display` = Cinzel (headers only), `font-body` = Inter (all UI
  copy), `font-mono` = JetBrains Mono (stats/numbers)
- **Signature motif:** wax-seal / quest-scroll unfurl (`animate-seal-unfurl`),
  lion crest badge (`.crest-badge`)

## Firebase data model (Phase 3)

```
/users/{userId}                          Public-ish profile. xp/level/cefrLevel/coins
                                          are SERVER-OWNED — see docs/SECURITY.md §2.
  /questProgress/{questId}                 Per-quest progress (client can write
                                            in-progress state, not completion/reward)
  /vocabulary/{wordId}                     Collected words + SRS review state
  /inventory/{itemId}                      Owned items — server-granted only
  /achievements/{achievementId}            Unlocked achievements — server-granted only
  /settings/preferences                    Private app/game settings

/content/{quests|vocabulary|grammar|dialogue}/items/{docId}
                                          Read-only game content, admin/CMS-authored

/leaderboard/{entryId}                   Aggregated rankings, Cloud-Function-written only
```

Collection/document paths are centralized in
`src/infrastructure/firebase/collections.ts` (`paths.*` helpers) — never
hardcode a path string elsewhere.

### Firebase file map (Phase 3)

| File | Purpose |
|---|---|
| `firebase.json` | CLI config: rules locations, Cloud Functions codebase, full emulator suite (auth/firestore/storage/functions/ui). No `hosting` block — Vercel serves the Next.js app. |
| `.firebaserc` | Project aliases (`development` → `english-campus-quest-dev`, `production` → `english-campus-quest-prod`) — placeholders, swap for your real project IDs. |
| `firestore.rules` | Full v1 security rules — see docs/SECURITY.md §2 for the anti-cheat write boundary. |
| `firestore.indexes.json` | Composite indexes for leaderboard and quest/vocabulary queries. |
| `storage.rules` | Avatar / speaking-submission / content-asset rules — see docs/SECURITY.md §3. |
| `src/infrastructure/firebase/client.ts` | Client SDK singleton, HMR-safe, auto-connects to emulators when `NEXT_PUBLIC_USE_FIREBASE_EMULATORS=true`. |
| `src/infrastructure/firebase/admin.ts` | Admin SDK singleton, `server-only`-guarded, supports both emulator and real service-account credentials. |
| `src/infrastructure/firebase/auth.ts` | Low-level Auth wrappers (email/password, Google, sign out, password reset). Infra only — Phase 4 builds the domain use-cases, `useAuth()` hook, and login/register screens on top. |
| `src/infrastructure/firebase/collections.ts` | Typed collection/document path helpers + generic Firestore converter factory. |
| `src/lib/env/client.ts` / `server.ts` | Zod-validated env vars, split by client/server trust boundary. |
| `functions/src/index.ts` | `onPlayerCreate` (bootstraps `/users/{uid}` on signup), `onPlayerDelete` (cleans up on account deletion), `healthCheck` (liveness endpoint). |
| `scripts/seed-emulator.ts` (`npm run seed:emulator`) | Seeds the local emulator with a demo player + sample vocabulary content. |
| `docs/SECURITY.md` | Security decisions and rationale for this layer — read before touching rules. |

## Build phase log

| Phase | Status | Notes |
|---|---|---|
| 1. Folder structure | ✅ Done | Clean Architecture layout under `src/` |
| 2. Next.js config | ✅ Done | `next.config.ts`, Tailwind tokens, fonts, root layout, landing page |
| 3. Firebase config | ✅ Done | Rules, indexes, client/admin SDKs, auth primitives, emulators, seed script — see table above |
| 4. Authentication | ⏳ Next (awaiting approval) | Domain `AuthRepository` + use-cases, `useAuth()` hook, `/login` `/register` screens, protected-route middleware |
| 5. Game Layout | ⏳ Pending | |
| 6-25 | ⏳ Pending | See original phase list |

## Conventions

- No placeholder code, no TODOs left unresolved in shipped files.
- Every Firestore-touching feature: domain entity + repository interface
  first, Firestore implementation second, React hook third, UI last.
- Every new file: state folder, filename, purpose, and dependencies in the
  chat response (per project rules), in addition to this log being updated.
- Server-only secrets (OpenAI key, Firebase Admin key) never touch client
  bundles — always behind `src/app/api/*` route handlers.
