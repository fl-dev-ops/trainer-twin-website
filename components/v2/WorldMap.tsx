"use client";

import { useEffect, useRef, useState } from "react";
import { FOUNDERS, placeOf } from "./coaches";
import { landContours } from "./landDots";

/* Where each coach sits on the 131 x 55 dot grid. Near their country, nudged
   apart where a country has several (the UK, the UAE) so the faces never sit on
   top of one another. */
const AT: Record<string, [number, number]> = {
  "Vasanth Bhat": [92.4, 27.8],
  "Prathosh A P": [96.4, 29.6],
  "Olga Sinenko": [81.6, 21.6],
  "Flo Akinbiyi": [85.6, 20.2],
  "Shehzad Mukadam": [84.0, 24.8],
  "Aishwarya Naresh Reganti": [14.4, 16.4],
  Jameel: [21.0, 12.2],
  "Natalie Serebrennik": [25.2, 13.6],
  "Antoni Lacinai": [66.6, 5.6],
  "Tony Latimer": [105.9, 32.6],
  "Darren Mitchell": [124.6, 50.4],
  "Daniele Ponzo": [66.0, 16.8],
  "Gopal RajGuru": [62.4, 14.0],
  "Marcus Cauchi": [58.4, 7.6],
  "Bevan Broadbent": [61.2, 10.4],
  "Clive Miller": [57.0, 11.2],
  "Seán Weafer": [52.6, 9.0],
};

/** How long each coach stays open before the next one opens. */
const ROTATE_MS = 2600;
/** After a visitor picks a coach, stay on that one this long, then carry on.
    Hovering the map does not pause anything. */
const HOLD_MS = 3500;

/** The coastline: one solid line in the theme gradient, orange on the left
    to blue on the right, softened so it stays quiet behind the faces. */
const LINE_FROM = "#f4a27a";
const LINE_MID = "#d6bcd0";
const LINE_TO = "#86a0f4";

/* The reveal, in seconds, and quick: the coastline spreads out from India in
   under a second, and the faces follow one by one almost at once, overlapping
   the end of it, so the whole thing is done in about a second. */
const SPREAD = 160; // grid cells of coastline revealed per second
const FACES_START = 0.2;
const FACE_EVERY = 0.04;
/** Where the line starts spreading from: India. */
const ORIGIN = [(80.2 + 128) / 2.2, (72 - 13) / 2.2] as const;

const clamp = (x: number) => Math.max(0, Math.min(1, x));

const COACHES = FOUNDERS.filter((c) => AT[c.name]);

/**
 * "Coaches around the world are exploring their twins." The outline of the
 * world, as one solid line, drawn quickly from India outwards, then each
 * coach's face where they are, one after another. One face opens at a time into a small card with their details,
 * then closes as the next opens.
 */
export function WorldMap() {
  const section = useRef<HTMLElement>(null);
  const mapBox = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  /* How many faces have arrived so far. */
  const [arrived, setArrived] = useState(0);
  const [cur, setCur] = useState(0);
  const [manual, setManual] = useState(false);
  const holdUntil = useRef(0);

  /* Each card is as wide as its own words: measure the text once the font is in
     and hand the width to the CSS. */
  useEffect(() => {
    const box = mapBox.current;
    if (!box) return;
    const measure = () => {
      box.querySelectorAll<HTMLElement>(".wm-coach").forEach((b) => {
        const info = b.querySelector<HTMLElement>(".wm-info");
        if (info)
          b.style.setProperty("--w", `${Math.ceil(info.scrollWidth) + 108}px`);
      });
    };
    measure();
    void document.fonts?.ready.then(measure);
  }, []);

  useEffect(() => {
    const sec = section.current;
    const box = mapBox.current;
    const cv = canvas.current;
    if (!sec || !box || !cv) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const lines = landContours();
    let t = reduced ? 99 : 0;
    let raf = 0;
    let last = 0;
    let shown = false;

    const draw = () => {
      const k = Math.min(2, window.devicePixelRatio || 1);
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      if (!w) return;
      if (cv.width !== ((w * k) | 0) || cv.height !== ((h * k) | 0)) {
        cv.width = (w * k) | 0;
        cv.height = (h * k) | 0;
      }
      const x = cv.getContext("2d");
      if (!x) return;
      x.setTransform(k, 0, 0, k, 0, 0);
      x.clearRect(0, 0, w, h);
      const u = w / 131;
      const reach = t * SPREAD;
      /* The coastline, drawn a short piece at a time so it fades in as the
         reveal spreads out from India. */
      const gradient = x.createLinearGradient(0, 0, w, 0);
      gradient.addColorStop(0, LINE_FROM);
      gradient.addColorStop(0.5, LINE_MID);
      gradient.addColorStop(1, LINE_TO);
      x.strokeStyle = gradient;
      x.lineWidth = 1.5;
      x.lineCap = "round";
      x.lineJoin = "round";
      for (const line of lines) {
        for (let i = 0; i < line.length - 2; i += 2) {
          const mx = (line[i] + line[i + 2]) / 2;
          const my = (line[i + 1] + line[i + 3]) / 2;
          const g = clamp(
            (reach - Math.hypot(mx - ORIGIN[0], my - ORIGIN[1])) / 12,
          );
          if (!g) continue;
          x.globalAlpha = g;
          x.beginPath();
          x.moveTo((line[i] + 0.5) * u, (line[i + 1] + 0.5) * u);
          x.lineTo((line[i + 2] + 0.5) * u, (line[i + 3] + 0.5) * u);
          x.stroke();
        }
      }
      x.globalAlpha = 1;
      setArrived(
        t < FACES_START
          ? 0
          : Math.min(
              COACHES.length,
              Math.floor((t - FACES_START) / FACE_EVERY) + 1,
            ),
      );
      if (!shown && t > FACES_START + COACHES.length * FACE_EVERY + 0.3) {
        shown = true;
        setReady(true);
      }
    };

    const step = (now: number) => {
      t += Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      draw();
      raf = t < 1.6 ? requestAnimationFrame(step) : 0;
    };

    if (!reduced) sec.classList.add("anim");
    draw();
    window.addEventListener("resize", draw);
    let observer: IntersectionObserver | undefined;
    if (!reduced) {
      observer = new IntersectionObserver(
        ([entry], o) => {
          if (entry.isIntersecting) {
            o.disconnect();
            last = performance.now();
            raf = requestAnimationFrame(step);
          }
        },
        /* Starts a little before the map scrolls into view, so it is already
           there by the time anyone looks. */
        { threshold: 0, rootMargin: "0px 0px 60% 0px" },
      );
      observer.observe(box);
    }
    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener("resize", draw);
    };
  }, []);

  /* Once the faces are in, they take turns opening. */
  useEffect(() => {
    if (!ready) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (Date.now() < holdUntil.current) return;
      setCur((c) => (c + 1) % COACHES.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [ready]);

  const pick = (i: number, now: number) => {
    holdUntil.current = now + HOLD_MS;
    setManual(true);
    setCur(i);
  };

  const open = COACHES[cur];

  return (
    <section
      ref={section}
      className="wm"
      id="countries"
      aria-labelledby="countries-h"
    >
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Who’s exploring</span>
          <h2 id="countries-h">
            Coaches around the world are exploring their twins.
          </h2>
        </div>

        <div
          ref={mapBox}
          className="wm-map"
          data-reveal
          data-reveal-delay="100"
        >
          <canvas
            ref={canvas}
            role="img"
            aria-label="World map of the coaches’ countries"
          />
          {COACHES.map((c, i) => {
            const [gx, gy] = AT[c.name];
            const isOpen = ready && i === cur;
            const flip = gx > 70;
            return (
              <button
                key={c.name}
                type="button"
                className={`wm-coach${i < arrived ? " on" : ""}${isOpen ? " is-open" : ""}${flip ? " flip" : ""}${c.live ? " live" : ""}`}
                style={{
                  left: `${(gx / 131) * 100}%`,
                  top: `${(gy / 55) * 100}%`,
                }}
                aria-label={`${c.name}, ${c.meta}`}
                aria-pressed={isOpen}
                onClick={() => pick(i, Date.now())}
              >
                <img
                  src={`/v2/coaches/${c.photo}.jpg`}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                />
                <span className="wm-info" aria-hidden="true">
                  <b>{c.name}</b>
                  <small>{c.kind}</small>
                  <em>{placeOf(c)}</em>
                </span>
              </button>
            );
          })}
        </div>

        {/* On a phone the faces are too small to open into cards, so the open
            coach's details are shown here instead. */}
        <div className="wm-cap" aria-live={manual ? "polite" : "off"}>
          <img
            src={`/v2/coaches/${open.photo}.jpg`}
            alt=""
            width={48}
            height={48}
          />
          <div>
            <b>{open.name}</b>
            <small>{open.kind}</small>
            <em>{placeOf(open)}</em>
          </div>
        </div>
      </div>
    </section>
  );
}
