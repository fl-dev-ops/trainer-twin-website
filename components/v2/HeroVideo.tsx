"use client";

import { Play, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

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
 * the page. Pressing play up in the hero plays the video in place, with sound;
 * pressing play on the small widget opens the full video in a popup.
 *
 * The card is drawn once, fixed to the screen. Where it sits and how big it is
 * come from where its slot in the hero is, and how far that slot has scrolled
 * away, so the move follows the scroll exactly and reverses when you scroll back.
 */
export function HeroVideo() {
  const slot = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLVideoElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [root, setRoot] = useState<Element | null>(null);
  const [open, setOpen] = useState(false);
  /* The video is playing inside the card itself (started from the hero). */
  const [playing, setPlaying] = useState(false);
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

    const place = () => {
      frame = 0;
      /* Layout px are zoomed px (the site zooms <body>); rects are screen px. */
      const z = parseFloat(getComputedStyle(document.body).zoom) || 1;
      const r = sl.getBoundingClientRect();
      const w0 = r.width / z;
      const h0 = r.height / z;
      if (!w0) return;
      const x0 = r.left / z;
      const y0 = r.top / z;
      const vw = window.innerWidth / z;
      const vh = window.innerHeight / z;

      const narrow = vw < 640;
      const w1 = narrow ? Math.min(180, vw * 0.5) : Math.min(300, Math.max(240, vw * 0.22));
      const h1 = (w1 * 9) / 16;
      const x1 = vw - w1 - (narrow ? 12 : 24);
      const y1 = vh - h1 - (narrow ? 12 : 24);

      /* It starts easing away while the video is still fully on screen and is
         in the corner by the time it has gone past the header. A long, gentle
         run, so the move reads as one movement rather than a jump. */
      const q = clamp((240 - y0) / (h0 * 1.25));
      const e = ease(q);

      const s = 1 + (w1 / w0 - 1) * e;
      const x = x0 + (x1 - x0) * e;
      const y = y0 + (y1 - y0) * e;

      el.style.width = `${w0}px`;
      el.style.height = `${h0}px`;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
      el.dataset.docked = e > 0.98 ? "true" : "false";
      docked.current = e > 0.6;
      el.style.opacity = "1";
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };

    place();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    const observer = new ResizeObserver(kick);
    observer.observe(sl);
    void document.fonts?.ready.then(kick);
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [root]);

  /* The loop plays on its own, silent, and rests while the tab is hidden or the
     popup is open. */
  useEffect(() => {
    const video = clip.current;
    if (!root || !video || playing) return;
    video.muted = true; // React does not always write the attribute, and autoplay needs it
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sync = () => {
      if (!document.hidden && !open) void video.play().catch(() => {});
      else video.pause();
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [root, open, playing]);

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
              <div ref={card} className="hero-video" data-docked="false" style={{ opacity: 0 }}>
                {playing ? (
                  /* Played in place: the full video takes over the card. */
                  <div className="hero-frame">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
                      title="How TrainerTwin works"
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                    />
                  </div>
                ) : (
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
                      aria-haspopup={docked.current ? "dialog" : undefined}
                      onClick={() => {
                        /* Up in the hero it plays right there; from the small
                           widget it opens in a popup. */
                        if (docked.current) setOpen(true);
                        else setPlaying(true);
                      }}
                    >
                      <span className="hero-play-icon" aria-hidden="true">
                        <Play size={30} strokeWidth={0} fill="currentColor" />
                      </span>
                    </button>
                  </>
                )}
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
    <div className={"hv-pop" + (shown ? " is-in" : "")} role="dialog" aria-modal="true" aria-label="How TrainerTwin works">
      <button type="button" className="hv-scrim" aria-label="Close the video" tabIndex={-1} onClick={onClose} />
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
      <button ref={closeBtn} type="button" className="hv-close" aria-label="Close the video" onClick={onClose}>
        <X size={20} strokeWidth={2.2} />
      </button>
    </div>
  );
}
