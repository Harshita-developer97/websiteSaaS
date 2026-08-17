import type { Metadata } from "next";
import { FeaturesContent } from "@/components/sections/features-content";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore all of Nexora's powerful features — from smart dashboards and workflow management to advanced analytics, automation, and seamless integrations. Everything you need to work smarter.",
  openGraph: {
    title: "Features | Nexora",
    description:
      "Explore all of Nexora's powerful features — smart dashboards, workflow management, automation, analytics, and more.",
  },
};

export default function FeaturesPage() {
  return <FeaturesContent />;
}
