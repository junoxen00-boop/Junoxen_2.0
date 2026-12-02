import React from "react";
import { CountUp } from "@/components/motion/CountUp";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AnalyticsResultsSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#041020] text-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            theme="dark"
            eyebrow="Illustrative Performance Telemetry"
            title="Engineering Every Funnel Around Real Conversion Signals."
            description="Sample analytics visualisations showing how Junoxen structures SEO velocity, Core Web Vitals, and CRM-verified conversion funnels. (Illustrative demonstration metrics.)"
          />
          <span className="inline-flex items-center rounded-full border border-[#38bdf8]/30 bg-[#0b5cab]/20 px-4 py-1.5 text-xs font-medium text-[#75b9f3] self-start lg:self-auto">
            Sample Illustrative Data
          </span>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Target Lighthouse Score", value: 95, suffix: "+" },
            { label: "Illustrative Funnel Lift", value: 240, suffix: "%" },
            { label: "Markets Served", value: 3, suffix: " Regions" },
            { label: "Diagnostic Audit Points", value: 50, suffix: " Checks" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-white/10 bg-[#071b33] p-5 sm:p-6"
            >
              <div className="text-3xl sm:text-4xl font-display font-bold text-[#38bdf8]">
                <CountUp end={kpi.value} suffix={kpi.suffix} />
              </div>
              <div className="mt-2 text-xs sm:text-sm text-slate-300">
                {kpi.label}
              </div>
            </div>
          ))}
        </div>

        {/* Visual Analytics Grid */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* SEO Growth Curve SVG */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#071b33] p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold">Organic Search Visibility Trajectory</h3>
                <p className="text-xs text-slate-400">
                  Illustrative 6-month compounding SEO & technical speed model
                </p>
              </div>
              <span className="text-xs font-mono text-[#38bdf8]">SEO // MODEL</span>
            </div>
            <svg viewBox="0 0 520 190" className="w-full h-48" role="img" aria-label="Illustrative organic search growth curve">
              <defs>
                <linearGradient id="seoArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="20" y1="160" x2="500" y2="160" stroke="rgba(255,255,255,0.12)" />
              <line x1="20" y1="110" x2="500" y2="110" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
              <line x1="20" y1="60" x2="500" y2="60" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
              <path
                d="M20,152 C110,145 170,126 240,104 C315,82 390,48 500,24 L500,160 L20,160 Z"
                fill="url(#seoArea)"
              />
              <path
                d="M20,152 C110,145 170,126 240,104 C315,82 390,48 500,24"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {[
                { x: 20, y: 152, m: "M1" },
                { x: 140, y: 132, m: "M2" },
                { x: 240, y: 104, m: "M3" },
                { x: 370, y: 58, m: "M5" },
                { x: 500, y: 24, m: "M6" },
              ].map((pt) => (
                <g key={pt.m}>
                  <circle cx={pt.x} cy={pt.y} r="4.5" fill="#ffffff" stroke="#0b5cab" strokeWidth="2" />
                  <text x={pt.x} y="180" textAnchor="middle" fill="#94a3b8" fontSize="11">
                    {pt.m}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* Conversion Funnel Bars */}
          <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#071b33] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold mb-1">Full-Funnel Attribution Model</h3>
              <p className="text-xs text-slate-400 mb-6">
                Illustrative stage progression from impression to CRM-qualified call
              </p>
            </div>
            <div className="space-y-4">
              {[
                { stage: "Targeted Impressions", pct: "100%", width: "100%", color: "bg-[#0b5cab]" },
                { stage: "High-Intent Clicks", pct: "68%", width: "68%", color: "bg-[#1d5a9b]" },
                { stage: "Engaged Landing Sessions", pct: "46%", width: "46%", color: "bg-[#38bdf8]" },
                { stage: "Qualified Consultations", pct: "24%", width: "24%", color: "bg-white" },
              ].map((row) => (
                <div key={row.stage}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-200">{row.stage}</span>
                    <span className="font-mono text-[#38bdf8]">{row.pct}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${row.color}`}
                      style={{ width: row.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
