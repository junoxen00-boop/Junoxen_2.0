"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { GROWTH_FRAMEWORK_STAGES } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GrowthFrameworkSection() {
  const [activeStep, setActiveStep] = useState(0);
  const current = GROWTH_FRAMEWORK_STAGES[activeStep];

  return (
    <section className="py-20 sm:py-28 bg-white text-[#071b33]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Storytelling Visual */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <SectionHeading
              eyebrow="Digital Growth Framework"
              title="Four Disciplined Stages from Audit to Scale."
              description="Our repeatable methodology keeps marketing, engineering, and operations synchronised."
            />

            <div className="rounded-3xl bg-[#071b33] text-white p-6 sm:p-7 shadow-xl">
              <div className="flex items-center justify-between text-xs font-mono text-[#38bdf8] mb-3">
                <span>STAGE {current.step} / 04</span>
                <span>{current.title.toUpperCase()}</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">{current.subtitle}</h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                {current.description}
              </p>
              <ul className="space-y-2 border-t border-white/10 pt-4">
                {current.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                    <Check className="w-4 h-4 text-[#38bdf8] shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/growth-framework"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b5cab] hover:underline"
            >
              Read the Complete Framework <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right Interactive Stage List */}
          <div className="lg:col-span-7 space-y-4">
            {GROWTH_FRAMEWORK_STAGES.map((stage, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`w-full text-left rounded-3xl border p-6 sm:p-8 transition-all duration-300 ${
                    isActive
                      ? "border-[#0b5cab] bg-[#eef7ff] shadow-md"
                      : "border-slate-200 bg-white hover:border-[#0b5cab]/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="font-mono text-sm font-bold text-[#0b5cab]">
                      {stage.step}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        isActive ? "bg-[#0b5cab]" : "bg-slate-200"
                      }`}
                    />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#071b33]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#0b5cab]">
                    {stage.subtitle}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                    {stage.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
