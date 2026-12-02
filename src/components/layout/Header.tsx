"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Globe,
  Menu,
  X,
  ArrowUpRight,
  Calendar,
} from "lucide-react";
import { JunoxenLogo } from "@/components/ui/JunoxenLogo";
import { MAIN_NAV, MEGA_MENU_GROUPS, REGIONS } from "@/data/site";
import { useRegion } from "@/components/providers/RegionProvider";
import type { RegionCode } from "@/types";

export function Header() {
  const pathname = usePathname();
  const { region, setRegion } = useRegion();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const megaTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMegaOpen(false);
    setRegionOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setRegionOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMega = () => {
    if (megaTimeout.current) clearTimeout(megaTimeout.current);
    setMegaOpen(true);
  };
  const closeMega = () => {
    megaTimeout.current = setTimeout(() => setMegaOpen(false), 140);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || megaOpen
            ? "bg-[#071b33]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-[#041020]/25 py-3"
            : "bg-[#071b33]/70 backdrop-blur-sm border-b border-white/5 py-4"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <JunoxenLogo variant="dark-bg" />

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {MAIN_NAV.map((item) => {
              const isServices = item.href === "/services";
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (isServices) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={openMega}
                    onMouseLeave={closeMega}
                  >
                    <button
                      type="button"
                      onClick={() => setMegaOpen((prev) => !prev)}
                      aria-expanded={megaOpen}
                      className={`inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                        isActive || megaOpen
                          ? "text-[#38bdf8] bg-white/10"
                          : "text-slate-200 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          megaOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                    isActive
                      ? "text-[#38bdf8] bg-white/10"
                      : "text-slate-200 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Regional Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setRegionOpen((p) => !p)}
                aria-expanded={regionOpen}
                aria-label="Select region"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#38bdf8]/60 hover:text-white transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>{region}</span>
                <ChevronDown className="w-3 h-3 opacity-70" />
              </button>

              <AnimatePresence>
                {regionOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-56 rounded-2xl border border-white/15 bg-[#071b33] p-2 shadow-2xl"
                  >
                    <p className="px-3 py-1.5 text-[11px] uppercase tracking-wider text-slate-400">
                      Regional Experience
                    </p>
                    {(Object.keys(REGIONS) as RegionCode[]).map((code) => {
                      const info = REGIONS[code];
                      const active = region === code;
                      return (
                        <button
                          key={code}
                          type="button"
                          onClick={() => {
                            setRegion(code);
                            setRegionOpen(false);
                          }}
                          className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                            active
                              ? "bg-[#0b5cab] text-white font-semibold"
                              : "text-slate-200 hover:bg-white/10"
                          }`}
                        >
                          <span>{info.label}</span>
                          <span className="text-[11px] opacity-80">{info.currency}</span>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 rounded-full bg-[#38bdf8] px-5 py-2 text-sm font-semibold text-[#071b33] hover:bg-white transition-colors shadow-md shadow-[#38bdf8]/15"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Consultation
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const order: RegionCode[] = ["IN", "AU", "AE"];
                const next = order[(order.indexOf(region) + 1) % order.length];
                setRegion(next);
              }}
              aria-label={`Current region ${region}. Tap to switch region.`}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200"
            >
              <Globe className="w-3.5 h-3.5 text-[#38bdf8]" />
              {region}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/10"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={openMega}
              onMouseLeave={closeMega}
              className="hidden lg:block border-t border-white/10 bg-[#071b33]/98 backdrop-blur-xl shadow-2xl"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-12 gap-8">
                  {MEGA_MENU_GROUPS.map((group) => (
                    <div key={group.title} className="col-span-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#38bdf8] mb-3">
                        {group.title}
                      </p>
                      <ul className="space-y-1.5">
                        {group.items.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              className="group flex items-start justify-between rounded-xl p-2.5 hover:bg-white/5 transition-colors"
                            >
                              <div>
                                <div className="text-sm font-medium text-white group-hover:text-[#38bdf8] transition-colors">
                                  {sub.label}
                                </div>
                                <div className="text-xs text-slate-400">
                                  {sub.description}
                                </div>
                              </div>
                              <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#38bdf8] shrink-0 mt-0.5" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                  <p className="text-xs text-slate-400">
                    Not sure where to start? Run our interactive{" "}
                    <Link href="/tools/growth-calculator" className="text-[#38bdf8] underline underline-offset-4">
                      Digital Growth Calculator
                    </Link>{" "}
                    or{" "}
                    <Link href="/tools/website-health-checker" className="text-[#38bdf8] underline underline-offset-4">
                      Website Health Checker
                    </Link>
                    .
                  </p>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38bdf8] hover:text-white"
                  >
                    Explore All 13 Services
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[70] bg-[#041020] text-white overflow-y-auto lg:hidden"
          >
            <div className="px-5 py-4 flex items-center justify-between border-b border-white/10">
              <JunoxenLogo variant="dark-bg" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-6 space-y-6">
              <div className="grid grid-cols-2 gap-2">
                {MAIN_NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base font-semibold text-white hover:border-[#38bdf8]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#38bdf8] mb-3">
                  Core Services
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {MEGA_MENU_GROUPS.flatMap((g) => g.items).map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5"
                    >
                      <span>{sub.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-slate-400" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <Link
                  href="/book-consultation"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#38bdf8] px-6 py-3.5 text-sm font-semibold text-[#071b33]"
                >
                  <Calendar className="w-4 h-4" />
                  Book Free Consultation
                </Link>
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white"
                >
                  Contact Junoxen
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
