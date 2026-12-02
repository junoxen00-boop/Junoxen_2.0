import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  theme = "dark",
}: {
  items: BreadcrumbItem[];
  theme?: "dark" | "light";
}) {
  const textBase = theme === "dark" ? "text-slate-300" : "text-[#475569]";
  const activeCls = theme === "dark" ? "text-white font-medium" : "text-[#071b33] font-medium";

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${textBase}`}>
        <li>
          <Link href="/" className="hover:text-[#38bdf8] transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <React.Fragment key={`${item.label}-${idx}`}>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </li>
            <li>
              {item.href ? (
                <Link href={item.href} className="hover:text-[#38bdf8] transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className={activeCls} aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
}
