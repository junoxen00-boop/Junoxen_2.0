import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { PROJECTS } from "@/data/portfolio";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ServiceHeroVisual } from "@/components/services/ServiceHeroVisual";
import { ServicePricingGrid } from "@/components/services/ServicePricingGrid";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = SERVICES.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );
  const demoProjects = PROJECTS.slice(0, 3);

  return (
    <>
      {/* 1. Adaptive Service-Specific Hero */}
      <section className="relative bg-[#071b33] text-white pt-32 pb-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-grid-dark opacity-70 pointer-events-none"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#0b5cab]/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#38bdf8]">
                {service.category}
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold leading-[1.08] tracking-tight">
                {service.title}
              </h1>
              <p className="text-lg text-[#75b9f3] font-medium">
                {service.tagline}
              </p>
              <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                {service.summary}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/book-consultation"
                  className="inline-flex items-center gap-2 rounded-full bg-[#38bdf8] px-7 py-3.5 text-sm font-semibold text-[#071b33] hover:bg-white transition-colors"
                >
                  Book Consultation <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/tools/project-estimator"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white hover:border-[#38bdf8]"
                >
                  Estimate Scope
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ServiceHeroVisual variant={service.heroVariant} />
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3 & 4. Overview, Challenges & Proposed Solutions */}
      <section className="py-16 sm:py-24 bg-white text-[#071b33]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 rounded-3xl border border-rose-100 bg-rose-50/40 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-700">
              <AlertTriangle className="w-4 h-4" />
              Common Business Challenges
            </div>
            <h2 className="text-2xl font-bold">What Usually Holds Teams Back</h2>
            <ul className="space-y-3">
              {service.challenges.map((c) => (
                <li key={c} className="text-sm sm:text-base text-[#475569] leading-relaxed flex gap-2.5">
                  <span className="text-rose-600 font-bold">•</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-3xl border border-[#dbeafe] bg-[#f8fbff] p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0b5cab]">
              <CheckCircle2 className="w-4 h-4" />
              The Junoxen Solution
            </div>
            <h2 className="text-2xl font-bold">How We Engineer Results</h2>
            <ul className="space-y-3">
              {service.solutions.map((s) => (
                <li key={s} className="text-sm sm:text-base text-[#071b33] leading-relaxed flex gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0b5cab] shrink-0 mt-1" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5 & 6 & 7. Key Capabilities & Business Benefits */}
      <section className="py-16 sm:py-24 bg-[#f8fbff] text-[#071b33] border-y border-[#dbeafe]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {service.benefits.map((b) => (
              <div key={b.label} className="rounded-2xl bg-[#071b33] text-white p-6">
                <div className="text-3xl font-display font-bold text-[#38bdf8]">{b.metric}</div>
                <div className="text-sm text-slate-300 mt-1">{b.label}</div>
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">Core Service Capabilities</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.capabilities.map((cap) => (
                <div key={cap.title} className="rounded-2xl border border-[#dbeafe] bg-white p-6">
                  <h3 className="text-lg font-bold mb-2">{cap.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{cap.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 8. Tools & Stack */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#475569] mr-2">
              Tools & Platforms:
            </span>
            {service.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-[#dbeafe] bg-white px-4 py-1.5 text-xs font-semibold text-[#071b33]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Service Delivery Process */}
      <section className="py-16 sm:py-24 bg-white text-[#071b33]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">Delivery Process</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step) => (
              <div key={step.step} className="rounded-3xl border border-slate-200 p-6">
                <span className="font-mono text-sm font-bold text-[#0b5cab]">{step.step}</span>
                <h3 className="text-lg font-bold mt-2 mb-2">{step.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Relevant Concept Projects */}
      <section className="py-16 bg-[#041020] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Related Concept Demonstrations</h2>
            <Link href="/portfolio" className="text-xs font-semibold text-[#38bdf8] hover:underline">
              All Concepts →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {demoProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/portfolio/${p.slug}`}
                className="rounded-2xl border border-white/10 bg-[#071b33] p-6 hover:border-[#38bdf8] transition-colors"
              >
                <div className="text-xs font-mono text-[#38bdf8] mb-2">
                  Concept Demo • {p.industry}
                </div>
                <h3 className="text-lg font-bold mb-2">{p.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{p.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Indicative Engagement Packages */}
      <section className="py-16 sm:py-24 bg-[#f8fbff] text-[#071b33]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">
            Indicative Engagement Options
          </h2>
          <ServicePricingGrid packages={service.packages} />
        </div>
      </section>

      {/* 12 & 13. Related Services & FAQs */}
      <section className="py-16 sm:py-24 bg-white text-[#071b33]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {service.faqs.length > 0 && (
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                {service.shortTitle} FAQs
              </h2>
              <FaqAccordion items={service.faqs} />
            </div>
          )}

          <div>
            <h2 className="text-2xl font-bold mb-6">Complementary Services</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="rounded-2xl border border-[#dbeafe] bg-[#f8fbff] p-5 hover:border-[#0b5cab] transition-colors flex items-center justify-between"
                >
                  <div>
                    <div className="text-sm font-bold text-[#071b33]">{rel.title}</div>
                    <div className="text-xs text-[#475569]">{rel.category}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#0b5cab]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 14. Consultation CTA */}
      <CtaBanner
        title={`Ready to Elevate Your ${service.shortTitle}?`}
        description="Book a free strategy session with our specialists in India, Australia, and the UAE."
      />
    </>
  );
}
