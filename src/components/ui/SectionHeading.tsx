import React from "react";
import { WordReveal, Reveal } from "@/components/motion/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className = "",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignCls} ${className}`}>
      <Reveal y={12}>
        <span
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] mb-3 ${
            isDark ? "text-[#38bdf8]" : "text-[#0b5cab]"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isDark ? "bg-[#38bdf8]" : "bg-[#0b5cab]"
            }`}
          />
          {eyebrow}
        </span>
      </Reveal>

      <WordReveal
        text={title}
        as="h2"
        className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.12] tracking-tight ${
          isDark ? "text-white" : "text-[#071b33]"
        }`}
      />

      {description && (
        <Reveal delay={0.12} y={16}>
          <p
            className={`mt-4 text-base sm:text-lg leading-relaxed ${
              isDark ? "text-slate-300" : "text-[#475569]"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
