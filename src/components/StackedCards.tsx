"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

/**
 * Exact Niccolo Miranda 4-card overlapping vintage paper deck:
 * - Outer 2px solid #1C1C19 border, rounded-[10px], #C4BCB3 paper stock
 * - Inner FULL 4-sided 2px dashed border wrapping the entire card
 * - Soft realistic paper drop shadow + 3D perspective fan-in & sideways parting
 */
export function StackedCards() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const cards = PORTFOLIO_DATA.endorsements;

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cardEls = deck.querySelectorAll<HTMLElement>("[data-deck-card]");
      gsap.fromTo(
        cardEls,
        { y: 60, opacity: 0, rotateX: 12, rotateZ: -3 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          rotateZ: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: deck,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, deck);

    return () => ctx.revert();
  }, []);

  return (
    <section
      aria-label="Testimonials card deck"
      style={{ perspective: "1400px" }}
      className="overflow-x-clip border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-14 sm:py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1920px]">
        <div
          ref={deckRef}
          className="flex flex-col gap-5 lg:flex-row lg:items-stretch lg:gap-0 lg:py-4"
          data-cursor="OPEN"
        >
          {cards.map((card, index) => {
            const isActive = hoveredIdx === index;
            const shiftRight = hoveredIdx !== null && index > hoveredIdx;

            return (
              <article
                key={card.id}
                data-deck-card
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() =>
                  setHoveredIdx((prev) => (prev === index ? null : index))
                }
                style={{
                  zIndex: 10 + index,
                  transform: shiftRight
                    ? "translateX(54%) rotateY(-5deg) rotateZ(1.2deg)"
                    : isActive
                      ? "translateY(-14px) rotateX(3deg) scale(1.015)"
                      : "translateX(0%) rotateY(0deg)",
                  transition:
                    "transform 0.58s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s ease",
                  transformStyle: "preserve-3d",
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
