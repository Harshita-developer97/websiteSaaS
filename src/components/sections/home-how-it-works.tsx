"use client";

import { motion } from "framer-motion";
import { UserPlus, Link2, TrendingUp } from "lucide-react";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";

const steps = [
  {
    num: "01",
    icon: UserPlus,
    title: "Create Your Account",
    desc: "Sign up and create your workspace in minutes. No credit card required, no complex setup.",
  },
  {
    num: "02",
    icon: Link2,
    title: "Connect Your Workflow",
    desc: "Set up your processes and bring your work into one place with our intuitive import tools.",
  },
  {
    num: "03",
    icon: TrendingUp,
    title: "Grow With Confidence",
    desc: "Use automation and insights to work smarter and scale faster than ever before.",
  },
];

export function HomeHowItWorks() {
  return (
    <SectionWrapper variant="muted" id="how-it-works">
      <SectionHeader
        badge="How It Works"
        title="Get Started in Three Simple Steps."
        description="From sign-up to full productivity in under ten minutes."
      />

      {/* Desktop: horizontal timeline */}
      <div className="hidden md:block relative">
        {/* Connection line */}
        <div className="absolute top-12 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20" />

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative text-center"
            >
              <div className="relative z-10 w-24 h-24 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center mx-auto shadow-sm">
                <s.icon className="h-8 w-8 text-primary" />
              </div>
              <span className="absolute top-0 right-1/2 translate-x-12 -translate-y-1 text-xs font-bold text-slate-200">
                {s.num}
              </span>
              <h3 className="mt-6 text-lg font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile: vertical timeline */}
      <div className="md:hidden space-y-8">
        {steps.map((s, i) => (
          <motion.div
            key={s.num}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="flex gap-4"
          >
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-white border-2 border-primary flex items-center justify-center shrink-0">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              {i < steps.length - 1 && (
                <div className="w-px flex-1 bg-slate-200 mt-2" />
              )}
            </div>
            <div className="pb-8">
              <span className="text-xs font-bold text-primary">STEP {s.num}</span>
              <h3 className="mt-1 text-base font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}