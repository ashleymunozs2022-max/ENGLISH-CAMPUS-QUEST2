import Link from "next/link";
import { HeroCrest } from "@/components/game/hero-crest";
import { CefrLadder } from "@/components/game/cefr-ladder";

export default function LandingPage() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(232,163,61,0.12),_transparent_55%)]"
      />

      <header className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-10">
        <div className="flex items-center gap-3">
          <div className="crest-badge h-10 w-10">
            <span className="font-display text-lg text-ember">E</span>
          </div>
          <span className="font-display text-sm tracking-[0.2em] text-parchment/80">
            ENGLISH CAMPUS QUEST
          </span>
        </div>
        <nav className="flex items-center gap-4">
          <Link
            href="/login"
            className="font-body text-sm text-parchment/70 transition hover:text-ember"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-crest bg-ember px-4 py-2 font-body text-sm font-semibold text-ink transition hover:bg-ember-light"
          >
            Start your quest
          </Link>
        </nav>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center gap-10 px-6 pb-24 pt-10 text-center sm:pt-16">
        <HeroCrest />

        <div className="max-w-2xl">
          <h1 className="font-display text-4xl leading-tight text-parchment sm:text-6xl">
            Learn English
            <span className="block text-ember">Through Adventure</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl font-body text-lg text-parchment/70">
            Explore a living campus, talk to its NPCs, solve grammar puzzles, and
            speak your way from your first words to fluent conversation — guided
            by your lion companion, Rex.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/register"
            className="rounded-crest bg-ember px-8 py-3 font-body text-base font-semibold text-ink shadow-crest transition hover:bg-ember-light"
          >
            Begin at A1 — it&apos;s free
          </Link>
          <Link
            href="/login"
            className="rounded-crest border border-parchment/20 px-8 py-3 font-body text-base font-semibold text-parchment/80 transition hover:border-ember/60 hover:text-ember"
          >
            I already have a quest log
          </Link>
        </div>

        <CefrLadder />
      </section>
    </main>
  );
}
