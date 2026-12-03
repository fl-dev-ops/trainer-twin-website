---
name: webdesign-pattern
description: Use when adding or changing any page, section or component on the TrainerTwin marketing website (this repo, the /v2 homepage and pages built on it). Covers the page scaffold, the single Figtree typeface, the colour and background language (glass, grid, soft orange-to-blue gradients), the shared header/footer, motion and reveal attributes, the Safari/iPhone traps we have already hit, and the process for checking and shipping a change. Trigger on "new page", "add a section", "build on the website", "match the homepage".
---

# TrainerTwin website: building new pages on /v2

The homepage variant lives at `/v2` (`app/v2/`, `components/v2/`). New pages are built **on top of it**: same wrapper, same header and footer, same visual language. Do not touch `/` (the live homepage) unless asked.

> This repo runs a Next.js with breaking changes. Before framework-level work (routing, metadata, caching, fonts) read the relevant guide in `node_modules/next/dist/docs/`. See `AGENTS.md`.

## 1. The look, in one paragraph

Simple and calm, never "AI-generated looking". One typeface (Figtree). Near-black hero, light sections, large quiet type, one orange accent. Depth comes from **glass, fine square grids and soft orange-to-blue gradients**, not from shadows, emoji, icon-in-a-circle card rows, or gradient text. If a section looks like a generic SaaS template, simplify it.

## 2. Page scaffold (copy this)

A new route is a folder under `app/` with its own `layout.tsx`, mirroring `app/v2/layout.tsx`:

```tsx
// app/<route>/layout.tsx
import { homeFontVariables } from "@/app/TrainerTwin_home_v3/fonts";
import "@/app/TrainerTwin_home_v3/home.css";
import { fontHome } from "@/app/v2/fonts";
import "@/app/v2/home.css";          // shared v2 styles + tokens re-pointed to Figtree
import "./<route>.css";              // this page's own styles

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div
      data-theme="light"
      className={`${homeFontVariables} ${fontHome.variable} tt-home tt-home--v3 tt-v2page flex-1`}
    >
      {children}
    </div>
  );
}
```

```tsx
// app/<route>/page.tsx
export const metadata = { title: "...", description: "..." };   // add robots noindex while it is a draft

export default function Page() {
  return (
    <>
      <SiteHeader nav={NAV_HOME} mobileMenu ctaLabel="Build my twin" logoSize={16.5} />
      <main id="top">{/* sections */}</main>
      <PageFooter /* see app/v2/page.tsx for the full prop set */ />
      <ScrollEffects />
      <SmoothAnchors />
    </>
  );
}
```

Imports: `SiteHeader`, `PageFooter`, `SmoothAnchors` from `@/components/v2/…`; `ScrollEffects` from `@/components/landing2/ScrollEffects`; `NAV_HOME` from `@/components/v2/nav`.

- The wrapper class **`.tt-v2page`** is what makes everything Figtree. Without it the shared stylesheet falls back to a serif and a mono font.
- Section content goes inside `<div className="wrap">` (centred container, `--tt-container-lg`, side padding `--tt-space-6`).
- Section headings: `<div className="head" data-reveal><h2>…</h2></div>`.
- If the page needs its own header nav, add a list in `components/v2/nav.ts` (header and footer both read it, so they cannot drift).
- Reference sections to copy from: `Testimonials.tsx` (simple card section on a gradient), `UseCases.tsx`, `Team.tsx`, `WorldMap.tsx`, `GlassTwin.tsx` (pinned, scroll-driven).

## 3. Styling rules

1. **Scope every new rule under `.tt-v2page`** (or a page-specific class inside it). Never write bare global selectors. Page CSS goes in its own file next to the route; only truly shared pieces go in `app/v2/home.css`.
2. **Tokens, not hex.** Colours, spacing, radii come from `styles/tokens.css` (`--tt-primary`, `--tt-canvas`, `--tt-night`, `--tt-on-night`, `--tt-space-*`, `--tt-radius-pill`, `--tt-container-lg`…). Primary orange is `#FF5A00`. Do not invent a new colour, radius or spacing value; if one is missing, add it to `tokens.css`, not inline.
3. **Figtree only.** No second font family, ever. Use weight and size for hierarchy. The hero's lead-in lines are italic (the italic file is loaded).
4. **Never hand-edit** `design-system/*.md` (if present); edit the token file and regenerate. Check `design-system/DECISIONS.md` before "fixing" something that looks off: some contrast choices are recorded decisions (white on primary orange, cool neutrals).
5. Light section ground is `#f7f7f7` / `var(--tt-canvas)`; the dark hero ground is near-black (`--tt-night`).
6. Radii: cards 26–28px, buttons/pills fully round. Keep the same numbers as neighbouring sections.

### Backgrounds we use (pick from these, do not add new kinds)

- **Soft orange + blue wash** (Testimonials `.ts-fbg`): stacked `radial-gradient`s `#f6c4a3`, `#bccdf7`, `#f9e1c8` over `#efe7dd`.
- **Square grid**: two `linear-gradient`s on a `::after`, 48px cells, 1px lines. Light surfaces: `rgb(23 24 28 / 0.07)`. Dark hero: `rgb(198 198 198 / 0.3)`, masked to two opposite corners with a radial `mask-image` so it fades out. See `.tt-v2page .gt-gls::after` and `.hero-v3-glass::after` in `app/v2/home.css`.
- **Glass** (`components/v2/ribbedGlass.ts`, WebGL2): `createGlass({ hue, hue2, dark, blur, rib, seed, still, across })`. `blur: () => 1` gives the smooth wash with **no ribs**, which is what both the hero and "What's a twin?" use. Use `HeroGlass.tsx` and `GlassTwin.tsx` as the pattern.
- **Backdrop-filter glass** for floating pieces (header capsule, play button).

## 4. Components to reuse (do not rebuild)

| Need | Use |
|---|---|
| Primary call to action | `SpecularButton` (anchor when given `href`; spectrum edge light) or `CtaLink` (`sm` 32px header, `md` 40px in-page, `xl` 54px hero) |
| Page header (floating glass capsule on scroll) | `SiteHeader` |
| Footer with CTA band | `PageFooter` (+ `Vision`, `Doubts`, `EarlyAccessSteps` for the early-access band) |
| Section enter animation | `data-reveal` attributes (below), not a wrapper component |
| "Only when scrolled into view" logic | `useInView` |
| Pins, map, digest overlay | `WorldMap`, `MonthlyDigest` + `DigestNav` |

### Motion: `ScrollEffects` attributes

`data-reveal` (fade + rise on enter), `data-reveal-delay="100"` (ms, to stagger siblings), `data-reveal-y="30"` (px rise), `data-parallax="0.3"` (speed multiplier). Mount `<ScrollEffects />` once per page. Respect `prefers-reduced-motion` (already handled there; do the same in any custom animation).

## 5. Traps we have already hit (read before shipping)

- **Body is zoomed** (`zoom: 1.1`). Screen px and layout px differ. For anything sized to the viewport use container units (`container-type: size` + `cqh`) or measure in JS, not `dvh`.
- **Safari / iOS**: an SVG `url()` filter inside `backdrop-filter` drops the whole blur. Use plain `blur()` for everyone and add the lens/refraction effect only on Chromium (`data-lens`).
- **iOS flicker**: large stacked blurred layers flicker when scrolling. Prefer gradient backgrounds over blurred glow `div`s.
- **Per-frame positioning** (a fixed element that morphs with scroll, like the hero video) must run in a `requestAnimationFrame` loop while scrolling; positioning on the scroll event alone steps on phones.
- **Anchors**: `SmoothAnchors` handles `#hash` links; give every section an `id` that matches its nav item.
- **Server vs client**: keep sections as Server Components. Put non-component values (like `NAV_*`) in plain modules, not in a `"use client"` file.
- Phone breakpoint is **≤860px**; check 375px wide for every section (no horizontal scroll, 16px side gutter).
- Small copy: sentences are short; stat lines are concise. No "supercharge / unlock / seamless".

## 6. Process for every change

1. Work on a branch; keep `/` untouched. Draft pages get `robots: { index: false, follow: false }` until approved.
2. Run the dev server (`bun run dev`, port from the terminal output) and look at the page at desktop **and** phone width, then scroll the whole page. Check the console for errors (a PostHog "no token" warning locally is expected).
3. `bun run lint` and `bun run build` must pass.
4. Commit in small steps with a plain message (`v2: …`). **Never commit** `.agents/`, `skills-lock.json`, or `.claude/settings*`. Only this skill folder under `.claude/skills/webdesign-pattern/` is meant to be committed.
5. Push and deploy only when asked. Deploy: `vercel deploy --prod --yes` (project `trainertwin-dec26`, live at `https://trainertwin-dec26.vercel.app`). Run commit, push and deploy as separate commands and confirm each result before saying it is live.

## 7. Where things are

```
app/v2/            layout.tsx · page.tsx · fonts.ts · home.css  (the reference page)
app/TrainerTwin_home_v3/   shared v3 stylesheet + font variables (imported first)
components/v2/     all homepage sections and widgets
components/landing2/ScrollEffects.tsx, shared footer types
styles/tokens.css  design tokens (source of truth)
public/v2/         images (coaches/, digest/)
```
