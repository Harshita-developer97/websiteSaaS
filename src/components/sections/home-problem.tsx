"use client";

import { motion } from "framer-motion";
import { Layers, RefreshCw, Eye, Unplug } from "lucide-react";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";

const problems = [
  {
    icon: Layers,
    title: "Scattered Information",
    desc: "Important business data is spread across different tools, making it difficult to find what you need when you need it.",
  },
  {
    icon: RefreshCw,
    title: "Manual Processes",
    desc: "Teams spend hours repeating tasks that could be automated, wasting valuable time and increasing the risk of errors.",
  },
  {
    icon: Eye,
    title: "Limited Visibility",
    desc: "It is difficult to understand what is happening across your business without a centralized view of operations.",
  },
  {
    icon: Unplug,
    title: "Disconnected Teams",
    desc: "Important updates get lost between different systems, causing miscommunication and delays in delivery.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function HomeProblem() {
  return (
    <SectionWrapper id="problem">
      <SectionHeader
        title="Your Business Shouldn't Feel This Complicated."
        description="Too many tools, scattered information and manual processes slow your team down."
      />
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {problems.map((p) => (
          <motion.div
            key={p.title}
            variants={item}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group p-6 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-lg hover:shadow-slate-100 transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <p.icon className="h-5 w-5 text-red-500" />
            </div>
            <h3 className="text-base font-semibold text-slate-900 mb-2">{p.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{p.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
