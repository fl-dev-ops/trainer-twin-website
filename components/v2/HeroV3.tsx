import type { ReactNode } from "react";
import { CursorGrid } from "@/components/CursorGrid";
import { CtaLink } from "./CtaLink";
import { SpecularButton } from "./SpecularButton";
import { HeroGlass } from "./HeroGlass";
import { HeroV3Pills } from "./HeroV3Pills";
import { ShinyText } from "./ShinyText";
import { WantToTwin } from "./WantToTwin";

/**
 * Figma node 717:9911 — the v3 hero only. Original home routes keep `Hero`.
 */
export function HeroV3({
  eyebrow = "AI TWIN FOR EVERY EXPERT",
  headline = <WantToTwin />,
  lede = "TrainerTwin turns your knowledge and persona into a version of you that your people can reach whenever they need. It talks like you, teaches like you and thinks like you.",
  centered = false,
  ctaLabel = "Request a demo",
  assurances,
  partnersLabel,
  partners,
  media,
}: {
  eyebrow?: string;
  headline?: ReactNode;
  lede?: ReactNode;
  /** Homepage: copy centred on its own, no pills column beside it. */
  centered?: boolean;
  /** The primary button's text. */
  ctaLabel?: string;
  /** Short reassurances under the button, each with a tick. */
  assurances?: string[];
  /** Replaces the Microsoft / AWS trust line: a label and the names after it. */
  partnersLabel?: string;
  partners?: Array<{ name: string; src?: string; width?: number; height?: number }>;
  /** Sits last in the hero copy, under the partners: the hero video. */
  media?: ReactNode;
} = {}) {
  return (
    <section className={centered ? "hero hero--v3 hero--centered" : "hero hero--v3"}>
      <div className="hero-v3-wash" aria-hidden="true" />
      {centered ? (
        <HeroGlass />
      ) : (
        <div className="hero-v3-corners" aria-hidden="true" />
      )}
      <div className="hero-v3-cursor" aria-hidden="true">
        <CursorGrid
          cellSize={48}
          radius={150}
          color="#fe5900"
          falloff="smooth"
          maxOpacity={0.45}
          fillOpacity={0.12}
          lineWidth={1.1}
          cellRadius={3}
          holdTime={140}
          fadeDuration={1500}
          pulseSpeed={520}
          gridOpacity={0}
          gridColor="#e7ebf1"
        />
      </div>
      <div className="hero-v3-inner">
        <div className="hero-v3-col hero-v3-col--copy">
          <div className="hero-v3-copy">
            <p className="hero-v3-eyebrow">
              <ShinyText
                text={eyebrow}
                color="#d4c08a"
                shineColor="#ffffff"
                direction="right"
              />
            </p>
            <div className="hero-v3-titleblock">
              {headline}
              <p className="hero-v3-lede">{lede}</p>
            </div>
          </div>

          <SpecularButton
            href="#early-access"
            size="md"
            className="hero-v3-specular"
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
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M16 19a1 1 0 0 1 0 -2a1 1 0 0 0 1 -1c0 -1.333 2 -1.333 2 0a1 1 0 0 0 1 1c1.333 0 1.333 2 0 2a1 1 0 0 0 -1 1c0 1.333 -2 1.333 -2 0a1 1 0 0 0 -1 -1" />
              <path d="M3 11a5 5 0 0 0 5 -5c0 -1.333 2 -1.333 2 0a5 5 0 0 0 5 5c1.333 0 1.333 2 0 2a5 5 0 0 0 -5 5a1 1 0 0 1 -2 0a5 5 0 0 0 -5 -5c-1.333 0 -1.333 -2 0 -2" />
              <path d="M16 7a1 1 0 0 1 0 -2a1 1 0 0 0 1 -1c0 -1.333 2 -1.333 2 0a1 1 0 0 0 1 1c1.333 0 1.333 2 0 2a1 1 0 0 0 -1 1c0 1.333 -2 1.333 -2 0a1 1 0 0 0 -1 -1" />
            </svg>
            {ctaLabel}
          </SpecularButton>

          {assurances?.length ? (
            <ul className="hero-assure">
              {assurances.map((line) => (
                <li key={line}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8.5l3.2 3L13 4.5" />
                  </svg>
                  {line}
                </li>
              ))}
            </ul>
          ) : null}

          {partners?.length ? (
            <div className="hero-v3-trust">
              <p>{partnersLabel ?? "Part of"}</p>
              <div className="hero-v3-backers">
                {partners.map((partner, i) => (
                  <span key={partner.name} className="hero-v3-backer-wrap">
                    {i > 0 ? (
                      <span className="hero-v3-pipe" aria-hidden="true">
                        |
                      </span>
                    ) : null}
                    <span className="hero-v3-backer">
                      {partner.src ? (
                        <img src={partner.src} alt="" width={partner.width ?? 24} height={partner.height ?? 24} />
                      ) : null}
                      {partner.name}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          ) : partners ? null : (
          <div className="hero-v3-trust">
            <p>Part of Microsoft for Startups &amp; AWS Activate</p>
            <div className="hero-v3-backers">
              <span className="hero-v3-backer">
                <img
                  src="/home-v3/microsoft.png"
                  alt=""
                  width={24}
                  height={24}
                />
                Microsoft for Startups
              </span>
              <span className="hero-v3-pipe" aria-hidden="true">
                |
              </span>
              <span className="hero-v3-backer">
                <img src="/home-v3/aws.png" alt="" width={28} height={28} />
                AWS activate
              </span>
            </div>
          </div>
          )}

          {media ? <div className="hero-v3-media">{media}</div> : null}
        </div>

        {centered ? null : (
          <div className="hero-v3-col hero-v3-col--pills">
            <HeroV3Pills />
          </div>
        )}
      </div>
    </section>
  );
}
