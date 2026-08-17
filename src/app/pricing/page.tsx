import type { Metadata } from "next";
import { PricingContent } from "@/components/sections/pricing-content";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing with no hidden fees. Choose the plan that fits your business — from individual teams to enterprise organizations. Start free and scale as you grow.",
  openGraph: {
    title: "Pricing | Nexora",
    description:
      "Simple, transparent pricing with no hidden fees. Start free and scale as you grow with Nexora.",
  },
};

export default function PricingPage() {
  return <PricingContent />;
}
