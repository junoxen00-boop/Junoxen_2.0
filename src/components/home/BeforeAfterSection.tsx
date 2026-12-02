"use client";

import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BeforeAfterSection() {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(92, Math.max(8, pct)));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 && e.pointerType === "mouse") return;
    updateFromClientX(e.clientX);
  };

  return (
    <section className="py-20 sm:py-28 bg-white text-[#071b33]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Website Transformation"
            title="From Cluttered Template to Conversion-Engineered Experience."
            description="Drag the handle or use Left/Right arrow keys to compare a typical legacy layout against a modern Junoxen redesign concept."
          />
          <span className="text-xs font-mono text-[#0b5cab] bg-[#eef7ff] px-3.5 py-1.5 rounded-full self-start lg:self-auto">
            Interactive Demo Comparison
          </span>
        </div>

        <div
          ref={containerRef}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={handlePointerMove}
          tabIndex={0}
          role="slider"
          aria-label="Before and after website redesign comparison"
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={Math.round(position)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPosition((p) => Math.max(8, p - 4));
            if (e.key === "ArrowRight") setPosition((p) => Math.min(92, p + 4));
          }}
          className="relative h-[360px] sm:h-[430px] rounded-3xl border border-slate-200 overflow-hidden select-none cursor-ew-resize shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5cab]"
        >
          {/* AFTER (Full Layer Underneath) */}
          <div className="absolute inset-0 bg-[#071b33] text-white p-6 sm:p-10 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#38bdf8]">
                After • Junoxen Next.js Concept
              </span>
              <span className="rounded-full bg-[#38bdf8]/20 text-[#38bdf8] px-3 py-1 text-xs font-mono">
                LCP 1.1s • WCAG AA
              </span>
            </div>
            <div className="grid sm:grid-cols-12 gap-6 items-center my-auto">
              <div className="sm:col-span-7 space-y-3">
                <div className="h-3 w-28 rounded-full bg-[#38bdf8]/40" />
                <div className="text-2xl sm:text-4xl font-display font-bold leading-tight">
                  Clarity-First Editorial UX Built to Convert.
                </div>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                  Focused hierarchy, accessible contrast, sub-second speed, and
                  direct CRM booking.
                </p>
                <div className="inline-flex rounded-full bg-[#38bdf8] text-[#071b33] px-4 py-2 text-xs font-bold">
                  Book Consultation →
                </div>
              </div>
              <div className="hidden sm:grid sm:col-span-5 grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/10 border border-white/15 p-4">
                  <div className="text-lg font-bold text-[#38bdf8]">98</div>
                  <div className="text-[11px] text-slate-300">Performance</div>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/15 p-4">
                  <div className="text-lg font-bold text-white">2-Step</div>
                  <div className="text-[11px] text-slate-300">Mobile Funnel</div>
                </div>
              </div>
            </div>
            <div className="text-[11px] text-slate-400">
              After Redesign Concept
            </div>
          </div>

          {/* BEFORE (Clipped Layer On Top) */}
          <div
            className="absolute inset-0 bg-slate-100 text-slate-700 p-6 sm:p-10 flex flex-col justify-between"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Before • Legacy Template
              </span>
              <span className="rounded bg-rose-100 text-rose-700 px-2.5 py-1 text-xs font-mono">
                4.8s Load • High Bounce
              </span>
            </div>
            <div className="my-auto max-w-xl space-y-3 opacity-85">
              <div className="h-6 bg-slate-300 rounded w-3/4" />
              <div className="text-xl sm:text-3xl font-serif text-slate-600">
                Welcome to Our Company Website — Call Us Today!
              </div>
              <p className="text-xs sm:text-sm text-slate-500">
                Generic multi-slider hero, buried contact form, unoptimised
                scripts, and inconsistent mobile spacing.
              </p>
              <div className="flex gap-2">
                <span className="px-3 py-1.5 bg-slate-300 text-slate-700 text-xs rounded">
                  Learn More
                </span>
                <span className="px-3 py-1.5 bg-slate-200 text-slate-600 text-xs rounded">
                  Download PDF
                </span>
              </div>
            </div>
            <div className="text-[11px] text-slate-500">
              Before Legacy Layout
            </div>
          </div>

          {/* Draggable Divider Handle */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 w-0.5 bg-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.8)] pointer-events-none"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071b33] border-2 border-[#38bdf8] text-white flex items-center justify-center shadow-lg">
              <MoveHorizontal className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
