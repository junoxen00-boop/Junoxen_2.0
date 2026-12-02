import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  TrendingUp,
  Search,
  Share2,
  MousePointerClick,
  Layers,
  Code2,
  Smartphone,
  FileText,
  Palette,
  Server,
  Headphones,
  Building2,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "digital-marketing": TrendingUp,
  seo: Search,
  "social-media-marketing": Share2,
  "google-ads": MousePointerClick,
  "meta-ads": Layers,
  "website-development": Code2,
  "app-development": Smartphone,
  "content-marketing": FileText,
  branding: Palette,
  "it-consulting": Server,
  "virtual-admin": Headphones,
  "uae-company-formation": Building2,
};

export function ServicesBentoSection() {
  const bentoServices = SERVICES.filter((s) => s.slug !== "digital-growth-audit");

  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-[#f8fbff] text-[#071b33] bg-grid-light"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Capabilities"
            title="Integrated Services Built for Modern Business Growth."
            description="From technical SEO and paid acquisition to bespoke Next.js platforms, mobile apps, virtual admin, and UAE company formation."
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-[#0b5cab]/30 bg-white px-6 py-3 text-sm font-semibold text-[#0b5cab] hover:bg-[#0b5cab] hover:text-white transition-colors self-start lg:self-auto"
          >
            View All 13 Services
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {bentoServices.map((service, idx) => {
            const Icon = ICON_MAP[service.slug] ?? TrendingUp;
            const isWide = service.bentoSpan === "wide";
            const isFeaturedDark = idx === 0 || idx === 5 || idx === 11;

            return (
              <Reveal
                key={service.slug}
                delay={Math.min(idx * 0.04, 0.25)}
                className={
                  isWide ? "md:col-span-2 lg:col-span-6" : "lg:col-span-3"
                }
              >
                <Link
                  href={`/services/${service.slug}`}
                  className={`group relative flex flex-col justify-between h-full min-h-[230px] rounded-3xl p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    isFeaturedDark
                      ? "bg-[#071b33] text-white border-[#0b5cab]/40 hover:border-[#38bdf8]"
                      : "bg-white text-[#071b33] border-[#dbeafe] hover:border-[#0b5cab]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-colors ${
                        isFeaturedDark
                          ? "bg-[#0b5cab]/30 text-[#38bdf8] group-hover:bg-[#38bdf8] group-hover:text-[#071b33]"
                          : "bg-[#eef7ff] text-[#0b5cab] group-hover:bg-[#0b5cab] group-hover:text-white"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <span
                      className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        isFeaturedDark
                          ? "bg-white/10 text-[#75b9f3]"
                          : "bg-[#f8fbff] text-[#475569] border border-slate-200"
                      }`}
                    >
                      {service.category}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-xl font-bold tracking-tight mb-2">
                      {service.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed line-clamp-2 ${
                        isFeaturedDark ? "text-slate-300" : "text-[#475569]"
                      }`}
                    >
                      {service.tagline}
                    </p>
                  </div>

                  <div
                    className={`mt-5 pt-4 border-t flex items-center justify-between text-xs font-semibold ${
                      isFeaturedDark
                        ? "border-white/10 text-[#38bdf8]"
                        : "border-slate-100 text-[#0b5cab]"
                    }`}
                  >
                    <span>Explore {service.shortTitle}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
