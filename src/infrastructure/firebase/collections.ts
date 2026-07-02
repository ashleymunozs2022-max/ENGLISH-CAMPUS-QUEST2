import {
  type DocumentData,
  type FirestoreDataConverter,
  type QueryDocumentSnapshot,
  type SnapshotOptions,
  collection,
  doc,
} from "firebase/firestore";
import { db } from "@/infrastructure/firebase/client";

/**
 * Single source of truth for Firestore collection/document paths. Never
 * hardcode a collection name string anywhere else in the codebase — import
 * these helpers instead, so a path change is a one-line diff here.
 *
 * Mirrors the data model documented in firestore.rules and
 * docs/ARCHITECTURE.md.
 */
export const paths = {
  users: () => "users",
  user: (userId: string) => `users/${userId}`,
  questProgress: (userId: string) => `users/${userId}/questProgress`,
  questProgressDoc: (userId: string, questId: string) =>
    `users/${userId}/questProgress/${questId}`,
  vocabulary: (userId: string) => `users/${userId}/vocabulary`,
  vocabularyDoc: (userId: string, wordId: string) =>
    `users/${userId}/vocabulary/${wordId}`,
  inventory: (userId: string) => `users/${userId}/inventory`,
  achievements: (userId: string) => `users/${userId}/achievements`,
  settings: (userId: string) => `users/${userId}/settings`,
  content: (contentCollection: "quests" | "vocabulary" | "grammar" | "dialogue") =>
    `content/${contentCollection}/items`,
  leaderboard: () => "leaderboard",
} as const;

/**
 * Builds a strongly-typed Firestore converter for a given entity shape.
 * Firestore's client SDK is untyped by default (`DocumentData`); this keeps
 * every repository implementation reading/writing a real TypeScript type
 * instead of `any`.
 *
 * Usage:
 *   const playerConverter = makeConverter<PlayerDocument>();
 *   collection(db, paths.users()).withConverter(playerConverter);
 */
export function makeConverter<T extends DocumentData>(): FirestoreDataConverter<T> {
  return {
    toFirestore(data: T): DocumentData {
      return data;
    },
    fromFirestore(snapshot: QueryDocumentSnapshot, options: SnapshotOptions): T {
      return snapshot.data(options) as T;
    },
  };
}

/** Convenience: a typed collection reference rooted at `db`. */
export function typedCollection<T extends DocumentData>(path: string) {
  return collection(db, path).withConverter(makeConverter<T>());
}

/** Convenience: a typed document reference rooted at `db`. */
export function typedDoc<T extends DocumentData>(path: string) {
  return doc(db, path).withConverter(makeConverter<T>());
}
