"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/types";

export function FaqAccordion({
  items,
  theme = "light",
}: {
  items: FaqItem[];
  theme?: "light" | "dark";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isDark = theme === "dark";

  return (
    <div className="divide-y divide-slate-200/80 dark:divide-white/10 border-y border-slate-200/80">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={`${item.question}-${idx}`} className="py-1">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className={`w-full flex items-center justify-between gap-4 py-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] rounded-md ${
                isDark ? "text-white hover:text-[#38bdf8]" : "text-[#071b33] hover:text-[#0b5cab]"
              }`}
            >
              <span className="text-base sm:text-lg font-semibold leading-snug">
                {item.question}
              </span>
              <span
                className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${
                  isOpen
                    ? "bg-[#0b5cab] border-[#0b5cab] text-white"
                    : isDark
                    ? "border-white/20 text-slate-300"
                    : "border-slate-300 text-[#071b33]"
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={`pb-5 pr-8 text-sm sm:text-base leading-relaxed ${
                      isDark ? "text-slate-300" : "text-[#475569]"
                    }`}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
