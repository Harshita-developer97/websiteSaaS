"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Minimize,
  Lightbulb,
  Shield,
  Heart,
  Zap,
  TrendingUp,
  Headphones,
  MessageSquare,
  Target,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  SectionWrapper,
  SectionHeader,
} from "@/components/shared/section-wrapper";
import { AnimatedCounter } from "@/components/shared/animated-counter";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const values = [
  {
    icon: Minimize,
    title: "Simplicity",
    description: "We believe powerful tools should be easy to use. Complexity is our enemy — clarity is our obsession.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We continuously push the boundaries of what's possible, turning ambitious ideas into practical features.",
  },
  {
    icon: Shield,
    title: "Trust",
    description: "Your data security and privacy are our top priority. We build with transparency and earn confidence every day.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description: "Every decision we make starts with our customers. Their success is the only metric that truly matters.",
  },
];

const differentiators = [
  {
    icon: Zap,
    title: "Built for Speed and Simplicity",
    description: "Setup takes minutes, not months. Every interaction is designed to feel fast, intuitive, and friction-free.",
  },
  {
    icon: TrendingUp,
    title: "Designed to Scale With You",
    description: "From your first 10 customers to your 10,000th, Nexora grows alongside your business without missing a beat.",
  },
  {
    icon: Headphones,
    title: "Backed by Exceptional Support",
    description: "Our dedicated support team responds in minutes, not days. Real humans, real solutions, no ticket purgatory.",
  },
  {
    icon: MessageSquare,
    title: "Driven by Customer Feedback",
    description: "Over 60% of our product roadmap comes directly from user suggestions. We build what you actually need.",
  },
];

const team = [
  {
    initials: "AM",
    name: "Arjun Mehta",
    role: "CEO & Co-founder",
    bio: "Former VP of Product at a Fortune 500 SaaS company. Passionate about eliminating operational complexity for growing businesses.",
    color: "bg-primary/10 text-primary",
  },
  {
    initials: "PD",
    name: "Priya Desai",
    role: "CTO & Co-founder",
    bio: "Ex-staff engineer at a leading cloud platform. Architect of Nexora's real-time infrastructure and scalable microservices.",
    color: "bg-violet-100 text-violet-600",
  },
  {
    initials: "RK",
    name: "Rahul Krishnan",
    role: "Head of Product",
    bio: "A product thinker with 12 years of experience shipping B2B tools that users actually enjoy. Driven by user research.",
    color: "bg-amber-100 text-amber-600",
  },
  {
    initials: "AP",
    name: "Ananya Patel",
    role: "Head of Design",
    bio: "Award-winning designer who led design at two top design agencies. Believes great software should feel invisible.",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    initials: "VS",
    name: "Vikram Singh",
    role: "Head of Engineering",
    bio: "Systems architect with deep expertise in distributed computing. Ensures Nexora stays fast, reliable, and secure.",
    color: "bg-rose-100 text-rose-600",
  },
  {
    initials: "NG",
    name: "Neha Gupta",
    role: "Head of Customer Success",
    bio: "Customer-obsessed leader who built support teams at three high-growth startups. Turns users into lifelong advocates.",
    color: "bg-cyan-100 text-cyan-600",
  },
];

const stats = [
  { target: 2500, suffix: "+", label: "Teams", description: "trust Nexora daily" },
  { target: 99.9, suffix: "%", label: "Uptime", description: "reliability guarantee" },
  { target: 150, suffix: "+", label: "Integrations", description: "with your favorite tools" },
  { target: 4.9, suffix: "/5", label: "Rating", description: "from verified reviews" },
];

const milestones = [
  { year: "2023", title: "Founded", description: "Nexora launches with a mission to simplify business operations." },
  { year: "2023", title: "First 100 Teams", description: "Reached initial product-market fit within six months of launch." },
  { year: "2024", title: "Series A", description: "Raised $12M to accelerate product development and team growth." },
  { year: "2024", title: "1,000 Teams", description: "Crossed the four-figure milestone with customers across 30+ countries." },
  { year: "2025", title: "Enterprise Launch", description: "Introduced Nexora Enterprise with SSO, SCIM, and advanced governance." },
];

/* ------------------------------------------------------------------ */
/*  Animation Variants                                                 */
/* ------------------------------------------------------------------ */

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/* ------------------------------------------------------------------ */
/*  Page Content                                                       */
/* ------------------------------------------------------------------ */

export function AboutContent() {
  return (
    <>
      {/* ============================================================ */}
      {/*  1. HERO                                                     */}
      {/* ============================================================ */}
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
            About Nexora
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1]"
          >
            Building Simpler Tools{" "}
            <span className="text-gradient">For Modern Businesses.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-6 text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto"
          >
            Nexora's mission is to strip away the complexity that plagues modern
            business software — giving every team a platform that just works, so
            they can focus on what truly matters.
          </motion.p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  2. OUR STORY                                                */}
      {/* ============================================================ */}
      <SectionWrapper id="our-story" variant="muted">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider mb-5">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              We Lived the Problem.
              <br />
              <span className="text-gradient">Then We Built the Solution.</span>
            </h2>
            <div className="mt-6 space-y-4 text-slate-500 leading-relaxed text-[15px]">
              <p>
                Nexora was founded in 2023 with a simple observation: businesses
                were spending more time managing their tools than doing their
                actual work. Our founders experienced this firsthand while scaling
                their previous company. They juggled a CRM here, a project board
                there, spreadsheets everywhere in between — and watched their team
                lose hours each week just switching context.
              </p>
              <p>
                The breaking point came during a quarterly planning session where
                they realized they had 14 different SaaS subscriptions and no
                single source of truth. Customer data lived in one system, tasks
                in another, and revenue reports required a manual export from three
                tools stitched together in a spreadsheet. Something had to change.
              </p>
              <p>
                That frustration became the spark for Nexora — an all-in-one
                platform where workflows, customer data, team collaboration, and
                analytics coexist naturally. Since launching, we've grown from a
                founding team of two to a company serving over 2,500 teams
                worldwide, united by a single belief: technology should simplify
                work, not complicate it.
              </p>
            </div>
          </motion.div>

          {/* Milestones Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="lg:sticky lg:top-32"
          >
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <p className="text-xs font-semibold text-slate-700">Key Milestones</p>
                <div className="px-2 py-0.5 bg-primary/5 rounded-md text-[10px] text-primary font-semibold">
                  2023 — 2025
                </div>
              </div>
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-[15px] top-2 bottom-2 w-px bg-slate-200" />
                <div className="space-y-5">
                  {milestones.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-20px" }}
                      transition={{ delay: i * 0.08, duration: 0.4 }}
                      className="flex gap-4 items-start"
                    >
                      <div className="relative z-10 mt-1 w-[30px] h-[30px] rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                      </div>
                      <div className="flex-1 pb-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                            {m.year}
                          </span>
                          <span className="text-xs font-semibold text-slate-800">
                            {m.title}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {m.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* ============================================================ */}
      {/*  3. MISSION & VISION                                         */}
      {/* ============================================================ */}
      <SectionWrapper id="mission-vision">
        <SectionHeader
          badge="What Drives Us"
          title="Mission & Vision"
          description="Every feature, every decision, and every line of code is guided by these two foundational statements."
        />
        <div className="grid md:grid-cols-2 gap-6">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="relative group rounded-2xl border border-slate-200 bg-white p-8 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <Target className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Our Mission</h3>
            <p className="text-base text-slate-900 font-medium leading-relaxed mb-3">
              To give every business the tools they need to work smarter, not
              harder.
            </p>
            <p className="text-sm text-slate-500 leading-relaxed">
              We're building software that respects your time. No bloated
              features, no steep learning curves — just the essential tools your
              team needs to do their best work, delivered through an interface
              that gets out of the way.
            </p>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative group rounded-2xl border border-slate-200 bg-white p-8 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <Eye className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Our Vision</h3>
            <p className="text-base text-slate-900 font-medium leading-relaxed mb-3">
              A world where technology simplifies work instead of complicating it.
            </p>
            <p className="text-sm text-slate-500 leading-relaxed">
              We envision a future where businesses of every size have access to
              the same caliber of tools — where a 5-person startup and a 500-person
              company are equally empowered to do their best work without drowning
              in complexity.
            </p>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* ============================================================ */}
      {/*  4. OUR VALUES                                               */}
      {/* ============================================================ */}
      <SectionWrapper id="values" variant="muted">
        <SectionHeader
          badge="Core Principles"
          title="Our Values"
          description="These aren't just words on a wall. They're the lens through which we evaluate every product decision, hire, and partnership."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={v.title}
                variants={fadeUp}
                className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <Icon className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {v.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </SectionWrapper>

      {/* ============================================================ */}
      {/*  5. WHY NEXORA                                               */}
      {/* ============================================================ */}
      <SectionWrapper id="why-nexora">
        <SectionHeader
          badge="Why Nexora"
          title="What Sets Us Apart"
          description="We're not just another SaaS platform. Here's what makes Nexora different from everything else on the market."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid sm:grid-cols-2 gap-6"
        >
          {differentiators.map((d) => {
            const Icon = d.icon;
            return (
              <motion.div
                key={d.title}
                variants={fadeUp}
                className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <Icon className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-2">
                  {d.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {d.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </SectionWrapper>

      {/* ============================================================ */}
      {/*  6. TEAM                                                     */}
      {/* ============================================================ */}
      <SectionWrapper id="team" variant="muted">
        <SectionHeader
          badge="The People Behind Nexora"
          title="Meet Our Team"
          description="A passionate group of builders, designers, and problem-solvers united by a shared mission."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {team.map((member) => (
            <motion.div
              key={member.name}
              variants={fadeUp}
              className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all"
            >
              <div
                className={`w-14 h-14 rounded-full ${member.color} flex items-center justify-center mb-4 text-lg font-bold`}
              >
                {member.initials}
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                {member.name}
              </h3>
              <p className="text-sm text-primary font-medium mb-2">
                {member.role}
              </p>
              <p className="text-sm text-slate-500 leading-relaxed">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </SectionWrapper>

      {/* ============================================================ */}
      {/*  7. NUMBERS / STATS                                          */}
      {/* ============================================================ */}
      <SectionWrapper id="stats" variant="dark">
        <div className="mb-12 md:mb-16 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            By the Numbers
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Trusted by Teams Worldwide
          </h2>
          <p className="mt-4 text-lg text-slate-400 leading-relaxed">
            Real metrics from real customers. These numbers reflect the trust businesses place in Nexora every day.
          </p>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              className="text-center rounded-2xl border border-slate-700 bg-slate-800/50 p-6"
            >
              <p className="text-3xl md:text-4xl font-bold text-white">
                <AnimatedCounter target={s.target} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm font-semibold text-primary">{s.label}</p>
              <p className="mt-1 text-xs text-slate-400">{s.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </SectionWrapper>

      {/* ============================================================ */}
      {/*  8. FINAL CTA                                               */}
      {/* ============================================================ */}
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
              Ready to Get Started?
            </h2>
            <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
              Join 2,500+ teams already using Nexora to simplify their operations
              and grow faster. Start your free trial today — no credit card
              required.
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
