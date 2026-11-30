"use client";

import { useEffect, useRef, useState } from "react";
import { ROLE_PLAYS, USE_CASES } from "./data";
import { Icon, Mark, scrollToId, usePrefersReducedMotion } from "./shared";

/**
 * The five ways coaches use their twins. Choosing one plays that conversation
 * in the demo panel, a line at a time. Nothing changes until someone chooses.
 */
export function UseCases() {
  const [current, setCurrent] = useState(0);
  const [shown, setShown] = useState(0);
  const reduced = usePrefersReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uc = USE_CASES[current];
  const visible = reduced ? uc.lines.length : shown;
  const choose = (i: number) => {
    if (i === current) return;
    setShown(0);
    setCurrent(i);
  };

  useEffect(() => {
    if (reduced) return;
    const timers = uc.lines.map((_, i) => window.setTimeout(() => setShown(i + 1), 350 + i * 900));
    return () => timers.forEach(clearTimeout);
  }, [current, reduced, uc.lines]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = USE_CASES.length;
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      choose(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section className="s26-uses" id="use-cases" aria-labelledby="uses-title">
      <div className="s26-wrap">
        <h2 id="uses-title" className="s26-h2">
          What coaches are exploring with their twins
        </h2>
        <p className="s26-intro">These are the ways coaches, trainers and professors are exploring their twins with us.</p>

        <div className="s26-uses-grid">
          <div role="tablist" aria-orientation="vertical" aria-label="Use cases" className="s26-uses-list">
            {USE_CASES.map((u, i) => (
              <button
                key={u.title}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                type="button"
                id={`uc-tab-${i}`}
                aria-selected={i === current}
                aria-controls="uc-panel"
                tabIndex={i === current ? 0 : -1}
                className="s26-uses-tab"
                onClick={() => choose(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <b>{u.title}</b>
                <span>{u.body}</span>
              </button>
            ))}
          </div>

          <div role="tabpanel" id="uc-panel" aria-labelledby={`uc-tab-${current}`} className="s26-device">
            <div className="s26-device-bar">
              <span aria-hidden="true" className="s26-device-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="s26-device-url">{uc.url}</span>
            </div>
            <div className="s26-device-body">
              {uc.stage === "roleplay" && (
                <div className="s26-rp">
                  <p className="s26-rp-head">Choose a role-play</p>
                  <ul>
                    {ROLE_PLAYS.map((r, i) => (
                      <li key={r.title} className={i === 0 ? "is-picked" : undefined}>
                        <small>{r.who}</small>
                        <b>{r.title}</b>
                        <span>{r.body}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {uc.stage === "embed" && (
                <div className="s26-embed">
                  <div>
                    <b>Practise with my twin</b>
                    <span>Ask questions and role-play any time, in my voice and style.</span>
                    <span className="s26-embed-price">Pay as you go, top up any time</span>
                  </div>
                  <span className="s26-embed-btn">Top up 30 minutes</span>
                </div>
              )}
              {uc.stage === "call" && (
                <div className="s26-call-top">
                  <span className="s26-twin-face" aria-hidden="true">
                    <Mark size={20} />
                  </span>
                  <span>
                    <b>Your twin</b>
                    <small>In your voice, from your material</small>
                  </span>
                </div>
              )}
              <ul className="s26-chat" aria-live="polite">
                {uc.lines.slice(0, visible).map((l, i) => (
                  <li key={`${current}-${i}`} className={`s26-msg is-${l.who}`}>
                    {l.who === "note" && <Icon.Paperclip />}
                    {l.text}
                  </li>
                ))}
                {visible < uc.lines.length && (
                  <li className="s26-typing" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="s26-idea">
          <p>
            <b>Have a different idea for your twin?</b> We’d be happy to explore it with you.
          </p>
          <a
            className="s26-btn s26-btn-dark"
            href="#build"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("build");
            }}
          >
            Tell us your idea
          </a>
        </div>
      </div>
    </section>
  );
}
