import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/portfolio";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return buildMetadata({
    title: `${project.title} (Concept Demo)`,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Portfolio", href: "/portfolio" },
          { label: project.title },
        ]}
        eyebrow={`Concept Demonstration • ${project.industry}`}
        title={project.title}
        description={project.summary}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={project.previewUrlPath}
            className="inline-flex items-center gap-2 rounded-full bg-[#38bdf8] px-6 py-3 text-sm font-semibold text-[#071b33] hover:bg-white"
          >
            Open Interactive Preview <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/get-a-quote"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:border-[#38bdf8]"
          >
            Request Similar Project
          </Link>
        </div>
      </PageHero>

      <section className="py-16 sm:py-24 bg-white text-[#071b33]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid sm:grid-cols-3 gap-5">
            {project.illustrativeMetrics.map((m) => (
              <div key={m.label} className="rounded-2xl border border-[#dbeafe] bg-[#f8fbff] p-6">
                <div className="text-2xl font-display font-bold text-[#0b5cab]">{m.value}</div>
                <div className="text-xs text-[#475569] mt-1">{m.label}</div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-slate-200 p-7 space-y-3">
              <h2 className="text-xl font-bold">Sector Challenge</h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="rounded-3xl border border-[#dbeafe] bg-[#eef7ff] p-7 space-y-3">
              <h2 className="text-xl font-bold">Concept Solution</h2>
              <p className="text-sm sm:text-base text-[#071b33] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Concept Deliverables</h3>
              <ul className="space-y-2.5">
                {project.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2.5 text-sm text-[#475569]">
                    <CheckCircle2 className="w-4 h-4 text-[#0b5cab]" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Architecture Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#dbeafe] bg-[#f8fbff] px-4 py-2 text-xs font-semibold text-[#071b33]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
