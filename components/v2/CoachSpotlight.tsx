"use client";

import { useEffect, useRef, useState } from "react";
import { FOUNDERS } from "./coaches";

/** How long each coach stays in the spotlight before the next one takes over. */
const ROTATE_MS = 5000;
/** After a visitor clicks a face, stay on it this long before rotating again. */
const CLICK_HOLD_MS = 12000;

/**
 * "Coaches around the world are exploring their twins." One card for the coach in
 * the spotlight, every coach's face beside it. It rotates through them every five
 * seconds; hovering the panel pauses it, and clicking a face jumps to that coach
 * and holds there for a while.
 */
export function CoachSpotlight() {
  const [cur, setCur] = useState(1);
  const [manual, setManual] = useState(false);
  const hovering = useRef(false);
  const holdUntil = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (hovering.current || Date.now() < holdUntil.current) return;
      setCur((c) => (c + 1) % FOUNDERS.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, []);

  const pick = (i: number, now: number) => {
    holdUntil.current = now + CLICK_HOLD_MS;
    setManual(true);
    setCur(i);
  };

  const x = FOUNDERS[cur];

  return (
    <section className="cs" id="coaches" aria-labelledby="coaches-h">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Coaches</span>
          <h2 id="coaches-h">Coaches around the world are exploring their twins.</h2>
        </div>

        <div
          className="cs-spot"
          data-reveal
          data-reveal-delay="100"
          onMouseEnter={() => {
            if (window.matchMedia("(hover:hover) and (pointer:fine)").matches) hovering.current = true;
          }}
          onMouseLeave={() => {
            hovering.current = false;
          }}
        >
          {/* key restarts the entrance animation each time the coach changes */}
          <div className="cs-card" key={x.name} aria-live={manual ? "polite" : "off"}>
            <img src={`/v2/coaches/${x.photo}.jpg`} alt={x.name} width={88} height={88} />
            <div className="cs-text">
              <b>{x.name}</b>
              <span>{x.meta}</span>
              {x.uses.length > 0 ? (
                <p>
                  <span className="cs-lab">{x.uses.length > 1 ? "Use cases" : "Use case"}</span>
                  {x.uses.map((use) => (
                    <span className="cs-tag" key={use}>
                      {use}
                    </span>
                  ))}
                </p>
              ) : null}
            </div>
          </div>

          <div className="cs-grid" aria-label="Coaches exploring TrainerTwin">
            {FOUNDERS.map((c, i) => (
              <button
                key={c.name}
                type="button"
                className={"cs-dot" + (i === cur ? " on" : "")}
                style={{ animationDelay: `${(-(i * 0.37)).toFixed(2)}s` }}
                aria-label={`${c.name}, ${c.meta}`}
                aria-pressed={i === cur}
                onClick={() => pick(i, Date.now())}
              >
                <img src={`/v2/coaches/${c.photo}.jpg`} alt="" width={64} height={64} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
