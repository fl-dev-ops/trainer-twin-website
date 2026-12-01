"use client";

import { MinimalVideoPlayer, ThemeProvider } from "@primer/react-brand/esm";
import { useEffect, useRef } from "react";

export function HeroVideo({ digestOpen }: { digestOpen: boolean }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (digestOpen) video.current?.pause();
  }, [digestOpen]);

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
      />
    </ThemeProvider>
  );
}
