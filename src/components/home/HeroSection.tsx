"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkles, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { HeroEcosystem3D } from "@/components/motion/HeroEcosystem3D";
import { MagneticWrap } from "@/components/motion/MagneticWrap";
import { useRegion } from "@/components/providers/RegionProvider";

export function HeroSection() {
  const { regionInfo } = useRegion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-[min(92vh,880px)] flex items-center bg-[#071b33] text-white pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden"
    >
      {/* Subtle architectural grid & cursor-responsive radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-dark opacity-75 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(620px circle at ${spotlight.x}% ${spotlight.y}%, rgba(56, 189, 248, 0.16), transparent 65%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-[#0b5cab]/35 blur-[130px] pointer-events-none"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#0b5cab]/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#75b9f3]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>Digital Growth • Engineering • {regionInfo.name}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-bold leading-[1.06] tracking-tight text-white"
            >
              Digital Systems{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#75b9f3] to-white">
                Engineered
              </span>{" "}
              for Measurable Scale.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl leading-relaxed"
            >
              Junoxen unites full-stack web & mobile engineering, high-intent
              performance marketing, and cross-border operational support for
              ambitious brands across India, Australia, and the UAE.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticWrap>
                <Link
                  href="/book-consultation"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#38bdf8] px-7 py-4 text-sm sm:text-base font-semibold text-[#071b33] shadow-lg shadow-[#38bdf8]/25 hover:bg-white transition-colors"
                >
                  Book Strategy Consultation
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </MagneticWrap>

              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-4 text-sm sm:text-base font-medium text-white hover:border-[#38bdf8] hover:text-[#38bdf8] transition-colors"
              >
                Explore Concept Work
              </Link>
            </motion.div>

            {/* Credibility Micro-Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300"
            >
              {[
                "Next.js & Custom WordPress",
                "SEO, Google & Meta Ads",
                "Virtual Admin & UAE Setup",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#38bdf8]" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right 3D Ecosystem Column */}
          <div className="lg:col-span-5 relative">
            <HeroEcosystem3D />
            <div className="mt-2 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm px-4 py-3 text-xs text-slate-300">
              <span>Interactive Digital Ecosystem</span>
              <Link
                href="/tools/growth-calculator"
                className="text-[#38bdf8] font-semibold hover:underline inline-flex items-center gap-1"
              >
                Run Growth Calculator <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hidden md:flex items-center justify-between mt-10 pt-6 border-t border-white/10 text-xs text-slate-400">
          <a
            href="#services"
            className="inline-flex items-center gap-2 hover:text-[#38bdf8] transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            Scroll to explore capabilities
          </a>
          <span>Delivery Hub: Hyderabad • Serving India, Australia & UAE</span>
        </div>
      </div>
    </section>
  );
}
