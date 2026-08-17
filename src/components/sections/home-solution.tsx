"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { LayoutDashboard, Workflow, BarChart3, Users, ArrowRight } from "lucide-react";
import { SectionWrapper } from "./../shared/section-wrapper";
import { DashboardMockup } from "./../shared/product-mockup";

const benefits = [
  {
    icon: LayoutDashboard,
    title: "Centralized Workspace",
    desc: "All your business data, tools and workflows accessible from one unified dashboard.",
  },
  {
    icon: Workflow,
    title: "Smart Workflows",
    desc: "Automate repetitive tasks and streamline your processes with intelligent workflow builders.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Insights",
    desc: "Make better decisions with live analytics and customizable reporting dashboards.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    desc: "Keep everyone aligned with shared workspaces, task management and communication tools.",
  },
];

export function HomeSolution() {
  return (
    <SectionWrapper variant="muted" id="solution">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative order-2 lg:order-1"
        >
          <DashboardMockup />
          <div className="absolute -inset-6 bg-primary/5 rounded-full blur-3xl -z-10" />
        </motion.div>

        {/* Content */}
        <div className="order-1 lg:order-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            The Solution
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            One Platform.{' '}
            <span className="text-gradient">Complete Visibility.</span>
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed">
            Nexora replaces the patchwork of tools your team relies on with one
            intelligent platform that connects everything together.
          </p>

          <div className="mt-10 space-y-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="flex gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <b.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">{b.title}</h3>
                  <p className="text-sm text-slate-500 mt-1 leading-relaxed">{b.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <Link href="/features" className="inline-flex items-center gap-1 mt-8 text-sm font-medium text-primary hover:gap-2 transition-all">
            Explore all features <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}