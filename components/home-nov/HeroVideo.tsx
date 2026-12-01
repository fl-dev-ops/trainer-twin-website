"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { VIDEO_ID } from "./heroVideoId";

type Player = {
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  playVideo(): void;
  pauseVideo(): void;
  destroy(): void;
};
type YouTubeAPI = {
  Player: new (
    el: HTMLElement,
    options: {
      host: string;
      videoId: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady: () => void;
        onStateChange: (event: { data: number }) => void;
        onError: () => void;
      };
    },
  ) => Player;
};
declare global {
  interface Window {
    YT?: YouTubeAPI;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const ENDED = 0;
const PLAYING = 1;
const BUFFERING = 3;

let api: Promise<YouTubeAPI> | undefined;
function loadAPI() {
  api ??= new Promise<YouTubeAPI>((resolve, reject) => {
    if (window.YT?.Player) return resolve(window.YT);
    window.onYouTubeIframeAPIReady = () => resolve(window.YT!);
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = () => {
      api = undefined;
      script.remove();
      reject(new Error("YouTube didn't load"));
    };
    document.head.append(script);
  });
  return api;
}

/**
 * Starts muted on its own. Clicking anywhere on it turns the sound on or off, and never pauses it.
 * The one exception: if the video isn't playing (it ended, or reduced motion kept it from starting),
 * a click plays it with sound. It pauses while off screen, in a hidden tab or under the digest.
 */
export function HeroVideo({ digestOpen }: { digestOpen: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);
  const update = useRef<() => void>(() => {});
  const covered = useRef(digestOpen);
  const wanted = useRef(false); // should be playing whenever it can be seen
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    covered.current = digestOpen;
    update.current();
  }, [digestOpen]);

  useEffect(() => {
    const el = box.current;
    const holder = slot.current;
    if (!el || !holder) return;
    let visible = false;
    let requested = false;
    let disposed = false;
    let created: Player | undefined;
    wanted.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    update.current = () => {
      const p = player.current;
      if (!p) return;
      if (wanted.current && visible && !document.hidden && !covered.current) p.playVideo();
      else p.pauseVideo();
    };

    const load = async () => {
      try {
        const YT = await loadAPI();
        if (disposed) return;
        const target = document.createElement("div");
        holder.append(target); // YouTube replaces this with its iframe
        created = new YT.Player(target, {
          host: "https://www.youtube-nocookie.com",
          videoId: VIDEO_ID,
          playerVars: { autoplay: 0, controls: 0, disablekb: 1, fs: 0, playsinline: 1, rel: 0, origin: window.location.origin },
          events: {
            onReady: () => {
              if (disposed || !created) return;
              const frame = holder.querySelector("iframe");
              frame?.setAttribute("tabindex", "-1");
              frame?.setAttribute("title", "How TrainerTwin works");
              created.mute();
              player.current = created;
              update.current();
            },
            onStateChange: ({ data }) => {
              if (disposed) return;
              if (data === ENDED) wanted.current = false;
              if (data === BUFFERING) return;
              setPlaying(data === PLAYING);
              // It may only have started after it was scrolled away or covered.
              if (data === PLAYING && (!visible || covered.current)) update.current();
            },
            onError: () => {
              player.current = null;
              setPlaying(false);
            },
          },
        });
      } catch {
        // The poster stays, and a click opens the video on YouTube.
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
      if (entry.isIntersecting && !requested) {
        requested = true;
        void load();
      }
      update.current();
    }, { threshold: [0, 0.25] });
    observer.observe(el);
    const onVisibility = () => update.current();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      update.current = () => {};
      player.current = null;
      created?.destroy?.();
      holder.replaceChildren();
    };
  }, []);

  const toggleSound = () => {
    const p = player.current;
    if (!p) {
      window.open(`https://youtu.be/${VIDEO_ID}`, "_blank", "noopener");
      return;
    }
    const soundOn = !playing || muted;
    if (soundOn) p.unMute();
    else p.mute();
    setMuted(!soundOn);
    if (!playing) {
      wanted.current = true;
      p.playVideo();
    }
  };

  const label = !playing ? "Play with sound" : muted ? "Turn sound on" : "Turn sound off";
  const Icon = playing && !muted ? Volume2 : VolumeX;

  return (
    <div ref={box} className="hero-video" data-playing={playing}>
      <div ref={slot} className="hero-frame" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-poster" src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`} alt="" />
      <button type="button" className="hero-sound" aria-label={label} onClick={toggleSound}>
        <span className="hero-sound-icon" aria-hidden="true">
          <Icon size={18} strokeWidth={2} />
        </span>
      </button>
    </div>
  );
}
