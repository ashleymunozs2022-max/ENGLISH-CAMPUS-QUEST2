import type { CefrLevel } from "@/types/cefr";

const LEVELS: { level: CefrLevel; label: string; region: string }[] = [
  { level: "A1", label: "First Words", region: "The Welcome Gate" },
  { level: "A2", label: "Everyday Talk", region: "Market Quarter" },
  { level: "B1", label: "Real Conversations", region: "The Great Library" },
  { level: "B2", label: "Fluent Debate", region: "Chancellor's Hall" },
];

/**
 * A quest-path rendering of the CEFR ladder. Order here is meaningful (it is
 * the player's literal progression route across the campus map), so the
 * connecting line and level badges are load-bearing UI, not decoration.
 */
export function CefrLadder() {
  return (
    <ol className="mt-4 flex w-full max-w-3xl flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-0">
      {LEVELS.map((entry, index) => (
        <li key={entry.level} className="relative flex flex-1 items-center sm:flex-col">
          <div className="flex flex-1 items-center gap-3 rounded-crest border border-parchment/10 bg-ink-800/60 px-4 py-3 sm:flex-col sm:gap-1 sm:text-center">
            <span className="font-mono text-xs font-bold text-ember">{entry.level}</span>
            <span className="font-body text-sm text-parchment/90">{entry.label}</span>
            <span className="font-body text-xs text-parchment/50">{entry.region}</span>
          </div>
          {index < LEVELS.length - 1 && (
            <span
              aria-hidden
              className="mx-1 hidden h-px w-6 shrink-0 bg-gradient-to-r from-ember/60 to-transparent sm:block"
            />
          )}
        </li>
      ))}
    </ol>
  );
}
