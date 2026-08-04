import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";
import { SEGMENTS } from "@/lib/segments";

export const metadata: Metadata = {
  title: `${SEGMENTS.creators.product} — Orange Cart`,
  description: SEGMENTS.creators.subhead,
};

export default function CreatorsPage() {
  return <LandingPage segment={SEGMENTS.creators} />;
}
