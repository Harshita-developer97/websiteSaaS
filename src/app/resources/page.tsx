import type { Metadata } from "next";
import { ResourcesContent } from "@/components/sections/resources-content";

export const metadata: Metadata = {
  title: "Resources & Blog",
  description:
    "Explore expert guides, industry insights, and actionable tips to help your business work smarter and grow faster. Stay ahead with the latest from Nexora.",
  openGraph: {
    title: "Resources & Blog | Nexora",
    description:
      "Expert guides, industry insights, and actionable tips to help your business work smarter and grow faster.",
  },
};

export default function ResourcesPage() {
  return <ResourcesContent />;
}
