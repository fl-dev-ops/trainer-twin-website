import type { Metadata } from "next";
import { NovemberHome } from "@/components/home-nov/NovemberHome";
import { fontNovBody, fontNovDisplay } from "../fonts-nov";

export const metadata: Metadata = {
  title: "Monthly Digest — TrainerTwin",
  description:
    "TrainerTwin November 2026 digest: 20+ coaches in 50 days, AI twins, roleplays, and how your twin is built in 7 days.",
};

export default function DigestPage() {
  return (
    <NovemberHome
      className={`${fontNovDisplay.variable} ${fontNovBody.variable}`}
      initialDigestOpen
    />
  );
}
