import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center bg-[#071b33] text-white pt-28 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#38bdf8]">
          Error 404
        </span>
        <h1 className="text-4xl sm:text-6xl font-display font-bold">
          Page Not Found
        </h1>
        <p className="text-base text-slate-300 max-w-lg mx-auto">
          The page you requested may have moved or does not exist in this
          prototype. Explore our core services or return to the homepage.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#38bdf8] px-6 py-3 text-sm font-semibold text-[#071b33] hover:bg-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:border-[#38bdf8]"
          >
            Explore Services
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
