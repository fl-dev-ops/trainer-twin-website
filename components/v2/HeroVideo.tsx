"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** The TrainerTwin video on YouTube. Change this one line to swap it. */
const VIDEO_ID = "QMwjNj_gf3M";

/**
 * A silent 20-second loop of the explainer plays on its own, with a play button
 * in the middle. Clicking it swaps the loop for the full YouTube video, which
 * starts at once with sound (the click is what lets the browser allow it).
 * With reduced motion the loop stays on its first frame.
 */
export function HeroVideo() {
  const box = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLVideoElement>(null);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const el = box.current;
    const video = clip.current;
    if (full || !el || !video) return;
    video.muted = true; // React does not always write the attribute, and autoplay needs it
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return;

    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) void video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
      sync();
    }, { threshold: [0, 0.25] });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [full]);

  return (
    <div ref={box} className="hero-video" data-full={full}>
      {full ? (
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
            type="button"
            className="hero-play"
            aria-label="Play the video with sound"
            onClick={() => setFull(true)}
          >
            <span className="hero-play-icon" aria-hidden="true">
              <Play size={30} strokeWidth={0} fill="currentColor" />
            </span>
          </button>
        </>
      )}
    </div>
  );
}
