"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Head of Operations",
    company: "TechFlow Solutions",
    initials: "PS",
    rating: 5,
    text: "Nexora replaced five different tools for us. Our team now has a single source of truth for everything from customer data to project timelines. The time savings have been remarkable.",
  },
  {
    name: "Marcus Chen",
    role: "Founder & CEO",
    company: "Launchpad Digital",
    initials: "MC",
    rating: 5,
    text: "As a startup, we needed something that could grow with us without adding complexity. Nexora does exactly that. The onboarding was smooth and our team adopted it within days.",
  },
  {
    name: "Sarah Mitchell",
    role: "VP of Sales",
    company: "ClearPath Analytics",
    initials: "SM",
    rating: 5,
    text: "The analytics and reporting features have transformed how we track our pipeline. We can now see exactly where deals stand and what needs attention, all in real time.",
  },
];

export function HomeTestimonials() {
  return (
    <SectionWrapper id="testimonials">
      <SectionHeader
        badge="Testimonials"
        title="Loved By Teams That Want To Grow."
        description="Hear from businesses that use Nexora to simplify their operations."
      />

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="p-6 rounded-2xl border border-slate-200 bg-white"
          >
            {/* Stars */}
            <div className="flex items-center gap-0.5 mb-4">
              {[...Array(t.rating)].map((_, j) => (
                <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>

            {/* Quote */}
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              &ldquo;{t.text}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-xs font-bold text-primary">{t.initials}</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                <p className="text-xs text-slate-500">{t.role}, {t.company}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}