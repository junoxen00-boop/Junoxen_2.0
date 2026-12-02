import React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe2, Layers, Cpu } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function AboutJunoxenSection() {
  return (
    <section className="py-20 sm:py-28 bg-white text-[#071b33] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="About Junoxen"
              title="Where Performance Marketing Meets Full-Stack Engineering."
              description="Headquartered in Hyderabad, India, Junoxen partners with startups, healthcare providers, and growth-focused enterprises across India, Australia, and the UAE."
            />

            <Reveal delay={0.15}>
              <p className="text-base text-[#475569] leading-relaxed">
                Most agencies separate brand storytelling, technical web
                engineering, paid media, and back-office operations into
                disconnected vendors. We integrate them into a single cohesive
                growth architecture—so your website speed, search rankings, ad
                creative, and CRM pipeline compound together.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="grid sm:grid-cols-3 gap-4 pt-2">
                {[
                  { icon: Layers, title: "13 Services", sub: "End-to-end stack" },
                  { icon: Globe2, title: "3 Markets", sub: "IN • AU • UAE" },
                  { icon: Cpu, title: "Modern Code", sub: "Next.js & Cloud" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#dbeafe] bg-[#f8fbff] p-4"
                  >
                    <item.icon className="w-5 h-5 text-[#0b5cab] mb-2" />
                    <div className="text-base font-bold text-[#071b33]">
                      {item.title}
                    </div>
                    <div className="text-xs text-[#475569]">{item.sub}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#071b33] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0b5cab] transition-colors"
                >
                  Discover Our Story
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/growth-framework"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-[#071b33] hover:border-[#0b5cab] hover:text-[#0b5cab] transition-colors"
                >
                  View Growth Framework
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Layered Architectural Composition */}
          <div className="lg:col-span-6 relative">
            <Reveal delay={0.1}>
              <div className="relative rounded-3xl bg-[#071b33] p-6 sm:p-8 text-white shadow-2xl overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-grid-dark opacity-70 pointer-events-none"
                />
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#38bdf8]">
                      Connected Growth Architecture
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      JX-CORE // 01
                    </span>
                  </div>

                  {/* Interactive-style Layered Stack Diagram */}
                  <div className="space-y-3">
                    {[
                      {
                        layer: "01 / Acquisition",
                        items: "SEO • Google Ads • Meta Ads • Content",
                        accent: "border-[#38bdf8]/40 bg-[#0b5cab]/25",
                      },
                      {
                        layer: "02 / Experience",
                        items: "Next.js Websites • Mobile Apps • Brand Identity",
                        accent: "border-white/15 bg-white/[0.06]",
                      },
                      {
                        layer: "03 / Operations & Scale",
                        items: "IT & Zoho CRM • Virtual Admin • UAE Setup",
                        accent: "border-white/15 bg-white/[0.04]",
                      },
                    ].map((row) => (
                      <div
                        key={row.layer}
                        className={`rounded-2xl border p-4 transition-transform hover:-translate-y-0.5 ${row.accent}`}
                      >
                        <div className="text-xs font-mono text-[#38bdf8] mb-1">
                          {row.layer}
                        </div>
                        <div className="text-sm sm:text-base font-semibold text-white">
                          {row.items}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs text-slate-300">
                    <span>Hyderabad Technical Hub</span>
                    <Link
                      href="/technologies"
                      className="text-[#38bdf8] hover:underline inline-flex items-center gap-1"
                    >
                      Explore Tech Stack <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
