import localFont from "next/font/local";

/**
 * The 2026 homepage's faces. Funnel Display for headlines, Figtree (the brand
 * face) for everything else. Self-hosted: next/font/google trips
 * vercel/next.js#99114.
 */
export const font26Display = localFont({
  variable: "--s26-display",
  src: [{ path: "../fonts/funnel-display-latin.woff2", weight: "300 800", style: "normal" }],
  display: "swap",
});

export const font26Body = localFont({
  variable: "--s26-body",
  src: [
    { path: "../fonts/figtree-latin.woff2", weight: "300 900", style: "normal" },
    { path: "../fonts/figtree-italic-latin.woff2", weight: "300 900", style: "italic" },
  ],
  display: "swap",
});
