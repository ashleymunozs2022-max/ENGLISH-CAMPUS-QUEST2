# Security Best Practices — Firebase Layer

This document tracks the security decisions made in Phase 3 so future phases
don't accidentally regress them.

## 1. Client vs. Admin SDK boundary

- `src/infrastructure/firebase/client.ts` — Client SDK. Safe to import from
  Client Components. Uses only `NEXT_PUBLIC_*` env vars.
- `src/infrastructure/firebase/admin.ts` — Admin SDK. Guarded with
  `import "server-only"` so Next.js throws a **build-time error** if a
  Client Component ever imports it. Uses privileged, non-public env vars.
- **Rule:** if a file needs the Admin SDK, it must live under `src/app/api/*`
  (Route Handlers), a Server Action, or `functions/src/*` (Cloud Functions) —
  never a Client Component.

## 2. Reward-bearing fields are never client-writable

`firestore.rules` explicitly blocks direct client writes to `xp`, `level`,
`cefrLevel`, `coins`, `inventory/*`, and `achievements/*`. These are only
ever mutated by Cloud Functions using the Admin SDK, which bypasses security
rules entirely — and only after a domain use-case (Phase 8+) has verified
the action server-side (e.g. "did this player actually answer the grammar
challenge correctly?"). This is the core anti-cheat boundary for the whole
XP/progression system.

The client *is* allowed to write its own in-progress state (which objective
it's on, timestamps) so the UI stays responsive — it just can't flip
`completed` or `rewardClaimed` itself.

## 3. Least-privilege Storage rules

- Avatars: public read (shown on leaderboards), owner-only write, 5 MB /
  image-only limit.
- Speaking-challenge audio (`speaking-submissions/`): **private** — only the
  uploading player and admins can read it. This is personal biometric-ish
  data (voice recordings) and is treated accordingly.
- Game content (`content/`): public read (served to an unauthenticated CDN
  edge cache too), admin-only write.

## 4. Environment variable validation

Both `src/lib/env/client.ts` and `src/lib/env/server.ts` parse
`process.env` through Zod schemas at import time. A missing or misnamed
variable fails the build/boot immediately with a clear error, instead of
surfacing later as a cryptic Firebase `auth/invalid-api-key` at runtime.

## 5. Custom claims for admin access

`isAdmin()` in both rule files checks `request.auth.token.admin == true`.
Admin claims must be set server-side via
`adminAuth.setCustomUserClaims(uid, { admin: true })` (Admin SDK) — there is
intentionally no client-facing way to grant yourself admin.

## 6. Emulator-first local development

`NEXT_PUBLIC_USE_FIREBASE_EMULATORS=true` (the `.env.example` default) means
a fresh clone of this repo never touches production Firebase data during
local development, even with a real project ID configured. The Admin SDK
detects `FIRESTORE_EMULATOR_HOST` / `FIREBASE_AUTH_EMULATOR_HOST` and skips
requiring real service-account credentials entirely when present.

## 7. Deny-by-default

Both `firestore.rules` and `storage.rules` end with an explicit
`allow read, write: if false` catch-all, so any collection/path we forget to
write a rule for is inaccessible by default rather than silently open.
