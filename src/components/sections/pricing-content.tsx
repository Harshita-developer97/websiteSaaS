"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  SectionWrapper,
  SectionHeader,
} from "@/components/shared/section-wrapper";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface PlanFeature {
  text: string;
  included: boolean;
}

interface PricingPlan {
  name: string;
  monthlyPrice: number | null;
  yearlyPrice: number | null;
  description: string;
  badge?: string;
  highlighted: boolean;
  cta: string;
  ctaVariant: "default" | "outline";
  ctaHref: string;
  features: PlanFeature[];
}

const plans: PricingPlan[] = [
  {
    name: "Starter",
    monthlyPrice: 999,
    yearlyPrice: 849,
    description: "For individuals and small teams",
    highlighted: false,
    cta: "Start Free",
    ctaVariant: "outline",
    ctaHref: "/signup",
    features: [
      { text: "Up to 5 users", included: true },
      { text: "10 GB storage", included: true },
      { text: "Basic analytics", included: true },
      { text: "Email support", included: true },
      { text: "5 integrations", included: true },
      { text: "Standard reports", included: true },
    ],
  },
  {
    name: "Growth",
    monthlyPrice: 2499,
    yearlyPrice: 2099,
    description: "For growing businesses",
    badge: "Most Popular",
    highlighted: true,
    cta: "Get Started",
    ctaVariant: "default",
    ctaHref: "/signup",
    features: [
      { text: "Up to 25 users", included: true },
      { text: "100 GB storage", included: true },
      { text: "Advanced analytics", included: true },
      { text: "Priority support", included: true },
      { text: "Unlimited integrations", included: true },
      { text: "Automation engine", included: true },
      { text: "Custom reports", included: true },
      { text: "API access", included: true },
    ],
  },
  {
    name: "Enterprise",
    monthlyPrice: null,
    yearlyPrice: null,
    description: "For larger organizations",
    highlighted: false,
    cta: "Contact Sales",
    ctaVariant: "outline",
    ctaHref: "/contact",
    features: [
      { text: "Unlimited users", included: true },
      { text: "Unlimited storage", included: true },
      { text: "Enterprise analytics", included: true },
      { text: "24/7 dedicated support", included: true },
      { text: "Custom integrations", included: true },
      { text: "Advanced automation", included: true },
      { text: "SSO & SAML", included: true },
      { text: "SLA guarantee", included: true },
      { text: "Custom onboarding", included: true },
    ],
  },
];

interface ComparisonRow {
  feature: string;
  starter: string | boolean;
  growth: string | boolean;
  enterprise: string | boolean;
}

const comparisonData: ComparisonRow[] = [
  { feature: "Users", starter: "Up to 5", growth: "Up to 25", enterprise: "Unlimited" },
  { feature: "Storage", starter: "10 GB", growth: "100 GB", enterprise: "Unlimited" },
  { feature: "Analytics level", starter: "Basic", growth: "Advanced", enterprise: "Enterprise" },
  { feature: "Automation", starter: false, growth: "Automation engine", enterprise: "Advanced automation" },
  { feature: "Integrations", starter: "5", growth: "Unlimited", enterprise: "Custom" },
  { feature: "Reports", starter: "Standard", growth: "Custom", enterprise: "Custom" },
  { feature: "Support level", starter: "Email", growth: "Priority", enterprise: "24/7 Dedicated" },
  { feature: "API access", starter: false, growth: true, enterprise: true },
  { feature: "SSO / SAML", starter: false, growth: false, enterprise: true },
  { feature: "SLA guarantee", starter: false, growth: false, enterprise: true },
];

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: "Can I switch plans?",
    answer:
      "Absolutely. You can upgrade or downgrade your plan at any time from your account settings. When upgrading, the new rate takes effect immediately and we'll prorate the difference. When downgrading, the change applies at the start of your next billing cycle so you keep access to your current plan's features until then.",
  },
  {
    question: "What happens when I exceed my limits?",
    answer:
      "We'll never cut off your service without notice. When you approach your storage or user limits, you'll receive an in-app notification and an email. You'll have a 7-day grace period to either upgrade your plan or free up space. If no action is taken, additional overage charges of ₹199/GB or ₹99/user per month will apply automatically.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes! Every plan comes with a 14-day free trial — no credit card required. You get full access to all features in your chosen plan so you can evaluate Nexora thoroughly before committing. At the end of the trial, simply pick a plan and enter your payment details to continue.",
  },
  {
    question: "How does billing work?",
    answer:
      "We offer both monthly and annual billing cycles. Annual plans are billed upfront at a discounted rate and come with a 15-16% savings compared to monthly billing. We accept all major credit cards, debit cards, UPI, and bank transfers. Invoices are generated automatically and sent to your billing email on each renewal date.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes, you can cancel your subscription at any time with no penalties or hidden fees. After cancellation, you'll retain access to your plan's features until the end of your current billing period. Your data will be securely stored for 30 days after cancellation in case you decide to return.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "We offer a full refund within the first 30 days of any paid subscription if you're not satisfied — no questions asked. For annual plans, we provide a pro-rated refund for any unused full months after the 30-day window. Contact our support team to initiate a refund and we'll process it within 5-7 business days.",
  },
];

/* ------------------------------------------------------------------ */
/*  Helper Components                                                  */
/* ------------------------------------------------------------------ */

function PricingToggle({
  isYearly,
  onToggle,
}: {
  isYearly: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span
        className={`text-sm font-medium transition-colors duration-200 ${
          !isYearly ? "text-slate-900" : "text-slate-400"
        }`}
      >
        Monthly
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={isYearly}
        onClick={onToggle}
        className="relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2"
        style={{ backgroundColor: isYearly ? "#4f6ef7" : "#cbd5e1" }}
      >
        <motion.span
          className="pointer-events-none block h-5 w-5 rounded-full bg-white shadow-md"
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          animate={{ x: isYearly ? 20 : 2 }}
        />
      </button>
      <span
        className={`text-sm font-medium transition-colors duration-200 ${
          isYearly ? "text-slate-900" : "text-slate-400"
        }`}
      >
        Yearly
      </span>
      <AnimatePresence>
        {isYearly && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8, x: -8 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: -8 }}
            transition={{ duration: 0.25 }}
            className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700"
          >
            Save 15-16%
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

function PricingCard({
  plan,
  isYearly,
  index,
}: {
  plan: PricingPlan;
  isYearly: boolean;
  index: number;
}) {
  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
      className={`relative flex flex-col rounded-2xl border p-6 sm:p-8 transition-shadow duration-300 ${
        plan.highlighted
          ? "border-primary/30 bg-white shadow-xl shadow-primary/5 ring-1 ring-primary/10 z-10"
          : "border-slate-200 bg-white hover:shadow-lg hover:border-slate-300"
      } ${plan.highlighted ? "sm:scale-105" : ""}`}
    >
      {plan.badge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span
            className="inline-flex items-center rounded-full px-4 py-1 text-xs font-bold text-white shadow-md"
            style={{ backgroundColor: "#4f6ef7" }}
          >
            {plan.badge}
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
        <p className="mt-1 text-sm text-slate-500">{plan.description}</p>
      </div>

      <div className="mb-6">
        {price !== null ? (
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-medium text-slate-500">₹</span>
            <motion.span
              key={isYearly ? "yearly" : "monthly"}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-4xl font-bold text-slate-900"
            >
              {price.toLocaleString("en-IN")}
            </motion.span>
            <span className="text-sm text-slate-500">/month</span>
          </div>
        ) : (
          <div>
            <span className="text-4xl font-bold text-slate-900">Custom</span>
          </div>
        )}
        {price !== null && isYearly && plan.monthlyPrice !== null && plan.yearlyPrice !== null && (
          <p className="mt-1 text-xs text-slate-400">
            Billed as ₹{(plan.yearlyPrice * 12).toLocaleString("en-IN")}/year
          </p>
        )}
      </div>

      <Button
        asChild
        variant={plan.ctaVariant}
        size="lg"
        className={`w-full ${plan.highlighted ? "shadow-md hover:shadow-lg" : ""}`}
      >
        <Link href={plan.ctaHref}>
          {plan.cta}
          <ArrowRight className="size-4" />
        </Link>
      </Button>

      <div className="mt-8 flex-1">
        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
          What's included
        </p>
        <ul className="space-y-3">
          {plan.features.map((feature) => (
            <li key={feature.text} className="flex items-start gap-3">
              <Check
                className={`size-4 shrink-0 mt-0.5 ${
                  plan.highlighted ? "text-primary" : "text-emerald-500"
                }`}
              />
              <span className="text-sm text-slate-600">{feature.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function ComparisonCell({ value }: { value: string | boolean }) {
  if (value === true) {
    return <Check className="size-5 text-emerald-500 mx-auto" />;
  }
  if (value === false) {
    return <X className="size-5 text-slate-300 mx-auto" />;
  }
  return <span className="text-sm text-slate-600">{value}</span>;
}

function FAQAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-slate-200">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-md"
        aria-expanded={isOpen}
      >
        <span className="text-base font-medium text-slate-900">
          {item.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 mt-0.5"
        >
          <ChevronDown className="size-5 text-slate-400" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-slate-500">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Pricing Content                                               */
/* ------------------------------------------------------------------ */

export function PricingContent() {
  const [isYearly, setIsYearly] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <SectionWrapper>
        <SectionHeader
          badge="Pricing"
          title="Simple Pricing. No Surprises."
          description="Transparent plans built for every stage of growth. No hidden fees, no gotchas — just powerful tools at a fair price. Start free and upgrade when you're ready."
        />
        <PricingToggle
          isYearly={isYearly}
          onToggle={() => setIsYearly((prev) => !prev)}
        />
      </SectionWrapper>

      {/* ── Pricing Cards ─────────────────────────────────────────── */}
      <SectionWrapper variant="muted" noPadding className="pt-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-4 items-start max-w-5xl mx-auto mt-12">
          {plans.map((plan, i) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              isYearly={isYearly}
              index={i}
            />
          ))}
        </div>
      </SectionWrapper>

      {/* ── Comparison Table ──────────────────────────────────────── */}
      <SectionWrapper>
        <SectionHeader
          badge="Compare Plans"
          title="Find the right fit for your team"
          description="See exactly what's included in every plan so you can make the best decision for your business."
        />
        <div className="-mx-4 sm:mx-0">
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[560px]">
              <thead>
                <tr
                  className="border-b border-slate-200"
                  style={{ backgroundColor: "#f8fafc" }}
                >
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Feature
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Starter
                  </th>
                  <th
                    className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-white"
                    style={{ backgroundColor: "#4f6ef7" }}
                  >
                    Growth
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`border-b border-slate-100 ${
                      i % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                    }`}
                  >
                    <td className="px-6 py-4 text-sm font-medium text-slate-700">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <ComparisonCell value={row.starter} />
                    </td>
                    <td className="px-6 py-4 text-center bg-primary/[0.03]">
                      <ComparisonCell value={row.growth} />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <ComparisonCell value={row.enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionWrapper>

      {/* ── FAQ ────────────────────────────────────────────────────── */}
      <SectionWrapper variant="muted">
        <SectionHeader
          badge="FAQ"
          title="Frequently asked questions"
          description="Everything you need to know about Nexora's pricing and plans. Can't find an answer? Reach out to our support team."
        />
        <div className="max-w-3xl mx-auto">
          {faqItems.map((item, i) => (
            <FAQAccordionItem
              key={i}
              item={item}
              isOpen={openFAQ === i}
              onToggle={() => setOpenFAQ(openFAQ === i ? null : i)}
            />
          ))}
        </div>
      </SectionWrapper>

      {/* ── Final CTA ─────────────────────────────────────────────── */}
      <SectionWrapper variant="dark">
        <div className="text-center max-w-2xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-white tracking-tight"
          >
            Ready to get started?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-lg text-slate-400"
          >
            Join thousands of businesses already using Nexora to streamline
            their operations. Start your 14-day free trial today.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto shadow-lg shadow-primary/25"
            >
              <Link href="/signup">
                Start Free Trial
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-slate-600 text-slate-200 hover:bg-slate-800 hover:text-white"
            >
              <Link href="/contact">Talk to Sales</Link>
            </Button>
          </motion.div>
        </div>
      </SectionWrapper>
    </>
  );
}