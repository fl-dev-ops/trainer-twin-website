"use client";

import { useState } from "react";

/** "Still having doubts?" — a one-field contact under the FAQ. */
export function Doubts() {
  const [value, setValue] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const send = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!value.trim()) return;
    setState("sending");
    try {
      const body = new FormData();
      body.append("contact", value.trim());
      const res = await fetch("/api/invite", { method: "POST", body });
      if (!res.ok) throw new Error();
      setState("sent");
    } catch {
      setState("error");
    }
  };

  return (
    <form className="doubts" onSubmit={send} noValidate>
      <p className="doubts-title">Still having doubts?</p>
      <p className="doubts-sub">
        Share your email or WhatsApp. We’ll get back within 24&nbsp;hrs.
      </p>
      {state === "sent" ? (
        <p className="doubts-thanks" role="status">
          Thanks. We’ll get back within 24&nbsp;hrs.
        </p>
      ) : (
        <div className="doubts-row">
          <input
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Email or WhatsApp"
            aria-label="Your email or WhatsApp"
            autoComplete="email"
          />
          <button type="submit" disabled={state === "sending"}>
            {state === "sending" ? "Sending…" : "Send"}
          </button>
        </div>
      )}
      {state === "error" ? (
        <p className="doubts-error" role="alert">
          We couldn’t send that. Please try again.
        </p>
      ) : null}
    </form>
  );
}
