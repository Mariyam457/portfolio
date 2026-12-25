"use client";

import Link from "next/link";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Marquee() {
  const items = [0, 1, 2, 3];

  return (
    <section
      aria-label="Contact invitation ticker"
      className="marquee-wrapper overflow-hidden border-b border-[rgba(28,28,25,0.42)] bg-[#C4BCB3] py-5 sm:py-6"
    >
      <div className="animate-paper-marquee items-center">
        {items.map((item) => (
          <div
            key={`track-a-${item}`}
            className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
          >
            <span className="font-serif text-[clamp(2.6rem,5.2vw,4.9rem)] leading-none tracking-[-0.02em] text-[#1C1C19]">
              {PORTFOLIO_DATA.marquee.prefixText}
            </span>
            <Link
              href="/about#contact"
              data-cursor="OPEN"
              className="inline-flex items-center bg-[#1C1C19] px-4 py-1.5 font-canopee-like text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.88] text-[#C4BCB3] transition-colors duration-200 hover:bg-[#B43B12]"
            >
              {PORTFOLIO_DATA.marquee.ctaLabel}
            </Link>
          </div>
        ))}
        {items.map((item) => (
          <div
            key={`track-b-${item}`}
            aria-hidden="true"
            className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
          >
            <span className="font-serif text-[clamp(2.6rem,5.2vw,4.9rem)] leading-none tracking-[-0.02em] text-[#1C1C19]">
              {PORTFOLIO_DATA.marquee.prefixText}
            </span>
            <Link
              href="/about#contact"
              tabIndex={-1}
              data-cursor="OPEN"
              className="inline-flex items-center bg-[#1C1C19] px-4 py-1.5 font-canopee-like text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.88] text-[#C4BCB3] transition-colors duration-200 hover:bg-[#B43B12]"
            >
              {PORTFOLIO_DATA.marquee.ctaLabel}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
