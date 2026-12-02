import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustAndTechMarquees } from "@/components/home/TrustAndTechMarquees";
import { AboutJunoxenSection } from "@/components/home/AboutJunoxenSection";
import { ServicesBentoSection } from "@/components/home/ServicesBentoSection";
import { FeaturedProjectsSection } from "@/components/home/FeaturedProjectsSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { GrowthFrameworkSection } from "@/components/home/GrowthFrameworkSection";
import { AnalyticsResultsSection } from "@/components/home/AnalyticsResultsSection";
import { BeforeAfterSection } from "@/components/home/BeforeAfterSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ProjectEstimator } from "@/components/tools/ProjectEstimator";
import { LatestInsightsSection } from "@/components/home/LatestInsightsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function HomePage() {
  return (
    <>
      {/* 02. Cinematic Full-Screen Hero */}
      <HeroSection />

      {/* 03 & 04. Client Trust Strip & Technology Ecosystem Marquee */}
      <TrustAndTechMarquees />

      {/* 05. About Junoxen */}
      <AboutJunoxenSection />

      {/* 06. Interactive Services Bento Grid */}
      <ServicesBentoSection />

      {/* 07. Featured Projects & Concept Portfolio */}
      <FeaturedProjectsSection />

      {/* 08. Why Choose Junoxen */}
      <WhyChooseSection />

      {/* 09. Industries Served */}
      <IndustriesSection />

      {/* 10. Digital Growth Framework */}
      <GrowthFrameworkSection />

      {/* 11. Interactive Results & Illustrative Analytics */}
      <AnalyticsResultsSection />

      {/* 12. Before-and-After Website Transformation */}
      <BeforeAfterSection />

      {/* 13. Client Testimonials (Illustrative Samples) */}
      <TestimonialsSection />

      {/* 14. Interactive Project Estimator */}
      <section className="py-20 sm:py-28 bg-white text-[#071b33]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Project Estimator"
            title="Scope Your Initiative in Under 60 Seconds."
            description="Generate an indicative, non-binding investment range adapted to your selected region."
            className="mb-12"
          />
          <ProjectEstimator />
        </div>
      </section>

      {/* 15. Latest Insights */}
      <LatestInsightsSection />

      {/* 16. Frequently Asked Questions */}
      <FaqSection />

      {/* 17. Conversion-Focused Final CTA */}
      <CtaBanner />
    </>
  );
}
