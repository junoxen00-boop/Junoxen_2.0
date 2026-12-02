import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GLOBAL_FAQS } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export function FaqSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#f8fbff] text-[#071b33] border-t border-[#dbeafe]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5">
            <SectionHeading
              eyebrow="FAQ"
              title="Clear Answers Before We Begin."
              description="Everything you need to know about our delivery model, ownership, timelines, and regional coverage."
            />
            <Link
              href="/faqs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b5cab] hover:underline"
            >
              View All FAQs <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={GLOBAL_FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}
