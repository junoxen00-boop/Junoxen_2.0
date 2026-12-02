"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Phone, Globe, ArrowUpRight } from "lucide-react";
import { JunoxenLogo } from "@/components/ui/JunoxenLogo";
import {
  SITE_INFO,
  FOOTER_COMPANY_LINKS,
  FOOTER_TOOL_LINKS,
  REGIONS,
} from "@/data/site";
import { SERVICES } from "@/data/services";
import { useRegion } from "@/components/providers/RegionProvider";
import type { RegionCode } from "@/types";

export function Footer() {
  const { region, regionInfo, setRegion } = useRegion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#041020] text-slate-300 border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <JunoxenLogo variant="dark-bg" />
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Junoxen is an IT, digital marketing, and business consulting agency
              headquartered in Hyderabad, India—delivering measurable digital
              growth across India, Australia, and the UAE.
            </p>

            {/* Verified Contact */}
            <div className="space-y-2 text-sm">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-white hover:text-[#38bdf8] transition-colors font-medium"
              >
                <Phone className="w-4 h-4 text-[#38bdf8]" />
                {SITE_INFO.phone}
              </a>
              <p className="text-xs text-slate-400">
                Delivery Hub: {SITE_INFO.hubLocation} • Markets: India, Australia, UAE
              </p>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                { label: "LinkedIn", href: SITE_INFO.socials.linkedin },
                { label: "Instagram", href: SITE_INFO.socials.instagram },
                { label: "Facebook", href: SITE_INFO.socials.facebook },
                { label: "YouTube", href: SITE_INFO.socials.youtube },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs text-slate-300 hover:border-[#38bdf8] hover:text-[#38bdf8] transition-colors"
                >
                  {social.label}
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#38bdf8] mb-4">
              Services
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {SERVICES.slice(0, 9).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-[#38bdf8] hover:text-white font-medium inline-flex items-center gap-1"
                >
                  All 13 Services <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Tools Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#38bdf8] mb-4">
              Company
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Tools & Region */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#38bdf8] mb-4">
                Interactive Tools
              </h3>
              <ul className="space-y-2 text-sm">
                {FOOTER_TOOL_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                  <Globe className="w-3.5 h-3.5 text-[#38bdf8]" />
                  Region: {regionInfo.name}
                </span>
                <span className="text-[11px] text-slate-400">{regionInfo.currency}</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                {regionInfo.hubNote}
              </p>
              <div className="flex gap-1.5">
                {(Object.keys(REGIONS) as RegionCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setRegion(code)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                      region === code
                        ? "bg-[#0b5cab] text-white"
                        : "bg-white/5 text-slate-400 hover:text-white"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© 2026 Junoxen. Prototype Build.</span>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/cookie-preferences" className="hover:text-white transition-colors">
              Cookie Preferences
            </Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium text-slate-200 hover:border-[#38bdf8] hover:text-[#38bdf8] transition-colors"
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Oversized Decorative Brand Wordmark */}
      <div
        aria-hidden="true"
        className="select-none pointer-events-none text-center font-display font-bold tracking-tighter leading-none text-[17vw] text-white/[0.03] -mb-[4vw]"
      >
        JUNOXEN
      </div>
    </footer>
  );
}
