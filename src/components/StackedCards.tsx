"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

/**
 * Exact Niccolo Miranda 4-card overlapping vintage paper deck:
 * - Outer 2px solid #1C1C19 border, rounded-[10px], #C4BCB3 paper stock
 * - Inner FULL 4-sided 2px dashed border wrapping the entire card
 * - Soft realistic paper drop shadow (not comic hard offset)
 * - Hovering any card smoothly slides all cards to its RIGHT sideways (translateX),
 *   parting the physical deck like archival index cards!
 */
export function StackedCards() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const cards = PORTFOLIO_DATA.endorsements;

  return (
    <section
      aria-label="Testimonials card deck"
      className="overflow-x-clip border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-14 sm:py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1920px]">
        <div
          className="flex flex-col gap-5 lg:flex-row lg:items-stretch lg:gap-0 lg:py-4"
          data-cursor="OPEN"
        >
          {cards.map((card, index) => {
            const isActive = hoveredIdx === index;
            const shiftRight = hoveredIdx !== null && index > hoveredIdx;

            return (
              <article
                key={card.id}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() =>
                  setHoveredIdx((prev) => (prev === index ? null : index))
                }
                style={{
                  zIndex: 10 + index,
                  transform: shiftRight
                    ? "translateX(54%)"
                    : isActive
                      ? "translateY(-10px)"
                      : "translateX(0%)",
                  transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s ease",
                }}
                className={`relative w-full rounded-[10px] border-2 border-[#1C1C19] bg-[#C4BCB3] p-[10px] lg:w-[39%] lg:flex-shrink-0 ${
                  index > 0 ? "lg:-ml-[19%]" : ""
                } ${
                  isActive
                    ? "bg-[#CDC6BE] paper-deck-shadow-active"
                    : "paper-deck-shadow"
                }`}
              >
                {/* Inner FULL 4-sided dashed print frame */}
                <div className="flex h-full min-h-[280px] flex-col justify-between rounded-[6px] border-2 border-dashed border-[#1C1C19]/60 p-6 sm:p-7 lg:min-h-[320px]">
                  <p className="font-editorial text-[1.45rem] leading-[1.3] font-medium text-[#1C1C19] underline decoration-[#1C1C19]/25 decoration-1 underline-offset-[5px] sm:text-[1.72rem]">
                    “{card.quote}”
                  </p>

                  <div className="mt-8 flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#1C1C19] bg-[#282622] font-serif text-lg italic text-[#C4BCB3]">
                      {card.author
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div className="leading-tight">
                      <p className="font-canopee-like text-[1.3rem] text-[#1C1C19]">
                        {card.author}
                      </p>
                      <p className="mt-0.5 font-editorial text-[15px] text-[#1C1C19]/80">
                        {card.role}, <span className="font-semibold">{card.company}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
