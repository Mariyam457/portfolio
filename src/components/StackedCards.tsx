"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { TechLogo } from "./TechLogo";

gsap.registerPlugin(ScrollTrigger);

interface TechDeckCard {
  id: string;
  code: string;
  title: string;
  summary: string;
  items: string[];
  accentLabel: string;
}

const TECH_DECK_CARDS: TechDeckCard[] = [
  {
    id: "tech-card-1",
    code: "01 // FRONTEND",
    title: "WEB & APP UI",
    summary:
      "Production React & Next.js interfaces engineered for instant routing, crisp typography, and responsive multi-device layouts.",
    items: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion"],
    accentLabel: "99 LIGHTHOUSE",
  },
  {
    id: "tech-card-2",
    code: "02 // GRAPHICS",
    title: "3D & MOTION",
    summary:
      "Hardware-accelerated WebGL shaders, smooth scroll momentum, and choreographed timelines maintaining locked frame pacing.",
    items: ["Three.js", "WebGL2", "GLSL", "Lenis", "SVG", "WebAudio API"],
    accentLabel: "120 HZ MOTION",
  },
  {
    id: "tech-card-3",
    code: "03 // HARDWARE",
    title: "COMPUTER ENG.",
    summary:
      "Low-level memory-safe systems, digital logic synthesis, browser-to-hardware bridges, and compiled WebAssembly tooling.",
    items: ["C / C++20", "Rust", "WebAssembly", "FPGA", "WebUSB", "Architecture"],
    accentLabel: "LOW LATENCY",
  },
  {
    id: "tech-card-4",
    code: "04 // INFRA & AI",
    title: "BACKEND & AI",
    summary:
      "Distributed APIs, low-latency databases, containerized deployments, automated testing gates, and edge inference pipelines.",
    items: ["Node.js", "Go", "PostgreSQL", "Redis", "Docker", "Playwright", "WebGPU"],
    accentLabel: "99.99% UPTIME",
  },
];

interface StackedCardsProps {
  mode?: "endorsements" | "tech";
}

/**
 * Overlapping dashed-border vintage paper card deck matching Niccolo Miranda:
 * - Outer 2px solid #1C1C19 border, rounded-[10px], #C4BCB3 paper stock
 * - Inner FULL 4-sided 2px dashed border wrapping the entire card
 * - Supports both homepage endorsements and /about interactive tech cards!
 */
export function StackedCards({ mode = "endorsements" }: StackedCardsProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const endorsementCards = PORTFOLIO_DATA.endorsements;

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
            start: "top 84%",
            once: true,
          },
        }
      );
    }, deck);

    return () => ctx.revert();
  }, []);

  const totalCards =
    mode === "tech" ? TECH_DECK_CARDS.length : endorsementCards.length;

  return (
    <div
      style={{ perspective: "1400px" }}
      className={
        mode === "tech"
          ? "overflow-x-clip py-6 sm:py-8"
          : "overflow-x-clip border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-14 sm:py-16 md:py-20"
      }
    >
      <div className={mode === "tech" ? "w-full" : "mx-auto max-w-[1920px]"}>
        <div
          ref={deckRef}
          className="flex flex-col gap-5 lg:flex-row lg:items-stretch lg:gap-0 lg:py-4"
        >
          {Array.from({ length: totalCards }).map((_, index) => {
            const isActive = hoveredIdx === index;
            const shiftRight = hoveredIdx !== null && index > hoveredIdx;

            const cardMotionStyle = {
              zIndex: 10 + index,
              transform: shiftRight
                ? "translateX(54%) rotateY(-5deg) rotateZ(1.2deg)"
                : isActive
                  ? "translateY(-14px) rotateX(3deg) scale(1.015)"
                  : "translateX(0%) rotateY(0deg)",
              transition:
                "transform 0.58s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s ease",
              transformStyle: "preserve-3d" as const,
            };

            const cardClass = `relative w-full rounded-[10px] border-2 border-[#1C1C19] bg-[#C4BCB3] p-[10px] lg:w-[39%] lg:flex-shrink-0 ${
              index > 0 ? "lg:-ml-[19%]" : ""
            } ${
              isActive
                ? "bg-[#CDC6BE] paper-deck-shadow-active"
                : "paper-deck-shadow"
            }`;

            if (mode === "tech") {
              const card = TECH_DECK_CARDS[index];
              return (
                <article
                  key={card.id}
                  data-deck-card
                  onMouseEnter={() => setHoveredIdx(index)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() =>
                    setHoveredIdx((prev) => (prev === index ? null : index))
                  }
                  style={cardMotionStyle}
                  className={cardClass}
                >
                  <div className="flex h-full min-h-[300px] flex-col justify-between rounded-[6px] border-2 border-dashed border-[#1C1C19]/60 p-6 sm:p-7 lg:min-h-[340px]">
                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#1C1C19]/40 pb-2.5">
                        <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#B43B12] uppercase">
                          {card.code}
                        </span>
                        <span className="bg-[#1C1C19] px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.08em] text-[#C4BCB3] uppercase">
                          {card.accentLabel}
                        </span>
                      </div>

                      <h3 className="mt-4 font-canopee-like text-3xl leading-[0.88] text-[#1C1C19] sm:text-4xl">
                        {card.title}
                      </h3>

                      <p className="mt-3 font-editorial text-[1.12rem] leading-[1.35] text-[#1C1C19]/85">
                        {card.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {card.items.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 border border-[#1C1C19]/30 bg-[#CBC3B9]/85 px-2.5 py-1 font-mono text-[10px] font-bold text-[#1C1C19]"
                        >
                          <TechLogo name={tech} size={14} className="shrink-0" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            }

            const card = endorsementCards[index];
            return (
              <article
                key={card.id}
                data-deck-card
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() =>
                  setHoveredIdx((prev) => (prev === index ? null : index))
                }
                style={cardMotionStyle}
                className={cardClass}
              >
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
                        {card.role},{" "}
                        <span className="font-semibold">{card.company}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
