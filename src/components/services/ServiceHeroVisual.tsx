import React from "react";
import type { ServiceHeroVariant } from "@/types";

export function ServiceHeroVisual({ variant }: { variant: ServiceHeroVariant }) {
  switch (variant) {
    case "seo":
      return (
        <div className="rounded-3xl border border-white/15 bg-[#041020]/90 p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-[#38bdf8]">
            <span>ORGANIC VISIBILITY CURVE</span>
            <span>CORE WEB VITALS: OK</span>
          </div>
          <svg viewBox="0 0 360 140" className="w-full h-36" aria-hidden="true">
            <path
              d="M10,125 C80,120 130,95 190,72 C250,50 300,25 350,14"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="190" cy="72" r="4" fill="#fff" />
            <circle cx="350" cy="14" r="5" fill="#38bdf8" />
          </svg>
          <div className="grid grid-cols-3 gap-2 text-center">
            {["Technical Crawl", "Local Map Pack", "Schema Rich"].map((t) => (
              <div key={t} className="rounded-xl bg-white/5 border border-white/10 py-2 px-1 text-[11px] text-slate-200">
                {t}
              </div>
            ))}
          </div>
        </div>
      );

    case "google-ads":
      return (
        <div className="rounded-3xl border border-white/15 bg-[#041020]/90 p-6 shadow-2xl space-y-4">
          <div className="text-xs font-mono text-[#38bdf8]">SEARCH INTENT CAPTURE</div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-2">
            <div className="text-[10px] uppercase tracking-wider text-emerald-300">Sponsored • High Intent</div>
            <div className="text-sm font-bold text-white">Specialist Consultation | Book Today</div>
            <div className="text-xs text-slate-300">Fast, message-matched landing page + verified call tracking.</div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#0b5cab]/30 border border-[#38bdf8]/30 p-3">
              <div className="text-xs text-slate-300">Negative Hygiene</div>
              <div className="text-sm font-bold text-[#38bdf8]">Zero Junk Spend</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-xs text-slate-300">Attribution</div>
              <div className="text-sm font-bold text-white">Offline CRM Sync</div>
            </div>
          </div>
        </div>
      );

    case "meta-ads":
    case "social":
      return (
        <div className="rounded-3xl border border-white/15 bg-[#041020]/90 p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-[#38bdf8]">
            <span>CREATIVE SPRINT SYSTEM</span>
            <span>CAPI VERIFIED</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["Hook A: Proof", "Hook B: Carousel", "Hook C: Reels"].map((card, i) => (
              <div
                key={card}
                className={`rounded-2xl border p-3 h-32 flex flex-col justify-between ${
                  i === 1
                    ? "border-[#38bdf8] bg-[#0b5cab]/30"
                    : "border-white/10 bg-white/[0.04]"
                }`}
              >
                <span className="text-[10px] font-mono text-[#75b9f3]">0{i + 1}</span>
                <span className="text-xs font-semibold text-white">{card}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "app-dev":
      return (
        <div className="flex justify-center">
          <div className="w-60 rounded-[2rem] border-2 border-white/20 bg-[#041020] p-4 shadow-2xl space-y-3">
            <div className="w-16 h-1.5 rounded-full bg-white/20 mx-auto" />
            <div className="rounded-2xl bg-gradient-to-br from-[#0b5cab] to-[#062a52] p-4">
              <div className="text-[10px] font-mono text-[#38bdf8]">FLUTTER / NATIVE</div>
              <div className="text-base font-bold text-white mt-1">iOS + Android</div>
            </div>
            <div className="space-y-2">
              <div className="h-9 rounded-xl bg-white/10 flex items-center px-3 text-xs text-slate-200">
                Biometric Auth Ready
              </div>
              <div className="h-9 rounded-xl bg-white/10 flex items-center px-3 text-xs text-slate-200">
                60fps Gesture Navigation
              </div>
              <div className="h-9 rounded-xl bg-[#38bdf8] text-[#071b33] font-bold flex items-center justify-center text-xs">
                Push & Live Sync
              </div>
            </div>
          </div>
        </div>
      );

    case "branding":
      return (
        <div className="rounded-3xl border border-white/15 bg-[#041020]/90 p-6 shadow-2xl space-y-4">
          <div className="text-xs font-mono text-[#38bdf8]">BRAND DESIGN TOKENS</div>
          <div className="grid grid-cols-4 gap-2">
            {["#071b33", "#0b5cab", "#38bdf8", "#eef7ff"].map((hex) => (
              <div key={hex} className="space-y-1.5">
                <div className="h-14 rounded-xl border border-white/15" style={{ backgroundColor: hex }} />
                <div className="text-[10px] font-mono text-slate-300 text-center">{hex}</div>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <div className="font-display text-2xl font-bold text-white">Aa Bb Cc</div>
            <div className="text-xs text-slate-400">Editorial Display + Geometric Sans</div>
          </div>
        </div>
      );

    case "uae-formation":
      return (
        <div className="rounded-3xl border border-white/15 bg-[#041020]/90 p-6 shadow-2xl space-y-3">
          <div className="text-xs font-mono text-[#38bdf8]">DUBAI / UAE LAUNCH MILESTONES</div>
          {[
            "01. Mainland vs. Free Zone Jurisdiction Fit",
            "02. Trade Name, Licensing & Residency Visas",
            "03. Corporate Web, Email & Banking KYC Kit",
          ].map((step) => (
            <div key={step} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs sm:text-sm text-slate-200">
              {step}
            </div>
          ))}
        </div>
      );

    default:
      return (
        <div className="rounded-3xl border border-white/15 bg-[#041020]/90 p-6 shadow-2xl space-y-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-2 text-[11px] font-mono text-slate-400">junoxen-architecture</span>
          </div>
          <div className="space-y-2.5">
            <div className="h-3 w-28 rounded-full bg-[#38bdf8]/40" />
            <div className="h-7 w-4/5 rounded bg-white/15" />
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-xl bg-[#0b5cab]/30 border border-[#38bdf8]/30 p-3 text-xs text-slate-200">
                Strategy & Execution
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-xs text-slate-200">
                IN • AU • UAE Ready
              </div>
            </div>
          </div>
        </div>
      );
  }
}
