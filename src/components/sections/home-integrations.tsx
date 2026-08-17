"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MessageSquare, CreditCard, Zap, Globe, Database, Phone } from "lucide-react";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";

const integrations = [
  { name: "Google Workspace", desc: "Docs, Sheets, Drive and more", icon: Mail, color: "bg-blue-50 text-blue-600" },
  { name: "Slack", desc: "Team messaging and notifications", icon: MessageSquare, color: "bg-violet-50 text-violet-600" },
  { name: "Microsoft Teams", desc: "Communication and collaboration", icon: MessageSquare, color: "bg-indigo-50 text-indigo-600" },
  { name: "Stripe", desc: "Payment processing and billing", icon: CreditCard, color: "bg-purple-50 text-purple-600" },
  { name: "Zapier", desc: "Connect thousands of apps", icon: Zap, color: "bg-amber-50 text-amber-600" },
  { name: "HubSpot", desc: "Marketing and CRM platform", icon: Database, color: "bg-orange-50 text-orange-600" },
  { name: "Salesforce", desc: "Enterprise CRM and sales", icon: Database, color: "bg-sky-50 text-sky-600" },
  { name: "WhatsApp", desc: "Business messaging", icon: Phone, color: "bg-emerald-50 text-emerald-600" },
];

export function HomeIntegrations() {
  return (
    <SectionWrapper variant="muted" id="integrations">
      <SectionHeader
        badge="Integrations"
        title="Works With The Tools You Already Use."
        description="Connect Nexora with your existing stack and keep everything in sync."
      />

      {/* Central hub visual */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative mb-12"
      >
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {integrations.map((intg, i) => (
            <motion.div
              key={intg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              whileHover={{ y: -4, scale: 1.03 }}
              className="group flex flex-col items-center gap-2 p-4 md:p-5 rounded-2xl border border-slate-200 bg-white hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all w-[140px]"
            >
              <div className={`w-10 h-10 rounded-xl ${intg.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <intg.icon className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold text-slate-900 text-center">{intg.name}</p>
              <p className="text-[10px] text-slate-400 text-center leading-tight">{intg.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Center Nexora hub - visible on desktop */}
        <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-xl shadow-primary/30">
            <span className="text-white font-bold text-xl">N</span>
          </div>
        </div>
      </motion.div>

      <div className="text-center">
        <Link href="/features#integrations">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors"
          >
            Explore All Integrations
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </Link>
      </div>
    </SectionWrapper>
  );
}