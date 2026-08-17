import type { Metadata } from "next";
import { AboutContent } from "@/components/sections/about-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Nexora's mission, values, and the team behind the platform. We're building simpler tools for modern businesses — empowering teams to work smarter, not harder.",
  openGraph: {
    title: "About | Nexora",
    description:
      "Discover the story, mission, and people behind Nexora. We're on a mission to simplify business operations.",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
