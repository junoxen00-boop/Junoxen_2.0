import React from "react";
import { WHY_CHOOSE_JUNOXEN } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function WhyChooseSection() {
  return (
    <section className="py-20 sm:py-28 bg-white text-[#071b33]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Junoxen"
          title="Built Like a Product Team. Accountable Like a Growth Partner."
          description="We eliminate the friction between creative branding, technical engineering, paid acquisition, and back-office execution."
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_JUNOXEN.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 0.05}>
              <div className="group h-full rounded-3xl border border-slate-200 bg-white p-7 hover:border-[#0b5cab] hover:shadow-lg hover:shadow-[#0b5cab]/5 transition-all duration-300">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-sm font-semibold text-[#0b5cab] bg-[#eef7ff] px-3 py-1 rounded-full">
                    {item.number}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-slate-200 group-hover:bg-[#38bdf8] transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-[#071b33] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
