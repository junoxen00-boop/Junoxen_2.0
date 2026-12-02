import React from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

interface PageHeroProps {
  breadcrumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#071b33] text-white pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-dark opacity-70 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[#0b5cab]/30 blur-[120px] pointer-events-none"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} theme="dark" />
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#38bdf8] mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
            {eyebrow}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold leading-[1.1] tracking-tight">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            {description}
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}
