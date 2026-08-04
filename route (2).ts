import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";
import { SEGMENTS } from "@/lib/segments";

export const metadata: Metadata = {
  title: `${SEGMENTS.agencies.product} — Orange Cart`,
  description: SEGMENTS.agencies.subhead,
};

export default function AgenciesPage() {
  return <LandingPage segment={SEGMENTS.agencies} />;
}
