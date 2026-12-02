import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/portfolio";
import { SERVICES } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};
  return buildMetadata({
    title: cs.title,
    description: cs.summary,
    path: `/case-studies/${cs.slug}`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const related = SERVICES.filter((s) => cs.relatedServiceSlugs.includes(s.slug));

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Case Studies", href: "/case-studies" },
          { label: cs.sector },
        ]}
        eyebrow={`${cs.sector} • ${cs.region}`}
        title={cs.title}
        description={cs.summary}
      />

      <section className="py-16 sm:py-24 bg-white text-[#071b33]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid sm:grid-cols-3 gap-5">
            {cs.illustrativeOutcomes.map((o) => (
              <div key={o.label} className="rounded-2xl bg-[#071b33] text-white p-6">
                <div className="text-2xl font-display font-bold text-[#38bdf8]">{o.value}</div>
                <div className="text-xs text-slate-300 mt-1">{o.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">The Core Challenge</h2>
            <p className="text-base text-[#475569] leading-relaxed">{cs.challenge}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-[#dbeafe] bg-[#f8fbff] p-7 space-y-3">
              <h3 className="text-xl font-bold">Strategic Architecture</h3>
              <ul className="space-y-2.5">
                {cs.strategy.map((s) => (
                  <li key={s} className="flex gap-2.5 text-sm text-[#475569]">
                    <CheckCircle2 className="w-4 h-4 text-[#0b5cab] shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 p-7 space-y-3">
              <h3 className="text-xl font-bold">Execution Highlights</h3>
              <ul className="space-y-2.5">
                {cs.execution.map((e) => (
                  <li key={e} className="flex gap-2.5 text-sm text-[#475569]">
                    <CheckCircle2 className="w-4 h-4 text-[#0b5cab] shrink-0 mt-0.5" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Services Used in This Blueprint</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="rounded-2xl border border-[#dbeafe] p-4 flex items-center justify-between hover:border-[#0b5cab]"
                >
                  <span className="text-sm font-bold">{svc.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#0b5cab]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
