import type { Metadata } from "next";
import { CompareTwin, type CompareColumn } from "@/components/v2/CompareTwin";
import { EarlyAccessSteps } from "@/components/v2/EarlyAccessSteps";
import { FoundingTrainers } from "@/components/v2/FoundingTrainers";
import { HeroV3 } from "@/components/v2/HeroV3";
import { HeroVideo } from "@/components/v2/HeroVideo";
import { PageFooter } from "@/components/v2/PageFooter";
import { SiteHeader } from "@/components/v2/SiteHeader";
import { WantToTwin } from "@/components/v2/WantToTwin";
import { NAV_HOME } from "@/components/v2/nav";
import { Faq } from "@/components/v2/Faq";
import { BulbIcon, ConfusedIcon } from "@/components/v2/FootIcons";
import { OpenFold } from "@/components/v2/OpenFold";
import { UseCases } from "@/components/v2/UseCases";
import { Team } from "@/components/v2/Team";
import { Vision } from "@/components/v2/Vision";
import { SetupSteps } from "@/components/v2/SetupSteps";
import { ScrollEffects } from "@/components/landing2/ScrollEffects";
import type { FooterColumn } from "@/components/landing2/SiteFooter";

/* A working copy of the home page for the December changes. Kept out of search
   results so it never competes with the real homepage. */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "TrainerTwin (v2): meet your AI twin in 7 days",
  description:
    "We build your AI twin demo from your public courses, videos, books or posts. For coaches, trainers and professors.",
};

const COMPARE: CompareColumn[] = [
  {
    key: "presence",
    title: "Most AI twins",
    icon: "video",
    featured: false,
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
    icon: "face",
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

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Product",
    links: NAV_HOME.map((item) => ({ label: item.label, href: item.href })),
  },
  {
    heading: "Domains",
    links: [
      { label: "Sales", href: "#modes" },
      { label: "Communication", href: "#modes" },
      { label: "Career & leadership", href: "#modes" },
      { label: "Technical education", href: "#modes" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Careers", href: "/careers" },
      { label: "Equity program", href: "/invite" },
      { label: "Privacy policy", href: "/privacy" },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/company/trainertwin",
      },
    ],
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader
        nav={NAV_HOME}
        mobileMenu
        ctaLabel="Build my free demo"
        logoSize={16.5}
      />
      <main id="top">
        <HeroV3
          eyebrow="FOR COACHES, TRAINERS AND PROFESSORS"
          headline={
            <WantToTwin
              inline
              lead="Meet your"
              asks={["AI twin"]}
              tail="in 7 days."
            />
          }
          lede="We build your demo from your public courses, videos, books or posts."
          ctaLabel="Build my free demo"
          assurances={["No private content needed", "Your IP stays yours"]}
          media={<HeroVideo />}
          partnersLabel="Part of"
          partners={[
            { name: "Microsoft for Startups", src: "/home-v3/microsoft.png", width: 24, height: 24 },
            { name: "AWS Activate", src: "/home-v3/aws.png", width: 28, height: 28 },
            { name: "NVIDIA Inception", src: "/v2/partners/nvidia.png", width: 36, height: 24 },
            { name: "Startup India" },
          ]}
          centered
        />
        <CompareTwin
          id="twin"
          light
          vs={false}
          art={false}
          columns={COMPARE}
          head={{
            eyebrow: "Our difference",
            title: "What’s a twin?",
            body: "A version of you that your learners, audience and coachees can reach anytime.",
          }}
        />
        <OpenFold />
        <UseCases />
        <SetupSteps />
        <FoundingTrainers eyebrow="Who’s exploring" headClassName="home-how-head" />
        <Team />
        <Faq />
        <Vision />
      </main>
      <PageFooter
        cta={<EarlyAccessSteps />}
        nav={NAV_HOME}
        columns={FOOTER_COLUMNS}
        logoSize={16.5}
        layout="v3"
        eyebrow="Early access"
        title="Join the community today."
        body="Tell us about your coaching. It takes 1 minute."
        points={["Sales", "Communication", "Career & leadership", "Technical education"]}
        pointsNote="Ireland · UK · Sweden · Switzerland · Italy · UAE · South Africa · India · Singapore · Australia"
      />
      <ScrollEffects />
    </>
  );
}
