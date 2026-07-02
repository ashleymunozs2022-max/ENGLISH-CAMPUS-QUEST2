import "server-only";
import { z } from "zod";

/**
 * Server-only environment variables. The `server-only` import above makes
 * Next.js throw a build error if any client component ever imports this
 * module, which is our hard guard against leaking the OpenAI key or the
 * Firebase Admin private key into the browser bundle.
 */
const serverEnvSchema = z.object({
  FIREBASE_ADMIN_PROJECT_ID: z.string().min(1),
  // Admin credentials are only required when NOT using the emulator suite —
  // the emulator accepts unauthenticated admin connections.
  FIREBASE_ADMIN_CLIENT_EMAIL: z.string().optional(),
  FIREBASE_ADMIN_PRIVATE_KEY: z.string().optional(),
  // Optional at this phase (Firebase-only work doesn't need it) — the AI
  // Tutor module (Phase 18) will tighten this to required once it lands.
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_ORG_ID: z.string().optional(),
});

function loadServerEnv() {
  const parsed = serverEnvSchema.safeParse({
    FIREBASE_ADMIN_PROJECT_ID: process.env.FIREBASE_ADMIN_PROJECT_ID,
    FIREBASE_ADMIN_CLIENT_EMAIL: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
    FIREBASE_ADMIN_PRIVATE_KEY: process.env.FIREBASE_ADMIN_PRIVATE_KEY,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    OPENAI_ORG_ID: process.env.OPENAI_ORG_ID,
  });

  if (!parsed.success) {
    throw new Error(
      `Invalid server environment variables:\n${parsed.error.issues
        .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
        .join("\n")}\n\nDid you copy .env.example to .env.local?`,
    );
  }

  return parsed.data;
}

export const serverEnv = loadServerEnv();
