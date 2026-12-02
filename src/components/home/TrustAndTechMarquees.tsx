import React from "react";
import { ILLUSTRATIVE_CLIENT_SECTORS, MARQUEE_TECH_NAMES } from "@/data/content";

export function TrustAndTechMarquees() {
  return (
    <div className="bg-[#041020] text-white border-y border-white/10">
      {/* Section 03 — Client Trust & Sector Credibility Strip */}
      <section aria-label="Industries and market trust" className="py-5 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-3 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#38bdf8]">
            Trusted Capabilities Across Sectors (Illustrative Market Focus)
          </span>
          <span className="hidden sm:inline text-[11px] text-slate-400">
            India • Australia • UAE
          </span>
        </div>

        <div className="marquee-pause overflow-hidden relative">
          <div className="flex w-max animate-marquee-left gap-6">
            {[...ILLUSTRATIVE_CLIENT_SECTORS, ...ILLUSTRATIVE_CLIENT_SECTORS].map(
              (sector, idx) => (
                <div
                  key={`${sector}-${idx}`}
                  className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-xs sm:text-sm font-medium text-slate-200 whitespace-nowrap"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                  {sector}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Section 04 — Technology Ecosystem Marquee */}
      <section aria-label="Technology ecosystem" className="py-5">
        <div className="marquee-pause overflow-hidden relative">
          <div className="flex w-max animate-marquee-right gap-8 items-center">
            {[...MARQUEE_TECH_NAMES, ...MARQUEE_TECH_NAMES].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="font-display text-sm sm:text-base font-semibold tracking-tight text-slate-400 hover:text-[#38bdf8] transition-colors whitespace-nowrap px-2"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
