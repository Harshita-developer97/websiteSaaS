"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/shared/animated-counter";

const logos = [
  { name: "Acme Corp", abbr: "AC" },
  { name: "Globex", abbr: "GX" },
  { name: "Initech", abbr: "IN" },
  { name: "Umbrella", abbr: "UM" },
  { name: "Stark Industries", abbr: "SI" },
  { name: "Wayne Ent.", abbr: "WE" },
];

export function HomeTrust() {
  return (
    <section className="py-16 border-y border-slate-100 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="text-sm font-medium text-slate-400">
            Trusted by <AnimatedCounter target={2500} suffix="+" /> modern teams worldwide
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6"
        >
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center gap-2 text-slate-300 hover:text-slate-400 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-200/60 flex items-center justify-center">
                <span className="text-[10px] font-bold text-slate-400">{logo.abbr}</span>
              </div>
              <span className="text-sm font-semibold tracking-tight">{logo.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}