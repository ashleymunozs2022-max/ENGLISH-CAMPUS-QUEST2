import type { NextConfig } from "next";

/**
 * Next.js configuration for English Campus Quest.
 *
 * - Enables React strict mode for early detection of unsafe lifecycle usage.
 * - Whitelists Firebase Storage as a remote image source (mascot art, item
 *   icons, NPC portraits are all uploaded to Storage by the content team).
 * - Adds baseline security headers suitable for a production game client
 *   that talks to Firebase Auth, Firestore, and our own AI Tutor API route.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        pathname: "/v0/b/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com", // Google auth profile photos
      },
    ],
  },
  experimental: {
    typedRoutes: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            // Speaking Challenges (Phase 17) need microphone access.
            value: "microphone=(self), camera=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
