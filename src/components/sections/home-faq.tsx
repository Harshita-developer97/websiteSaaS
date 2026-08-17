"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";

const faqs = [
  { q: "What is Nexora?", a: "Nexora is a modern SaaS platform that helps businesses manage their workflows, customers, teams and business operations from one centralized platform. It combines project management, CRM, analytics and automation into a single, intuitive interface." },
  { q: "Who is Nexora for?", a: "Nexora is built for businesses of all sizes — from early-stage startups to established enterprises. Whether you are a solopreneur, a growing team or a large organization, Nexora scales to fit your needs." },
  { q: "How does the platform work?", a: "After signing up, you create your workspace, invite your team and start adding your data. You can import from existing tools, set up workflows and automate repetitive tasks. Everything is accessible from a single dashboard." },
  { q: "Is there a free trial?", a: "Yes! Nexora offers a free trial on all paid plans. You can explore all features without any commitment during the trial period." },
  { q: "Do I need a credit card?", a: "No. You can start your free trial without entering any payment information. You only provide payment details when you choose to subscribe to a paid plan." },
  { q: "Can I change my plan?", a: "Absolutely. You can upgrade or downgrade your plan at any time from your account settings. Changes take effect immediately and billing is prorated." },
  { q: "Can I cancel anytime?", a: "Yes, you can cancel your subscription at any time with no penalties. You will continue to have access until the end of your current billing period." },
  { q: "Does Nexora integrate with other tools?", a: "Nexora integrates with popular tools including Google Workspace, Slack, Microsoft Teams, Stripe, Zapier, HubSpot, Salesforce and many more. We also offer a REST API for custom integrations." },
  { q: "Is my data secure?", a: "Yes. We use industry-standard encryption for data at rest and in transit. Our infrastructure is hosted on secure, SOC 2 Type II certified data centers. We also offer enterprise-grade security features like SSO and SAML." },
  { q: "Do you offer enterprise plans?", a: "Yes, we offer custom enterprise plans with dedicated support, custom integrations, advanced security features and SLA guarantees. Contact our sales team to discuss your specific requirements." },
];

export function HomeFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <SectionWrapper id="faq">
      <SectionHeader
        badge="FAQ"
        title="Frequently Asked Questions."
        description="Everything you need to know about Nexora."
      />

      <div className="max-w-3xl mx-auto space-y-2">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="border border-slate-200 rounded-xl overflow-hidden bg-white"
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex items-center justify-between w-full px-5 py-4 text-left"
            >
              <span className="text-sm font-medium text-slate-900">{faq.q}</span>
              <motion.div
                animate={{ rotate: open === i ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </motion.div>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-4 text-sm text-slate-500 leading-relaxed">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}