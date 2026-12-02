"use client";

import { useEffect, useRef, useState } from "react";

/** The people behind TrainerTwin. Photos live in /public/v2/team. */
const TEAM = [
  { name: "Shanmuga Anandaraman", role: "Co-founder & CEO", cred: "Ex-Director of Product, Freshworks", photo: "shyam-anandaraman", href: "https://www.linkedin.com/in/shyamanandaraman/" },
  { name: "Harini Shekar", role: "Co-founder & CTO", cred: "Ex-AI Director, PayPal", photo: "harini-shekar", href: "https://www.linkedin.com/in/harini-shekar/" },
  { name: "Dharshini Jenefer", role: "Partnerships", cred: "MA Education, Azim Premji University", photo: "dharshini-jenefer", href: "https://www.linkedin.com/in/dharshini-jenefer-b8445398/" },
  { name: "Catherine Nivedha", role: "Growth and Product", cred: "British Council coach, 9 years", photo: "catherine-nivedha", href: "https://www.linkedin.com/in/catherine-nivedha-7a27811b0/" },
  { name: "Lalith Kumar", role: "GTM Engineer", cred: "Ex-co-founder, Cliency", photo: "lalith-kumar", href: "https://www.linkedin.com/in/lalithlogs/" },
  { name: "Surya Umapathy", role: "Founding AI Engineer", cred: "Ex-Freshworks", photo: "surya-umapathy", href: "https://www.linkedin.com/in/suryaumapathy2812/" },
  { name: "Bhuvan T", role: "Founding Designer", cred: "Ex-Freshworks", photo: "bhuvan-t", href: "https://www.linkedin.com/in/bhuvanui/" },
  { name: "Sandhya Shanmuga Sundaram", role: "Admin & HR", cred: "Ex-Siemens (US) · Ex-Amazon (India)", photo: "sandhya", href: "https://www.linkedin.com/company/trainertwin-by-forever-learning/" },
];

/* How the row fans out from the person in the middle: how big each neighbour is,
   how clear, and how far apart they sit. Index 0 is the middle. */
const SCALE = [1, 0.78, 0.6, 0.46];
const OPACITY = [1, 1, 0.55, 0.3];
const GAP = [0, 10, 46, 64];

/** How long each person stays in the middle before the next. */
const ROTATE_MS = 3600;
/** After someone steers it, leave it alone this long. */
const HOLD_MS = 12000;

const wrapIndex = (i: number, n: number) => ((i % n) + n) % n;

/**
 * "The team behind TrainerTwin.": a cover-flow row. The person in the middle is
 * large and clear, their neighbours step back, shrink and go grey. It turns on
 * its own, and the arrows, a click on a neighbour, a drag, a swipe or the arrow
 * keys steer it.
 */
export function Team() {
  const [cur, setCur] = useState(0);
  const [narrow, setNarrow] = useState(false);
  const hovering = useRef(false);
  const holdUntil = useRef(0);
  const dragFrom = useRef<number | null>(null);
  const dragged = useRef(false);
  const touchFrom = useRef<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const n = TEAM.length;

  const go = (i: number, hold = HOLD_MS) => {
    holdUntil.current = Date.now() + hold;
    setCur(wrapIndex(i, n));
  };

  useEffect(() => {
    const read = () => setNarrow(window.innerWidth < 640);
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (hovering.current || Date.now() < holdUntil.current) return;
      setCur((c) => wrapIndex(c + 1, n));
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [n]);

  /* A sideways swipe on a trackpad. Added by hand because React's wheel
     listener is passive and could not stop the page from scrolling too. */
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let last = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) < Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
      e.preventDefault();
      if (Date.now() - last < 450) return;
      last = Date.now();
      holdUntil.current = Date.now() + 20000;
      setCur((c) => wrapIndex(c + (e.deltaX > 0 ? 1 : -1), n));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [n]);

  const W = narrow ? 150 : 260;
  const xs = [0];
  for (let k = 1; k < SCALE.length; k++) {
    xs[k] = xs[k - 1] + (W * SCALE[k - 1]) / 2 + GAP[k] + (W * SCALE[k]) / 2;
  }

  const person = TEAM[cur];

  return (
    <section className="tm" id="team" aria-labelledby="team-h">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Team</span>
          <h2 id="team-h">The team behind TrainerTwin.</h2>
        </div>
      </div>

      <div
        ref={box}
        className="tm-flow"
        data-reveal
        data-reveal-delay="100"
        aria-roledescription="carousel"
        aria-label="The TrainerTwin team"
        onMouseEnter={() => {
          if (window.matchMedia("(hover:hover) and (pointer:fine)").matches) hovering.current = true;
        }}
        onMouseLeave={() => {
          hovering.current = false;
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(cur + 1, 10000);
          if (e.key === "ArrowLeft") go(cur - 1, 10000);
        }}
        onPointerDown={() => {
          holdUntil.current = Date.now() + 20000;
        }}
        onTouchStart={(e) => {
          touchFrom.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchFrom.current === null) return;
          const dx = e.changedTouches[0].clientX - touchFrom.current;
          touchFrom.current = null;
          if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1), 10000);
        }}
      >
        <div
          className="tm-stage"
          style={{ height: (W * 4) / 3 + 30 }}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse") return;
            dragFrom.current = e.clientX;
            dragged.current = false;
          }}
          onPointerMove={(e) => {
            if (dragFrom.current === null) return;
            const d = e.clientX - dragFrom.current;
            if (Math.abs(d) > 60) {
              dragged.current = true;
              go(cur + (d < 0 ? 1 : -1), 10000);
              dragFrom.current = e.clientX;
            }
          }}
          onPointerUp={() => {
            dragFrom.current = null;
            window.setTimeout(() => {
              dragged.current = false;
            }, 0);
          }}
          onPointerLeave={() => {
            dragFrom.current = null;
          }}
          onClickCapture={(e) => {
            if (dragged.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          onDragStart={(e) => e.preventDefault()}
        >
          {TEAM.map((p, i) => {
            let d = i - cur;
            if (d > n / 2) d -= n;
            if (d < -n / 2) d += n;
            const a = Math.abs(d);
            const shown = a < SCALE.length;
            const x = shown ? (d < 0 ? -xs[a] : xs[a]) : (d < 0 ? -1 : 1) * (xs[SCALE.length - 1] + W);
            return (
              <a
                key={p.name}
                className={"tm-card" + (d === 0 ? " cur" : "")}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={p.name}
                aria-hidden={!shown}
                tabIndex={shown ? 0 : -1}
                style={{
                  width: W,
                  transform: `translate(-50%, -50%) translateX(${x}px) scale(${shown ? SCALE[a] : 0.3})`,
                  opacity: shown ? OPACITY[a] : 0,
                  zIndex: 10 - a,
                  filter: a >= 2 ? "grayscale(1) brightness(1.15)" : "none",
                }}
                onClick={(e) => {
                  if (i !== cur) {
                    e.preventDefault();
                    go(i, 10000);
                  }
                }}
              >
                <img src={`/v2/team/${p.photo}.jpg`} alt="" draggable={false} />
                <span className="tm-in" aria-hidden="true">
                  <span>in</span>LinkedIn
                </span>
              </a>
            );
          })}
        </div>

        <button type="button" className="tm-arrow tm-prev" aria-label="Previous person" onClick={() => go(cur - 1, 20000)}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <button type="button" className="tm-arrow tm-next" aria-label="Next person" onClick={() => go(cur + 1, 20000)}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
        </button>

        <div className="tm-cap" aria-live="polite">
          <b>{person.name}</b>
          <span>
            {person.role} · {person.cred}
          </span>
          <a className="tm-li" href={person.href} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on LinkedIn`}>
            <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.66 4.8 6.13V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21h-4z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
