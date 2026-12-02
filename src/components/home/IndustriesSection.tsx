"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { RegionCode } from "@/types";

export function IndustriesSection() {
  const [filter, setFilter] = useState<"ALL" | RegionCode>("ALL");

  const visibleIndustries =
    filter === "ALL"
      ? INDUSTRIES
      : INDUSTRIES.filter((ind) => ind.regions.includes(filter));

  return (
    <section className="py-20 sm:py-28 bg-[#f8fbff] text-[#071b33] border-y border-[#dbeafe]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Industries Served"
            title="Tailored Playbooks for Regulated, Service & High-Growth Sectors."
            description="Filter by market focus to explore how we adapt UX, SEO, compliance, and acquisition for each vertical."
          />

          <div
            role="group"
            aria-label="Filter industries by region"
            className="inline-flex flex-wrap gap-2 rounded-full bg-white border border-[#dbeafe] p-1.5 self-start lg:self-auto"
          >
            {(
              [
                { code: "ALL", label: "All Sectors" },
                { code: "IN", label: "India" },
                { code: "AU", label: "Australia" },
                { code: "AE", label: "UAE" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.code}
                type="button"
                onClick={() => setFilter(tab.code)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  filter === tab.code
                    ? "bg-[#071b33] text-white"
                    : "text-[#475569] hover:text-[#0b5cab]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {visibleIndustries.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#dbeafe] bg-white p-5 hover:border-[#0b5cab] hover:-translate-y-0.5 hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono text-[#0b5cab] font-semibold">
                    {ind.regions.join(" • ")}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0b5cab] transition-colors" />
                </div>
                <h3 className="text-base font-bold text-[#071b33] mb-2">
                  {ind.shortName}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed line-clamp-3">
                  {ind.summary}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-[#0b5cab]">
                View Sector Playbook
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
