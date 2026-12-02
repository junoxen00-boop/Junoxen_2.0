"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import { ArrowLeft, ArrowRight, ArrowUpRight, Monitor, Smartphone } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedProjectsSection() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-20 sm:py-28 bg-[#071b33] text-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            theme="dark"
            eyebrow="Concept Portfolio"
            title="Digital Experiences Crafted for High-Growth Sectors."
            description="Explore our industry concept demonstrations—combining conversion UX, mobile responsiveness, and measurable performance architecture."
          />

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous project"
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:border-[#38bdf8] hover:text-[#38bdf8] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-slate-400 px-2">
              0{activeIndex + 1} / 0{PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next project"
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:border-[#38bdf8] hover:text-[#38bdf8] transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              href="/portfolio"
              className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#38bdf8] hover:text-[#071b33] transition-colors"
            >
              All Projects
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <Swiper
          modules={[Navigation, Pagination, A11y, Keyboard]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 1.25 },
            1024: { slidesPerView: 1.6 },
          }}
          keyboard={{ enabled: true }}
          pagination={{ clickable: true }}
          onSwiper={(s) => {
            swiperRef.current = s;
          }}
          onSlideChange={(s) => setActiveIndex(s.activeIndex)}
          className="pb-12"
        >
          {PROJECTS.map((project) => (
            <SwiperSlide key={project.slug}>
              <article className="group rounded-3xl border border-white/15 bg-[#041020] overflow-hidden shadow-2xl">
                {/* Browser & Mobile Device Mockup Stage */}
                <div className="relative p-6 sm:p-8 bg-gradient-to-br from-[#062a52] via-[#071b33] to-[#041020] border-b border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#38bdf8]">
                      Concept Demonstration • {project.industry}
                    </span>
                    <span className="text-[11px] font-mono text-slate-300">
                      {project.category}
                    </span>
                  </div>

                  {/* Stylized Browser + Mobile Preview */}
                  <div className="relative grid grid-cols-12 gap-4 items-end">
                    <div className="col-span-9 rounded-xl border border-white/15 bg-[#071b33] p-4 shadow-xl">
                      <div className="flex items-center gap-1.5 mb-3">
                        <span className="w-2 h-2 rounded-full bg-rose-400/70" />
                        <span className="w-2 h-2 rounded-full bg-amber-400/70" />
                        <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
                        <span className="ml-2 text-[10px] font-mono text-slate-400 flex items-center gap-1">
                          <Monitor className="w-3 h-3" /> Desktop Concept
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        <div className="h-3 w-24 rounded-full bg-[#38bdf8]/40" />
                        <div className="h-5 w-4/5 rounded bg-white/15" />
                        <div className="grid grid-cols-3 gap-2 pt-2">
                          {project.illustrativeMetrics.map((m) => (
                            <div
                              key={m.label}
                              className="rounded-lg bg-white/[0.05] border border-white/10 p-2.5"
                            >
                              <div className="text-xs font-bold text-[#38bdf8]">
                                {m.value}
                              </div>
                              <div className="text-[10px] text-slate-400">
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="col-span-3 rounded-xl border border-white/20 bg-[#0b172a] p-2.5 shadow-xl">
                      <div className="flex items-center justify-center gap-1 text-[9px] font-mono text-slate-400 mb-2">
                        <Smartphone className="w-2.5 h-2.5" /> Mobile
                      </div>
                      <div className="space-y-1.5">
                        <div className="h-2 w-10 rounded bg-[#38bdf8]/50" />
                        <div className="h-8 rounded bg-white/10" />
                        <div className="h-4 rounded bg-[#0b5cab]/60" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <h3 className="text-2xl font-bold text-white group-hover:text-[#38bdf8] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#38bdf8] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#071b33] hover:bg-white transition-colors"
                    >
                      View Concept
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
