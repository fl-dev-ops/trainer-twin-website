import type { Metadata } from "next";
import { Site26 } from "@/components/site26/Site26";
import { font26Body, font26Display } from "./fonts-26";

export const metadata: Metadata = {
  title: "TrainerTwin: meet your AI twin in 7 days",
  description:
    "For coaches, trainers and professors. We build a demo of your AI twin from your public courses, videos, books or posts, ready in 7 days.",
};

export default function Home() {
  return <Site26 className={`${font26Display.variable} ${font26Body.variable}`} />;
}
