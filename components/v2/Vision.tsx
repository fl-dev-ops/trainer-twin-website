import type { ReactNode } from "react";

/**
 * The closing line before the footer. Anything passed in `float` sits on the
 * section's top edge, half over the band above and half inside this one.
 */
export function Vision({ float }: { float?: ReactNode } = {}) {
  return (
    <section
      className={float ? "vision vision--float" : "vision"}
      id="vision"
      aria-label="Our vision"
    >
      {float ? <div className="vision-float">{float}</div> : null}
      <div className="wrap" data-reveal>
        <p className="vision-kicker">Our vision</p>
        <p className="vision-line">
          Imagine every great coach and every great trainer in the world,
          accessible to <span>every learner who needs them.</span>
        </p>
      </div>
    </section>
  );
}
