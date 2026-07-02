import type { Metadata, Viewport } from "next";
import { Cinzel, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

/**
 * Brand typography — see docs/ARCHITECTURE.md § Design Tokens.
 * Cinzel: chiseled display serif used sparingly for quest titles / level-ups.
 * Inter: primary UI/body face — chosen for maximum legibility since players
 *        are reading English UI copy while still acquiring the language.
 * JetBrains Mono: stats, XP counters, timers — anything numeric/tabular.
 */
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "English Campus Quest — Learn English Through Adventure",
    template: "%s · English Campus Quest",
  },
  description:
    "A premium RPG that teaches English through exploration, quests, and NPC conversations — built for Spanish-speaking university students progressing from CEFR A1 to B2.",
  applicationName: "English Campus Quest",
  icons: {
    icon: "/assets/icons/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#12131C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-quest-glow bg-ink">{children}</body>
    </html>
  );
}
