import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";
import { SEGMENTS } from "@/lib/segments";

export const metadata: Metadata = {
  title: `${SEGMENTS.brands.product} — Orange Cart`,
  description: SEGMENTS.brands.subhead,
};

export default function BrandsPage() {
  return <LandingPage segment={SEGMENTS.brands} />;
}
