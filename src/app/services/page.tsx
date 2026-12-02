import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "All Digital, Engineering & Business Services",
  description:
    "Explore Junoxen's 13 integrated services across Digital Marketing, SEO, Paid Ads, Next.js Web & App Development, Branding, IT Consulting, Virtual Admin, and UAE Company Formation.",
  path: "/services",
});

export default function ServicesPage() {
  const categories = Array.from(new Set(SERVICES.map((s) => s.category)));

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Services" }]}
        eyebrow="Capabilities"
        title="13 Integrated Services Under One Accountable Team."
        description="Whether you need high-intent patient or B2B leads, a sub-second Next.js website, a mobile app, or UAE company formation advisory, every discipline works together."
      />

      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {categories.map((cat) => {
            const items = SERVICES.filter((s) => s.category === cat);
            return (
              <div key={cat}>
                <h2 className="text-2xl font-bold text-[#071b33] mb-6 pb-3 border-b border-[#dbeafe]">
                  {cat}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group rounded-3xl border border-[#dbeafe] bg-white p-7 flex flex-col justify-between hover:border-[#0b5cab] hover:-translate-y-1 hover:shadow-lg transition-all"
                    >
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#0b5cab]">
                          {service.category}
                        </span>
                        <h3 className="text-xl font-bold text-[#071b33] mt-2 mb-2 group-hover:text-[#0b5cab] transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-sm text-[#475569] leading-relaxed">
                          {service.summary}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0b5cab]">
                        <span>Explore Service</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
