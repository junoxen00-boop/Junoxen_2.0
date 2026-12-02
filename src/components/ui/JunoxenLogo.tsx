import React from "react";
import Link from "next/link";
import Image from "next/image";

interface JunoxenLogoProps {
  variant?: "dark-bg" | "light-bg";
  className?: string;
}

export function JunoxenLogo({ variant = "light-bg", className = "" }: JunoxenLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Junoxen Home"
      className={`inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] rounded-md ${className}`}
    >
      {/* Official verified Junoxen brand logo */}
      <Image
        src="/images/junoxen-logo.avif"
        alt="Junoxen"
        width={150}
        height={33}
        priority
        className={`h-8 w-auto object-contain transition-all ${
          variant === "dark-bg" ? "brightness-0 invert" : ""
        }`}
      />
    </Link>
  );
}
