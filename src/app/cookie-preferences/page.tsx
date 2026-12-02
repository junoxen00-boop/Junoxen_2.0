"use client";

import React, { useState } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { CheckCircle2 } from "lucide-react";

export default function CookiePreferencesPage() {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    try {
      window.localStorage.setItem(
        "junoxen-cookie-consent",
        analyticsEnabled ? "all" : "essential"
      );
    } catch {
      // Ignore
    }
    setSaved(true);
  };

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Cookie Preferences" }]}
        eyebrow="Privacy Controls"
        title="Cookie & Local Storage Preferences"
        description="Manage how this prototype stores regional selection and demonstration telemetry preferences."
      />
      <section className="py-16 bg-[#f8fbff]">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#dbeafe] bg-white p-7 space-y-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h2 className="font-bold text-[#071b33]">Essential Storage</h2>
                <p className="text-xs text-[#475569] mt-1">
                  Required for regional currency selection (IN / AU / UAE) and navigation state.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0b5cab]">Always Active</span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-bold text-[#071b33]">Analytics Boundary (GA4 / GTM)</h2>
                <p className="text-xs text-[#475569] mt-1">
                  Disabled in local prototype; ready for production Google Tag Manager integration.
                </p>
              </div>
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => {
                  setAnalyticsEnabled(e.target.checked);
                  setSaved(false);
                }}
                aria-label="Toggle analytics preference"
                className="w-5 h-5 accent-[#0b5cab]"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={handleSave}
                className="rounded-full bg-[#0b5cab] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#071b33]"
              >
                Save Preferences
              </button>
              {saved && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" /> Preferences saved locally
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
