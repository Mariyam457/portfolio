"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function StackedCards() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const cards = PORTFOLIO_DATA.endorsements;

  return (
    <section
      aria-label="Endorsements & Highlights"
      className="border-b border-[rgba(29,29,27,0.35)] px-5 py-16 sm:px-8 sm:py-20 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#C03F13] uppercase">
              SECTION VII — ENDORSEMENTS
            </p>
            <h2 className="mt-1 font-display text-4xl leading-none tracking-[-0.03em] uppercase sm:text-5xl md:text-6xl">
              WORDS IN PRINT
            </h2>
          </div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#1D1D1B]/70 uppercase">
            HOVER OR TAP A CARD TO EXPAND
          </p>
        </div>

        {/* Desktop overlapping horizontal stack with Framer Motion spring fanning */}
        <div
          className="relative flex flex-col gap-5 lg:flex-row lg:items-stretch lg:gap-0 lg:py-4"
          data-cursor="DRAG"
        >
          {cards.map((card, index) => {
            const isActive = activeId === card.id;
            const activeIndex = cards.findIndex((c) => c.id === activeId);
            const pushRight = activeId !== null && index > activeIndex;

            return (
              <motion.article
                key={card.id}
                layout
                onMouseEnter={() => setActiveId(card.id)}
                onMouseLeave={() => setActiveId(null)}
                onClick={() =>
                  setActiveId((prev) => (prev === card.id ? null : card.id))
                }
                animate={{
                  y: isActive ? -14 : 0,
                  x: pushRight ? 64 : 0,
                  rotate: isActive ? 0 : index % 2 === 0 ? -0.9 : 0.9,
                }}
                transition={{
                  type: "spring",
                  stiffness: 290,
                  damping: 26,
                  mass: 0.85,
                }}
                style={{
                  zIndex: isActive ? 30 : 10 + index,
                }}
                className={`relative flex min-h-[280px] w-full flex-col justify-between rounded-xl border-2 border-[#1D1D1B] bg-[#C4BCB3] p-6 transition-shadow duration-300 sm:p-7 lg:min-h-[340px] lg:w-[32%] lg:flex-shrink-0 ${
                  index > 0 ? "lg:-ml-20" : ""
                } ${
                  isActive
                    ? "bg-[#CDC6BE] shadow-[10px_14px_0px_#1D1D1B]"
                    : "shadow-[5px_7px_0px_rgba(29,29,27,0.85)]"
                }`}
              >
                {/* Inner dashed print frame */}
                <div className="flex flex-col gap-4 border-b border-dashed border-[#1D1D1B]/45 pb-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-sm bg-[#1D1D1B] px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#C4BCB3] uppercase">
                      {card.issueNumber}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors duration-200 ${
                        isActive ? "bg-[#C03F13]" : "bg-[#1D1D1B]/30"
                      }`}
                    />
                  </div>
                  <p className="font-editorial text-xl leading-[1.36] font-medium text-[#1D1D1B] sm:text-2xl">
                    “{card.quote}”
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-3.5 pt-1">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#1D1D1B] bg-[#1D1D1B] font-display text-lg text-[#C4BCB3]">
                    {card.author
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-display text-lg tracking-[0.02em] text-[#1D1D1B] uppercase">
                      {card.author}
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#1D1D1B]/70 uppercase">
                      {card.role} · {card.company}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
