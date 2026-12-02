import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { CAREERS } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Careers at Junoxen",
  description:
    "Explore open demonstration career opportunities in engineering, performance marketing, SEO, and client operations at Junoxen.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Careers" }]}
        eyebrow="Join Our Team"
        title="Build High-Craft Digital Systems With a Global Agency."
        description="Sample open roles across our Hyderabad hub and remote-aligned international teams."
      />

      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-5">
          {CAREERS.map((role) => (
            <div
              key={role.id}
              className="rounded-3xl border border-[#dbeafe] bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-[#eef7ff] px-3 py-1 font-semibold text-[#0b5cab]">
                    {role.department}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <MapPin className="w-3.5 h-3.5" />
                    {role.location} • {role.type}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-[#071b33]">{role.title}</h2>
                <p className="text-sm text-[#475569]">{role.summary}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {role.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-200 px-2.5 py-0.5 text-[11px] text-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#071b33] px-6 py-3 text-xs font-semibold text-white hover:bg-[#0b5cab] shrink-0 self-start md:self-center"
              >
                Express Interest <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
