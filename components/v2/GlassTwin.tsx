"use client";

import { useEffect, useRef } from "react";
import { LogoSymbol } from "@/components/Logo";
import { BulbIcon, ConfusedIcon } from "./FootIcons";
import { Icon } from "./icons";
import { PartnersCard } from "./PartnersCard";
import { createGlass } from "./ribbedGlass";

/* The two lights behind the glass: one on the left, one on the right. */
const ORANGE = [0.92, 0.42, 0.24];
const BLUE = [0.3, 0.45, 0.93];

type Row = { ok: boolean; label: string; note?: string };
type Column = {
  key: string;
  title: string;
  tag?: string;
  featured?: boolean;
  rows: Row[];
  foot: string;
  footIcon: React.ReactNode;
};

const COLUMNS: Column[] = [
  {
    key: "presence",
    title: "Most AI twins",
    rows: [
      { ok: true, label: "Your presence", note: "Face and voice" },
      { ok: false, label: "Your intelligence" },
      { ok: false, label: "Your training DNA" },
    ],
    foot: "Looks and sounds like you.",
    footIcon: <ConfusedIcon />,
  },
  {
    key: "full",
    title: "Your TrainerTwin",
    tag: "Our difference",
    featured: true,
    rows: [
      {
        ok: true,
        label: "Your presence",
        note: "Your face and your voice, with your pace, tone and pauses.",
      },
      {
        ok: true,
        label: "Your intelligence",
        note: "Your courses, books, notes and sessions, so it answers from what you actually teach.",
      },
      {
        ok: true,
        label: "Your training DNA",
        note: "How you explain, question, coach and debrief.",
      },
    ],
    foot: "Thinks, coaches and debriefs like you.",
    footIcon: <BulbIcon />,
  },
];

/* How out of focus the pattern is before any scrolling: a little, so the ribs read
   as soft light rather than hard stripes. It goes on to full blur as the panel grows. */
const SOFT = 0.3;

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};

/**
 * "What's a twin?" over the ribbed-glass pattern from V15.
 *
 * It opens as a panel of softly moving light holding the heading and the two
 * cards, each showing only its name and its one-line summary. Scrolling grows
 * the panel to the whole screen, melts the pattern out of focus and opens both
 * cards to show their three points. While you scroll, the light drifts from
 * orange to blue and back, in either direction.
 */
export function GlassTwin() {
  const section = useRef<HTMLElement>(null);
  const glassBox = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const lists = useRef<Array<HTMLDivElement | null>>([]);
  const headRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const partRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = section.current;
    const box = glassBox.current;
    const cv = canvas.current;
    const head = headRef.current;
    const cards = cardsRef.current;
    const part = partRef.current;
    if (!sec || !box || !cv || !head || !cards || !part) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    /* The site sets `zoom` on <body>: layout px are zoomed px, while scroll and
       getBoundingClientRect are screen px. Everything is converted through it. */
    const zoom = () => parseFloat(getComputedStyle(document.body).zoom) || 1;

    let melt = 0;
    let top = 96;
    let edge = 24;
    let round = 28;
    let gapTop = 24;
    let frame = 0;

    const glass = createGlass(
      cv,
      {
        /* Red-orange on the left, blue on the right, nearly white where they
           meet. Held still: scrolling only grows and softens the panel. */
        hue: () => ORANGE,
        hue2: () => BLUE,
        across: true,
        still: true,
        rib: 48,
        /* No ribs: the gradient is always the smooth wash, with a grid over it
           in CSS. Scrolling only grows the panel. */
        blur: () => 1,
      },
      reduced,
    );

    const measure = () => {
      const z = zoom();
      const vh = window.innerHeight / z;
      sec.style.setProperty("--gt-vh", `${vh}px`);
      sec.style.setProperty("--gt-h", `${vh * 2.1}px`);
      edge = window.innerWidth / z <= 860 ? 12 : 24;
      /* Closed, the panel is as wide as the content of the other sections (the
         page's own centred column), not the whole screen; it widens to the full
         screen as it grows. */
      const column = document.querySelector<HTMLElement>(".tt-v2page .wrap");
      if (column) {
        const box = column.getBoundingClientRect();
        const left =
          box.left / z +
          (parseFloat(getComputedStyle(column).paddingLeft) || 0);
        edge = Math.max(edge, left);
      }
      /* On a phone the panel runs the full width of the screen, with straight
         sides, instead of sitting inset like a card. */
      const phone = window.innerWidth / z <= 860;
      if (phone) edge = 0;
      round = phone ? 0 : 28;
      gapTop = phone ? 0 : 24;
      /* Natural height of each list, so it can open from nothing to that. */
      lists.current.forEach((el) => {
        if (!el) return;
        el.style.setProperty(
          "--gt-open",
          `${el.firstElementChild?.scrollHeight ?? 0}px`,
        );
      });
      /* The partners card opens out below the two cards, so it needs its own
         natural height too. */
      sec.style.setProperty(
        "--gt-part-h",
        `${(part.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0}px`,
      );
      /* The panel starts only as tall as what is on it, closed up, with
         breathing room, and sits in the middle of the screen. */
      const opened = sec.style.getPropertyValue("--gt-open-p");
      sec.style.setProperty("--gt-open-p", "0");
      const gap =
        parseFloat(
          getComputedStyle(head.parentElement as HTMLElement).rowGap,
        ) || 32;
      const small = window.innerWidth / z <= 860;
      /* Closed, the card is the content plus the same breathing room above and
         below, centred on the screen. */
      const panel =
        head.offsetHeight + gap + cards.offsetHeight + (small ? 64 : 112);
      sec.style.setProperty("--gt-open-p", opened || "0");
      top = Math.max(24, Math.round((vh - panel) / 2));
      /* The section reaches up behind the hero by the card's own top inset, less
         the gap it should keep from the hero, so there is no empty band between
         the two while the card is centred when it pins. */
      sec.style.setProperty("--gt-lift", `${Math.max(0, top - gapTop)}px`);
      /* The cards run wider than the column the card sits in; keep them off its
         edges. */
      if (!phone) {
        const roomy = (window.innerWidth / z - cards.offsetWidth) / 2 - 40;
        edge = Math.max(24, Math.min(edge, roomy));
      }
    };

    const paint = () => {
      frame = 0;
      const z = zoom();
      const vh = window.innerHeight / z;
      const r = sec.getBoundingClientRect();
      const q = clamp(-(r.top / z) / Math.max(1, r.height / z - vh));

      const grow = reduced ? (q > 0.12 ? 1 : 0) : ease(q / 0.32);
      const c = 1 - grow;
      const open = reduced ? (q > 0.3 ? 1 : 0) : ease((q - 0.2) / 0.3);
      /* Nothing follows inside this fold, so the glass clears only as the
         section is leaving, straight into the page behind it. */
      const out = ease((q - 0.72) / 0.28);
      melt = reduced
        ? Math.max(SOFT, grow)
        : SOFT + (1 - SOFT) * ease((q - 0.005) / 0.18);
      glass?.draw();

      /* Closed, the panel is a card: rounded on all four corners, set in from the
         sides and a little below the hero (which now ends under its whole video).
         Scrolling grows it out to the screen. On a phone it stays full width. */
      box.style.clipPath = `inset(${top * c}px ${edge * c}px ${top * c}px round ${round * c}px)`;
      box.style.opacity = String(1 - out);
      sec.style.setProperty("--gt-open-p", String(open));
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
    };
  }, []);

  return (
    <section ref={section} className="gt" id="twin" aria-labelledby="compare-h">
      <div className="gt-stick">
        <div ref={glassBox} className="gt-gls">
          <canvas ref={canvas} aria-hidden="true" />
        </div>

        <div className="gt-content">
          <div ref={headRef} className="head gt-head">
            <span className="eyebrow">Our difference</span>
            <h2 id="compare-h">A twin that thinks like you</h2>
            <p>
              A version of you that your learners, audience and coachees can
              reach anytime.
            </p>
          </div>

          <div ref={cardsRef} className="gt-cards">
            {COLUMNS.map((col, n) => (
              <article
                key={col.key}
                className={col.featured ? "gt-card gt-card--twin" : "gt-card"}
              >
                <header className="gt-card-head">
                  <span className="gt-card-name">
                    <span className="gt-card-icon">
                      {col.featured ? (
                        <LogoSymbol size={16} />
                      ) : (
                        <Icon name="video" />
                      )}
                    </span>
                    <h3>{col.title}</h3>
                  </span>
                  {col.tag ? <span className="gt-tag">{col.tag}</span> : null}
                </header>

                <div
                  className="gt-list"
                  ref={(el) => {
                    lists.current[n] = el;
                  }}
                >
                  <ul className="gt-can">
                    {col.rows.map((row) => (
                      <li
                        key={row.label}
                        className={row.ok ? undefined : "is-miss"}
                      >
                        <Icon name={row.ok ? "check" : "x"} />
                        <span>
                          {row.label}
                          {row.note ? <small>{row.note}</small> : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="gt-foot">
                  <span aria-hidden="true">{col.footIcon}</span>
                  {col.foot}
                </p>
              </article>
            ))}
          </div>

          <div ref={partRef} className="gt-part">
            <PartnersCard />
          </div>
        </div>
      </div>
    </section>
  );
}
