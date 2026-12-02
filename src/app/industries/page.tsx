import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Industries We Serve",
  description:
    "Dedicated digital marketing, web engineering, and operational playbooks for Healthcare, Dental, NDIS, Home Care, Interior Design, Real Estate, and Corporate sectors.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Industries" }]}
        eyebrow="Sector Expertise"
        title="Vertical-Specific Strategies Built Around Buyer Trust."
        description="Explore how Junoxen adapts compliance, UX, search intent, and operational support across 10 core industries."
      />

      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group rounded-3xl border border-[#dbeafe] bg-white p-7 flex flex-col justify-between hover:border-[#0b5cab] hover:-translate-y-1 hover:shadow-lg transition-all"
            >
              <div>
                <div className="text-xs font-mono text-[#0b5cab] mb-2">
                  {ind.regions.join(" • ")}
                </div>
                <h2 className="text-xl font-bold text-[#071b33] group-hover:text-[#0b5cab] mb-2">
                  {ind.name}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed mb-4">
                  {ind.summary}
                </p>
                <div className="text-xs font-medium text-[#071b33] bg-[#eef7ff] rounded-xl px-3 py-2">
                  {ind.illustrativeImpact}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0b5cab]">
                <span>Explore Sector Playbook</span>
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
