"use client";

import { Play, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LogoSymbol } from "@/components/Logo";

/** The TrainerTwin video on YouTube. Change this one line to swap it. */
const VIDEO_ID = "QMwjNj_gf3M";

const clamp = (x: number) => Math.max(0, Math.min(1, x));
/* Smootherstep: eases in and out more gently than smoothstep, so the card sets
   off and settles without a visible start or stop. */
const ease = (x: number) => {
  const t = clamp(x);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

/**
 * The hero's video. A silent 20-second loop plays on its own with a play button
 * in the middle. As the page scrolls past the hero the card shrinks and glides
 * to the bottom-right corner, where it stays as a small widget for the rest of
 * the page. Pressing play, up in the hero or on the small widget, opens the
 * full video in a popup, with sound.
 *
 * The card is drawn once, fixed to the screen. Where it sits and how big it is
 * come from where its slot in the hero is, and how far that slot has scrolled
 * away, so the move follows the scroll exactly and reverses when you scroll back.
 */
export function HeroVideo() {
  const slot = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const widget = useRef<HTMLDivElement>(null);
  const widgetClip = useRef<HTMLVideoElement>(null);
  const clip = useRef<HTMLVideoElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [root, setRoot] = useState<Element | null>(null);
  const [open, setOpen] = useState(false);
  /* The widget in the corner can be closed; it stays closed until the page reloads. */
  const [dismissed, setDismissed] = useState(false);
  /* Read from the scroll loop, which must not re-subscribe when it changes. */
  const dismissedRef = useRef(false);
  const docked = useRef(false);

  /* The card and popup are rendered inside the page's own wrapper, so the page's
     styles reach them, but outside the hero, so the hero's clipping does not. */
  useEffect(() => {
    setRoot(document.querySelector(".tt-v2page"));
  }, []);

  /* Follow the scroll: sit on the slot, then fly to the corner. */
  useEffect(() => {
    const el = card.current;
    const sl = slot.current;
    if (!root || !el || !sl) return;
    let frame = 0;
    /* The page's zoom, read once (and again on resize), not on every frame. */
    let z = parseFloat(getComputedStyle(document.body).zoom) || 1;
    type Mode = "page" | "flying" | "docked";
    let mode: Mode = "flying";
    /* The page-space origin of the boxes while they are part of the page. */
    let originAt: { x: number; y: number } | null = null;

    const place = () => {
      /* Layout px are zoomed px (the site zooms <body>); rects are screen px. */
      const r = sl.getBoundingClientRect();
      const w0 = r.width / z;
      const h0 = r.height / z;
      if (!w0) return;
      const x0 = r.left / z;
      const y0 = r.top / z;
      const vw = window.innerWidth / z;
      const vh = window.innerHeight / z;

      /* Where it ends up: the portrait widget in the bottom-right corner. */
      const narrow = vw < 640;
      const w1 = narrow ? 148 : 190;
      const h1 = w1 / 0.7;
      const x1 = vw - w1 - (narrow ? 12 : 24);
      const y1 = vh - h1 - (narrow ? 12 : 24);

      /* It starts easing away while the video is still fully on screen and is
         in the corner by the time it has gone past the header. A long, gentle
         run, so the move reads as one movement rather than a jump. */
      const q = clamp((240 - y0) / (h0 * 0.9));
      const e = ease(q);

      /* One box: its position, width, height and corners all move together, so
         the wide video itself becomes the portrait widget. */
      const x = x0 + (x1 - x0) * e;
      const y = y0 + (y1 - y0) * e;
      const w = w0 + (w1 - w0) * e;
      const h = h0 + (h1 - h0) * e;
      const radius = 16 + ((narrow ? 18 : 24) - 16) * e;
      const boxes = [el, widget.current];

      /* Three ways of holding the box, so the browser, not this script, does
         the moving whenever it can. On an iPhone the page scrolls on its own
         thread and a script always lags it by a frame or more; a box placed by
         script then wobbles against the page, which is the flicker.
           page   — still on its slot: the box is part of the page (absolute),
                    so it scrolls with it exactly, whatever the script is doing.
           flying — mid-move: fixed and placed every frame (the move has to
                    follow the scroll, so it cannot be left to the browser).
           docked — in the corner: fixed and anchored by CSS bottom/right, so
                    iOS's collapsing address bar cannot nudge it. */
      /* Back at the top of the page: the widget comes back for the next scroll
         down, even if it was closed. */
      if (q <= 0 && dismissedRef.current) {
        dismissedRef.current = false;
        setDismissed(false);
      }

      const next: Mode = q <= 0 ? "page" : q >= 1 ? "docked" : "flying";
      if (next !== mode) {
        mode = next;
        for (const box of boxes) {
          if (!box) continue;
          box.style.position = next === "page" ? "absolute" : "";
          if (next === "docked") {
            box.style.left = "auto";
            box.style.top = "auto";
            box.style.right = `${narrow ? 12 : 24}px`;
            box.style.bottom = `${narrow ? 12 : 24}px`;
          } else {
            box.style.left = "";
            box.style.top = "";
            box.style.right = "";
            box.style.bottom = "";
          }
        }
        originAt = null;
      }

      let transform: string;
      if (mode === "docked") {
        transform = "none";
      } else if (mode === "page") {
        /* Where the box would sit with no transform, in page coordinates. */
        if (!originAt) {
          el.style.transform = "none";
          const o = el.getBoundingClientRect();
          originAt = { x: o.left + window.scrollX, y: o.top + window.scrollY };
        }
        const px = (r.left + window.scrollX - originAt.x) / z;
        const py = (r.top + window.scrollY - originAt.y) / z;
        transform = `translate3d(${px}px, ${py}px, 0)`;
      } else {
        transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      for (const box of boxes) {
        if (!box) continue;
        box.style.width = `${w}px`;
        box.style.height = `${h}px`;
        if (box.style.transform !== transform) box.style.transform = transform;
        box.style.borderRadius = `${radius}px`;
      }
      el.dataset.docked = e > 0.98 ? "true" : "false";
      docked.current = e > 0.6;
      /* The picture inside changes in two steps that never overlap: the wide
         video fades out to the card's plain cream, then the portrait video
         fades in from it. Showing both at once is what made two faces appear
         on top of each other. */
      /* Straight-line fades that meet back to back: soft ease curves left both
         videos nearly invisible for a long stretch, which read as an empty box. */
      const out = 1 - clamp((e - 0.3) / 0.1);
      const into = clamp((e - 0.4) / 0.1);
      if (clip.current) clip.current.style.opacity = String(out);
      if (trigger.current) {
        trigger.current.style.opacity = String(out);
        trigger.current.style.pointerEvents = out > 0.5 ? "" : "none";
      }
      const wd = widget.current;
      el.style.opacity = into >= 1 ? "0" : "1";
      el.style.pointerEvents = out > 0.5 ? "" : "none";
      if (wd) {
        wd.style.opacity = String(into);
        wd.style.pointerEvents = into > 0.6 ? "auto" : "none";
        wd.dataset.on = into > 0.6 ? "true" : "false";
      }
    };
    /* While the page is moving, the card is placed on every screen frame, not
       only when a scroll event arrives. On a phone the scroll events come in
       bursts during a flick, so placing it only on those made the card sit still
       for a few frames and then jump, out of step with the page. */
    let lastScroll = 0;
    const tick = (now: number) => {
      frame = 0;
      place();
      if (now - lastScroll < 250) frame = requestAnimationFrame(tick);
    };
    const kick = () => {
      lastScroll = performance.now();
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onResize = () => {
      z = parseFloat(getComputedStyle(document.body).zoom) || 1;
      originAt = null;
      kick();
    };

    place();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize);
    const observer = new ResizeObserver(kick);
    observer.observe(sl);
    void document.fonts?.ready.then(kick);
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [root]);

  /* The loop plays on its own, silent, and rests while the tab is hidden or the
     popup is open. */
  useEffect(() => {
    const video = clip.current;
    if (!root || !video) return;
    video.muted = true; // React does not always write the attribute, and autoplay needs it
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wv = widgetClip.current;
    wv && (wv.muted = true);
    const sync = () => {
      if (!document.hidden && !open) {
        void video.play().catch(() => {});
        if (dismissed) wv?.pause();
        else void wv?.play().catch(() => {});
      } else {
        video.pause();
        wv?.pause();
      }
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [root, open, dismissed]);

  /* The play button is liquid glass: its backdrop bends at the rim like a lens.
     The bend is a displacement map drawn once here: neutral grey in the middle,
     pushing inward more and more towards the edge. */
  const lens = useRef<SVGFEImageElement>(null);
  useEffect(() => {
    const el = lens.current;
    if (!root || !el) return;
    /* The lens filter works in Chrome and Edge only; everything on iOS, and
       Safari, uses the plain blur. */
    const ua = navigator.userAgent;
    const chromium =
      /Chrome|Chromium|Edg\//.test(ua) &&
      !/iPhone|iPad|iPod|CriOS|EdgiOS/.test(ua);
    card.current?.setAttribute("data-lens", chromium ? "true" : "false");
    const n = 128;
    const c = document.createElement("canvas");
    c.width = c.height = n;
    const g = c.getContext("2d");
    if (!g) return;
    const img = g.createImageData(n, n);
    const r0 = n / 2;
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const dx = (x + 0.5 - r0) / r0;
        const dy = (y + 0.5 - r0) / r0;
        const d = Math.hypot(dx, dy);
        const k = d >= 1 ? 0 : Math.pow(d, 5); // nothing in the middle, most at the rim
        const i = (y * n + x) * 4;
        img.data[i] = 128 - 127 * (d ? dx / d : 0) * k;
        img.data[i + 1] = 128 - 127 * (d ? dy / d : 0) * k;
        img.data[i + 2] = 128;
        img.data[i + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    el.setAttribute("href", c.toDataURL());
  }, [root]);

  const close = useCallback(() => {
    setOpen(false);
    trigger.current?.focus();
  }, []);

  return (
    <>
      {/* Holds the card's place in the hero. */}
      <div ref={slot} className="hero-video-slot" aria-hidden="true" />

      {root
        ? createPortal(
            <>
              <div
                ref={card}
                className="hero-video"
                data-docked="false"
                style={{ opacity: 0 }}
              >
                <svg
                  className="hero-lens"
                  width="0"
                  height="0"
                  aria-hidden="true"
                  focusable="false"
                >
                  <filter
                    id="tt-liquid"
                    x="0"
                    y="0"
                    width="1"
                    height="1"
                    filterUnits="objectBoundingBox"
                    primitiveUnits="objectBoundingBox"
                    colorInterpolationFilters="sRGB"
                  >
                    <feImage
                      ref={lens}
                      x="0"
                      y="0"
                      width="1"
                      height="1"
                      preserveAspectRatio="none"
                      result="map"
                    />
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="map"
                      scale="0.3"
                      xChannelSelector="R"
                      yChannelSelector="G"
                    />
                  </filter>
                </svg>
                <>
                  <video
                    ref={clip}
                    className="hero-clip"
                    src="/v2/hero-preview.mp4"
                    poster="/v2/hero-preview-poster.jpg"
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-hidden="true"
                  />
                  <button
                    ref={trigger}
                    type="button"
                    className="hero-play"
                    aria-label="Play the video with sound"
                    aria-haspopup="dialog"
                    onClick={() => setOpen(true)}
                  >
                    <span className="hero-play-icon" aria-hidden="true">
                      <Play size={30} strokeWidth={0} fill="currentColor" />
                    </span>
                  </button>
                </>
              </div>
              {/* The small widget the video becomes: a portrait loop with a play
                  pill in the middle and the logo under a shade at the bottom. */}
              {/* Closing only hides it (it stays mounted so it keeps its place and
                  comes straight back on the next trip down the page). */}
              <div
                ref={widget}
                className="hero-widget"
                data-on="false"
                data-dismissed={dismissed ? "true" : "false"}
                style={{ opacity: 0 }}
              >
                <video
                  ref={widgetClip}
                  className="hero-widget-clip"
                  src="/v2/widget-demo.mp4?v=18s"
                  poster="/v2/widget-demo-poster.jpg"
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                />
                <span className="hero-widget-shade" aria-hidden="true" />
                <button
                  type="button"
                  className="hero-widget-play"
                  aria-haspopup="dialog"
                  onClick={() => setOpen(true)}
                >
                  <Play
                    size={14}
                    strokeWidth={0}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                  Watch 2min demo
                </button>
                <button
                  type="button"
                  className="hero-widget-close"
                  aria-label="Close the video widget"
                  onClick={() => {
                    dismissedRef.current = true;
                    setDismissed(true);
                  }}
                >
                  <X size={14} strokeWidth={2.4} aria-hidden="true" />
                </button>
                <span className="hero-widget-logo" aria-hidden="true">
                  <LogoSymbol size={22} />
                </span>
              </div>
              {open ? <VideoPopup onClose={close} /> : null}
            </>,
            root,
          )
        : null}
    </>
  );
}

/** The full video, in a popup over the page. Esc, the close button or a click
    outside the video closes it. */
function VideoPopup({ onClose }: { onClose: () => void }) {
  const [shown, setShown] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    closeBtn.current?.focus();
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      html.style.overflow = before;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className={"hv-pop" + (shown ? " is-in" : "")}
      role="dialog"
      aria-modal="true"
      aria-label="How TrainerTwin works"
    >
      <button
        type="button"
        className="hv-scrim"
        aria-label="Close the video"
        tabIndex={-1}
        onClick={onClose}
      />
      <div className="hv-panel">
        <div className="hv-frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
            title="How TrainerTwin works"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      </div>
      <button
        ref={closeBtn}
        type="button"
        className="hv-close"
        aria-label="Close the video"
        onClick={onClose}
      >
        <X size={20} strokeWidth={2.2} />
      </button>
    </div>
  );
}
