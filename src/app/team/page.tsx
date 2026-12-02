import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Team & Practice Leads",
  description:
    "Meet the cross-functional engineering, performance marketing, creative, and operations squads powering Junoxen.",
  path: "/team",
});

const SQUADS = [
  {
    name: "Engineering & Architecture Squad",
    focus: "Next.js, TypeScript, Custom WordPress, Flutter & Cloud",
    summary:
      "Full-stack engineers focused on sub-second Core Web Vitals, accessible UI systems, and clean CRM/API integrations.",
  },
  {
    name: "Search & Performance Media Squad",
    focus: "Technical SEO, Google Ads, Meta Ads & GA4 Attribution",
    summary:
      "Data-driven strategists managing commercial keyword clusters, negative-keyword hygiene, and creative testing sprints.",
  },
  {
    name: "Brand & Editorial Creative Squad",
    focus: "Visual Identity, UI/UX Design, Content & Motion",
    summary:
      "Designers and copywriters crafting high-contrast editorial layouts, brand books, and scroll-stopping ad creatives.",
  },
  {
    name: "Global Operations & Advisory Squad",
    focus: "Virtual Admin, IT Consulting & UAE Company Formation",
    summary:
      "Dedicated coordinators and business setup advisors supporting timezone-aligned operations across India, Australia, and the UAE.",
  },
];

export default function TeamPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Our Team" },
        ]}
        eyebrow="Multidisciplinary Squads"
        title="Specialists Working as One Unified Growth Team."
        description="Rather than handing your account to a single generalist, Junoxen assigns dedicated specialists across code, creative, media, and operations."
      />

      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid md:grid-cols-2 gap-6">
            {SQUADS.map((squad, i) => (
              <div
                key={squad.name}
                className="rounded-3xl border border-[#dbeafe] bg-white p-7 sm:p-8 space-y-3"
              >
                <span className="font-mono text-xs font-bold text-[#0b5cab]">
                  SQUAD 0{i + 1}
                </span>
                <h2 className="text-2xl font-bold text-[#071b33]">{squad.name}</h2>
                <div className="text-xs font-semibold text-[#0b5cab]">{squad.focus}</div>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {squad.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-[#071b33] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold">Interested in Joining Junoxen?</h3>
              <p className="text-sm text-slate-300 mt-1">
                Explore open roles in engineering, performance marketing, SEO, and client operations.
              </p>
            </div>
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 rounded-full bg-[#38bdf8] px-6 py-3 text-sm font-semibold text-[#071b33] hover:bg-white shrink-0"
            >
              View Open Roles <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
