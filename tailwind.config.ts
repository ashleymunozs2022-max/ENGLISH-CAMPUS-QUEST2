import type { Config } from "tailwindcss";

/**
 * Design tokens for English Campus Quest.
 *
 * The palette and type system below are the single source of truth for the
 * game's "premium fantasy adventure" identity. Do not introduce ad-hoc hex
 * values or fonts in components — extend this file instead so the whole
 * game stays visually consistent across all 25 build phases.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#12131C", // deep night-map background
          800: "#1A1C29",
          700: "#242637",
          600: "#2F3247",
        },
        parchment: {
          DEFAULT: "#F3E6C8", // quest-scroll / card surface
          dim: "#E4D3AC",
          deep: "#C9B587",
        },
        ember: {
          DEFAULT: "#E8A33D", // primary accent — XP, quest markers
          light: "#F4C069",
          dark: "#C7822A",
        },
        mane: {
          DEFAULT: "#C9752B", // lion mascot warm accent
          light: "#DE8F4C",
          dark: "#9C5A1F",
        },
        arcane: {
          DEFAULT: "#2FB4A6", // success / magic feedback
          light: "#5CCFC2",
          dark: "#22887D",
        },
        rose: {
          DEFAULT: "#D14C4C", // error / danger
          light: "#E17878",
          dark: "#A83737",
        },
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "parchment-texture": "radial-gradient(ellipse at top, rgba(243,230,200,0.08), transparent 60%)",
        "quest-glow": "radial-gradient(circle at 50% 0%, rgba(232,163,61,0.25), transparent 70%)",
      },
      boxShadow: {
        crest: "0 0 0 2px rgba(232,163,61,0.4), 0 8px 24px rgba(0,0,0,0.45)",
        scroll: "0 4px 18px rgba(0,0,0,0.35)",
      },
      keyframes: {
        "seal-unfurl": {
          "0%": { transform: "scaleY(0.05) scaleX(0.8)", opacity: "0" },
          "60%": { transform: "scaleY(1.05) scaleX(1)", opacity: "1" },
          "100%": { transform: "scaleY(1) scaleX(1)", opacity: "1" },
        },
        "xp-fill": {
          "0%": { width: "var(--xp-from, 0%)" },
          "100%": { width: "var(--xp-to, 0%)" },
        },
        "float-idle": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "seal-unfurl": "seal-unfurl 420ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "xp-fill": "xp-fill 800ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "float-idle": "float-idle 3.2s ease-in-out infinite",
      },
      borderRadius: {
        crest: "0.875rem",
      },
    },
  },
  plugins: [],
};

export default config;
