import type { Metadata } from "next";
import { ContactContent } from "@/components/sections/contact-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Nexora team. We'd love to hear about your business and how we can help you work smarter and grow faster.",
  openGraph: {
    title: "Contact | Nexora",
    description:
      "Reach out to Nexora for sales, support, or partnership inquiries. We're here to help.",
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
