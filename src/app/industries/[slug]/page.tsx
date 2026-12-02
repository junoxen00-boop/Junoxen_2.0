import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { SERVICES } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!ind) return {};
  return buildMetadata({
    title: `${ind.name} Digital Solutions`,
    description: ind.summary,
    path: `/industries/${ind.slug}`,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!ind) notFound();

  const recommended = SERVICES.filter((s) =>
    ind.recommendedServices.includes(s.slug)
  );

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Industries", href: "/industries" },
          { label: ind.shortName },
        ]}
        eyebrow={`Markets: ${ind.regions.join(" • ")}`}
        title={ind.name}
        description={ind.summary}
      />

      <section className="py-16 sm:py-24 bg-white text-[#071b33]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-2xl bg-[#071b33] text-white px-6 py-4 inline-block text-sm font-semibold">
            {ind.illustrativeImpact}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-slate-200 p-7 space-y-4">
              <h2 className="text-xl font-bold">Industry Challenges</h2>
              <ul className="space-y-3">
                {ind.challenges.map((c) => (
                  <li key={c} className="text-sm sm:text-base text-[#475569] flex gap-2.5">
                    <span className="text-[#0b5cab] font-bold">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#dbeafe] bg-[#f8fbff] p-7 space-y-4">
              <h2 className="text-xl font-bold">Junoxen Solutions</h2>
              <ul className="space-y-3">
                {ind.solutions.map((s) => (
                  <li key={s} className="text-sm sm:text-base text-[#071b33] flex gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0b5cab] shrink-0 mt-1" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">Recommended Capabilities</h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {recommended.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="rounded-2xl border border-[#dbeafe] bg-[#f8fbff] p-6 hover:border-[#0b5cab] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="text-lg font-bold mb-1">{svc.title}</div>
                    <p className="text-xs text-[#475569]">{svc.tagline}</p>
                  </div>
                  <div className="mt-4 text-xs font-semibold text-[#0b5cab] inline-flex items-center gap-1">
                    Explore <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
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
