"use client";

import { useEffect, useRef, useState } from "react";
import { SOURCES, STEPS, type StepKey } from "./data";
import { Pyramid } from "./Pyramid";
import { Icon, openFilm } from "./shared";

const OUTLETS = ["Your course", "Your website", "Your learners"];

/**
 * Build, Calibrate, Deploy. The pyramid stays pinned while the steps scroll
 * past, and changes once per step. The step closest to the middle of the
 * viewport is the active one.
 */
export function HowItWorks() {
  const [active, setActive] = useState<StepKey>("build");
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.step as StepKey);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const activeIndex = STEPS.findIndex((s) => s.key === active);

  return (
    <section className="s26-how" id="how" aria-labelledby="how-title">
      <div className="s26-wrap">
        <div className="s26-how-head">
          <h2 id="how-title" className="s26-h2">
            How your twin is made
          </h2>
          <p>Three steps, one week from your first message to your demo.</p>
          <button type="button" className="s26-btn s26-btn-ghost-dark" onClick={openFilm}>
            <span className="s26-play" aria-hidden="true">
              <Icon.Play size={12} />
            </span>
            Watch the 2-minute film
          </button>
        </div>

        <div className="s26-how-grid">
          <div className="s26-how-stage">
            <div className="s26-how-sticky">
              <Pyramid
                mode={active}
                theme="dark"
                className="s26-how-canvas"
                focus={{ x: 0.42, y: 0.54 }}
                sources={SOURCES}
                outlets={OUTLETS}
                label={`The coaching pyramid, ${STEPS[activeIndex].title.toLowerCase()} step.`}
              />
              <ol className="s26-how-progress" aria-hidden="true">
                {STEPS.map((s, i) => (
                  <li key={s.key} className={i === activeIndex ? "is-active" : i < activeIndex ? "is-done" : undefined}>
                    <span>{i + 1}</span>
                    {s.title}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <ol className="s26-steps">
            {STEPS.map((s, i) => (
              <li
                key={s.key}
                data-step={s.key}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                className={s.key === active ? "s26-step is-active" : "s26-step"}
              >
                <p className="s26-step-n" aria-hidden="true">
                  {i + 1}
                </p>
                <h3>{s.title}</h3>
                <p className="s26-step-body">{s.body}</p>
                <figure className="s26-step-shot">
                  {/* eslint-disable-next-line @next/next/no-img-element -- product frames taken from the intro film */}
                  <img src={s.image} alt={s.alt} width={1050} height={550} loading="lazy" />
                </figure>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
