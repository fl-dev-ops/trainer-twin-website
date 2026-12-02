"use client";

import { useEffect, useRef, useState } from "react";
import { FOUNDERS } from "./coaches";
import { LAND_DOTS } from "./landDots";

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

/** Country, then the coaches in it, for the list under the map. */
const COUNTRIES: Array<[string, string[]]> = [
  ["Australia", ["Darren Mitchell"]],
  ["Canada", ["Jameel", "Natalie Serebrennik"]],
  ["India", ["Vasanth Bhat", "Prathosh A P"]],
  ["Ireland", ["Seán Weafer"]],
  ["Italy", ["Daniele Ponzo"]],
  ["Singapore", ["Tony Latimer"]],
  ["Sweden", ["Antoni Lacinai"]],
  ["Switzerland", ["Gopal RajGuru"]],
  ["UAE", ["Olga Sinenko", "Flo Akinbiyi", "Shehzad Mukadam"]],
  ["UK", ["Marcus Cauchi", "Bevan Broadbent", "Clive Miller"]],
  ["US", ["Aishwarya Naresh Reganti"]],
];

/** How long each coach stays open before the next one opens. */
const ROTATE_MS = 4200;
/** After a visitor picks a coach, stay on that one this long. */
const HOLD_MS = 12000;

const DOT = "#cfccc6";
/** Where the dots start spreading from: India. */
const ORIGIN = [(80.2 + 128) / 2.2, (72 - 13) / 2.2] as const;

const clamp = (x: number) => Math.max(0, Math.min(1, x));

const COACHES = FOUNDERS.filter((c) => AT[c.name]);

/**
 * "Already building with coaches." A dotted world map that fills in from India
 * outwards, then each coach's face appears where they are. One face opens at a
 * time into a small card with their details, then closes as the next opens.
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
  const hovering = useRef(false);
  const holdUntil = useRef(0);

  useEffect(() => {
    const sec = section.current;
    const box = mapBox.current;
    const cv = canvas.current;
    if (!sec || !box || !cv) return;
    const cells = [...sec.querySelectorAll<HTMLElement>(".wm-cell")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
      const reach = t * 62;
      x.fillStyle = DOT;
      for (let i = 0; i < LAND_DOTS.length; i += 2) {
        const dist = Math.hypot(LAND_DOTS[i] - ORIGIN[0], LAND_DOTS[i + 1] - ORIGIN[1]);
        const g = clamp((reach - dist) / 9);
        if (!g) continue;
        x.globalAlpha = g;
        x.beginPath();
        x.arc((LAND_DOTS[i] + 0.5) * u, (LAND_DOTS[i + 1] + 0.5) * u, u * (0.3 + 0.22 * Math.sin(Math.PI * g)), 0, 7);
        x.fill();
      }
      x.globalAlpha = 1;
      setArrived(t < 1.95 ? 0 : Math.min(COACHES.length, Math.floor((t - 1.95) / 0.1) + 1));
      cells.forEach((el, i) => el.classList.toggle("on", t > 1.95 + i * 0.13));
      if (!shown && t > 1.95 + COACHES.length * 0.1 + 0.6) {
        shown = true;
        setReady(true);
      }
    };

    const step = (now: number) => {
      t += Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      draw();
      raf = t < 6.2 ? requestAnimationFrame(step) : 0;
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
        { threshold: 0.25 },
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
      if (hovering.current || Date.now() < holdUntil.current) return;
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
    <section ref={section} className="wm" id="countries" aria-labelledby="countries-h">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Who’s exploring</span>
          <h2 id="countries-h">
            <span className="wm-soft">Already building with coaches.</span> 20+ coaches in 50 days, across 11 countries.
          </h2>
          <p>Two are live with their clients. The rest have their demo twin built and are trying it now.</p>
        </div>

        <div
          ref={mapBox}
          className="wm-map"
          data-reveal
          data-reveal-delay="100"
          onMouseEnter={() => {
            if (window.matchMedia("(hover:hover) and (pointer:fine)").matches) hovering.current = true;
          }}
          onMouseLeave={() => {
            hovering.current = false;
          }}
        >
          <canvas ref={canvas} role="img" aria-label="World map of the coaches’ countries" />
          {COACHES.map((c, i) => {
            const [gx, gy] = AT[c.name];
            const isOpen = ready && i === cur;
            const flip = gx > 70;
            return (
              <button
                key={c.name}
                type="button"
                className={`wm-coach${i < arrived ? " on" : ""}${isOpen ? " is-open" : ""}${flip ? " flip" : ""}${c.live ? " live" : ""}`}
                style={{ left: `${(gx / 131) * 100}%`, top: `${(gy / 55) * 100}%` }}
                aria-label={`${c.name}, ${c.meta}`}
                aria-pressed={isOpen}
                onClick={() => pick(i, Date.now())}
              >
                <img src={`/v2/coaches/${c.photo}.jpg`} alt="" width={64} height={64} loading="lazy" />
                <span className="wm-info" aria-hidden="true">
                  <b>{c.name}</b>
                  <small>{c.meta}</small>
                  {c.uses.length > 0 ? <em>{c.uses.join(" · ")}</em> : null}
                </span>
              </button>
            );
          })}
        </div>

        {/* On a phone the faces are too small to open into cards, so the open
            coach's details are shown here instead. */}
        <div className="wm-cap" aria-live={manual ? "polite" : "off"}>
          <img src={`/v2/coaches/${open.photo}.jpg`} alt="" width={48} height={48} />
          <div>
            <b>{open.name}</b>
            <small>{open.meta}</small>
            {open.uses.length > 0 ? <em>{open.uses.join(" · ")}</em> : null}
          </div>
        </div>

        <ul className="wm-list">
          {COUNTRIES.map(([name, coaches]) => (
            <li key={name} className="wm-cell">
              <b>{name}</b>
              {coaches.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
