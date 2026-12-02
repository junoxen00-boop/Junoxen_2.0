import React from "react";
import { TECH_ECOSYSTEM } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Technology Ecosystem",
  description:
    "Explore the modern web, mobile, analytics, CRM, and cloud technologies Junoxen uses to build scalable digital platforms.",
  path: "/technologies",
});

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Technologies" }]}
        eyebrow="Modern Stack"
        title="Battle-Tested Technologies Chosen for Speed & Maintainability."
        description="We select stable, widely supported frameworks and analytics platforms—never experimental bloat."
      />

      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          {TECH_ECOSYSTEM.map((group) => (
            <div
              key={group.category}
              className="rounded-3xl border border-[#dbeafe] bg-white p-7 sm:p-8 space-y-5"
            >
              <h2 className="text-xl font-bold text-[#071b33]">{group.category}</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-2xl border border-slate-100 bg-[#f8fbff] p-4"
                  >
                    <div className="font-bold text-sm text-[#071b33]">{item.name}</div>
                    <div className="text-xs text-[#475569] mt-0.5">{item.role}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
