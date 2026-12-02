import React from "react";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectEstimator } from "@/components/tools/ProjectEstimator";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Project Estimator",
  description:
    "Estimate your web development, SEO, paid advertising, mobile app, or UAE expansion scope with Junoxen's interactive estimator.",
  path: "/tools/project-estimator",
});

export default function ProjectEstimatorPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Tools" },
          { label: "Project Estimator" },
        ]}
        eyebrow="Interactive Scoping"
        title="Interactive Project Estimator."
        description="Select your services, functionality, and timeline for a transparent, non-binding indicative investment range."
      />
      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ProjectEstimator />
        </div>
      </section>
    </>
  );
}
