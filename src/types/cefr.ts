/**
 * Common European Framework of Reference for Languages levels supported by
 * the game. Every quest, vocabulary item, grammar challenge, and dialogue
 * line is tagged with one of these — it is the backbone of the difficulty
 * curve and unlock logic across all game systems (Phases 11-19).
 */
export type CefrLevel = "A1" | "A2" | "B1" | "B2";

export const CEFR_LEVELS: readonly CefrLevel[] = ["A1", "A2", "B1", "B2"] as const;

export function nextCefrLevel(level: CefrLevel): CefrLevel | null {
  const index = CEFR_LEVELS.indexOf(level);
  const next = CEFR_LEVELS[index + 1];
  return next ?? null;
}

export function isCefrLevel(value: string): value is CefrLevel {
  return (CEFR_LEVELS as string[]).includes(value);
}
