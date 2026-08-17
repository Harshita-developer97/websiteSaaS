"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardMockup, FloatingCard } from "@/components/shared/product-mockup";

export function HomeHero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className="absolute inset-0 bg-radial-glow" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="inline-flex items-center px-3 py-1 rounded-full bg-primary/5 text-primary text-xs font-semibold mb-6"
            >
              Powering the next generation of businesses
            </motion.span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1]">
              Everything Your Business Needs.{" "}
              <span className="text-gradient">One Powerful Platform.</span>
            </h1>

            <p className="mt-6 text-lg text-slate-500 leading-relaxed max-w-xl">
              Nexora brings your workflows, customers, teams and business insights
              together in one simple, intelligent SaaS platform.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 h-12 px-8 text-sm font-medium"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 px-8 text-sm font-medium border-slate-200 hover:bg-slate-50"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Book a Demo
                </Button>
              </Link>
            </div>

            <p className="mt-5 text-xs text-slate-400">
              No credit card required &bull; Quick setup &bull; Built to scale
            </p>
          </motion.div>

          {/* Right - Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <DashboardMockup className="relative z-10" />

            {/* Floating cards */}
            <FloatingCard className="absolute -top-4 -right-4 md:top-4 md:-right-8 z-20" delay={0.6}>
              <div className="bg-white rounded-xl border border-slate-200 shadow-lg shadow-slate-200/60 px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                    <span className="text-emerald-500 text-xs font-bold">+24</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">New Customers</p>
                    <p className="text-[10px] text-slate-400">This week</p>
                  </div>
                </div>
              </div>
            </FloatingCard>

            <FloatingCard className="absolute -bottom-4 -left-4 md:bottom-8 md:-left-8 z-20" delay={0.8}>
              <div className="bg-white rounded-xl border border-slate-200 shadow-lg shadow-slate-200/60 px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="text-primary text-xs font-bold">32%</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">Revenue Growth</p>
                    <p className="text-[10px] text-slate-400">+32% this month</p>
                  </div>
                </div>
              </div>
            </FloatingCard>

            <FloatingCard className="absolute top-1/2 -right-2 md:-right-12 z-20" delay={1}>
              <div className="bg-white rounded-xl border border-slate-200 shadow-lg shadow-slate-200/60 px-4 py-3">
                <p className="text-xs font-semibold text-slate-900">18.6% Conversion</p>
                <div className="flex items-center gap-0.5 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1 h-3 rounded-full bg-primary" style={{ opacity: 0.3 + i * 0.175 }} />
                  ))}
                </div>
              </div>
            </FloatingCard>

            {/* Decorative glow */}
            <div className="absolute -inset-8 bg-primary/5 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}