import React from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { MagneticWrap } from "@/components/motion/MagneticWrap";
import { Reveal } from "@/components/motion/Reveal";

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function CtaBanner({
  eyebrow = "Ready to Scale",
  title = "Turn Your Digital Presence Into a Measurable Growth System.",
  description = "Partner with Junoxen across India, Australia, and the UAE for high-craft websites, performance marketing, and operational scale.",
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#071b33] text-white py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-dark opacity-70 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#0b5cab]/30 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-0 w-[360px] h-[360px] rounded-full bg-[#38bdf8]/20 blur-[110px] pointer-events-none"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#38bdf8] mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                {eyebrow}
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.08] tracking-tight">
                {title}
              </h2>
              <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                {description}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-end">
            <MagneticWrap>
              <Link
                href="/book-consultation"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#38bdf8] px-7 py-4 text-sm sm:text-base font-semibold text-[#071b33] shadow-lg shadow-[#38bdf8]/20 hover:bg-white transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                Book Free Consultation
              </Link>
            </MagneticWrap>
            <Link
              href="/get-a-quote"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm sm:text-base font-medium text-white hover:border-[#38bdf8] hover:text-[#38bdf8] transition-colors"
            >
              Request Custom Proposal
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
