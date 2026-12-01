"use client";

import { MinimalVideoPlayer, ThemeProvider } from "@primer/react-brand/esm";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Starts muted on its own. Clicking anywhere on it turns the sound on or off, and never pauses it.
 * The one exception: if the video isn't playing (it ended, or reduced motion kept it from starting),
 * a click plays it with sound. Primer's own play/pause button is hidden in home-nov.css.
 */
export function HeroVideo({ digestOpen }: { digestOpen: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (digestOpen) video.current?.pause();
  }, [digestOpen]);

  // Primer doesn't expose volume changes, so follow the element itself.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const sync = () => setMuted(el.muted);
    el.addEventListener("volumechange", sync);
    return () => el.removeEventListener("volumechange", sync);
  }, []);

  const toggleSound = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) {
      el.muted = false;
      void el.play().catch(() => {});
    } else {
      el.muted = !el.muted;
    }
  };

  const label = !playing ? "Play with sound" : muted ? "Turn sound on" : "Turn sound off";
  const Icon = playing && !muted ? Volume2 : VolumeX;

  return (
    <ThemeProvider colorMode="dark" className="hero-video">
      <MinimalVideoPlayer
        ref={video}
        title="How TrainerTwin works"
        src="/home-nov/trainertwin-video.mp4"
        poster="/home-nov/trainertwin-video-poster.jpg"
        autoPlay={!digestOpen}
        loop={false}
        preload="none"
        width={1280}
        height={720}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <button type="button" className="hero-sound" aria-label={label} onClick={toggleSound}>
        <span className="hero-sound-icon" aria-hidden="true">
          <Icon size={18} strokeWidth={2} />
        </span>
      </button>
    </ThemeProvider>
  );
}
