"use client";

import { useEffect, useRef } from "react";

/**
 * The coaching pyramid: six stacked tiers of points, the same figure the
 * product draws for a coach's "training DNA". Plain Canvas 2D, no library.
 *
 *   hero       points fly in from four source clusters and settle into the
 *              pyramid, then it turns slowly and leans toward the pointer.
 *   build      the same assembly, replayed each time the step is reached.
 *   calibrate  corrections pulse across the tiers and recolour them.
 *   deploy     threads run from the apex out to where the twin is used.
 *
 * Reduced motion draws the finished state once, still. The loop stops while
 * the canvas is off screen or the tab is hidden.
 */

export type PyramidMode = "hero" | "build" | "calibrate" | "deploy";

type Props = {
  mode: PyramidMode;
  theme: "light" | "dark";
  /** Where the pyramid's centre sits, as a fraction of the canvas. */
  focus?: { x: number; y: number };
  /** Labels for the four source clusters (hero and build). */
  sources?: readonly string[];
  /** Labels for the deploy threads. */
  outlets?: readonly string[];
  className?: string;
  label: string;
};

const TIERS = 6;
const N = 5200;

type P = {
  x: number; y: number; z: number; // home position on the pyramid (unit space)
  tier: number;
  cluster: number;
  sx: number; sy: number; // start position in canvas space (set per assembly)
  delay: number;
  mix: number; // 0 = knowledge colour, 1 = calibrated colour
  mixTarget: number;
  flash: number; // correction highlight, decays to 0
  seed: number;
};

const PALETTE = {
  light: { base: [226, 128, 20], calibrated: [84, 62, 214], flash: [255, 90, 60], thread: "rgba(34,50,77,", label: "rgba(15,26,43,0.62)" },
  dark: { base: [242, 179, 61], calibrated: [143, 132, 245], flash: [255, 90, 60], thread: "rgba(242,179,61,", label: "rgba(220,226,236,0.7)" },
} as const;

function makePoints(): P[] {
  const pts: P[] = [];
  // Points per tier follow the tier's area, so the base reads denser.
  const radii = Array.from({ length: TIERS }, (_, t) => 1 - t * 0.165);
  const areas = radii.map((r) => r * r);
  const total = areas.reduce((a, b) => a + b, 0);
  const spine = 90;
  const body = N - spine;
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  radii.forEach((r, t) => {
    const count = Math.round((areas[t] / total) * body);
    for (let i = 0; i < count; i++) {
      const a = rnd() * Math.PI * 2;
      const rad = r * (rnd() < 0.3 ? 0.97 + rnd() * 0.03 : Math.sqrt(rnd())); // bias toward the rim
      pts.push({
        x: Math.cos(a) * rad,
        z: Math.sin(a) * rad,
        y: t / (TIERS - 1) + (rnd() - 0.5) * 0.022,
        tier: t,
        cluster: Math.floor(rnd() * 4),
        sx: 0, sy: 0,
        delay: rnd(),
        mix: 0, mixTarget: 0, flash: 0,
        seed: rnd(),
      });
    }
  });
  for (let i = 0; i < spine; i++) {
    const y = i / (spine - 1);
    pts.push({ x: 0, z: 0, y: y * 1.12, tier: Math.min(TIERS - 1, Math.floor(y * TIERS)), cluster: i % 4, sx: 0, sy: 0, delay: rnd(), mix: 0, mixTarget: 0, flash: 0, seed: rnd() });
  }
  return pts;
}

/** How far a tier leans toward the "calibrated" colour once it is calibrated. */
const calibratedMix = (tier: number) => 0.3 + 0.7 * (tier / (TIERS - 1));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function Pyramid({ mode, theme, focus = { x: 0.5, y: 0.55 }, sources = [], outlets = [], className, label }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef(mode);
  const setModeRef = useRef<(m: PyramidMode) => void>(() => {});

  useEffect(() => {
    modeRef.current = mode;
    setModeRef.current(mode);
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pal = PALETTE[theme];
    const pts = makePoints();
    let W = 0, H = 0, dpr = 1;
    let scale = 1, cx = 0, cy = 0, fx = focus.x, fy = focus.y;
    let fontFamily = "sans-serif";

    // Rotation, tilt and the pointer they lean toward.
    let theta = 0.6;
    const phi = 0.38;
    let lean = 0, leanTarget = 0, tiltTarget = 0;

    // Timelines, in ms since the mode was entered.
    let modeStart = performance.now();
    let assembling = false;
    let threads = 0; // 0..1 opacity of deploy threads
    let nextFlash = 0;

    const anchors = () => {
      // Four source clusters around the pyramid, in canvas space.
      // Kept to the pyramid's own side of the canvas, clear of the headline.
      const x0 = cx - scale * 0.78, x1 = Math.min(cx + scale * 0.78, W - scale * 0.3);
      const y0 = Math.max(scale * 0.5, cy - scale * 0.72), y1 = cy + scale * 0.6;
      return [{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x0, y: y1 }, { x: x1, y: y1 }];
    };

    const startAssembly = () => {
      const an = anchors();
      for (const p of pts) {
        const a = an[p.cluster];
        const ang = p.seed * Math.PI * 2;
        const rr = (0.15 + p.delay * 0.85) * scale * 0.28;
        p.sx = a.x + Math.cos(ang) * rr;
        p.sy = a.y + Math.sin(ang) * rr * 0.7;
      }
      assembling = true;
    };

    const setMixTargets = (m: PyramidMode) => {
      for (const p of pts) {
        // Build shows raw knowledge; calibrate starts raw and earns its colour tier by tier.
        p.mixTarget = m === "build" || m === "calibrate" ? 0 : calibratedMix(p.tier);
        if (m === "build" || m === "calibrate") p.mix = 0;
      }
    };

    const enterMode = (m: PyramidMode) => {
      modeStart = performance.now();
      setMixTargets(m);
      if (m === "hero" || m === "build") {
        startAssembly();
      } else {
        assembling = false;
      }
      if (m === "calibrate") nextFlash = 300;
      if (still) {
        assembling = false;
        for (const p of pts) p.mix = m === "build" ? 0 : calibratedMix(p.tier);
        threads = m === "deploy" ? 1 : 0;
        draw(performance.now());
      }
    };
    setModeRef.current = enterMode;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width;
      H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cs = getComputedStyle(canvas);
      // CSS may move the pyramid per breakpoint with --fx / --fy.
      fx = parseFloat(cs.getPropertyValue("--fx")) || focus.x;
      fy = parseFloat(cs.getPropertyValue("--fy")) || focus.y;
      scale = Math.min(W * 0.34, H * 0.38, W * (1 - fx) * 0.92);
      cx = W * fx;
      cy = H * fy;
      fontFamily = cs.fontFamily || "sans-serif";
      if (still) draw(performance.now());
    };

    const project = (p: P, cosT: number, sinT: number, cosP: number, sinP: number) => {
      const xr = p.x * cosT - p.z * sinT;
      const zr = p.x * sinT + p.z * cosT;
      // y up from the base; the base sits below the centre.
      const yUp = (p.y - 0.5) * 1.25;
      const sx = cx + xr * scale;
      const sy = cy - yUp * scale * cosP + zr * scale * sinP * 0.9;
      const depth = zr; // -1 back .. 1 front
      return { sx, sy, depth };
    };

    const rgb = (a: readonly number[], b: readonly number[], t: number) =>
      [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

    function draw(now: number) {
      const m = modeRef.current;
      const t = now - modeStart;
      ctx!.clearRect(0, 0, W, H);

      const cosT = Math.cos(theta + lean), sinT = Math.sin(theta + lean);
      const ph = phi + tiltTarget;
      const cosP = Math.cos(ph), sinP = Math.sin(ph);

      // Assembly progress per point.
      const idle = 450; // points hold in their clusters before they fly
      const fly = 1500;
      const spread = 1100;
      let assembled = true;

      // Source labels fade as their clusters empty.
      if ((m === "hero" || m === "build") && sources.length && (assembling || still)) {
        const an = anchors();
        const fade = still ? 0 : 1 - clamp01((t - idle - 200) / 900);
        if (fade > 0) {
          ctx!.font = `500 13px ${fontFamily}`;
          ctx!.fillStyle = pal.label.replace(/[\d.]+\)$/, `${(0.75 * fade).toFixed(3)})`);
          ctx!.textAlign = "center";
          an.forEach((a, i) => sources[i] && ctx!.fillText(sources[i], a.x, a.y - scale * 0.34));
        }
      }

      for (const p of pts) {
        const home = project(p, cosT, sinT, cosP, sinP);
        let x = home.sx, y = home.sy;
        if (assembling && !still) {
          const k = clamp01((t - idle - p.delay * spread) / fly);
          if (k < 1) assembled = false;
          const e = easeInOut(k);
          // A gentle arc on the way in.
          const lift = Math.sin(e * Math.PI) * scale * 0.12 * (p.seed - 0.5);
          x = p.sx + (home.sx - p.sx) * e;
          y = p.sy + (home.sy - p.sy) * e + lift;
          if (k === 0) {
            x += Math.sin(now / 600 + p.seed * 9) * 2;
            y += Math.cos(now / 700 + p.seed * 7) * 2;
          }
        }
        // Colour eases toward its target; corrections flash in the brand colour.
        if (!still) {
          const rate = m === "calibrate" ? 0.018 : 0.06;
          p.mix += (p.mixTarget - p.mix) * rate;
          p.flash *= 0.94;
        }
        let c = rgb(pal.base, pal.calibrated, p.mix);
        if (p.flash > 0.02) c = rgb(c, pal.flash, p.flash);
        const front = (home.depth + 1) / 2; // 0 back .. 1 front
        const alpha = theme === "light" ? 0.42 + front * 0.55 : 0.4 + front * 0.6;
        const size = (theme === "light" ? 1.3 : 1.4) + front * 1.3 + p.flash * 2.5;
        ctx!.fillStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${alpha.toFixed(3)})`;
        ctx!.fillRect(x - size / 2, y - size / 2, size, size);
      }
      if (assembling && assembled) assembling = false;

      // Calibrate: a correction lands on one tier at a time and recolours it.
      if (m === "calibrate" && !still && t > nextFlash) {
        const tier = TIERS - 1 - (Math.floor(t / 700) % TIERS);
        const a = Math.random() * Math.PI * 2;
        for (const p of pts) {
          if (p.tier !== tier) continue;
          p.mixTarget = calibratedMix(p.tier);
          const ang = Math.atan2(p.z, p.x);
          const d = Math.abs(((ang - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
          if (d < 0.9) p.flash = Math.max(p.flash, 1 - d / 0.9);
        }
        nextFlash = t + 700;
      }

      // Deploy: threads from the apex to where the twin is used.
      const wantThreads = m === "deploy" ? 1 : 0;
      if (!still) threads += (wantThreads - threads) * 0.05;
      if (threads > 0.01 && outlets.length) {
        const apex = project({ x: 0, z: 0, y: 1.12 } as P, cosT, sinT, cosP, sinP);
        const ends = outlets.map((_, i) => {
          const spreadY = (i - (outlets.length - 1) / 2) * scale * 0.62;
          return { x: Math.min(cx + scale * 1.2, W - 120), y: cy + spreadY - scale * 0.1 };
        });
        ends.forEach((e, i) => {
          const c1x = apex.sx + scale * 0.9, c1y = apex.sy - scale * 0.1;
          ctx!.strokeStyle = `${pal.thread}${(0.45 * threads).toFixed(3)})`;
          ctx!.lineWidth = 1;
          ctx!.beginPath();
          ctx!.moveTo(apex.sx, apex.sy);
          ctx!.quadraticCurveTo(c1x, c1y, e.x, e.y);
          ctx!.stroke();
          // A pulse travelling outward along each thread.
          const k = still ? 0.6 : ((now / 1600 + i * 0.33) % 1);
          const qx = (1 - k) * (1 - k) * apex.sx + 2 * (1 - k) * k * c1x + k * k * e.x;
          const qy = (1 - k) * (1 - k) * apex.sy + 2 * (1 - k) * k * c1y + k * k * e.y;
          ctx!.fillStyle = `rgba(${pal.flash.join(",")},${threads.toFixed(3)})`;
          ctx!.beginPath();
          ctx!.arc(qx, qy, 3, 0, Math.PI * 2);
          ctx!.fill();
          ctx!.beginPath();
          ctx!.arc(e.x, e.y, 4, 0, Math.PI * 2);
          ctx!.fill();
          ctx!.font = `500 14px ${fontFamily}`;
          ctx!.textAlign = "left";
          ctx!.fillStyle = pal.label.replace(/[\d.]+\)$/, `${threads.toFixed(3)})`);
          ctx!.fillText(outlets[i], e.x + 12, e.y + 5);
        });
      }
    }

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const loop = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      theta += dt * 0.00014;
      lean += (leanTarget - lean) * 0.05;
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (still || raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - fx;
      const py = (e.clientY - r.top) / r.height - fy;
      leanTarget = Math.max(-0.5, Math.min(0.5, px * 0.9));
      tiltTarget = Math.max(-0.08, Math.min(0.08, py * 0.16));
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    const ro = new ResizeObserver(resize);
    const onVis = () => (document.hidden ? stop() : start());

    resize();
    enterMode(modeRef.current);
    io.observe(canvas);
    ro.observe(canvas);
    document.addEventListener("visibilitychange", onVis);
    if (!still) window.addEventListener("pointermove", onPointer, { passive: true });
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the engine is built once; mode changes go through setModeRef
  }, [theme]);

  return <canvas ref={canvasRef} className={className} role="img" aria-label={label} />;
}
