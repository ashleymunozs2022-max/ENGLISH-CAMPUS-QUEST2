import "server-only";
import {
  type App,
  cert,
  getApps as getAdminApps,
  initializeApp as initializeAdminApp,
} from "firebase-admin/app";
import { type Auth, getAuth } from "firebase-admin/auth";
import { type Firestore, getFirestore } from "firebase-admin/firestore";
import { type Storage, getStorage } from "firebase-admin/storage";
import { serverEnv } from "@/lib/env/server";

/**
 * Firebase Admin SDK — server-only (Route Handlers, Cloud Functions, RSCs
 * that need privileged access). The `server-only` import guarantees a build
 * error if a Client Component ever imports this file.
 *
 * Two modes:
 *  - Emulator mode (FIRESTORE_EMULATOR_HOST / FIREBASE_AUTH_EMULATOR_HOST
 *    set, which `firebase emulators:start` does automatically): no real
 *    credentials needed, just the project ID.
 *  - Production mode: a real service-account credential from
 *    FIREBASE_ADMIN_CLIENT_EMAIL / FIREBASE_ADMIN_PRIVATE_KEY.
 *
 * Guarded with `getAdminApps()` so Next.js Fast Refresh doesn't attempt to
 * re-initialize the app on every hot reload.
 */
function createAdminApp(): App {
  const existing = getAdminApps();
  if (existing[0]) return existing[0];

  const usingEmulator = Boolean(
    process.env.FIRESTORE_EMULATOR_HOST || process.env.FIREBASE_AUTH_EMULATOR_HOST,
  );

  if (usingEmulator) {
    return initializeAdminApp({ projectId: serverEnv.FIREBASE_ADMIN_PROJECT_ID });
  }

  if (!serverEnv.FIREBASE_ADMIN_CLIENT_EMAIL || !serverEnv.FIREBASE_ADMIN_PRIVATE_KEY) {
    throw new Error(
      "Firebase Admin credentials are missing. Set FIREBASE_ADMIN_CLIENT_EMAIL and " +
        "FIREBASE_ADMIN_PRIVATE_KEY in .env.local, or run against the emulator suite " +
        "with `npm run emulators`.",
    );
  }

  return initializeAdminApp({
    credential: cert({
      projectId: serverEnv.FIREBASE_ADMIN_PROJECT_ID,
      clientEmail: serverEnv.FIREBASE_ADMIN_CLIENT_EMAIL,
      // .env files store the private key with literal "\n" sequences —
      // they must be converted back to real newlines for the PEM to parse.
      privateKey: serverEnv.FIREBASE_ADMIN_PRIVATE_KEY.replace(/\\n/g, "\n"),
    }),
  });
}

const adminApp = createAdminApp();

export const adminAuth: Auth = getAuth(adminApp);
export const adminDb: Firestore = getFirestore(adminApp);
export const adminStorage: Storage = getStorage(adminApp);
