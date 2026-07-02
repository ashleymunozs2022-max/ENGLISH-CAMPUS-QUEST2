import { initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import * as functionsV1 from "firebase-functions/v1";
import { logger } from "firebase-functions/logger";
import { onRequest } from "firebase-functions/v2/https";

initializeApp();
const db = getFirestore();

/**
 * A brand-new CEFR player, matching both `firestore.rules` (which requires
 * xp === 0, level === 1, coins === 0 on create) and the `PlayerProfile`
 * domain entity that Phase 7 will formalize.
 */
function buildInitialProfile(user: functionsV1.auth.UserRecord) {
  return {
    uid: user.uid,
    displayName: user.displayName ?? user.email?.split("@")[0] ?? "New Adventurer",
    photoURL: user.photoURL ?? null,
    email: user.email ?? null,
    nativeLanguage: "es",
    cefrLevel: "A1" as const,
    xp: 0,
    level: 1,
    coins: 0,
    streak: 0,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  };
}

/**
 * Bootstraps `/users/{uid}` the moment a new Firebase Auth account exists —
 * covers email/password, Google, and any future provider uniformly, so the
 * client never has to remember to create the profile document itself.
 * Uses `auth.user().onCreate` (v1 API) since Cloud Functions v2 does not yet
 * expose a direct equivalent identity trigger.
 */
export const onPlayerCreate = functionsV1.auth.user().onCreate(async (user) => {
  const ref = db.doc(`users/${user.uid}`);
  const existing = await ref.get();

  if (existing.exists) {
    logger.info(`Profile for ${user.uid} already exists — skipping bootstrap.`);
    return;
  }

  await ref.set(buildInitialProfile(user));
  logger.info(`Created player profile for ${user.uid}.`);
});

const CLEANUP_SUBCOLLECTIONS = [
  "questProgress",
  "vocabulary",
  "inventory",
  "achievements",
  "settings",
] as const;

/**
 * Removes a player's profile and all subcollection data when their Auth
 * account is deleted (account deletion, GDPR-style data removal).
 */
export const onPlayerDelete = functionsV1.auth.user().onDelete(async (user) => {
  const userRef = db.doc(`users/${user.uid}`);

  for (const subcollection of CLEANUP_SUBCOLLECTIONS) {
    await deleteCollectionInBatches(userRef.collection(subcollection), 200);
  }

  await userRef.delete();
  logger.info(`Deleted player profile and subcollections for ${user.uid}.`);
});

async function deleteCollectionInBatches(
  collectionRef: FirebaseFirestore.CollectionReference,
  batchSize: number,
): Promise<void> {
  const snapshot = await collectionRef.limit(batchSize).get();
  if (snapshot.empty) return;

  const batch = db.batch();
  for (const doc of snapshot.docs) {
    batch.delete(doc.ref);
  }
  await batch.commit();

  if (snapshot.size === batchSize) {
    await deleteCollectionInBatches(collectionRef, batchSize);
  }
}

/**
 * Simple liveness endpoint for uptime monitoring and to sanity-check the
 * emulator/deploy pipeline: `curl https://<region>-<project>.cloudfunctions.net/healthCheck`.
 */
export const healthCheck = onRequest((req, res) => {
  res.status(200).json({ status: "ok", service: "english-campus-quest-functions" });
});
