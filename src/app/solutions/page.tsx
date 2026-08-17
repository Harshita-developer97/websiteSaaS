import type { Metadata } from "next";
import { SolutionsContent } from "@/components/sections/solutions-content";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Nexora is purpose-built for startups, small businesses, agencies, and enterprise teams. Discover how Nexora adapts to your business needs and helps you work smarter, grow faster.",
  openGraph: {
    title: "Solutions | Nexora",
    description:
      "Discover how Nexora adapts to startups, small businesses, agencies, and enterprise teams.",
  },
};

export default function SolutionsPage() {
  return <SolutionsContent />;
}
