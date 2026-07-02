import { type FirebaseApp, getApps, initializeApp } from "firebase/app";
import { type Auth, connectAuthEmulator, getAuth } from "firebase/auth";
import {
  type Firestore,
  connectFirestoreEmulator,
  getFirestore,
} from "firebase/firestore";
import { type FirebaseStorage, connectStorageEmulator, getStorage } from "firebase/storage";
import { clientEnv, isUsingEmulators } from "@/lib/env/client";

/**
 * Firebase Client SDK — safe to import from Client Components. Never put
 * Admin SDK code or secrets in this file; see ./admin.ts for the
 * server-only counterpart.
 *
 * Guards against Next.js Fast Refresh re-initializing the app (and the
 * "Firebase App named '[DEFAULT]' already exists" crash that follows) by
 * checking `getApps()` before calling `initializeApp`.
 */
const firebaseConfig = {
  apiKey: clientEnv.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: clientEnv.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: clientEnv.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: clientEnv.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: clientEnv.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: clientEnv.NEXT_PUBLIC_FIREBASE_APP_ID,
  ...(clientEnv.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID && {
    measurementId: clientEnv.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
  }),
};

export const firebaseApp: FirebaseApp =
  getApps()[0] ?? initializeApp(firebaseConfig);

export const auth: Auth = getAuth(firebaseApp);
export const db: Firestore = getFirestore(firebaseApp);
export const storage: FirebaseStorage = getStorage(firebaseApp);

// Track emulator connection across Fast Refresh reloads using a global flag
// (module state alone gets reset on HMR, `globalThis` does not).
declare global {
  // eslint-disable-next-line no-var
  var __ecqEmulatorsConnected: boolean | undefined;
}

if (isUsingEmulators && !globalThis.__ecqEmulatorsConnected) {
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
  connectStorageEmulator(storage, "127.0.0.1", 9199);
  globalThis.__ecqEmulatorsConnected = true;
  // eslint-disable-next-line no-console
  console.warn("[firebase] Connected to local emulator suite (auth/firestore/storage).");
}
