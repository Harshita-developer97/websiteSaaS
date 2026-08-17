"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";

const plans = [
  {
    name: "Starter",
    desc: "For individuals and small teams getting started.",
    monthlyPrice: 999,
    yearlyPrice: 849,
    cta: "Start Free",
    ctaVariant: "outline" as const,
    features: ["Up to 5 users", "10 GB storage", "Basic analytics", "Email support", "5 integrations"],
  },
  {
    name: "Growth",
    desc: "For growing businesses that need more power.",
    monthlyPrice: 2499,
    yearlyPrice: 2099,
    popular: true,
    cta: "Get Started",
    ctaVariant: "default" as const,
    features: ["Up to 25 users", "100 GB storage", "Advanced analytics", "Priority support", "Unlimited integrations", "Automation", "Custom reports"],
  },
  {
    name: "Enterprise",
    desc: "For larger organizations with advanced needs.",
    monthlyPrice: null,
    yearlyPrice: null,
    cta: "Contact Sales",
    ctaVariant: "outline" as const,
    features: ["Unlimited users", "Unlimited storage", "Enterprise analytics", "24/7 dedicated support", "Custom integrations", "Advanced automation", "SSO & SAML", "SLA guarantee"],
  },
];

export function HomePricingPreview() {
  const [yearly, setYearly] = useState(false);

  return (
    <SectionWrapper variant="muted" id="pricing-preview">
      <SectionHeader
        badge="Pricing"
        title="Simple Pricing That Scales With You."
        description="Start free, upgrade as you grow. No hidden fees."
      />

      {/* Toggle */}
      <div className="flex items-center justify-center gap-3 mb-10">
        <span className={`text-sm ${!yearly ? "text-slate-900 font-medium" : "text-slate-500"}`}>Monthly</span>
        <button
          onClick={() => setYearly(!yearly)}
          className={`relative w-11 h-6 rounded-full transition-colors ${yearly ? "bg-primary" : "bg-slate-300"}`}
          aria-label="Toggle billing period"
        >
          <motion.div
            animate={{ x: yearly ? 20 : 2 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
          />
        </button>
        <span className={`text-sm ${yearly ? "text-slate-900 font-medium" : "text-slate-500"}`}>Yearly</span>
        {yearly && (
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full"
          >
            Save 15-16%
          </motion.span>
        )}
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className={`relative p-6 md:p-8 rounded-2xl border ${
              plan.popular
                ? "border-primary bg-white shadow-xl shadow-primary/10"
                : "border-slate-200 bg-white"
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-primary text-white text-[10px] font-semibold rounded-full">
                Most Popular
              </span>
            )}

            <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
            <p className="text-sm text-slate-500 mt-1">{plan.desc}</p>

            <div className="mt-6">
              {plan.monthlyPrice ? (
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900">
                    ₹{(yearly ? plan.yearlyPrice : plan.monthlyPrice).toLocaleString()}
                  </span>
                  <span className="text-sm text-slate-500">/month</span>
                </div>
              ) : (
                <div className="text-4xl font-bold text-slate-900">Custom</div>
              )}
              {yearly && plan.yearlyPrice && (
                <p className="text-xs text-slate-400 mt-1">
                  Billed annually (₹{(plan.yearlyPrice * 12).toLocaleString()}/year)
                </p>
              )}
            </div>

            <Link href={plan.name === "Enterprise" ? "/contact" : "/signup"} className="block mt-6">
              <Button
                variant={plan.ctaVariant}
                className={`w-full ${plan.popular ? "bg-primary hover:bg-primary/90 text-white" : ""}`}
              >
                {plan.cta}
                {plan.name !== "Enterprise" && <ArrowRight className="ml-1.5 h-4 w-4" />}
              </Button>
            </Link>

            <ul className="mt-6 space-y-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                  <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link href="/pricing">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors"
          >
            View Full Pricing
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </Link>
      </div>
    </SectionWrapper>
  );
}