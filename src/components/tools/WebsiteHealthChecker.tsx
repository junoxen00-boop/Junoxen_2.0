"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Gauge, Smartphone, Search, Accessibility, ArrowUpRight, AlertCircle } from "lucide-react";

interface DemoAuditReport {
  domain: string;
  performance: number;
  mobile: number;
  seo: number;
  accessibility: number;
  security: string;
  recommendations: string[];
}

function generateDemoReport(urlString: string): DemoAuditReport {
  const clean = urlString.replace(/^https?:\/\//i, "").split("/")[0];
  let seed = 0;
  for (let i = 0; i < clean.length; i++) seed += clean.charCodeAt(i);

  return {
    domain: clean,
    performance: 62 + (seed % 26),
    mobile: 68 + ((seed * 3) % 24),
    seo: 65 + ((seed * 5) % 27),
    accessibility: 70 + ((seed * 7) % 22),
    security: "HTTPS & Security Header Review Recommended",
    recommendations: [
      "Optimise hero LCP image delivery with AVIF/WebP and explicit dimensions.",
      "Implement structured JSON-LD Organization & LocalBusiness schema.",
      "Improve mobile tap-target spacing and contrast ratios for WCAG 2.2 AA.",
      "Defer non-critical third-party marketing tags via Google Tag Manager.",
    ],
  };
}

export function WebsiteHealthChecker() {
  const [urlInput, setUrlInput] = useState("https://example.com");
  const [error, setError] = useState("");
  const [report, setReport] = useState<DemoAuditReport | null>(null);

  const handleRun = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const trimmed = urlInput.trim();
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
      const parsed = new URL(normalized);
      if (!parsed.hostname.includes(".")) {
        setError("Please enter a valid domain name (e.g. yourcompany.com).");
        return;
      }
      setReport(generateDemoReport(parsed.hostname));
    } catch {
      setError("Please enter a valid website URL.");
    }
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleRun}
        className="rounded-3xl border border-[#dbeafe] bg-white p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            aria-label="Enter website URL for demonstration health check"
            placeholder="https://yourcompany.com"
            className="flex-1 rounded-full border border-slate-300 px-5 py-3.5 text-sm text-[#071b33] focus:outline-none focus:border-[#0b5cab]"
          />
          <button
            type="submit"
            className="rounded-full bg-[#0b5cab] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#071b33] transition-colors shrink-0"
          >
            Generate Demo Audit
          </button>
        </div>
        {error && (
          <p className="mt-3 text-xs text-rose-600 flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4" />
            {error}
          </p>
        )}
        <p className="mt-3 text-xs text-[#475569]">
          Note: This prototype tool validates URL syntax locally and displays a{" "}
          <strong>sample demonstration report</strong>—it does not perform live
          external crawling or server-side fetching.
        </p>
      </form>

      {report && (
        <div className="rounded-3xl bg-[#071b33] text-white p-6 sm:p-8 space-y-8 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#38bdf8]">
                Demonstration Report (Illustrative Sample)
              </span>
              <h3 className="text-2xl font-bold mt-1">{report.domain}</h3>
            </div>
            <Link
              href="/services/digital-growth-audit"
              className="inline-flex items-center gap-2 rounded-full bg-[#38bdf8] px-5 py-2.5 text-xs font-semibold text-[#071b33] hover:bg-white transition-colors"
            >
              Book Real 50-Point Audit
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Gauge, label: "Performance", score: report.performance },
              { icon: Smartphone, label: "Mobile UX", score: report.mobile },
              { icon: Search, label: "Technical SEO", score: report.seo },
              { icon: Accessibility, label: "Accessibility", score: report.accessibility },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <item.icon className="w-5 h-5 text-[#38bdf8] mb-3" />
                <div className="text-3xl font-display font-bold">
                  {item.score}
                  <span className="text-sm text-slate-400">/100</span>
                </div>
                <div className="text-xs text-slate-300 mt-1">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#38bdf8] shrink-0" />
            <div className="text-sm text-slate-200">
              <strong>Security Posture:</strong> {report.security}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#38bdf8] mb-3">
              Illustrative Priority Recommendations
            </h4>
            <ul className="grid sm:grid-cols-2 gap-3">
              {report.recommendations.map((rec) => (
                <li
                  key={rec}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs sm:text-sm text-slate-200 leading-relaxed"
                >
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
