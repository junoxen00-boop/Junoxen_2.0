"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import { ArrowLeft, ArrowRight, Pause, Play, Quote } from "lucide-react";
import { ILLUSTRATIVE_TESTIMONIALS } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TestimonialsSection() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [paused, setPaused] = useState(false);

  const toggleAutoplay = () => {
    const swiper = swiperRef.current;
    if (!swiper || !swiper.autoplay) return;
    if (paused) {
      swiper.autoplay.start();
      setPaused(false);
    } else {
      swiper.autoplay.stop();
      setPaused(true);
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-[#f8fbff] text-[#071b33] border-y border-[#dbeafe]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Client Perspectives (Illustrative Samples)"
            title="How Integrated Digital Execution Translates Into Clarity."
            description="Sample perspectives illustrating typical engagement outcomes across healthcare, UAE setup, interior design, and NDIS operations."
          />

          <div className="flex items-center gap-2 self-start lg:self-auto">
            <button
              type="button"
              onClick={toggleAutoplay}
              aria-label={paused ? "Resume testimonial rotation" : "Pause testimonial rotation"}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#071b33] hover:border-[#0b5cab]"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              {paused ? "Play" : "Pause"}
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-slate-300 bg-white flex items-center justify-center hover:border-[#0b5cab]"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-slate-300 bg-white flex items-center justify-center hover:border-[#0b5cab]"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Autoplay, Navigation, Pagination, A11y]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
          }}
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          onSwiper={(s) => {
            swiperRef.current = s;
          }}
          className="pb-12"
        >
          {ILLUSTRATIVE_TESTIMONIALS.map((item) => (
            <SwiperSlide key={item.id}>
              <blockquote className="h-full rounded-3xl border border-[#dbeafe] bg-white p-7 sm:p-8 flex flex-col justify-between shadow-sm">
                <div>
                  <Quote className="w-8 h-8 text-[#38bdf8] mb-4" />
                  <p className="text-base sm:text-lg text-[#071b33] leading-relaxed font-medium">
                    “{item.quote}”
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold text-[#071b33]">
                      {item.roleLabel}
                    </div>
                    <div className="text-xs text-[#475569]">
                      {item.sector} • {item.region}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#eef7ff] px-2.5 py-1 text-[10px] font-semibold text-[#0b5cab]">
                    Illustrative
                  </span>
                </footer>
              </blockquote>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
