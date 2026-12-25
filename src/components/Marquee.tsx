"use client";

import Link from "next/link";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Marquee() {
  const items = [0, 1, 2, 3];

  return (
    <section
      aria-label="Contact invitation ticker"
      className="marquee-wrapper overflow-hidden border-b border-[rgba(29,29,27,0.35)] bg-[#C4BCB3] py-6 sm:py-8"
    >
      <div className="animate-paper-marquee items-center">
        {items.map((item) => (
          <div
            key={`track-a-${item}`}
            className="flex shrink-0 items-center gap-6 pr-6 sm:gap-9 sm:pr-9"
          >
            <span className="font-serif text-[clamp(2.25rem,5.5vw,4.75rem)] leading-none tracking-[-0.02em] text-[#1D1D1B]">
              {PORTFOLIO_DATA.marquee.prefixText}
            </span>
            <Link
              href="/about#contact"
              data-cursor="OPEN"
              className="inline-flex items-center rounded-md bg-[#1D1D1B] px-5 py-2 font-display text-[clamp(1.75rem,4vw,3.5rem)] leading-none tracking-[-0.02em] text-[#C4BCB3] uppercase transition-colors duration-200 hover:bg-[#C03F13]"
            >
              {PORTFOLIO_DATA.marquee.ctaLabel}
            </Link>
            <span aria-hidden="true" className="font-mono text-xl text-[#1D1D1B]/45">
              —
            </span>
          </div>
        ))}
        {items.map((item) => (
          <div
            key={`track-b-${item}`}
            aria-hidden="true"
            className="flex shrink-0 items-center gap-6 pr-6 sm:gap-9 sm:pr-9"
          >
            <span className="font-serif text-[clamp(2.25rem,5.5vw,4.75rem)] leading-none tracking-[-0.02em] text-[#1D1D1B]">
              {PORTFOLIO_DATA.marquee.prefixText}
            </span>
            <Link
              href="/about#contact"
              tabIndex={-1}
              data-cursor="OPEN"
              className="inline-flex items-center rounded-md bg-[#1D1D1B] px-5 py-2 font-display text-[clamp(1.75rem,4vw,3.5rem)] leading-none tracking-[-0.02em] text-[#C4BCB3] uppercase transition-colors duration-200 hover:bg-[#C03F13]"
            >
              {PORTFOLIO_DATA.marquee.ctaLabel}
            </Link>
            <span className="font-mono text-xl text-[#1D1D1B]/45">—</span>
          </div>
        ))}
      </div>
    </section>
  );
}
