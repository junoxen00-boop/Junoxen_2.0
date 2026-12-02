import React from "react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { BLOG_ARTICLES } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function LatestInsightsSection() {
  return (
    <section className="py-20 sm:py-28 bg-white text-[#071b33]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Latest Insights"
            title="Playbooks & Perspectives From Our Engineering & Growth Teams."
          />
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b5cab] hover:underline self-start sm:self-auto"
          >
            Read All Articles <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_ARTICLES.slice(0, 3).map((article, idx) => (
            <Reveal key={article.slug} delay={idx * 0.06}>
              <Link
                href={`/blog/${article.slug}`}
                className="group flex flex-col justify-between h-full rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 hover:border-[#0b5cab] hover:-translate-y-1 hover:shadow-lg transition-all"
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
                  <h3 className="text-xl font-bold text-[#071b33] group-hover:text-[#0b5cab] transition-colors leading-snug mb-3">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0b5cab]">
                  <span>Read Article</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
