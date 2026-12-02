"use client";

import { useEffect } from "react";

/**
 * Clicking a link that points at a section of this page (the header menu, the
 * "Build my free demo" buttons, the footer menu) scrolls there with an eased
 * glide instead of jumping. The length follows the distance, so a short hop is
 * quick and a long way down still settles inside about a second. The target is
 * measured again on every frame, so a section that moves while the page is
 * scrolling (a pinned one, an image loading in) is still where it lands.
 * Wheel, touch, a key press or a tap stops it so the page never fights the
 * reader. With reduced motion on, it jumps as before.
 */
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function SmoothAnchors() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const glide = (target: Element, hash: string) => {
      stop();
      const from = window.scrollY;
      const to0 = from + target.getBoundingClientRect().top;
      const distance = Math.abs(to0 - from);
      if (distance < 2) return;
      const duration = Math.min(1100, 420 + distance * 0.28);
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        /* The destination is read fresh each frame. */
        const to = window.scrollY + target.getBoundingClientRect().top;
        const dest = p < 1 ? from + (to - from) * ease(p) : to;
        /* "instant": each frame is its own step, so a page-wide smooth scroll
           must not turn it into a glide of its own. */
        window.scrollTo({ top: dest, behavior: "instant" });
        if (p < 1) frame = requestAnimationFrame(step);
        else frame = 0;
      };
      frame = requestAnimationFrame(step);
      history.pushState(null, "", hash);
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (href.length < 2 || href[0] !== "#") return;
      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (!target) return;
      event.preventDefault();
      glide(target, href);
    };

    document.addEventListener("click", onClick);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    return () => {
      stop();
      document.removeEventListener("click", onClick);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);

  return null;
}
