import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Portfolio & Concept Demonstrations",
  description:
    "Explore Junoxen's concept website and growth demonstrations across Dental, Interior Design, Healthcare, Corporate Consulting, Real Estate, and E-Commerce.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Portfolio" }]}
        eyebrow="Concept Portfolio"
        title="Sector-Specific Digital Concepts Engineered for Conversion."
        description="Every showcase below is an original Junoxen concept demonstration designed to illustrate our UX, speed, and acquisition capabilities."
      />

      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className="group rounded-3xl border border-[#dbeafe] bg-white overflow-hidden hover:border-[#0b5cab] hover:-translate-y-1 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="bg-[#071b33] p-6 text-white">
                  <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#38bdf8] mb-3">
                    Concept Demonstration • {project.industry}
                  </span>
                  <h2 className="text-xl font-bold group-hover:text-[#38bdf8] transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-xs text-slate-300 mt-1">{project.category}</p>
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[#eef7ff] px-2.5 py-1 text-[11px] font-medium text-[#0b5cab]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0b5cab]">
                <span>Inspect Concept Details</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
