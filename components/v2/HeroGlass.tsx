"use client";

import { useEffect, useRef } from "react";
import { createGlass } from "./ribbedGlass";

/**
 * The hero's ground: the same soft orange-and-blue light as "What's a twin?",
 * turned down to night, with a square grid over it. Orange glows up out of the top-left corner and blue out of the
 * bottom-right; the middle stays the hero's own dark. Masked to those two
 * corners in CSS.
 */
export function HeroGlass() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const glass = createGlass(
      cv,
      {
        hue: () => [0.92, 0.42, 0.24],
        hue2: () => [0.3, 0.45, 0.93],
        dark: true,
        rib: 48,
        /* Fully soft: no ribs, just the orange and blue light. The grid lines
           over it are drawn in CSS. */
        blur: () => 1,
        seed: () => 31,
      },
      reduced,
    );
    glass?.draw();
    return () => glass?.destroy();
  }, []);

  return (
    <div className="hero-v3-glass" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
