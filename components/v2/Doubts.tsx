"use client";

import { useState } from "react";
import { SpecularButton } from "./SpecularButton";

/** "Still having doubts?" — a one-field contact under the FAQ. */
export function Doubts() {
  const [value, setValue] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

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
          {/* The same glass button as "Tell us your requirement", as a dark pill on the light card. */}
          <SpecularButton
            type="submit"
            disabled={state === "sending"}
            size="md"
            className="doubts-go"
            radius={999}
            tint="#131417"
            tintOpacity={1}
            textColor="#ffffff"
            lineColor="#ffffff"
            baseColor="#6b6b6b"
            idleIntensity={0.45}
            shineSize={14}
            shineFade={40}
            thickness={1.4}
            proximity={300}
          >
            {state === "sending" ? "Sending…" : "Send"}
          </SpecularButton>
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
