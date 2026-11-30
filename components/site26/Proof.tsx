"use client";

import { useState } from "react";
import { COACHES, NOTES, TEAM, WHATSAPP_URL } from "./data";
import { Icon } from "./shared";

/* eslint-disable @next/next/no-img-element -- small static portraits */

export function Coaches() {
  const [picked, setPicked] = useState(1); // Olga: live, with two use cases
  const c = COACHES[picked];

  return (
    <section className="s26-coaches" id="coaches" aria-labelledby="coaches-title">
      <div className="s26-wrap">
        <h2 id="coaches-title" className="s26-h2">
          Coaches around the world are exploring their twins.
        </h2>

        <div className="s26-coaches-grid">
          <ul className="s26-faces" aria-label="Coaches">
            {COACHES.map((coach, i) => (
              <li key={coach.name}>
                <button
                  type="button"
                  aria-pressed={i === picked}
                  aria-label={`${coach.name}, ${coach.meta}`}
                  className={coach.kind === "live" ? "is-live" : undefined}
                  onClick={() => setPicked(i)}
                >
                  <img src={coach.photo} alt="" width={72} height={72} loading="lazy" />
                </button>
              </li>
            ))}
          </ul>

          <article className="s26-coach" aria-live="polite">
            <img src={c.photo} alt="" width={96} height={96} />
            <div>
              <p className={c.kind === "live" ? "s26-status is-live" : "s26-status"}>{c.kind === "live" ? "Live with learners" : "Shown interest, demo built"}</p>
              <h3>{c.name}</h3>
              <p className="s26-coach-meta">{c.meta}</p>
              <ul className="s26-tags" aria-label="Use cases">
                {c.uses.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        <h3 className="s26-h3">What they’ve told us</h3>
        <ul className="s26-notes">
          {NOTES.map((n) => (
            <li key={n.name} className={`s26-note is-${n.kind}`}>
              <div className="s26-note-body">
                {n.kind === "image" && <img src={n.src} alt={n.alt} width={n.w} height={n.h} loading="lazy" />}
                {n.kind === "message" && (
                  <p className="s26-bubble">
                    {n.text}
                    <time>{n.time}</time>
                  </p>
                )}
                {n.kind === "quote" && <blockquote>“{n.text}”</blockquote>}
              </div>
              <div className="s26-note-who">
                {n.kind === "quote" ? (
                  <span className="s26-initial" aria-hidden="true">
                    {n.initial}
                  </span>
                ) : (
                  <img src={n.avatar} alt="" width={36} height={36} loading="lazy" />
                )}
                <span>
                  <b>{n.name}</b>
                  <small>{n.role}</small>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section className="s26-team" id="team" aria-labelledby="team-title">
      <div className="s26-wrap">
        <h2 id="team-title" className="s26-h2">
          The team behind TrainerTwin.
        </h2>
        <ul className="s26-people">
          {TEAM.map((m) => (
            <li key={m.name}>
              <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`}>
                <img src={m.photo} alt="" width={320} height={320} loading="lazy" />
                <span className="s26-person">
                  <b>{m.name}</b>
                  <span>{m.role}</span>
                  <small>{m.cred}</small>
                </span>
                <span className="s26-in" aria-hidden="true">
                  <Icon.LinkedIn size={14} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <>
      <section className="s26-vision" aria-label="Our vision">
        <div className="s26-wrap">
          <p className="s26-vision-label">Our vision</p>
          <p className="s26-vision-line">Imagine every great coach and every great trainer in the world, accessible to every learner who needs them.</p>
        </div>
      </section>
      <footer className="s26-footer">
        <div className="s26-wrap s26-footer-row">
          <span>© {new Date().getFullYear()} TrainerTwin.com</span>
          <span className="s26-footer-links">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>
            <a href="/privacy">Privacy policy</a>
          </span>
        </div>
      </footer>
    </>
  );
}
