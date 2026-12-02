"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles, CheckCircle2 } from "lucide-react";
import { useRegion } from "@/components/providers/RegionProvider";
import { SERVICES } from "@/data/services";

export function GrowthCalculator() {
  const { regionInfo } = useRegion();
  const [industry, setIndustry] = useState("Healthcare / Dental / NDIS");
  const [size, setSize] = useState("SMB (10–50 Team)");
  const [webStatus, setWebStatus] = useState("Outdated / Slow Website");
  const [goal, setGoal] = useState("More Qualified Leads");
  const [budget, setBudget] = useState("Growth Retainer");

  const recommendation = useMemo(() => {
    const slugs = new Set<string>();
    if (webStatus !== "Modern Fast Website") slugs.add("website-development");
    if (goal === "More Qualified Leads" || goal === "Faster Market Entry") {
      slugs.add("google-ads");
      slugs.add("seo");
    }
    if (goal === "Brand Authority & Trust") {
      slugs.add("branding");
      slugs.add("content-marketing");
    }
    if (industry.includes("UAE") || goal === "UAE Expansion") {
      slugs.add("uae-company-formation");
    }
    if (size === "Enterprise (50+ Team)") {
      slugs.add("it-consulting");
    }
    if (slugs.size < 3) slugs.add("digital-growth-audit");

    const recommendedServices = SERVICES.filter((s) => slugs.has(s.slug)).slice(0, 4);

    const priorityScore =
      (webStatus === "No Website Yet" ? 30 : webStatus === "Outdated / Slow Website" ? 22 : 10) +
      (goal === "More Qualified Leads" ? 35 : 25) +
      (budget === "Scale / Enterprise" ? 25 : 18);

    return {
      services: recommendedServices,
      readinessNote:
        webStatus !== "Modern Fast Website"
          ? "Fix website speed & conversion UX first so paid and organic traffic converts efficiently."
          : "Your web foundation is ready—prioritise compounding SEO and high-intent paid acquisition.",
      priorityScore: Math.min(96, priorityScore),
    };
  }, [industry, size, webStatus, goal, budget]);

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 rounded-3xl border border-[#dbeafe] bg-white p-6 sm:p-8 space-y-6 shadow-sm">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0b5cab]">
            Local Rule-Based Assessment ({regionInfo.name})
          </span>
          <h2 className="text-2xl font-bold text-[#071b33] mt-1">
            Configure Your Current Business Profile
          </h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#071b33] mb-2">
              1. Primary Sector
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                "Healthcare / Dental / NDIS",
                "Interior Design / Real Estate",
                "E-Commerce / Retail",
                "UAE Expansion / Consulting",
                "Start-up / SaaS",
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setIndustry(item)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold border transition-colors ${
                    industry === item
                      ? "bg-[#071b33] text-white border-[#071b33]"
                      : "bg-[#f8fbff] text-[#475569] border-[#dbeafe]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#071b33] mb-2">
              2. Organisation Size
            </label>
            <div className="flex flex-wrap gap-2">
              {["Solo / Startup", "SMB (10–50 Team)", "Enterprise (50+ Team)"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSize(item)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold border transition-colors ${
                    size === item
                      ? "bg-[#071b33] text-white border-[#071b33]"
                      : "bg-[#f8fbff] text-[#475569] border-[#dbeafe]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#071b33] mb-2">
              3. Current Website Status
            </label>
            <div className="flex flex-wrap gap-2">
              {["No Website Yet", "Outdated / Slow Website", "Modern Fast Website"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setWebStatus(item)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold border transition-colors ${
                    webStatus === item
                      ? "bg-[#071b33] text-white border-[#071b33]"
                      : "bg-[#f8fbff] text-[#475569] border-[#dbeafe]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#071b33] mb-2">
              4. Primary 90-Day Objective
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                "More Qualified Leads",
                "Brand Authority & Trust",
                "Faster Market Entry",
                "UAE Expansion",
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setGoal(item)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold border transition-colors ${
                    goal === item
                      ? "bg-[#071b33] text-white border-[#071b33]"
                      : "bg-[#f8fbff] text-[#475569] border-[#dbeafe]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#071b33] mb-2">
              5. Investment Comfort
            </label>
            <div className="flex flex-wrap gap-2">
              {["Lean Launchpad", "Growth Retainer", "Scale / Enterprise"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setBudget(item)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold border transition-colors ${
                    budget === item
                      ? "bg-[#071b33] text-white border-[#071b33]"
                      : "bg-[#f8fbff] text-[#475569] border-[#dbeafe]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Output Recommendation Card */}
      <div className="lg:col-span-5 rounded-3xl bg-[#071b33] text-white p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#38bdf8]">
            <Sparkles className="w-4 h-4" />
            Demonstration Blueprint
          </span>
          <span className="font-mono text-xs text-slate-300">
            Opportunity Index: {recommendation.priorityScore}/100
          </span>
        </div>

        <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-4">
          <p className="text-sm text-slate-200 leading-relaxed">
            {recommendation.readinessNote}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Recommended Junoxen Stack
          </p>
          <div className="space-y-2.5">
            {recommendation.services.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 hover:border-[#38bdf8] transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#38bdf8] shrink-0" />
                  <div>
                    <div className="text-sm font-semibold">{svc.title}</div>
                    <div className="text-[11px] text-slate-400">{svc.category}</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#38bdf8]" />
              </Link>
            ))}
          </div>
        </div>

        <Link
          href="/book-consultation"
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#38bdf8] px-6 py-3.5 text-sm font-semibold text-[#071b33] hover:bg-white transition-colors"
        >
          Discuss This Blueprint
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
