"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, UserPlus, UserCheck, ListTodo, Bell, CheckCircle2 } from "lucide-react";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";

const workflowSteps = [
  { icon: UserPlus, label: "New Customer", color: "bg-blue-50 text-blue-600" },
  { icon: UserCheck, label: "Assign Team Member", color: "bg-violet-50 text-violet-600" },
  { icon: ListTodo, label: "Create Task", color: "bg-amber-50 text-amber-600" },
  { icon: Bell, label: "Send Notification", color: "bg-emerald-50 text-emerald-600" },
  { icon: CheckCircle2, label: "Result Tracked", color: "bg-rose-50 text-rose-600" },
];

export function HomeAutomation() {
  return (
    <SectionWrapper variant="muted" id="automation">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Content */}
        <div>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            Automation
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            Let Your Workflow{' '}
            <span className="text-gradient">Work For You.</span>
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed">
            Automate repetitive processes and give your team more time to focus
            on meaningful work that drives results.
          </p>
          <Link href="/features#automation">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 mt-8 px-6 py-2.5 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors shadow-sm shadow-primary/25"
            >
              Explore Automation
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </Link>
        </div>

        {/* Workflow visual */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <p className="text-xs font-semibold text-slate-700 mb-6">Example Workflow: New Customer Onboarding</p>

            {/* Desktop flow */}
            <div className="hidden sm:flex items-center gap-2">
              {workflowSteps.map((step, i) => (
                <div key={step.label} className="flex items-center gap-2 flex-1">
                  <div className="flex flex-col items-center gap-2 flex-1">
                    <div className={`w-12 h-12 rounded-xl ${step.color} flex items-center justify-center`}>
                      <step.icon className="h-5 w-5" />
                    </div>
                    <p className="text-[10px] font-medium text-slate-600 text-center leading-tight">
                      {step.label}
                    </p>
                  </div>
                  {i < workflowSteps.length - 1 && (
                    <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-slate-300 mt-[-20px]">
                      <div className="flex items-center justify-center h-full">
                        <ArrowRight className="h-3 w-3 text-slate-300" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile flow */}
            <div className="sm:hidden space-y-3">
              {workflowSteps.map((step, i) => (
                <div key={step.label} className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${step.color} flex items-center justify-center shrink-0`}>
                    <step.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-slate-700">{step.label}</p>
                  </div>
                  {i < workflowSteps.length - 1 && (
                    <ArrowRight className="h-3 w-3 text-slate-300" />
                  )}
                </div>
              ))}
            </div>

            {/* Status bar */}
            <div className="mt-6 p-3 bg-emerald-50 rounded-xl border border-emerald-100">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-xs font-medium text-emerald-700">Workflow active — 47 tasks automated this week</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}