"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  LayoutDashboard,
  ListTodo,
  Users,
  Zap,
  BarChart3,
  FileText,
  MessageSquare,
  Puzzle,
  CheckCircle2,
  TrendingUp,
  Bell,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  SectionWrapper,
  SectionHeader,
} from "@/components/shared/section-wrapper";
import { DashboardMockup } from "@/components/shared/product-mockup";

/* ------------------------------------------------------------------ */
/*  Feature Data                                                       */
/* ------------------------------------------------------------------ */

interface FeatureSection {
  id: string;
  icon: React.ElementType;
  title: string;
  tagline: string;
  description: string;
  benefits: string[];
  /** 'left' = text-left / visual-right (odd sections); 'right' = visual-left / text-right */
  layout: "left" | "right";
  variant: "default" | "muted" | "dark";
  /** Which card-based visual to render */
  visual: "dashboard" | "workflow" | "customers" | "automation" | "analytics" | "reports" | "collaboration" | "integrations";
}

const features: FeatureSection[] = [
  {
    id: "smart-dashboard",
    icon: LayoutDashboard,
    title: "Smart Dashboard",
    tagline: "Your command center at a glance.",
    description:
      "Get a real-time overview of every critical metric the moment you log in. Nexora's intelligent dashboard surfaces the KPIs that matter most — revenue trends, team productivity, pipeline health, and customer growth — so you can make informed decisions without digging through reports.",
    benefits: [
      "Real-time KPI tracking with live data refreshes",
      "Fully customizable widget layout per user role",
      "AI-powered anomaly detection and alerts",
      "One-click drill-down from summary to detail",
    ],
    layout: "left",
    variant: "default",
    visual: "dashboard",
  },
  {
    id: "workflow-management",
    icon: ListTodo,
    title: "Workflow Management",
    tagline: "Turn chaos into clarity.",
    description:
      "Design, automate, and track every business process from a single canvas. Whether it's onboarding a new client, processing an invoice, or shipping an order, Nexora's visual workflow builder lets non-technical teams create reliable multi-step processes in minutes.",
    benefits: [
      "Drag-and-drop visual workflow builder",
      "Conditional logic and parallel branching",
      "SLA tracking with automatic escalation",
      "Version history and rollback support",
    ],
    layout: "right",
    variant: "muted",
    visual: "workflow",
  },
  {
    id: "customer-management",
    icon: Users,
    title: "Customer Management",
    tagline: "Build relationships that last.",
    description:
      "Centralize every customer interaction — emails, calls, notes, and deal history — in a unified profile. Nexora's CRM gives sales, support, and success teams a shared 360° view so nothing slips through the cracks and every follow-up feels personal.",
    benefits: [
      "360° customer profiles with full interaction timeline",
      "Automated lead scoring and segmentation",
      "Pipeline visualization with drag-to-stage updates",
      "Built-in email tracking and templates",
    ],
    layout: "left",
    variant: "default",
    visual: "customers",
  },
  {
    id: "automation",
    icon: Zap,
    title: "Automation",
    tagline: "Put repetitive tasks on autopilot.",
    description:
      "Eliminate manual busywork by automating triggers, approvals, notifications, and data syncs. Nexora's rule engine handles the repetitive steps so your team can focus on high-value work — closing deals, delighting customers, and shipping faster.",
    benefits: [
      "If-this-then-that rule builder with 50+ triggers",
      "Scheduled batch actions and recurring workflows",
      "Cross-module automation (CRM → Projects → Billing)",
      "Audit log for every automated action",
    ],
    layout: "right",
    variant: "muted",
    visual: "automation",
  },
  {
    id: "analytics",
    icon: BarChart3,
    title: "Advanced Analytics",
    tagline: "Decisions backed by data, not guesses.",
    description:
      "Move beyond surface-level charts. Nexora's analytics engine lets you build custom queries, compare cohorts, and spot trends before they become problems. Export reports, share dashboards, and empower every team to own their metrics.",
    benefits: [
      "Self-service query builder — no SQL required",
      "Cohort analysis and funnel visualization",
      "Scheduled report delivery via email or Slack",
      "Role-based access to sensitive data",
    ],
    layout: "left",
    variant: "default",
    visual: "analytics",
  },
  {
    id: "reports",
    icon: FileText,
    title: "Reports & Insights",
    tagline: "Shareable intelligence in seconds.",
    description:
      "Generate polished, on-brand reports that you can share with stakeholders, investors, or clients in one click. Choose from 40+ templates or create your own. Nexora compiles data from every module so your reports tell the complete story.",
    benefits: [
      "40+ pre-built report templates by department",
      "Drag-and-drop custom report designer",
      "PDF, CSV, and live-link export options",
      "Automated monthly / quarterly report scheduling",
    ],
    layout: "right",
    variant: "muted",
    visual: "reports",
  },
  {
    id: "team-collaboration",
    icon: MessageSquare,
    title: "Team Collaboration",
    tagline: "Work together like you're in the same room.",
    description:
      "Keep conversations attached to the work they belong to. Nexora's in-context commenting, @mentions, and real-time activity feeds mean your team spends less time searching Slack threads and more time moving projects forward.",
    benefits: [
      "Contextual comments on any record or task",
      "Real-time activity feed with smart filtering",
      "Guest access for clients and contractors",
      "Integrated notifications across web and mobile",
    ],
    layout: "left",
    variant: "default",
    visual: "collaboration",
  },
  {
    id: "integrations",
    icon: Puzzle,
    title: "Integrations",
    tagline: "Connect the tools you already love.",
    description:
      "Nexora plays nicely with your existing stack. Native connectors for Slack, Stripe, Google Workspace, Salesforce, HubSpot, and 200+ more let data flow seamlessly between systems — no import/export hacks required.",
    benefits: [
      "200+ native app connectors",
      "Webhooks and REST API for custom integrations",
      "Bi-directional data sync with conflict resolution",
      "One-time setup with automatic mapping suggestions",
    ],
    layout: "right",
    variant: "muted",
    visual: "integrations",
  },
];

/* ------------------------------------------------------------------ */
/*  Product Visuals (card-based mockups per feature)                  */
/* ------------------------------------------------------------------ */

function WorkflowVisual() {
  const steps = [
    { label: "Trigger", color: "bg-blue-50 text-blue-600 border-blue-200" },
    { label: "Condition", color: "bg-amber-50 text-amber-600 border-amber-200" },
    { label: "Action A", color: "bg-violet-50 text-violet-600 border-violet-200" },
    { label: "Action B", color: "bg-emerald-50 text-emerald-600 border-emerald-200" },
    { label: "Complete", color: "bg-primary/10 text-primary border-primary/20" },
  ];
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <p className="text-xs font-semibold text-slate-700 mb-1">Workflow Builder</p>
      <p className="text-[10px] text-slate-400 mb-5">Onboarding Flow — Active</p>
      <div className="space-y-3">
        {steps.map((s, i) => (
          <div key={s.label} className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${s.color} border flex items-center justify-center shrink-0`}>
              <span className="text-[10px] font-bold">{i + 1}</span>
            </div>
            <div className="flex-1 bg-slate-50 rounded-lg px-4 py-2.5 border border-slate-100">
              <p className="text-xs font-medium text-slate-700">{s.label}</p>
            </div>
            {i < steps.length - 1 && (
              <div className="hidden sm:block w-px h-6 bg-slate-200 absolute" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-2 px-3 py-2 bg-emerald-50 rounded-lg border border-emerald-100">
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <p className="text-[10px] font-medium text-emerald-700">Flow active — avg. completion 2.4 hrs</p>
      </div>
    </div>
  );
}

function CustomersVisual() {
  const customers = [
    { name: "Acme Corp", stage: "Qualified", initials: "AC", color: "bg-primary/10 text-primary" },
    { name: "Globex Inc", stage: "Proposal", initials: "GI", color: "bg-amber-50 text-amber-600" },
    { name: "Wayne Ent.", stage: "Won", initials: "WE", color: "bg-emerald-50 text-emerald-600" },
  ];
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-semibold text-slate-700">Customer Pipeline</p>
        <span className="text-[10px] text-slate-400">3 active deals</span>
      </div>
      <div className="space-y-3">
        {customers.map((c) => (
          <div key={c.name} className="flex items-center gap-3 bg-slate-50 rounded-xl px-4 py-3 border border-slate-100">
            <div className={`w-8 h-8 rounded-lg ${c.color} flex items-center justify-center shrink-0`}>
              <span className="text-[10px] font-bold">{c.initials}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-slate-700 truncate">{c.name}</p>
              <p className="text-[10px] text-slate-400">{c.stage}</p>
            </div>
            <ArrowRight className="h-3 w-3 text-slate-300" />
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/10">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium text-slate-600">Pipeline Value</span>
          <span className="text-sm font-bold text-primary">$127,400</span>
        </div>
      </div>
    </div>
  );
}

function AutomationVisual() {
  const rules = [
    { trigger: "New lead", action: "Assign to sales rep", status: "Active" },
    { trigger: "Invoice overdue", action: "Send reminder email", status: "Active" },
    { trigger: "Task completed", action: "Notify project lead", status: "Paused" },
  ];
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <p className="text-xs font-semibold text-slate-700 mb-1">Automation Rules</p>
      <p className="text-[10px] text-slate-400 mb-4">3 rules configured</p>
      <div className="space-y-3">
        {rules.map((r) => (
          <div key={r.trigger} className="bg-slate-50 rounded-xl px-4 py-3 border border-slate-100">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs font-medium text-slate-700">{r.trigger}</p>
              <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${r.status === "Active" ? "bg-emerald-50 text-emerald-600" : "bg-slate-200 text-slate-500"}`}>
                {r.status}
              </span>
            </div>
            <p className="text-[10px] text-slate-400">{r.action}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 text-[10px] text-primary font-medium">
        <Zap className="h-3 w-3" />
        <span>148 tasks automated this week</span>
      </div>
    </div>
  );
}

function AnalyticsVisual() {
  const bars = [35, 55, 42, 70, 60, 85, 72, 90, 65, 95, 80, 88];
  const labels = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-semibold text-slate-700">Revenue Analytics</p>
        <div className="px-2 py-0.5 bg-slate-100 rounded-md text-[10px] text-slate-500">2024</div>
      </div>
      <div className="flex items-end gap-1.5 h-28 mb-2">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full rounded-sm bg-primary/20 relative overflow-hidden" style={{ height: `${h}%` }}>
              <div className="absolute inset-0 bg-primary/60" style={{ height: `${h * 0.7}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-1.5">
        {labels.filter((_, i) => i % 2 === 0).map((l) => (
          <div key={l} className="flex-1 text-center text-[8px] text-slate-400">{l}</div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
          <p className="text-[10px] text-slate-400">Total Revenue</p>
          <p className="text-sm font-bold text-slate-900">$482K</p>
          <p className="text-[10px] text-emerald-500 font-medium">+23% YoY</p>
        </div>
        <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
          <p className="text-[10px] text-slate-400">Avg. Deal Size</p>
          <p className="text-sm font-bold text-slate-900">$12.4K</p>
          <p className="text-[10px] text-emerald-500 font-medium">+8% YoY</p>
        </div>
      </div>
    </div>
  );
}

function ReportsVisual() {
  const reports = [
    { name: "Q3 Revenue Report", date: "Oct 1, 2024", type: "PDF" },
    { name: "Team Performance", date: "Sep 28, 2024", type: "Live" },
    { name: "Customer Churn Analysis", date: "Sep 15, 2024", type: "PDF" },
  ];
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-semibold text-slate-700">Generated Reports</p>
        <span className="text-[10px] text-primary font-medium cursor-pointer">+ New Report</span>
      </div>
      <div className="space-y-2.5">
        {reports.map((r) => (
          <div key={r.name} className="flex items-center gap-3 bg-slate-50 rounded-xl px-4 py-3 border border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <FileText className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-slate-700 truncate">{r.name}</p>
              <p className="text-[10px] text-slate-400">{r.date}</p>
            </div>
            <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${r.type === "Live" ? "bg-emerald-50 text-emerald-600" : "bg-slate-200 text-slate-500"}`}>
              {r.type}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
        <p className="text-[10px] text-slate-400">Next scheduled report</p>
        <p className="text-xs font-medium text-slate-700">Monthly Digest — Nov 1, 2024</p>
      </div>
    </div>
  );
}

function CollaborationVisual() {
  const activities = [
    { user: "Sarah K.", action: "commented on Project Alpha", time: "2m ago", initials: "SK", color: "bg-primary/10 text-primary" },
    { user: "Mike R.", action: "completed Task #247", time: "15m ago", initials: "MR", color: "bg-violet-50 text-violet-600" },
    { user: "Elena T.", action: "shared a report", time: "1h ago", initials: "ET", color: "bg-emerald-50 text-emerald-600" },
    { user: "David L.", action: "mentioned you in Sprint Review", time: "2h ago", initials: "DL", color: "bg-amber-50 text-amber-600" },
  ];
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <p className="text-xs font-semibold text-slate-700 mb-1">Team Activity</p>
      <p className="text-[10px] text-slate-400 mb-4">Live feed</p>
      <div className="space-y-3">
        {activities.map((a) => (
          <div key={a.action + a.user} className="flex items-start gap-3">
            <div className={`w-7 h-7 rounded-full ${a.color} flex items-center justify-center shrink-0 mt-0.5`}>
              <span className="text-[8px] font-bold">{a.initials}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-600">
                <span className="font-medium text-slate-700">{a.user}</span>{" "}
                {a.action}
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">{a.time}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 bg-primary/5 rounded-lg px-3 py-2 border border-primary/10">
        <MessageSquare className="h-3 w-3 text-primary" />
        <span className="text-[10px] text-primary font-medium">12 conversations happening now</span>
      </div>
    </div>
  );
}

function IntegrationsVisual() {
  const integrations = [
    { name: "Slack", color: "bg-[#E01E5A]/10 text-[#E01E5A]" },
    { name: "Stripe", color: "bg-[#635BFF]/10 text-[#635BFF]" },
    { name: "Google", color: "bg-[#4285F4]/10 text-[#4285F4]" },
    { name: "Salesforce", color: "bg-[#00A1E0]/10 text-[#00A1E0]" },
    { name: "HubSpot", color: "bg-[#FF7A59]/10 text-[#FF7A59]" },
    { name: "Zapier", color: "bg-[#FF4A00]/10 text-[#FF4A00]" },
    { name: "Jira", color: "bg-[#0052CC]/10 text-[#0052CC]" },
    { name: "GitHub", color: "bg-slate-800/10 text-slate-800" },
  ];
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <p className="text-xs font-semibold text-slate-700 mb-1">Connected Apps</p>
      <p className="text-[10px] text-slate-400 mb-4">8 of 200+ integrations</p>
      <div className="grid grid-cols-4 gap-3">
        {integrations.map((ig) => (
          <div key={ig.name} className="flex flex-col items-center gap-1.5">
            <div className={`w-10 h-10 rounded-xl ${ig.color} flex items-center justify-center`}>
              <span className="text-[9px] font-bold">{ig.name.slice(0, 2).toUpperCase()}</span>
            </div>
            <span className="text-[9px] text-slate-500 font-medium">{ig.name}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 text-center">
        <span className="text-[10px] text-primary font-medium cursor-pointer">+ 192 more apps</span>
      </div>
    </div>
  );
}

const visualMap: Record<string, React.ReactNode> = {
  dashboard: <DashboardMockup />,
  workflow: <WorkflowVisual />,
  customers: <CustomersVisual />,
  automation: <AutomationVisual />,
  analytics: <AnalyticsVisual />,
  reports: <ReportsVisual />,
  collaboration: <CollaborationVisual />,
  integrations: <IntegrationsVisual />,
};

/* ------------------------------------------------------------------ */
/*  Feature Section Renderer                                           */
/* ------------------------------------------------------------------ */

function FeatureBlock({ feature, index }: { feature: FeatureSection; index: number }) {
  const Icon = feature.icon;
  const isLeft = feature.layout === "left";

  return (
    <SectionWrapper id={feature.id} variant={feature.variant} noPadding={index === 0}>
      <div className="py-16 md:py-20 lg:py-24">
        <div
          className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
            !isLeft ? "lg:direction-rtl" : ""
          }`}
        >
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={isLeft ? "" : "lg:order-2"}
          >
            <div
              className={`w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5`}
            >
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              {feature.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-primary">{feature.tagline}</p>
            <p className="mt-4 text-slate-500 leading-relaxed">{feature.description}</p>

            <ul className="mt-6 space-y-3">
              {feature.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-600">{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 h-11 px-7 text-sm font-medium"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Visual Column */}
          <motion.div
            initial={{ opacity: 0, x: isLeft ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className={!isLeft ? "lg:order-1" : ""}
          >
            {visualMap[feature.visual]}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ------------------------------------------------------------------ */
/*  Page Content                                                        */
/* ------------------------------------------------------------------ */

export function FeaturesContent() {
  return (
    <>
      {/* ---- Hero ---- */}
      <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-20">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute inset-0 bg-radial-glow" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="inline-flex items-center px-3 py-1 rounded-full bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider mb-6"
          >
            Features
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1]"
          >
            Everything You Need To{" "}
            <span className="text-gradient">Work Smarter.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-6 text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto"
          >
            From real-time dashboards to advanced automation, every feature in
            Nexora is built to eliminate friction, surface insights, and help
            your team do the best work of their careers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 h-12 px-8 text-sm font-medium"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="h-12 px-8 text-sm font-medium border-slate-200 hover:bg-slate-50"
              >
                Book a Demo
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ---- Feature Sections ---- */}
      {features.map((f, i) => (
        <FeatureBlock key={f.id} feature={f} index={i} />
      ))}

      {/* ---- Final CTA ---- */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-slate-900" />
        <div className="absolute inset-0 bg-dot-pattern opacity-30" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 rounded-full blur-[120px]" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Ready To Experience Every Feature?
            </h2>
            <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
              Start your free 14-day trial. No credit card required. Set up in
              under 5 minutes.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="bg-white text-slate-900 hover:bg-slate-100 h-12 px-8 text-sm font-medium shadow-lg"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white h-12 px-8 text-sm font-medium"
                >
                  Talk to Sales
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
