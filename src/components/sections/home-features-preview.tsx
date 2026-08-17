"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Workflow,
  Users,
  Zap,
  BarChart3,
  MessageSquare,
  FileText,
  Plug,
  ArrowRight,
} from "lucide-react";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";

const features = [
  {
    icon: LayoutDashboard,
    title: "Smart Dashboard",
    desc: "Get a complete overview of your business with a customizable, real-time dashboard.",
  },
  {
    icon: Workflow,
    title: "Workflow Management",
    desc: "Design, automate and track workflows that keep your team moving efficiently.",
  },
  {
    icon: Users,
    title: "Customer Management",
    desc: "Track every customer interaction, manage relationships and grow your base.",
  },
  {
    icon: Zap,
    title: "Automation",
    desc: "Eliminate manual work with powerful automation rules and smart triggers.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    desc: "Turn raw data into actionable insights with advanced analytics and reporting.",
  },
  {
    icon: MessageSquare,
    title: "Team Collaboration",
    desc: "Communicate, share files and collaborate in real-time across your team.",
  },
  {
    icon: FileText,
    title: "Reports",
    desc: "Generate professional reports in seconds with customizable templates.",
  },
  {
    icon: Plug,
    title: "Integrations",
    desc: "Connect with the tools you already use through our extensive integration library.",
  },
];

export function HomeFeaturesPreview() {
  return (
    <SectionWrapper id="features-preview">
      <SectionHeader
        badge="Features"
        title="Powerful Features. Simple Experience."
        description="Everything you need to run your business, nothing you don't."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
              <f.icon className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1.5">{f.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed mb-3">{f.desc}</p>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              Learn more <ArrowRight className="h-3 w-3" />
            </span>
          </motion.div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link href="/features">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors"
          >
            Explore All Features
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </Link>
      </div>
    </SectionWrapper>
  );
}