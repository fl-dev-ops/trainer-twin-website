import { BuildTwin } from "./BuildTwin";
import { FilmDialog, Header, Hero } from "./Hero";
import { HowItWorks } from "./HowItWorks";
import { Closing, Coaches, Team } from "./Proof";
import { UseCases } from "./UseCases";

/** The 2026 homepage. Styles live in app/(home)/site26.css, scoped under .s26. */
export function Site26({ className = "" }: { className?: string }) {
  return (
    <div className={`s26 ${className}`.trim()}>
      <a className="s26-skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <HowItWorks />
        <UseCases />
        <Coaches />
        <BuildTwin />
        <Team />
      </main>
      <Closing />
      <FilmDialog />
    </div>
  );
}
