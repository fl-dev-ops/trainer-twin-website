"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";

/** Same two questions the November page asks, as chips. */
const USES = ["AI Twin", "Roleplay Practice", "Other"] as const;
const CLIENTS = ["1–10", "10–50", "50–100", "100+ (Enterprise)"] as const;

/**
 * The footer's invite form: two chip questions, where to find your work, and
 * where to send the demo. Posts to /api/invite, with use cases sent as `goals`
 * and the client count as `earnings`, the two list fields the sheet already has.
 */
export function EarlyAccessSteps() {
  const [uses, setUses] = useState<string[]>([]);
  const [clients, setClients] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [error, setError] = useState("");

  const toggleUse = (use: string) =>
    setUses((list) =>
      list.includes(use) ? list.filter((item) => item !== use) : [...list, use],
    );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const contact = String(data.get("contact") || "").trim();
    const link = String(data.get("link") || "").trim();

    if (!uses.length) return setError("Pick at least one use case.");
    if (!clients) return setError("Pick how many clients you serve.");
    if (!contact)
      return setError(
        "Add an email or WhatsApp number so we know where to send your demo.",
      );

    setSubmitting(true);
    setError("");
    const body = new FormData();
    body.append("contact", contact);
    if (link) body.append("link", link);
    uses.forEach((use) => body.append("goals", use));
    body.append("earnings", `${clients} clients`);

    try {
      const res = await fetch("/api/invite", { method: "POST", body });
      if (!res.ok) throw new Error();
      setSubmitted(contact);
    } catch {
      setError("We could not send that. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="ea ea-done" role="status">
        <span className="ea-done-mark" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 8.5l3 3 6-7" />
          </svg>
        </span>
        <h3>Your twin is on its way.</h3>
        <p>
          We’ll {submitted.includes("@") ? "email it to" : "send it on WhatsApp to"}{" "}
          <b>{submitted}</b> within 7 days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="ea-form" noValidate aria-label="Build my free demo">
      <div className="ea">
        <fieldset className="ea-q">
          <legend>Which use case(s) are you building for?</legend>
          <div className="ea-chips">
            {USES.map((use) => (
              <button
                key={use}
                type="button"
                className="ea-chip"
                aria-pressed={uses.includes(use)}
                onClick={() => toggleUse(use)}
              >
                {use}
              </button>
            ))}
          </div>
          <p className="ea-hint">Pick all that apply.</p>
        </fieldset>

        <fieldset className="ea-q">
          <legend>How many clients do you serve?</legend>
          <div className="ea-chips">
            {CLIENTS.map((count) => (
              <button
                key={count}
                type="button"
                className="ea-chip"
                aria-pressed={clients === count}
                onClick={() => setClients(count)}
              >
                {count}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="ea-fields">
          <Input
            name="link"
            label="To build your twin, where can we find your work?"
            type="text"
            autoComplete="url"
            placeholder="Website, LinkedIn, YouTube, podcast or course"
          />
          <p className="ea-hint">One link is enough to begin.</p>
          <Input
            name="contact"
            label="Where should we send your demo?"
            type="text"
            autoComplete="email"
            placeholder="Email or WhatsApp"
          />
        </div>

        <div className="ea-actions" style={{ flexDirection: "column", alignItems: "stretch", gap: "var(--tt-space-3)" }}>
          {error ? (
            <p role="alert" className="font-ui text-[13px] text-danger text-center">
              {error}
            </p>
          ) : null}
          <Button variant="strong" size="xl" type="submit" disabled={submitting} className="ea-go">
            {submitting ? "Sending…" : "Build my Demo"}
          </Button>
          <p className="ea-consent">
            By sending this, you agree to our <a href="/privacy">privacy policy</a>.
          </p>
        </div>
      </div>
    </form>
  );
}
