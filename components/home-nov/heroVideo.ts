const OVERVIEW_EMBED = "https://www.youtube-nocookie.com/embed/b8cVHnndFcc";

export function createOverviewFrame(params: Record<string, string>) {
  const frame = document.createElement("iframe");
  frame.src = `${OVERVIEW_EMBED}?${new URLSearchParams({ playsinline: "1", rel: "0", ...params })}`;
  frame.title = "TrainerTwin overview";
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  return frame;
}

type YouTubePlayer = {
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  getCurrentTime(): number;
  playVideo(): void;
  pauseVideo(): void;
  destroy(): void;
};

type YouTubeAPI = {
  Player: new (frame: HTMLIFrameElement, options: {
    events: {
      onReady: () => void;
      onStateChange: (event: { target: YouTubePlayer; data: number }) => void;
      onError: () => void;
    };
  }) => YouTubePlayer;
};

declare global {
  interface Window {
    YT?: YouTubeAPI;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let youtubeAPI: Promise<YouTubeAPI | null> | undefined;

function loadYouTubeAPI() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  youtubeAPI ??= new Promise((resolve) => {
    const script = document.createElement("script");
    const onReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      window.onYouTubeIframeAPIReady = onReady;
      resolve(window.YT ?? null);
      onReady?.();
    };
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      window.onYouTubeIframeAPIReady = onReady;
      script.remove();
      youtubeAPI = undefined;
      resolve(null);
    };
    document.head.append(script);
  });
  return youtubeAPI;
}

const YOUTUBE_PLAYING = 1;
const YOUTUBE_BUFFERING = 3;

export function mountHeroAutoplay(
  root: HTMLElement,
  slot: HTMLElement,
  screen: HTMLElement,
  openFullPlayer: (trigger: HTMLElement, start: number) => void,
) {
  const play = root.querySelector<HTMLButtonElement>("#hero-video-play");
  const sound = root.querySelector<HTMLButtonElement>("#hero-video-sound");
  const full = root.querySelector<HTMLButtonElement>("#hero-video-full");
  if (!play || !sound || !full) return;

  let player: YouTubePlayer | undefined;
  let frame: HTMLIFrameElement | undefined;
  let ready = false;
  let started = false;
  let playing = false;
  let muted = true;
  let visible = false;
  let requested = false;
  let disposed = false;

  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  play.addEventListener("click", () => {
    if (playing) player?.pauseVideo();
    else player?.playVideo();
  }, options);
  sound.addEventListener("click", () => {
    if (!player) return;
    muted = !muted;
    if (muted) player.mute();
    else player.unMute();
    sound.textContent = muted ? "Unmute" : "Mute";
  }, options);
  full.addEventListener("click", () => {
    openFullPlayer(full, Math.floor(player?.getCurrentTime() ?? 0));
  }, options);

  function update() {
    const canPlay = visible && !document.hidden && !root.inert &&
      !root.classList.contains("popping") && !screen.classList.contains("pinned");
    if (!canPlay) {
      if (ready && started) player?.pauseVideo();
      return;
    }
    if (ready && !started && player) {
      started = true;
      player.mute();
      player.playVideo();
    }
  }

  function removePlayer() {
    ready = false;
    player?.destroy();
    frame?.remove();
    player = undefined;
    frame = undefined;
    screen.classList.remove("has-inline-player");
  }

  const observer = new IntersectionObserver(([entry]) => {
    // YouTube requires more than half of the player to be visible before autoplay.
    visible = entry.intersectionRatio >= 0.51;
    if (visible && !requested) {
      requested = true;
      void loadYouTubeAPI().then((api) => {
        if (!api || disposed) return;
        frame = createOverviewFrame({ controls: "0", disablekb: "1", enablejsapi: "1", origin: window.location.origin });
        frame.className = "hero-video";
        frame.hidden = true;
        screen.prepend(frame);
        player = new api.Player(frame, {
          events: {
            onReady: () => {
              if (disposed || !frame) return;
              ready = true;
              screen.classList.add("has-inline-player");
              frame.hidden = false;
              update();
            },
            onStateChange: ({ target, data }) => {
              if (disposed) return;
              playing = data === YOUTUBE_PLAYING || data === YOUTUBE_BUFFERING;
              play.textContent = playing ? "Pause" : "Play";
              muted = target.isMuted();
              sound.textContent = muted ? "Unmute" : "Mute";
              if (playing) update();
            },
            onError: removePlayer,
          },
        });
      });
    }
    update();
  }, { threshold: 0.51 });
  observer.observe(slot);

  const overlays = new MutationObserver(update);
  overlays.observe(root, { attributes: true, attributeFilter: ["inert", "class"] });
  overlays.observe(screen, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("visibilitychange", update);

  return () => {
    disposed = true;
    listeners.abort();
    observer.disconnect();
    overlays.disconnect();
    document.removeEventListener("visibilitychange", update);
    removePlayer();
  };
}
