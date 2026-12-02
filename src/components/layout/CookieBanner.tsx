"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

const COOKIE_KEY = "junoxen-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(COOKIE_KEY);
        if (!saved) setVisible(true);
      } catch {
        // Ignore storage restrictions
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const accept = (choice: "essential" | "all") => {
    try {
      window.localStorage.setItem(COOKIE_KEY, choice);
    } catch {
      // Ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie preferences notice"
      className="fixed bottom-4 left-4 right-20 sm:right-auto z-40 sm:max-w-sm rounded-2xl border border-white/15 bg-[#071b33]/95 backdrop-blur-md p-3.5 sm:p-4 text-white shadow-2xl"
    >
      <div className="flex items-start gap-3">
        <Cookie className="w-5 h-5 text-[#38bdf8] shrink-0 mt-0.5" />
        <div className="space-y-2.5">
          <p className="text-xs text-slate-300 leading-relaxed">
            We use essential local storage for regional preferences and prototype
            interactions.{" "}
            <Link
              href="/cookie-preferences"
              className="text-[#38bdf8] underline underline-offset-2"
            >
              Manage preferences
            </Link>
            .
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => accept("all")}
              className="rounded-full bg-[#38bdf8] px-3.5 py-1.5 text-xs font-semibold text-[#071b33] hover:bg-white transition-colors"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => accept("essential")}
              className="rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:border-white"
            >
              Essential Only
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
