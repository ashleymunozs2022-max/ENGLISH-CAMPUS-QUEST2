/**
 * HeroCrest
 *
 * Placeholder-free brand mark: a hand-built SVG crest featuring the lion
 * mascot silhouette, rendered with a slow idle float. This ships as a real
 * asset today; swap the <path> data for the finalized Figma export from the
 * art team by replacing `LION_SILHOUETTE_PATH` below — every consumer of
 * <HeroCrest /> stays unchanged.
 */
const LION_SILHOUETTE_PATH =
  "M100 26c-9 0-16 7-16 16 0 4 1 7 3 10-10 3-18 12-18 23 0 3 1 6 2 8-8 4-13 12-13 21 0 14 11 25 25 25h2c-2 4-3 9-3 14 0 17 14 31 31 31s31-14 31-31c0-5-1-10-3-14h2c14 0 25-11 25-25 0-9-5-17-13-21 1-2 2-5 2-8 0-11-8-20-18-23 2-3 3-6 3-10 0-9-7-16-16-16-4 0-8 2-11 4-3-2-6-4-11-4z";

export function HeroCrest() {
  return (
    <div className="relative flex items-center justify-center" aria-hidden={false}>
      <div className="absolute h-40 w-40 rounded-full bg-ember/15 blur-2xl sm:h-56 sm:w-56" />
      <svg
        viewBox="0 0 200 200"
        role="img"
        aria-label="Rex the lion, mascot of English Campus Quest, on a golden crest"
        className="relative h-32 w-32 animate-float-idle drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)] sm:h-44 sm:w-44"
      >
        <circle cx="100" cy="100" r="96" fill="#1A1C29" stroke="#E8A33D" strokeWidth="3" />
        <circle cx="100" cy="100" r="86" fill="none" stroke="#C9752B" strokeWidth="1" opacity="0.5" />
        <path d={LION_SILHOUETTE_PATH} fill="#E8A33D" />
        <circle cx="88" cy="104" r="3.2" fill="#12131C" />
        <circle cx="112" cy="104" r="3.2" fill="#12131C" />
      </svg>
    </div>
  );
}
