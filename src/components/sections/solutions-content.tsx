"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Rocket,
  Building2,
  Users,
  Globe,
  CheckCircle2,
  TrendingUp,
  Shield,
  Clock,
  DollarSign,
  BarChart3,
  Layers,
  Headphones,
  UserCheck,
  Zap,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  SectionWrapper,
  SectionHeader,
} from "@/components/shared/section-wrapper";
import { DashboardMockup } from "@/components/shared/product-mockup";

/* ------------------------------------------------------------------ */
/*  Solution Data                                                       */
/* ------------------------------------------------------------------ */

interface SolutionSection {
  id: string;
  icon: React.ElementType;
  badge: string;
  title: string;
  subtitle: string;
  challenge: string;
  solution: string;
  benefits: { icon: React.ElementType; text: string }[];
  layout: "left" | "right";
  variant: "default" | "muted" | "dark";
  visual: "dashboard" | "metrics-startup" | "metrics-agency" | "metrics-enterprise";
}

const solutions: SolutionSection[] = [
  {
    id: "startups",
    icon: Rocket,
    badge: "For Startups",
    title: "Move Fast Without the Mess.",
    subtitle:
      "When every dollar and minute counts, Nexora gives early-stage teams the tools to stay lean, organized, and ready for growth.",
    challenge:
      "Early-stage startups juggle product development, customer discovery, fundraising, and hiring — often with a handful of people wearing multiple hats. Disconnected spreadsheets and free-tier tools quickly become a bottleneck that slows you down precisely when speed matters most.",
    solution:
      "Nexora provides an all-in-one workspace where CRM, project tracking, and analytics live side-by-side. Set up in minutes, onboard new hires with zero training, and scale from 5 to 50 users without switching platforms or losing data.",
    benefits: [
      { icon: Clock, text: "Launch-ready in under 10 minutes — no enterprise onboarding process" },
      { icon: DollarSign, text: "Transparent, startup-friendly pricing that grows with your revenue" },
      { icon: TrendingUp, text: "Built-in analytics to track product-market fit signals from day one" },
      { icon: Zap, text: "Automation templates for common startup workflows (onboarding, follow-ups, reporting)" },
    ],
    layout: "left",
    variant: "default",
    visual: "metrics-startup",
  },
  {
    id: "small-business",
    icon: Building2,
    badge: "For Small Business",
    title: "Run Your Business, Not Your Tools.",
    subtitle:
      "Streamline daily operations, delight customers, and give your small team the capabilities of a much larger organization.",
    challenge:
      "Small businesses operate with tight margins and limited staff. Every manual process — invoicing, follow-ups, inventory checks — eats into productive hours. Yet many teams stick with a patchwork of email, spreadsheets, and basic apps because they believe 'proper' software is too complex or expensive.",
    solution:
      "Nexora replaces the patchwork with a single, intuitive platform. Manage customers, track invoices, automate follow-ups, and monitor cash flow from one dashboard. Pre-built templates mean you don't need a consultant to get started — just log in and go.",
    benefits: [
      { icon: Layers, text: "All-in-one platform replaces 5–7 separate tools" },
      { icon: UserCheck, text: "Customer management with automated reminders and follow-ups" },
      { icon: BarChart3, text: "Cash flow and revenue dashboards that update in real time" },
      { icon: Headphones, text: "Dedicated onboarding support to ensure a smooth transition" },
    ],
    layout: "right",
    variant: "muted",
    visual: "dashboard",
  },
  {
    id: "agencies",
    icon: Users,
    badge: "For Agencies",
    title: "Manage Clients Like a Pro.",
    subtitle:
      "Keep multiple client projects, deliverables, and teams organized in one place — and give clients visibility without the chaos.",
    challenge:
      "Agencies balance 10, 20, or 50+ client engagements simultaneously. Without a centralized system, deadlines slip, scope creep goes unnoticed, and team members waste hours tracking down the latest brief or asset. Client reporting becomes a bottleneck that eats into billable time.",
    solution:
      "Nexora gives agencies a client-aware workspace. Each client gets their own project hub with timelines, deliverable trackers, and shared assets. Automated status updates keep clients in the loop without manual check-in emails, and one-click reports turn billable hours into polished invoices.",
    benefits: [
      { icon: Layers, text: "Client-specific project hubs with granular permissions" },
      { icon: Clock, text: "Time tracking built directly into project workflows" },
      { icon: CheckCircle2, text: "One-click client reporting and invoicing from tracked hours" },
      { icon: UserCheck, text: "Guest access for clients to review deliverables and leave feedback" },
    ],
    layout: "left",
    variant: "default",
    visual: "metrics-agency",
  },
  {
    id: "enterprise",
    icon: Globe,
    badge: "For Enterprise",
    title: "Scale With Confidence.",
    subtitle:
      "Enterprise-grade security, governance, and customization — with the agility your teams actually want to use.",
    challenge:
      "Enterprise organizations need powerful tools, but they also need control. IT teams demand SSO, audit logs, and data residency. Business units want self-service analytics and flexible workflows. Finding a platform that satisfies both — without requiring a 12-month implementation — is the real challenge.",
    solution:
      "Nexora Enterprise delivers the security and governance your IT team requires alongside the ease-of-use your business teams demand. Role-based access, SAML SSO, advanced audit trails, and dedicated infrastructure options deploy in weeks, not months. Plus, our Professional Services team ensures a tailored rollout.",
    benefits: [
      { icon: Shield, text: "SAML SSO, SCIM provisioning, and role-based access controls" },
      { icon: Lock, text: "SOC 2 Type II compliant with configurable data residency" },
      { icon: BarChart3, text: "Advanced analytics with row-level security and custom data models" },
      { icon: Headphones, text: "Dedicated account manager and 24/7 priority support" },
    ],
    layout: "right",
    variant: "muted",
    visual: "metrics-enterprise",
  },
];

/* ------------------------------------------------------------------ */
/*  Metrics Visuals                                                    */
/* ------------------------------------------------------------------ */

function MetricsStartupVisual() {
  const metrics = [
    { label: "MRR", value: "$24.5K", change: "+18%", color: "text-emerald-500" },
    { label: "Active Users", value: "1,847", change: "+12%", color: "text-emerald-500" },
    { label: "Churn Rate", value: "2.1%", change: "-0.4%", color: "text-emerald-500" },
    { label: "NPS Score", value: "72", change: "+6", color: "text-emerald-500" },
  ];
  const chartBars = [20, 35, 30, 50, 45, 65, 55, 80, 72, 90, 85, 95];
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-semibold text-slate-700">Startup Metrics</p>
        <div className="px-2 py-0.5 bg-slate-100 rounded-md text-[10px] text-slate-500">Last 12 months</div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">{m.label}</p>
            <p className="text-base font-bold text-slate-900 mt-0.5">{m.value}</p>
            <p className={`text-[10px] font-medium ${m.color} mt-0.5`}>{m.change}</p>
          </div>
        ))}
      </div>
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
        <p className="text-[10px] font-semibold text-slate-600 mb-2">Growth Trajectory</p>
        <div className="flex items-end gap-1 h-16">
          {chartBars.map((h, i) => (
            <div key={i} className="flex-1 rounded-sm bg-primary/20" style={{ height: `${h}%` }} />
          ))}
        </div>
        <p className="text-[9px] text-slate-400 mt-1.5 text-center">Monthly active users trend</p>
      </div>
    </div>
  );
}

function MetricsAgencyVisual() {
  const projects = [
    { name: "Acme Rebrand", client: "Acme Corp", status: "On Track", progress: 72 },
    { name: "Q4 Campaign", client: "Globex Inc", status: "In Review", progress: 90 },
    { name: "Website Build", client: "Wayne Ent.", status: "Starting", progress: 15 },
  ];
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-semibold text-slate-700">Client Projects</p>
        <span className="text-[10px] text-slate-400">3 active</span>
      </div>
      <div className="space-y-3">
        {projects.map((p) => (
          <div key={p.name} className="bg-slate-50 rounded-xl px-4 py-3 border border-slate-100">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-xs font-medium text-slate-700">{p.name}</p>
              <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${
                p.status === "On Track" ? "bg-emerald-50 text-emerald-600" :
                p.status === "In Review" ? "bg-amber-50 text-amber-600" :
                "bg-slate-200 text-slate-500"
              }`}>
                {p.status}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mb-2">{p.client}</p>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${p.progress}%` }}
              />
            </div>
            <p className="text-[9px] text-slate-400 mt-1">{p.progress}% complete</p>
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/10">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium text-slate-600">Billable hours this month</span>
          <span className="text-sm font-bold text-primary">342 hrs</span>
        </div>
      </div>
    </div>
  );
}

function MetricsEnterpriseVisual() {
  const modules = [
    { name: "Finance", users: 128, status: "Active" },
    { name: "Engineering", users: 312, status: "Active" },
    { name: "Sales", users: 94, status: "Active" },
    { name: "HR", users: 56, status: "Active" },
  ];
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-semibold text-slate-700">Enterprise Overview</p>
        <div className="flex items-center gap-1.5">
          <Shield className="h-3 w-3 text-emerald-500" />
          <span className="text-[9px] text-emerald-600 font-semibold">SOC 2 Compliant</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
          <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Total Users</p>
          <p className="text-base font-bold text-slate-900 mt-0.5">2,847</p>
          <p className="text-[10px] text-emerald-500 font-medium mt-0.5">All departments onboarded</p>
        </div>
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
          <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Uptime SLA</p>
          <p className="text-base font-bold text-slate-900 mt-0.5">99.97%</p>
          <p className="text-[10px] text-emerald-500 font-medium mt-0.5">Exceeds target</p>
        </div>
      </div>
      <p className="text-[10px] font-semibold text-slate-600 mb-2">Departments</p>
      <div className="space-y-2">
        {modules.map((m) => (
          <div key={m.name} className="flex items-center justify-between bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-medium text-slate-700">{m.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-slate-400">{m.users} users</span>
              <span className="text-[9px] font-semibold text-emerald-600">{m.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const visualMap: Record<string, React.ReactNode> = {
  dashboard: <DashboardMockup />,
  "metrics-startup": <MetricsStartupVisual />,
  "metrics-agency": <MetricsAgencyVisual />,
  "metrics-enterprise": <MetricsEnterpriseVisual />,
};

/* ------------------------------------------------------------------ */
/*  Solution Section Renderer                                           */
/* ------------------------------------------------------------------ */

function SolutionBlock({ solution }: { solution: SolutionSection }) {
  const Icon = solution.icon;
  const isLeft = solution.layout === "left";

  return (
    <SectionWrapper id={solution.id} variant={solution.variant}>
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Text Column */}
        <motion.div
          initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={isLeft ? "" : "lg:order-2"}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider mb-5">
            <Icon className="h-3.5 w-3.5" />
            {solution.badge}
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            {solution.title}
          </h2>
          <p className="mt-2 text-sm text-primary font-medium">{solution.subtitle}</p>

          {/* Challenge */}
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-slate-700 mb-2">The Challenge</h3>
            <p className="text-slate-500 leading-relaxed text-[15px]">{solution.challenge}</p>
          </div>

          {/* Solution */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-slate-700 mb-2">The Nexora Solution</h3>
            <p className="text-slate-500 leading-relaxed text-[15px]">{solution.solution}</p>
          </div>

          {/* Benefits */}
          <ul className="mt-6 space-y-3">
            {solution.benefits.map((b) => (
              <li key={b.text} className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 mt-0.5">
                  <b.icon className="h-3 w-3 text-emerald-500" />
                </div>
                <span className="text-sm text-slate-600">{b.text}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 h-11 px-7 text-sm font-medium"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="h-11 px-7 text-sm font-medium border-slate-200 hover:bg-slate-50"
              >
                Talk to Sales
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
          className={!isLeft ? "lg:order-1" : "lg:sticky lg:top-32"}
        >
          {visualMap[solution.visual]}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

/* ------------------------------------------------------------------ */
/*  Quick-nav Cards                                                     */
/* ------------------------------------------------------------------ */

const quickNav = [
  {
    icon: Rocket,
    title: "Startups",
    description: "Move fast and stay organized as you scale from idea to growth.",
    href: "#startups",
  },
  {
    icon: Building2,
    title: "Small Business",
    description: "Streamline daily operations without enterprise complexity.",
    href: "#small-business",
  },
  {
    icon: Users,
    title: "Agencies",
    description: "Manage clients, projects, and teams from one central hub.",
    href: "#agencies",
  },
  {
    icon: Globe,
    title: "Enterprise",
    description: "Scale with advanced security, governance, and customization.",
    href: "#enterprise",
  },
];

/* ------------------------------------------------------------------ */
/*  Page Content                                                        */
/* ------------------------------------------------------------------ */

export function SolutionsContent() {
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
            Solutions
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1]"
          >
            Built Around{" "}
            <span className="text-gradient">Your Business.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-6 text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto"
          >
            Whether you're a scrappy startup or a global enterprise, Nexora
            adapts to how you work — not the other way around. Explore how we
            serve businesses at every stage.
          </motion.p>
        </div>
      </section>

      {/* ---- Quick Nav ---- */}
      <SectionWrapper variant="default" noPadding>
        <div className="pb-8 md:pb-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickNav.map((item, i) => (
              <motion.a
                key={item.title}
                href={item.href}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="group flex flex-col p-5 rounded-2xl border border-slate-200 bg-white hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-colors">
                  <item.icon className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{item.description}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ---- Solution Sections ---- */}
      {solutions.map((s) => (
        <SolutionBlock key={s.id} solution={s} />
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
              Find the Right Plan For Your Team.
            </h2>
            <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
              Every plan includes a 14-day free trial with full feature access.
              No credit card required.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="bg-white text-slate-900 hover:bg-slate-100 h-12 px-8 text-sm font-medium shadow-lg"
                >
                  Start Free Trial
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
