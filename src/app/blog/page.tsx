import React from "react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { BLOG_ARTICLES } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Insights & Digital Growth Blog",
  description:
    "Editorial guides on Core Web Vitals, healthcare & NDIS SEO, Meta Ads creative velocity, UAE company formation readiness, and CRM attribution.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Blog" }]}
        eyebrow="Insights & Playbooks"
        title="Practical Thinking on Engineering, Search & Growth."
        description="Actionable guides written by our technical, media, and strategy teams—zero filler."
      />
      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group rounded-3xl border border-[#dbeafe] bg-white p-7 flex flex-col justify-between hover:border-[#0b5cab] hover:-translate-y-1 hover:shadow-lg transition-all"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="rounded-full bg-[#eef7ff] px-3 py-1 font-semibold text-[#0b5cab]">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-[#071b33] group-hover:text-[#0b5cab] mb-3 leading-snug">
                  {article.title}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0b5cab]">
                <span>Read Full Article</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
