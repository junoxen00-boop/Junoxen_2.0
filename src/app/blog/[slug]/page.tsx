import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { BLOG_ARTICLES, getArticleBySlug } from "@/data/content";
import { getServiceBySlug } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const relatedService = getServiceBySlug(article.relatedServiceSlug);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Blog", href: "/blog" },
          { label: article.category },
        ]}
        eyebrow={`${article.category} • ${article.readTime} • ${article.publishedAt}`}
        title={article.title}
        description={article.excerpt}
      />

      <article className="py-16 sm:py-24 bg-white text-[#071b33]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-10">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="text-2xl font-bold">{sec.heading}</h2>
              <p className="text-base text-[#475569] leading-relaxed">{sec.body}</p>
            </section>
          ))}

          {relatedService && (
            <div className="rounded-3xl border border-[#dbeafe] bg-[#f8fbff] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#0b5cab]">
                  Related Capability
                </div>
                <div className="text-lg font-bold mt-1">{relatedService.title}</div>
                <div className="text-xs text-[#475569]">{relatedService.tagline}</div>
              </div>
              <Link
                href={`/services/${relatedService.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#071b33] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0b5cab] shrink-0"
              >
                Explore Service <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      </article>

      <CtaBanner />
    </>
  );
}
