/**
 * Seeds the local Firebase emulator suite with a demo player and a small
 * slice of CEFR content, so the app has real data to render during local
 * development without touching the production project.
 *
 * Usage:
 *   1. In one terminal: npm run emulators
 *   2. In another:      npm run seed:emulator
 *
 * This script talks to the Admin SDK against FIRESTORE_EMULATOR_HOST /
 * FIREBASE_AUTH_EMULATOR_HOST (set by the npm script), so it never touches
 * real production data even with a real project ID configured.
 */
import { getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { FieldValue, getFirestore } from "firebase-admin/firestore";

const PROJECT_ID = process.env.FIREBASE_ADMIN_PROJECT_ID ?? "english-campus-quest-dev";
const DEMO_EMAIL = "demo.player@englishcampusquest.dev";
const DEMO_PASSWORD = "QuestDemo!2026";

async function main() {
  if (!process.env.FIRESTORE_EMULATOR_HOST) {
    throw new Error(
      "This script must be run against the emulator suite. Use `npm run seed:emulator`, " +
        "not `tsx scripts/seed-emulator.ts` directly.",
    );
  }

  if (!getApps().length) {
    initializeApp({ projectId: PROJECT_ID });
  }

  const auth = getAuth();
  const db = getFirestore();

  const demoUser = await getOrCreateDemoUser(auth);

  await db.doc(`users/${demoUser.uid}`).set({
    uid: demoUser.uid,
    displayName: "Demo Adventurer",
    photoURL: null,
    email: DEMO_EMAIL,
    nativeLanguage: "es",
    cefrLevel: "A1",
    xp: 40,
    level: 2,
    coins: 15,
    streak: 3,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
  console.log(`✔ Seeded /users/${demoUser.uid}`);

  const vocabularyItems = [
    { id: "hello", word: "hello", translation: "hola", cefrLevel: "A1" },
    { id: "campus", word: "campus", translation: "campus universitario", cefrLevel: "A1" },
    { id: "assignment", word: "assignment", translation: "tarea", cefrLevel: "A2" },
    { id: "deadline", word: "deadline", translation: "fecha límite", cefrLevel: "B1" },
  ];

  const batch = db.batch();
  for (const item of vocabularyItems) {
    batch.set(db.doc(`content/vocabulary/items/${item.id}`), item);
  }
  await batch.commit();
  console.log(`✔ Seeded ${vocabularyItems.length} content/vocabulary/items docs`);

  console.log("\nDemo login:");
  console.log(`  email:    ${DEMO_EMAIL}`);
  console.log(`  password: ${DEMO_PASSWORD}`);
}

async function getOrCreateDemoUser(auth: ReturnType<typeof getAuth>) {
  try {
    return await auth.getUserByEmail(DEMO_EMAIL);
  } catch {
    return auth.createUser({
      email: DEMO_EMAIL,
      password: DEMO_PASSWORD,
      displayName: "Demo Adventurer",
      emailVerified: true,
    });
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });
