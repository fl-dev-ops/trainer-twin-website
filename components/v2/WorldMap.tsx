"use client";

import { useEffect, useRef } from "react";
import { LAND_DOTS } from "./landDots";

/** Country, longitude, latitude, coaches. */
const COUNTRIES: Array<[string, number, number, string[]]> = [
  ["Australia", 145, -37.8, ["Darren Mitchell"]],
  ["Canada", -79.4, 43.7, ["Jameel", "Natalie Serebrennik"]],
  ["India", 77.6, 13, ["Vasanth Bhat", "Prathosh A P"]],
  ["Ireland", -6.3, 53.3, ["Seán Weafer"]],
  ["Italy", 12.5, 41.9, ["Daniele Ponzo"]],
  ["Singapore", 103.8, 1.3, ["Tony Latimer"]],
  ["Sweden", 18, 59.3, ["Antoni Lacinai"]],
  ["Switzerland", 8.5, 47.3, ["Gopal RajGuru"]],
  ["UAE", 55.3, 25.2, ["Olga Sinenko", "Flo Akinbiyi", "Shehzad Mukadam"]],
  ["UK", -0.1, 51.5, ["Marcus Cauchi", "Bevan Broadbent", "Clive Miller"]],
  ["US", -98, 38, ["Aishwarya Naresh Reganti"]],
];

/* Grid position of a longitude/latitude on the 131 x 55 dot map. */
const gx = (lon: number) => (lon + 128) / 2.2 + 0.5;
const gy = (lat: number) => (72 - lat) / 2.2 + 0.5;

const DOT = "#cfccc6";
/** Where the dots start spreading from: India. */
const ORIGIN = [(80.2 + 128) / 2.2, (72 - 13) / 2.2] as const;

const clamp = (x: number) => Math.max(0, Math.min(1, x));

/**
 * "Already building with coaches." A dotted world map that fills in from India
 * outwards, a pulsing pin on each country, and the coaches under their country.
 * Ported from the V16 prototype.
 */
export function WorldMap() {
  const section = useRef<HTMLElement>(null);
  const mapBox = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const sec = section.current;
    const box = mapBox.current;
    const cv = canvas.current;
    if (!sec || !box || !cv) return;
    const pins = [...box.querySelectorAll<HTMLElement>(".wm-pin")];
    const cells = [...sec.querySelectorAll<HTMLElement>(".wm-cell")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let t = reduced ? 99 : 0;
    let raf = 0;
    let last = 0;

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
      pins.forEach((el, i) => el.classList.toggle("on", t > 1.95 + i * 0.13));
      cells.forEach((el, i) => el.classList.toggle("on", t > 1.95 + i * 0.13));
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

  return (
    <section ref={section} className="wm" id="countries" aria-labelledby="countries-h">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Across the world</span>
          <h2 id="countries-h">
            <span className="wm-soft">Already building with coaches.</span> 20+ coaches in 50 days, across 11 countries.
          </h2>
          <p>Two are live with their clients. The rest have their demo twin built and are trying it now.</p>
        </div>

        <div ref={mapBox} className="wm-map" data-reveal data-reveal-delay="100">
          <canvas ref={canvas} role="img" aria-label="World map of the coaches’ countries" />
          {COUNTRIES.map(([name, lon, lat], i) => (
            <span
              key={name}
              className="wm-pin"
              style={{
                left: `${(gx(lon) / 131) * 100}%`,
                top: `${(gy(lat) / 55) * 100}%`,
                ["--d" as string]: `${(i * 0.27).toFixed(2)}s`,
              }}
            />
          ))}
        </div>

        <ul className="wm-list">
          {COUNTRIES.map(([name, , , coaches]) => (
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
