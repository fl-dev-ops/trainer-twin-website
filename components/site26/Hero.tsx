"use client";

import { useEffect, useRef, useState } from "react";
import { INTRO_VIDEO, PARTNERS, SOURCES } from "./data";
import { Pyramid } from "./Pyramid";
import { Icon, Mark, openFilm, scrollToId } from "./shared";

const NAV = [
  { id: "how", label: "How it works" },
  { id: "use-cases", label: "Use cases" },
  { id: "coaches", label: "Coaches" },
  { id: "team", label: "Team" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "s26-header is-scrolled" : "s26-header"}>
      <div className="s26-wrap s26-header-row">
        <a className="s26-brand" href="#top" aria-label="TrainerTwin, back to top">
          <Mark size={22} />
          <span>TrainerTwin</span>
        </a>
        <nav aria-label="Sections" className="s26-nav">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(n.id);
              }}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          className="s26-btn s26-btn-primary s26-btn-sm"
          href="#build"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("build");
          }}
        >
          Build my free demo
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="s26-hero" id="top">
      <Pyramid
        mode="hero"
        theme="light"
        className="s26-hero-canvas"
        focus={{ x: 0.74, y: 0.5 }}
        sources={SOURCES}
        label="A coach's courses, videos, books and posts gathering into the six-layer coaching pyramid that becomes their twin."
      />
      <div className="s26-wrap s26-hero-grid">
        <div className="s26-hero-copy">
          <p className="s26-hero-for">For coaches, trainers and professors</p>
          <h1 className="s26-display">
            Meet your AI twin
            <br />
            in 7 days.
          </h1>
          <p className="s26-hero-lede">We build your demo from your public courses, videos, books or posts.</p>
          <div className="s26-hero-actions">
            <a
              className="s26-btn s26-btn-primary"
              href="#build"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("build");
              }}
            >
              Build my free demo
            </a>
            <button type="button" className="s26-btn s26-btn-ghost" onClick={openFilm}>
              <span className="s26-play" aria-hidden="true">
                <Icon.Play size={12} />
              </span>
              Watch the 2-minute film
            </button>
          </div>
          <ul className="s26-assurances">
            <li>
              <Icon.Check /> No private content needed
            </li>
            <li>
              <Icon.Check /> Your IP stays yours
            </li>
          </ul>
        </div>
      </div>
      <div className="s26-wrap s26-partners">
        <span>Part of</span>
        <ul>
          {PARTNERS.map((p) => (
            <li key={p.name}>
              {/* eslint-disable-next-line @next/next/no-img-element -- small static logos */}
              <img src={p.src} alt="" width={p.w} height={p.h} className={p.wordmark ? "is-wordmark" : undefined} />
              {!p.wordmark && <span>{p.name}</span>}
              {p.wordmark && <span className="s26-sr">{p.name}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The 2-minute film, in a native <dialog>: Esc, focus trapping and the backdrop come with it. */
export function FilmDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      ref.current?.showModal();
    };
    window.addEventListener("s26:film", onOpen);
    return () => window.removeEventListener("s26:film", onOpen);
  }, []);

  useEffect(() => {
    if (open) videoRef.current?.play().catch(() => {});
  }, [open]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="s26-film"
      aria-label="See how TrainerTwin works"
      onClose={() => {
        videoRef.current?.pause();
        setOpen(false);
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="s26-film-frame">
        <button type="button" className="s26-film-close" aria-label="Close the film" onClick={close}>
          <Icon.Close />
        </button>
        {open && (
          <video ref={videoRef} src={INTRO_VIDEO.src} poster={INTRO_VIDEO.poster} controls playsInline preload="auto" width={1280} height={720} />
        )}
      </div>
    </dialog>
  );
}
