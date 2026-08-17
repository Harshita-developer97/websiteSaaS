"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Rocket, Building2, Users, Target, Settings, Globe, ArrowRight } from "lucide-react";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";

const solutions = [
  { icon: Rocket, title: "Startups", desc: "Move fast and stay organized as you scale from idea to growth.", href: "/solutions#startups" },
  { icon: Building2, title: "Small Businesses", desc: "Streamline daily operations without the complexity of enterprise tools.", href: "/solutions#small-business" },
  { icon: Users, title: "Agencies", desc: "Manage multiple clients, projects and teams from one central hub.", href: "/solutions#agencies" },
  { icon: Target, title: "Sales Teams", desc: "Track pipelines, manage leads and close deals more efficiently.", href: "/solutions#sales-teams" },
  { icon: Settings, title: "Operations Teams", desc: "Optimize processes, reduce bottlenecks and improve efficiency.", href: "/solutions#operations" },
  { icon: Globe, title: "Enterprise", desc: "Scale confidently with advanced security, controls and support.", href: "/solutions#enterprise" },
];

export function HomeSolutions() {
  return (
    <SectionWrapper id="solutions">
      <SectionHeader
        badge="Solutions"
        title="Built For Growing Businesses."
        description="From early-stage startups to established enterprises, Nexora adapts to how you work."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {solutions.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
          >
            <Link href={s.href} className="group block p-6 rounded-2xl border border-slate-200 bg-white hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all h-full">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <s.icon className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">{s.desc}</p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                Explore solution <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}