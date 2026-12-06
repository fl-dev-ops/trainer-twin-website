"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { LogoSymbol } from "@/components/Logo";
import { SpecularButton } from "./SpecularButton";

/* ----------------------------------------------------------------- the five */

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const glyph = (children: ReactNode, size = 22) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} {...stroke}>
    {children}
  </svg>
);

const ICONS = {
  qa: glyph(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17h.01" />
    </>,
  ),
  live: glyph(
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </>,
  ),
  role: glyph(
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="17" cy="9" r="2.4" />
      <path d="M15.5 14.2A4.5 4.5 0 0 1 21 18.5" />
    </>,
  ),
  deal: glyph(<path d="M21 12l-8.5 8.5a5 5 0 0 1-7-7L14 5a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 8" />),
  money: glyph(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M14.8 9.2c-.5-.9-1.6-1.4-2.8-1.4-1.6 0-2.8.8-2.8 2s1.2 1.7 2.8 2.1 2.8 1 2.8 2.2-1.2 2.1-2.8 2.1c-1.3 0-2.4-.6-2.9-1.5M12 6.3v1.5M12 16.2v1.5" />
    </>,
  ),
};

type Line = { kind: "me" | "tw" | "sys" | "db" | "clip" | "file" | "pay"; text: string };
type Screen = "call" | "roleplay" | "embed";

type Case = {
  id: string;
  title: string;
  body: string;
  icon: ReactNode;
  url: string;
  screen: Screen;
  /** Which control is lit on the call screen. */
  on?: "mic" | "clip";
  left?: string;
  lines: Line[];
  /** The small card that floats beside the screen once its messages have landed. */
  note: { k: string; s: string };
};

const CASES: Case[] = [
  {
    id: "qa",
    title: "Course Q&A",
    body: "Learners ask about your course and get answers in your words, any time.",
    icon: ICONS.qa,
    url: "yourcourse.com/ask",
    screen: "call",
    on: "mic",
    left: "20 min left",
    lines: [
      { kind: "me", text: "Why do you open with a question instead of the pitch?" },
      { kind: "sys", text: "Thinking…" },
      { kind: "tw", text: "Because people listen better once they’ve said their problem out loud. That’s step one of the method in module 3." },
    ],
    note: { k: "Answered in your words", s: "From your course, module 3" },
  },
  {
    id: "live",
    title: "After a live class or masterclass",
    body: "Learners clear their doubts that evening, with your recordings and material behind every answer.",
    icon: ICONS.live,
    url: "yourcourse.com/masterclass",
    screen: "call",
    on: "mic",
    left: "18 min left",
    lines: [
      { kind: "me", text: "From Saturday’s masterclass: what do I do if there’s silence after the price?" },
      { kind: "tw", text: "Let the silence sit, then ask one open question." },
      { kind: "clip", text: "Masterclass recording · from 42:10" },
    ],
    note: { k: "Doubts cleared that evening", s: "With your masterclass recording behind it" },
  },
  {
    id: "role",
    title: "Role-play practice",
    body: "Learners choose a role-play, practise the conversation, then the twin debriefs them using your methodology.",
    icon: ICONS.role,
    url: "yourcourse.com/role-play",
    screen: "roleplay",
    lines: [
      { kind: "tw", text: "As your buyer: “Honestly, your price is higher than the other quote.”" },
      { kind: "me", text: "I understand. Can I ask what’s included in theirs?" },
      { kind: "db", text: "Debrief: good question. Next time, acknowledge the concern first, then ask." },
    ],
    note: { k: "Debrief in your method", s: "After every practice conversation" },
  },
  {
    id: "deal",
    title: "Deal support",
    body: "Learners share a screenshot of a real conversation with a client or buyer and get their next move.",
    icon: ICONS.deal,
    url: "yourcourse.com/deals",
    screen: "call",
    on: "clip",
    left: "16 min left",
    lines: [
      { kind: "file", text: "chat-with-client.png" },
      { kind: "me", text: "They went quiet after my proposal. What should I send?" },
      { kind: "tw", text: "Check in on their timeline, not the decision: “When are you hoping to have this in place?”" },
    ],
    note: { k: "Next move, ready to send", s: "Read from the chat they shared" },
  },
  {
    id: "money",
    title: "A new income stream",
    body: "Embed your twin on your own website. Learners pay as they go, topping up minutes when they need them, and payments come straight to your account.",
    icon: ICONS.money,
    url: "yourwebsite.com/practice",
    screen: "embed",
    lines: [
      { kind: "pay", text: "30-minute top-up received · paid straight to your account" },
      { kind: "me", text: "Hi! I’ve topped up 30 minutes. Can we practise my pricing conversation?" },
      { kind: "tw", text: "Great, let’s start. I’ll play your buyer." },
    ],
    note: { k: "Paid straight to you", s: "Learners top up minutes as they go" },
  },
];

const clamp = (x: number) => Math.max(0, Math.min(1, x));

const SCENARIOS = [
  { who: "Buyer", title: "Price objection", text: "The buyer says your quote is too high." },
  { who: "Buyer", title: "Hesitant client", text: "They like it but keep delaying the decision." },
  { who: "Team member", title: "Difficult team member", text: "Give feedback without losing them." },
];

/** Scrolling distance, as a share of the screen's height, that each use case holds the pin for. */
const STEP_VH = 0.5;
/** How long each use case stays up before the next one takes over (when the section is not pinned). */
const ROTATE_MS = 8000;
/** After a visitor picks one, stay on it this long. */
const HOLD_MS = 16000;
/** Gap before the first message, and between messages. */
const FIRST_MS = 500;
const GAP_MS = 1200;

/* --------------------------------------------------------------- the screens */

function Twin({ small = false }: { small?: boolean }) {
  return (
    <div className={small ? "ucs-tile ucs-tile--sm" : "ucs-tile"}>
      <span className="ucs-orb" aria-hidden="true">
        <LogoSymbol size={small ? 22 : 34} />
      </span>
      <span className="ucs-tag">Your twin</span>
    </div>
  );
}

function Controls({ on }: { on?: "mic" | "clip" }) {
  const c = (children: ReactNode, key: string) => (
    <span key={key} className={on === key ? "on" : undefined}>
      {children}
    </span>
  );
  return (
    <div className="ucs-ctrl" aria-hidden="true">
      {c(glyph(<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>, 18), "mic")}
      {c(glyph(<path d="M4 5h16v11H9l-5 4z" />, 18), "chat")}
      {c(glyph(<path d="M21 12l-8.5 8.5a5 5 0 0 1-7-7L14 5a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 8" />, 18), "clip")}
      <span className="end">{glyph(<path d="M3 14c5-5 13-5 18 0l-2.5 2.5-3-1.5v-2.5a10 10 0 0 0-5 0V15l-3 1.5z" />, 20)}</span>
    </div>
  );
}

function Message({ line }: { line: Line }) {
  switch (line.kind) {
    case "clip":
      return (
        <p className="ucs-ln ucs-ln--clip">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          {line.text}
        </p>
      );
    case "file":
      return (
        <p className="ucs-ln ucs-ln--file">
          <span className="ucs-thumb" aria-hidden="true"><i /><i /><i /></span>
          {line.text}
        </p>
      );
    case "pay":
      return <p className="ucs-ln ucs-ln--pay">{line.text}</p>;
    default:
      return <p className={`ucs-ln ucs-ln--${line.kind}`}>{line.text}</p>;
  }
}

/** The inside of one use case's window: what the learner sees. */
function Body({ item, shown, leaving }: { item: Case; shown: number; leaving?: boolean }) {
  /* "Thinking…" gives way to the answer rather than stacking with it. */
  const visible = item.lines.filter((l, i) => i < shown && !(l.kind === "sys" && i < shown - 1));
  const lines = (
    <div className="ucs-lines" aria-live={leaving ? "off" : "polite"}>
      {visible.map((line) => (
        <Message key={line.text} line={line} />
      ))}
    </div>
  );

  return (
    <div className={`ucs-body ucs--${item.screen}${leaving ? " is-leaving" : ""}`} aria-hidden={leaving ? true : undefined}>
      {item.screen === "call" ? (
        <>
          <div className="ucs-top">
            <span className="ucs-brand"><LogoSymbol size={15} />TrainerTwin</span>
            <span className="ucs-pill">{item.left}</span>
          </div>
          <Twin />
          {lines}
          <Controls on={item.on} />
        </>
      ) : null}

      {item.screen === "roleplay" ? (
        <>
          <p className="ucs-head">Choose a role-play</p>
          <div className="ucs-grid">
            {SCENARIOS.map((s, k) => (
              <div key={s.title} className={k === 0 ? "ucs-card sel" : "ucs-card"}>
                <span>{s.who}</span>
                <b>{s.title}</b>
                <small>{s.text}</small>
              </div>
            ))}
          </div>
          {lines}
        </>
      ) : null}

      {item.screen === "embed" ? (
        <>
          <div className="ucs-embed">
            <div className="ucs-embed-copy">
              <b>Practise with my twin</b>
              <small>Ask questions and role-play any time, in my voice and style.</small>
              <em>Pay as you go <span>· top up any time</span></em>
              <span className="ucs-buy">Top up 30 minutes</span>
            </div>
            <Twin small />
          </div>
          {lines}
        </>
      ) : null}
    </div>
  );
}

/**
 * One use case, shown the way learners see it. The window itself stays put when
 * you switch: only its title and its inside change, and the inside cross-fades
 * from the old one to the new one, so nothing pops out and back in.
 */
function Screen({ item, shown }: { item: Case; shown: number }) {
  /* The last screen shown, kept for a moment so it can fade out as the next
     one fades in. Worked out while rendering so there is never a frame with
     neither. */
  const [snap, setSnap] = useState({ item, shown });
  const [out, setOut] = useState<{ item: Case; shown: number } | null>(null);
  if (snap.item.id !== item.id) {
    setOut(snap);
    setSnap({ item, shown });
  } else if (snap.shown !== shown) {
    setSnap({ item, shown });
  }
  useEffect(() => {
    if (!out) return;
    const t = window.setTimeout(() => setOut(null), 260);
    return () => window.clearTimeout(t);
  }, [out]);

  return (
    <div className="ucs">
      <div className="ucs-bar">
        <i /><i /><i />
        <span>{item.url}</span>
      </div>
      <div className="ucs-stack">
        {out ? <Body key={`out-${out.item.id}`} item={out.item} shown={out.shown} leaving /> : null}
        <Body key={item.id} item={item} shown={shown} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- the section */

/**
 * "What coaches are exploring with their twins": five ways in, and the product
 * screen for whichever one is chosen.
 *
 * On a wide screen the list and the screen pin while you scroll, and the
 * scroll itself walks through the five: each one holds for a stretch, a rail
 * down the list fills as you go, and a small card floats beside the screen once
 * its messages have landed. A click on a row scrolls to it. On a phone, a
 * short screen, or with reduced motion nothing pins: the five take turns on
 * their own and a tap picks one.
 */
export function UseCases() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pinBox = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const [shown, setShown] = useState(0);
  const [visible, setVisible] = useState(false);
  const holdUntil = useRef(0);
  const [still, setStill] = useState(false);
  const [pinned, setPinned] = useState(false);
  /* Pause holds the screen where it is; replay plays the open one again. */
  const [paused, setPaused] = useState(false);
  const [replay, setReplay] = useState(0);
  /* Where the pin starts and how far the scroll runs, in the page's own (zoomed) pixels. */
  const geo = useRef({ on: false, top: 96, travel: 1 });

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  /* Only runs while the section is on screen. */
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* The pin: the scroll position picks the use case. */
  useEffect(() => {
    const sec = section.current;
    const tr = track.current;
    const box = pinBox.current;
    if (!sec || !tr || !box) return;
    const wide = window.matchMedia("(min-width: 901px) and (min-height: 560px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const zoom = () => parseFloat(getComputedStyle(document.body).zoom) || 1;
    let frame = 0;
    let last = -1;

    const measure = () => {
      const z = zoom();
      const on = wide.matches && !reduced.matches;
      geo.current.on = on;
      setPinned(on);
      if (!on) {
        sec.style.removeProperty("--uc-track");
        sec.style.removeProperty("--uc-top");
        last = -1;
        return;
      }
      const vh = window.innerHeight / z;
      const h = box.offsetHeight;
      const step = Math.max(240, Math.round(vh * STEP_VH));
      geo.current.top = Math.max(88, Math.round((vh - h) / 2));
      geo.current.travel = step * (CASES.length - 1);
      sec.style.setProperty("--uc-top", `${geo.current.top}px`);
      sec.style.setProperty("--uc-track", `${h + geo.current.travel}px`);
    };

    const paint = () => {
      frame = 0;
      if (!geo.current.on) return;
      const z = zoom();
      const r = tr.getBoundingClientRect();
      const q = clamp((geo.current.top - r.top / z) / geo.current.travel);
      const idx = Math.min(CASES.length - 1, Math.floor(q * CASES.length));
      sec.style.setProperty("--uc-sp", (q * CASES.length - idx).toFixed(4));
      if (idx !== last) {
        last = idx;
        setCur(idx);
      }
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
    wide.addEventListener("change", onResize);
    void document.fonts?.ready.then(onResize);
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
      wide.removeEventListener("change", onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /* A new use case, or a replay, starts the screen from the top. */
  useEffect(() => {
    setShown(still ? CASES[cur].lines.length : 0);
  }, [cur, still, replay]);

  /* Then its messages arrive one after another, holding while paused. */
  useEffect(() => {
    const total = CASES[cur].lines.length;
    if (still || paused || shown >= total) return;
    const t = window.setTimeout(() => setShown((k) => k + 1), shown === 0 ? FIRST_MS : GAP_MS);
    return () => window.clearTimeout(t);
  }, [cur, shown, still, paused, replay]);

  /* Then the next use case takes over, unless someone has just picked one.
     Pinned, the scroll decides instead. */
  useEffect(() => {
    if (still || !visible || pinned || paused) return;
    const id = window.setInterval(() => {
      if (Date.now() < holdUntil.current) return;
      setCur((c) => (c + 1) % CASES.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [still, visible, pinned, paused]);

  const pick = (i: number) => {
    setPaused(false);
    if (geo.current.on && track.current) {
      /* Pinned: scroll to the middle of that use case's stretch. */
      const z = parseFloat(getComputedStyle(document.body).zoom) || 1;
      const r = track.current.getBoundingClientRect();
      const now = (geo.current.top - r.top / z) / geo.current.travel;
      const want = (i + 0.5) / CASES.length;
      window.scrollBy({ top: (want - now) * geo.current.travel * z, behavior: still ? "auto" : "smooth" });
      return;
    }
    holdUntil.current = Date.now() + HOLD_MS;
    setCur(i);
  };

  const item = CASES[cur];
  const done = shown >= item.lines.length;

  return (
    <section ref={section} className="sec tt-night" id="modes" aria-labelledby="modes-h">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Use cases</span>
          <h2 id="modes-h">What coaches are exploring with their twins</h2>
          <p>These are the ways coaches, trainers and professors are exploring their twins with us.</p>
        </div>

        <div ref={track} className="uc-walk" data-pinned={pinned ? "true" : "false"}>
          <div ref={pinBox} className="uc-pin">
            <div className="uc" data-reveal data-reveal-delay="100">
              <div className="uc-list" role="tablist" aria-label="Ways coaches use their twins">
                {CASES.map((c, i) => (
                  <div key={c.id} className="uc-step" data-on={i === cur ? "true" : "false"}>
                    <button
                      type="button"
                      role="tab"
                      id={`uc-tab-${c.id}`}
                      aria-selected={i === cur}
                      aria-controls="uc-screen"
                      className="uc-step-head"
                      onClick={() => pick(i)}
                    >
                      <span className="uc-num" aria-hidden="true">{c.icon}</span>
                      <span className="uc-name">{c.title}</span>
                    </button>
                    <div className="uc-step-body">
                      <div className="uc-step-inner">
                        <span className="uc-step-line" aria-hidden="true">
                          <span className="uc-step-fill" />
                        </span>
                        <p className="uc-step-title">{c.body}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="uc-stage" id="uc-screen" role="tabpanel" aria-labelledby={`uc-tab-${item.id}`}>
                {still ? null : (
                  <div className="uc-ctrl">
                    <button
                      type="button"
                      aria-label={paused ? "Play" : "Pause"}
                      aria-pressed={paused}
                      onClick={() => setPaused((p) => !p)}
                    >
                      {paused
                        ? glyph(<path d="M8 5.5v13l10-6.5z" fill="currentColor" stroke="none" />, 16)
                        : glyph(<path d="M9 6v12M15 6v12" strokeWidth={2.4} />, 16)}
                    </button>
                    <button
                      type="button"
                      aria-label="Play this again"
                      onClick={() => {
                        setPaused(false);
                        setReplay((k) => k + 1);
                      }}
                    >
                      {glyph(<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5" />, 16)}
                    </button>
                  </div>
                )}
                <div className="uc-screen-box">
                  <div className="uc-swap">
                    <Screen item={item} shown={shown} />
                  </div>
                  {done ? (
                    <div key={`${item.id}-${replay}`} className="uc-note" aria-hidden="true">
                      <span className="uc-note-orb">
                        <LogoSymbol size={15} />
                      </span>
                      <span className="uc-note-tx">
                        <b>{item.note.k}</b>
                        <small>{item.note.s}</small>
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="uc-idea" data-reveal data-reveal-delay="150">
          <span className="uc-idea-ic" aria-hidden="true">
            {glyph(
              <>
                <path d="M4 13a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
                <path d="M15 13a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2z" />
                <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
              </>,
              22,
            )}
          </span>
          <div className="uc-idea-tx">
            <b>Have a different idea for your twin?</b>
            <span>We’d be happy to explore it with you.</span>
          </div>
          <SpecularButton
            href="#early-access"
            size="md"
            className="uc-idea-go"
            radius={999}
            tint="#ffffff"
            tintOpacity={0.06}
            textColor="#ffffff"
            lineColor="#ffffff"
            baseColor="#6b6b6b"
            idleIntensity={0.45}
            shineSize={14}
            shineFade={40}
            thickness={1.4}
            proximity={300}
          >
            Tell us your requirement
          </SpecularButton>
        </div>
      </div>
    </section>
  );
}
