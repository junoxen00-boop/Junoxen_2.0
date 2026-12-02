"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Monitor, Tablet, Smartphone, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

type DeviceMode = "desktop" | "tablet" | "mobile";

export function LiveWebsiteDemos() {
  const [selectedSlug, setSelectedSlug] = useState(PROJECTS[0].slug);
  const [device, setDevice] = useState<DeviceMode>("desktop");

  const project = PROJECTS.find((p) => p.slug === selectedSlug) ?? PROJECTS[0];

  const widthClass =
    device === "desktop"
      ? "w-full"
      : device === "tablet"
      ? "w-full max-w-[768px]"
      : "w-full max-w-[390px]";

  return (
    <div className="space-y-8">
      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-3xl border border-[#dbeafe] bg-white p-4 sm:p-5">
        <div className="flex flex-wrap gap-2">
          {PROJECTS.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => setSelectedSlug(p.slug)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                selectedSlug === p.slug
                  ? "bg-[#071b33] text-white"
                  : "bg-[#f8fbff] text-[#475569] hover:text-[#0b5cab]"
              }`}
            >
              {p.industry}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-1 rounded-full bg-[#f8fbff] border border-[#dbeafe] p-1 self-start lg:self-auto">
          {(
            [
              { id: "desktop", icon: Monitor, label: "Desktop" },
              { id: "tablet", icon: Tablet, label: "Tablet" },
              { id: "mobile", icon: Smartphone, label: "Mobile" },
            ] as const
          ).map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDevice(d.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                device === d.id
                  ? "bg-[#0b5cab] text-white"
                  : "text-[#475569] hover:text-[#071b33]"
              }`}
            >
              <d.icon className="w-3.5 h-3.5" />
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Device Frame */}
      <div className="rounded-3xl bg-[#041020] p-4 sm:p-8 flex justify-center overflow-hidden">
        <div
          className={`${widthClass} transition-all duration-300 rounded-2xl border border-white/15 bg-[#071b33] text-white overflow-hidden shadow-2xl`}
        >
          <div className="px-4 py-3 bg-[#041020] border-b border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Concept Preview: {project.title}</span>
            <span>{device.toUpperCase()} VIEW</span>
          </div>

          <div className="p-6 sm:p-10 space-y-6">
            <span className="inline-flex rounded-full bg-[#0b5cab]/30 border border-[#38bdf8]/40 px-3 py-1 text-xs font-semibold text-[#38bdf8]">
              {project.industry} • Concept Demonstration
            </span>
            <h3 className="text-2xl sm:text-4xl font-display font-bold leading-tight">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              {project.solution}
            </p>

            <div className={`grid gap-3 ${device === "mobile" ? "grid-cols-1" : "grid-cols-3"}`}>
              {project.illustrativeMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <div className="text-xl font-bold text-[#38bdf8]">{m.value}</div>
                  <div className="text-xs text-slate-400">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={`/portfolio/${project.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#38bdf8] px-5 py-2.5 text-xs font-semibold text-[#071b33] hover:bg-white"
              >
                Full Concept Details
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/get-a-quote"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:border-[#38bdf8]"
              >
                Request Similar Build
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
