"use client";

import { useEffect, useRef, useState } from "react";
import { createGlass } from "./ribbedGlass";

/* Colour of the light behind the glass: orange for the twin, blue for role-play. */
const HUE = { tw: [0.92, 0.42, 0.24], rp: [0.3, 0.45, 0.93] } as const;

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};

const TwinMark = () => (
  <svg viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="3.5" aria-hidden="true">
    <circle cx="22" cy="20" r="14" />
    <circle cx="38" cy="20" r="14" fill="currentColor" fillOpacity=".16" />
  </svg>
);
const RoleMark = () => (
  <svg viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" aria-hidden="true">
    <path d="M26 6a14 14 0 1 0 0 28z" fill="currentColor" />
    <path d="M34 6a14 14 0 1 1 0 28z" />
  </svg>
);

const SAYS = [
  { key: "tw", text: "An AI twin, to answer like you.", Mark: TwinMark },
  { key: "rp", text: "Role-plays, to practise out loud.", Mark: RoleMark },
] as const;

/**
 * One scroll-driven fold, from the V15 prototype. A panel of ribbed, softly
 * moving light sits in the page with a card floating on it, the card's words
 * changing. Scrolling grows the panel until it is the whole screen and the
 * pattern melts out of focus; two choice cards then rise over it, and the whole
 * thing clears back to the page.
 */
export function OpenFold() {
  const section = useRef<HTMLElement>(null);
  const glassBox = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const say = useRef<HTMLDivElement>(null);
  const ask = useRef<HTMLDivElement>(null);
  const hover = useRef<"tw" | "rp" | "">("");
  const redraw = useRef<() => void>(() => {});
  const [shown, setShown] = useState(0);
  const [hot, setHot] = useState<"tw" | "rp" | "">("");

  /* The two lines on the floating card take turns. */
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return;
    const id = window.setInterval(() => setShown((n) => (n + 1) % SAYS.length), 4000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const sec = section.current;
    const box = glassBox.current;
    const cv = canvas.current;
    const card = say.current;
    const choice = ask.current;
    if (!sec || !box || !cv || !card || !choice) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* The site sets `zoom` on <body>: layout px are zoomed px, while scroll and
       getBoundingClientRect are screen px. Everything is converted through it. */
    const zoom = () => parseFloat(getComputedStyle(document.body).zoom) || 1;

    let melt = 0;
    let top = 110;
    let edge = 24;
    let frame = 0;

    const glass = createGlass(
      cv,
      {
        hue: () => [...HUE[hover.current || "tw"]],
        rib: 48,
        blur: () => melt,
      },
      reduced,
    );
    redraw.current = () => glass?.draw();

    const measure = () => {
      const z = zoom();
      const vh = window.innerHeight / z;
      sec.style.setProperty("--ov-vh", `${vh}px`);
      sec.style.setProperty("--ov-h", `${vh * 3}px`);
      edge = window.innerWidth / z <= 860 ? 12 : 24;
      top = Math.round(Math.min(vh - edge - Math.max(150, vh * 0.25), 110));
    };

    const paint = () => {
      frame = 0;
      const z = zoom();
      const vh = window.innerHeight / z;
      const r = sec.getBoundingClientRect();
      const q = clamp(-(r.top / z) / Math.max(1, r.height / z - vh));
      const s = reduced ? (q > 0.18 ? 1 : 0) : ease(q / 0.27);
      const c = 1 - s;
      const a = reduced
        ? q > 0.18 && q < 0.86 ? 1 : 0
        : ease((q - 0.23) / 0.1) * (1 - ease((q - 0.82) / 0.1));
      /* Nothing follows the choice inside this fold, so the glass clears only
         as the section is leaving, straight into the page behind it. */
      const out = ease((q - 0.8) / 0.2);
      melt = reduced ? s : ease((q - 0.005) / 0.15);
      if (reduced) glass?.draw();

      box.style.clipPath = `inset(${top * c}px ${edge * c}px ${edge * c}px round ${28 * c}px)`;
      box.style.opacity = String(1 - out);

      /* The card floats in the middle of the panel, then settles to the middle
         of the screen as the panel grows, and is gone before the choice. */
      const cy = (top + vh - edge) / 2;
      const y = cy + (vh / 2 - cy) * s;
      card.style.top = `${cy}px`;
      card.style.transform = `translate(-50%, calc(-50% + ${y - cy}px)) scale(${1 + 0.04 * s})`;
      card.style.opacity = String(clamp(1 - (q - 0.15) / 0.08));

      choice.style.opacity = String(a);
      choice.style.visibility = a > 0.05 ? "visible" : "hidden";
      choice.style.transform = `translateY(${(1 - ease((q - 0.23) / 0.12)) * 34 - out * 30}px)`;
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onResize = () => {
      measure();
      kick();
    };

    measure();
    paint();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize);
    void document.fonts?.ready.then(onResize);
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
      if (frame) cancelAnimationFrame(frame);
      glass?.destroy();
      redraw.current = () => {};
    };
  }, []);

  const warm = (k: "tw" | "rp" | "") => {
    hover.current = k;
    setHot(k);
    redraw.current();
  };

  /* There is nothing more to unfold here yet, so both cards carry on to the
     use cases below. */
  const carryOn = () => {
    const target = document.getElementById("modes");
    if (!target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  const tilt = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = event.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width - 0.5;
    const y = (event.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translateZ(14px)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };

  const CARDS = [
    { k: "tw" as const, name: "AI twin", line: "For when they need your answer.", Mark: TwinMark },
    { k: "rp" as const, name: "Role-play", line: "For when they need to practise first.", Mark: RoleMark },
  ];

  return (
    <section ref={section} className="ov" id="open-fold" aria-label="AI twin and role-play">
      <div className="ov-stick">
        <div ref={glassBox} className="ov-gls">
          <canvas ref={canvas} aria-hidden="true" />
        </div>

        <div ref={say} className="ov-say" aria-hidden="true">
          <span className="ov-sw">
            {SAYS.map(({ key, Mark }, i) => (
              <span key={key} className={`${key === "tw" ? "ov-tk" : "ov-rk"}${shown === i ? " on" : ""}`}>
                <Mark />
              </span>
            ))}
          </span>
          <span className="ov-sw">
            {SAYS.map(({ key, text }, i) => (
              <span key={key} className={shown === i ? "on" : ""}>
                {text}
              </span>
            ))}
          </span>
        </div>

        <div ref={ask} className="ov-ask">
          <h2>Which would you like to see?</h2>
          <div className="ov-two">
            {CARDS.map(({ k, name, line, Mark }) => {
              const other = k === "tw" ? "rp" : "tw";
              const cls = `ov-card ov-card--${k}${hot === k ? " hot" : ""}${hot === other ? " cool" : ""}`;
              return (
                <button
                  key={k}
                  type="button"
                  className={cls}
                  onClick={carryOn}
                  onPointerEnter={(e) => e.pointerType === "mouse" && warm(k)}
                  onPointerLeave={(e) => {
                    e.currentTarget.style.transform = "";
                    warm("");
                  }}
                  onFocus={(e) => e.currentTarget.matches(":focus-visible") && warm(k)}
                  onBlur={() => warm("")}
                  onPointerMove={tilt}
                >
                  <span className={`ov-mark ${k === "tw" ? "ov-tk" : "ov-rk"}`}>
                    <Mark />
                  </span>
                  <b>{name}</b>
                  <span>{line}</span>
                </button>
              );
            })}
          </div>
          <p>Or keep scrolling.</p>
        </div>
      </div>
    </section>
  );
}
