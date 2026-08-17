"use client";

import dynamic from "next/dynamic";

const HomeHero = dynamic(() => import("@/components/sections/home-hero").then(m => ({ default: m.HomeHero })), { ssr: false });
const HomeTrust = dynamic(() => import("@/components/sections/home-trust").then(m => ({ default: m.HomeTrust })), { ssr: false });
const HomeProblem = dynamic(() => import("@/components/sections/home-problem").then(m => ({ default: m.HomeProblem })), { ssr: false });
const HomeSolution = dynamic(() => import("@/components/sections/home-solution").then(m => ({ default: m.HomeSolution })), { ssr: false });
const HomeFeaturesPreview = dynamic(() => import("@/components/sections/home-features-preview").then(m => ({ default: m.HomeFeaturesPreview })), { ssr: false });
const HomeProductShowcase = dynamic(() => import("@/components/sections/home-product-showcase").then(m => ({ default: m.HomeProductShowcase })), { ssr: false });
const HomeHowItWorks = dynamic(() => import("@/components/sections/home-how-it-works").then(m => ({ default: m.HomeHowItWorks })), { ssr: false });
const HomeSolutions = dynamic(() => import("@/components/sections/home-solutions").then(m => ({ default: m.HomeSolutions })), { ssr: false });
const HomeAutomation = dynamic(() => import("@/components/sections/home-automation").then(m => ({ default: m.HomeAutomation })), { ssr: false });
const HomeAnalytics = dynamic(() => import("@/components/sections/home-analytics").then(m => ({ default: m.HomeAnalytics })), { ssr: false });
const HomeIntegrations = dynamic(() => import("@/components/sections/home-integrations").then(m => ({ default: m.HomeIntegrations })), { ssr: false });
const HomeTestimonials = dynamic(() => import("@/components/sections/home-testimonials").then(m => ({ default: m.HomeTestimonials })), { ssr: false });
const HomePricingPreview = dynamic(() => import("@/components/sections/home-pricing-preview").then(m => ({ default: m.HomePricingPreview })), { ssr: false });
const HomeFAQ = dynamic(() => import("@/components/sections/home-faq").then(m => ({ default: m.HomeFAQ })), { ssr: false });
const HomeFinalCTA = dynamic(() => import("@/components/sections/home-final-cta").then(m => ({ default: m.HomeFinalCTA })), { ssr: false });

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeTrust />
      <HomeProblem />
      <HomeSolution />
      <HomeFeaturesPreview />
      <HomeProductShowcase />
      <HomeHowItWorks />
      <HomeSolutions />
      <HomeAutomation />
      <HomeAnalytics />
      <HomeIntegrations />
      <HomeTestimonials />
      <HomePricingPreview />
      <HomeFAQ />
      <HomeFinalCTA />
    </>
  );
}