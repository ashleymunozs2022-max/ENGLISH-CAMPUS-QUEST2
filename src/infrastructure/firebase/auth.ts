import {
  GoogleAuthProvider,
  type User,
  type UserCredential,
  createUserWithEmailAndPassword,
  onAuthStateChanged as firebaseOnAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "@/infrastructure/firebase/client";

/**
 * Low-level Firebase Auth wrappers. This is intentionally thin — it exists
 * so nothing else in the codebase imports the `firebase/auth` SDK directly.
 *
 * Scope note: this file is infrastructure only (Phase 3). The domain-level
 * `AuthRepository` interface, the `SignInUseCase` / `RegisterUseCase`, the
 * `useAuth()` hook, and the actual /login /register screens are Phase 4 —
 * they will be built on top of these primitives, not instead of them.
 */

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export async function signUpWithEmail(
  email: string,
  password: string,
  displayName: string,
): Promise<UserCredential> {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credential.user, { displayName });
  await sendEmailVerification(credential.user);
  return credential;
}

export async function signInWithEmail(
  email: string,
  password: string,
): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signInWithGoogle(): Promise<UserCredential> {
  return signInWithPopup(auth, googleProvider);
}

export async function signOutUser(): Promise<void> {
  return signOut(auth);
}

export async function requestPasswordReset(email: string): Promise<void> {
  return sendPasswordResetEmail(auth, email);
}

/** Subscribes to auth state changes; returns the unsubscribe function. */
export function onAuthStateChanged(callback: (user: User | null) => void) {
  return firebaseOnAuthStateChanged(auth, callback);
}

/** Forces a refresh of the ID token, picking up newly-set custom claims
 *  (e.g. right after a Cloud Function grants `admin: true`). */
export async function refreshIdToken(user: User): Promise<string> {
  return user.getIdToken(true);
}
