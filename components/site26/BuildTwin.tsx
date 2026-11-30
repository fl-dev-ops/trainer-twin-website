"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { formatReady, readyDate, startOfToday } from "@/components/home-nov/dates";
import { JOB_OPTIONS, TIME_ZONES, WHO_OPTIONS } from "./data";
import { Icon, sendLead } from "./shared";

/**
 * "Build my free demo": the lead form, then the demo-time picker, then the
 * "still having doubts?" box. Every send goes to /api/invite with the same
 * payloads (and `source` values) the November homepage used, so the Google
 * Sheet keeps receiving the same columns.
 */

const BOOK_DAYS = 5; // the ready day plus the four working days after it
// Demo times: 11:00 am to 8:00 pm India time, every 30 minutes.
const IST_SLOTS: [number, number][] = [];
for (let h = 11; h <= 20; h++) {
  IST_SLOTS.push([h, 0]);
  if (h < 20) IST_SLOTS.push([h, 30]);
}

const ALIAS: Record<string, string> = { "Asia/Calcutta": "Asia/Kolkata", "Asia/Saigon": "Asia/Ho_Chi_Minh", "Europe/Kiev": "Europe/Kyiv" };

function fmt(d: Date, o: Intl.DateTimeFormatOptions, zone?: string) {
  try {
    return d.toLocaleString("en-GB", zone ? { ...o, timeZone: zone } : o);
  } catch {
    return d.toLocaleString("en-GB", o);
  }
}
const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

function Chips({ name, options, value, onToggle }: { name: string; options: string[]; value: Set<string>; onToggle: (v: string) => void }) {
  return (
    <div className="s26-chips" role="group" aria-labelledby={`${name}-label`}>
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={value.has(o)} onClick={() => onToggle(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}

function useSet() {
  const [set, setSet] = useState<Set<string>>(new Set());
  const toggle = (v: string) =>
    setSet((prev) => {
      const next = new Set(prev);
      if (next.has(v)) next.delete(v);
      else next.add(v);
      return next;
    });
  return [set, toggle] as const;
}

export function BuildTwin() {
  const [who, toggleWho] = useSet();
  const [jobs, toggleJobs] = useSet();
  const [step, setStep] = useState<"form" | "done">("form");
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");
  const [contactNeeded, setContactNeeded] = useState(false);
  const lead = useRef({ contact: "", link: "" });
  const openedAt = useRef(0);
  const doneRef = useRef<HTMLDivElement>(null);

  // Dates depend on the visitor's own clock, so they are worked out after mount.
  const [now, setNow] = useState<Date | null>(null);
  const [zones, setZones] = useState<[string, string][]>(TIME_ZONES);
  const [zone, setZone] = useState("Asia/Kolkata");
  useEffect(() => {
    openedAt.current = Date.now();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the visitor's clock and zone only exist in the browser
    setNow(new Date());
    let mine = "";
    try {
      mine = Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {}
    if (ALIAS[mine]) mine = ALIAS[mine];
    if (mine) {
      if (!TIME_ZONES.some(([z]) => z === mine)) setZones([[mine, mine.split("/").pop()!.replace(/_/g, " ")], ...TIME_ZONES]);
      setZone(mine);
    }
  }, []);

  const ready = useMemo(() => (now ? readyDate(now) : null), [now]);
  const bookDays = useMemo(() => {
    if (!ready) return [];
    const out = [new Date(ready)];
    const d = new Date(ready);
    while (out.length < BOOK_DAYS) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) out.push(new Date(d));
    }
    return out;
  }, [ready]);
  const strip = useMemo(() => {
    if (!now || !ready) return [];
    const today = startOfToday(now);
    const span = Math.round((ready.getTime() - today.getTime()) / 86400000);
    return Array.from({ length: span + 1 }, (_, i) => {
      const d = new Date(today);
      d.setDate(d.getDate() + i);
      return { d, state: i === 0 ? "sent" : i === span ? "ready" : "building" };
    });
  }, [now, ready]);

  const [dayIdx, setDayIdx] = useState(0);
  const [picked, setPicked] = useState<Date | null>(null);
  const [booking, setBooking] = useState(false);
  const [bookError, setBookError] = useState("");
  const [booked, setBooked] = useState<{ at: Date; when: string } | null>(null);

  const slots = useMemo(() => {
    const day = bookDays[dayIdx];
    if (!day) return [];
    return IST_SLOTS.map(([h, m]) => new Date(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), h, m) - 330 * 60000));
  }, [bookDays, dayIdx]);
  const zoneName = zones.find(([z]) => z === zone)?.[1] ?? zone;
  const zoneLabel = `${zoneName} (${zone.split("/").pop()?.replace(/_/g, " ")})`;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const honeypot = (form.elements.namedItem("company_website") as HTMLInputElement | null)?.value;
    if (honeypot || Date.now() - openedAt.current < 3000) return;
    const contactInput = form.elements.namedItem("contact") as HTMLInputElement;
    const contact = contactInput.value.trim();
    const link = (form.elements.namedItem("link") as HTMLInputElement).value.trim();
    setFormError("");
    if (!contact) {
      setContactNeeded(true);
      setFormError("Add an email or WhatsApp number so we know where to send your demo.");
      contactInput.focus();
      return;
    }
    setContactNeeded(false);
    setSending(true);
    try {
      await sendLead({ contact, link, audience: [...who].join(", "), goals: [...jobs].join(", "), source: "home-nov" });
    } catch {
      setFormError("We could not send that. Please check your connection and try again.");
      return;
    } finally {
      setSending(false);
    }
    lead.current = { contact, link };
    setNow(new Date()); // a page left open overnight still gets the right dates
    setDayIdx(0);
    setPicked(null);
    setBooked(null);
    setStep("done");
    requestAnimationFrame(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      doneRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      doneRef.current?.focus({ preventScroll: true });
    });
  }

  async function book() {
    if (!picked || booking) return;
    const when = `${fmt(picked, { weekday: "long", day: "numeric", month: "long" }, zone)}, ${fmt(picked, { hour: "numeric", minute: "2-digit", hour12: true }, zone).toUpperCase()}, ${zoneLabel}`;
    setBookError("");
    setBooking(true);
    try {
      await sendLead({
        contact: lead.current.contact,
        link: lead.current.link,
        goals: "Demo time chosen",
        slot: picked.toISOString(),
        slot_text: when,
        timezone: zone,
        source: "home-nov-booking",
      });
      setBooked({ at: picked, when });
    } catch {
      setBookError("We could not save that time. Please try again, or use the box below and we will pick a time with you.");
    } finally {
      setBooking(false);
    }
  }

  const calendarHref = booked
    ? `https://calendar.google.com/calendar/render?${new URLSearchParams({
        action: "TEMPLATE",
        text: "Meet my TrainerTwin",
        dates: `${stamp(booked.at)}/${stamp(new Date(booked.at.getTime() + 30 * 60000))}`,
        details: "The TrainerTwin team shows me the demo twin they built from my public content.",
      })}`
    : "";

  const readyText = ready ? formatReady(ready) : "a week from today";

  return (
    <section className="s26-build" id="build" aria-labelledby="build-title">
      <div className="s26-wrap s26-build-grid">
        <div className="s26-build-lead">
          <h2 id="build-title" className="s26-h2">
            What would you want your twin to handle?
          </h2>
          <p>
            We’ll build it and get it to you by <b>{readyText}</b>.
          </p>
        </div>

        <div className="s26-panel">
          {step === "form" && (
            <form noValidate onSubmit={submit} className="s26-form">
              <div className="s26-hp" aria-hidden="true">
                <label htmlFor="s26-company">Leave this empty</label>
                <input id="s26-company" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <fieldset>
                <legend id="who-label">Who is your twin for?</legend>
                <p className="s26-hint">We shape your twin’s tone and examples around the people it will talk to.</p>
                <Chips name="who" options={WHO_OPTIONS} value={who} onToggle={toggleWho} />
              </fieldset>
              <fieldset>
                <legend id="jobs-label">What should they be able to do with it?</legend>
                <p className="s26-hint">This tells us what to set up in your demo.</p>
                <Chips name="jobs" options={JOB_OPTIONS} value={jobs} onToggle={toggleJobs} />
              </fieldset>
              <div className="s26-field">
                <label htmlFor="s26-link">To build your twin, where can we find your work?</label>
                <p className="s26-hint" id="s26-link-hint">
                  Your website, LinkedIn, YouTube, podcast or course. One link is enough to begin. For the demo we only use public material, and your IP stays yours.
                </p>
                <input id="s26-link" name="link" type="url" inputMode="url" placeholder="https://" aria-describedby="s26-link-hint" />
              </div>
              <div className="s26-field">
                <label htmlFor="s26-contact">Where should we send your demo?</label>
                <p className="s26-hint" id="s26-contact-hint">
                  Email or WhatsApp. We only use it to send your demo and book your walkthrough.
                </p>
                <input
                  id="s26-contact"
                  name="contact"
                  type="text"
                  autoComplete="email"
                  placeholder="you@example.com or +91…"
                  aria-describedby="s26-contact-hint"
                  aria-invalid={contactNeeded || undefined}
                  className={contactNeeded ? "is-invalid" : undefined}
                  onInput={() => contactNeeded && setContactNeeded(false)}
                />
              </div>
              <div className="s26-form-send">
                <button className="s26-btn s26-btn-primary" type="submit" disabled={sending}>
                  {sending ? "Sending…" : "Build my free demo"}
                </button>
                <p className="s26-consent">
                  By sending this, you agree to our <a href="/privacy">privacy policy</a>.
                </p>
              </div>
              {formError && (
                <p className="s26-error" role="alert">
                  {formError}
                </p>
              )}
            </form>
          )}

          {step === "done" && (
            <div className="s26-done" ref={doneRef} tabIndex={-1}>
              <button type="button" className="s26-back" onClick={() => setStep("form")}>
                <Icon.Back /> Back to my answers
              </button>
              <h3>Your twin is on its way.</h3>
              <p>
                It will be ready on <b>{readyText}</b>. Pick a time to see it.
              </p>

              <ol className="s26-strip" aria-label="The week ahead">
                {strip.map(({ d, state }, i) => (
                  <li key={i} className={`is-${state}`}>
                    <span>{fmt(d, { weekday: "short" })}</span>
                    <b>{d.getDate()}</b>
                    <small>{state === "sent" ? "Sent" : state === "ready" ? "Ready" : "Building"}</small>
                  </li>
                ))}
              </ol>

              {!booked && (
                <div className="s26-booking">
                  <div className="s26-booking-head">
                    <p id="s26-days-label">Choose a day</p>
                    <label className="s26-tz">
                      <span>Time zone</span>
                      <select value={zone} onChange={(e) => setZone(e.target.value)}>
                        {zones.map(([z, n]) => (
                          <option key={z} value={z}>
                            {n} ({z.split("/").pop()?.replace(/_/g, " ")})
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <div className="s26-days" role="group" aria-labelledby="s26-days-label">
                    {bookDays.map((d, i) => (
                      <button
                        key={d.toISOString()}
                        type="button"
                        aria-pressed={i === dayIdx}
                        onClick={() => {
                          setDayIdx(i);
                          setPicked(null);
                        }}
                      >
                        <span>{fmt(d, { weekday: "short" })}</span>
                        <b>{d.getDate()}</b>
                        <small>{i === 0 ? "Ready" : fmt(d, { month: "short" })}</small>
                      </button>
                    ))}
                  </div>
                  <div className="s26-slots" role="group" aria-label="Times">
                    {slots.map((at) => {
                      const label = fmt(at, { hour: "numeric", minute: "2-digit", hour12: true }, zone).toUpperCase();
                      const dayShown = fmt(at, { weekday: "short" }, zone);
                      const dayExpected = slots[0] ? fmt(slots[0], { weekday: "short" }, zone) : dayShown;
                      return (
                        <button key={at.toISOString()} type="button" aria-pressed={picked?.getTime() === at.getTime()} onClick={() => setPicked(at)}>
                          {label}
                          {dayShown !== dayExpected ? ` (${dayShown})` : ""}
                        </button>
                      );
                    })}
                  </div>
                  <button type="button" className="s26-btn s26-btn-primary" disabled={!picked || booking} onClick={book}>
                    {booking ? "Booking…" : "Book this time"}
                  </button>
                  {bookError && (
                    <p className="s26-error" role="alert">
                      {bookError}
                    </p>
                  )}
                </div>
              )}

              {booked && (
                <div className="s26-booked" role="status">
                  <p>
                    Booked: <b>{booked.when}</b>. We’ll show you your twin then.
                  </p>
                  <div className="s26-booked-actions">
                    <a className="s26-btn s26-btn-ghost-dark" href={calendarHref} target="_blank" rel="noopener noreferrer">
                      <Icon.Calendar /> Add it to Google Calendar
                    </a>
                    <button type="button" className="s26-back" onClick={() => setBooked(null)}>
                      <Icon.Back /> Change the time
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <Doubts />
    </section>
  );
}

function Doubts() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [needed, setNeeded] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const input = e.currentTarget.elements.namedItem("doubt_contact") as HTMLInputElement;
    const contact = input.value.trim();
    setError("");
    if (!contact) {
      setNeeded(true);
      input.focus();
      return;
    }
    setNeeded(false);
    setSending(true);
    try {
      await sendLead({ contact, goals: "Still having doubts, reply within 24 hours", source: "home-nov-doubts" });
      setSent(true);
    } catch {
      setError("We could not send that. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="s26-wrap">
      <div className="s26-doubts">
        <p>
          <b>Still having doubts?</b> Share your email or WhatsApp. We’ll get back within 24 hrs.
        </p>
        {sent ? (
          <p className="s26-doubts-thanks" role="status">
            <Icon.Check /> Thanks. We’ll get back within 24 hrs.
          </p>
        ) : (
          <form onSubmit={submit} noValidate>
            <input
              name="doubt_contact"
              type="text"
              aria-label="Email or WhatsApp"
              placeholder="Email or WhatsApp"
              autoComplete="email"
              aria-invalid={needed || undefined}
              className={needed ? "is-invalid" : undefined}
              onInput={() => needed && setNeeded(false)}
            />
            <button className="s26-btn s26-btn-light" type="submit" disabled={sending}>
              {sending ? "Sending…" : "Send"}
            </button>
          </form>
        )}
        {error && (
          <p className="s26-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
