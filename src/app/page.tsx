import { HomeHero } from "@/components/sections/home-hero";
import { HomeTrust } from "@/components/sections/home-trust";
import { HomeProblem } from "@/components/sections/home-problem";
import { HomeSolution } from "@/components/sections/home-solution";
import { HomeFeaturesPreview } from "@/components/sections/home-features-preview";
import { HomeProductShowcase } from "@/components/sections/home-product-showcase";
import { HomeHowItWorks } from "@/components/sections/home-how-it-works";
import { HomeSolutions } from "@/components/sections/home-solutions";
import { HomeAutomation } from "@/components/sections/home-automation";
import { HomeAnalytics } from "@/components/sections/home-analytics";
import { HomeIntegrations } from "@/components/sections/home-integrations";
import { HomeTestimonials } from "@/components/sections/home-testimonials";
import { HomePricingPreview } from "@/components/sections/home-pricing-preview";
import { HomeFAQ } from "@/components/sections/home-faq";
import { HomeFinalCTA } from "@/components/sections/home-final-cta";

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