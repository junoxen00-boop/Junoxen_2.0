"use client";

import React from "react";
import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import type { ServicePackage } from "@/types";
import { useRegion } from "@/components/providers/RegionProvider";
import { formatIndicativePrice } from "@/data/site";

export function ServicePricingGrid({ packages }: { packages: ServicePackage[] }) {
  const { region, regionInfo } = useRegion();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
        <span>
          Showing indicative demonstration pricing in{" "}
          <strong className="text-[#071b33]">{regionInfo.currency}</strong> ({regionInfo.name}).
        </span>
        <span>Final quotations are scoped after discovery.</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <div
            key={pkg.name}
            className={`rounded-3xl border p-7 flex flex-col justify-between ${
              pkg.highlighted
                ? "bg-[#071b33] text-white border-[#0b5cab] shadow-xl"
                : "bg-white text-[#071b33] border-[#dbeafe]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-xl font-bold">{pkg.name}</h3>
                {pkg.highlighted && (
                  <span className="rounded-full bg-[#38bdf8] text-[#071b33] px-3 py-0.5 text-[11px] font-bold">
                    Recommended
                  </span>
                )}
              </div>
              <p className={`text-sm mb-6 ${pkg.highlighted ? "text-slate-300" : "text-[#475569]"}`}>
                {pkg.tagline}
              </p>

              <div className="mb-6 pb-6 border-b border-current/10">
                <span className="text-3xl font-display font-bold">
                  {formatIndicativePrice(pkg.indicativePriceInr, region)}
                </span>
                <span className={`text-xs ml-1.5 ${pkg.highlighted ? "text-slate-300" : "text-[#475569]"}`}>
                  {pkg.billingCycle}
                </span>
              </div>

              <ul className="space-y-2.5 mb-8">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        pkg.highlighted ? "text-[#38bdf8]" : "text-[#0b5cab]"
                      }`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/get-a-quote"
              className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
                pkg.highlighted
                  ? "bg-[#38bdf8] text-[#071b33] hover:bg-white"
                  : "bg-[#071b33] text-white hover:bg-[#0b5cab]"
              }`}
            >
              Request Custom Quote
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
