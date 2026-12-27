"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EditorialArtwork } from "./EditorialArtwork";
import { Marquee } from "./Marquee";
import { ProjectCard } from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

function DropCapText({ text }: { text: string }) {
  const firstChar = text.charAt(0);
  const rest = text.slice(1);
  return (
    <p className="font-editorial text-[1.24rem] leading-[1.4] text-[#1C1C19] sm:text-[1.42rem]">
      <span aria-hidden="true" data-drop-cap className="paper-drop-cap">
        {firstChar}
      </span>
      <span className="sr-only">{firstChar}</span>
      {rest}
    </p>
  );
}

function MaskedWords({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <>
      {text.split(" ").map((word, idx, arr) => (
        <span
          key={`${word}-${idx}`}
          className={`inline-block overflow-hidden py-[0.06em] align-bottom ${
            idx < arr.length - 1 ? "mr-[0.22em]" : ""
          }`}
        >
          <span
            data-word-mask
            className={`inline-block will-change-transform ${className}`}
          >
            {word}
          </span>
        </span>
      ))}
    </>
  );
}

function AnimatedNameLockup({ name }: { name: string }) {
  const words = name.split(" ");
  return (
    <div className="mt-5 inline-block max-w-full">
      <div className="flex flex-wrap items-baseline gap-x-[0.34em] gap-y-0.5 font-serif text-[clamp(1.75rem,3.2vw,2.9rem)] leading-[1.08] font-medium tracking-[0.015em] italic text-[#1C1C19]">
        {words.map((word, wIdx) => (
          <span key={`${word}-${wIdx}`} className="inline-flex whitespace-nowrap">
            {Array.from(word).map((char, cIdx) => (
              <span
                key={`${wIdx}-${cIdx}`}
                data-name-char
                className="inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
          </span>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="mt-1.5 flex items-center gap-2 overflow-hidden"
      >
        <span
          data-name-dot
          className="inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-[#9E310D]"
        />
        <span
          data-name-rule
          className="h-[2px] flex-1 origin-left bg-[#1C1C19]"
        />
        <span className="h-px w-8 shrink-0 bg-[#9E310D]" />
      </div>
    </div>
  );
}

export function HomeClient() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const carouselTrackRef = useRef<HTMLDivElement | null>(null);
  const { profile, projects } = PORTFOLIO_DATA;

  // Draggable 3-column selected projects carousel
  const pairCount = Math.max(1, Math.floor(projects.length / 2));
  const [pairIndex, setPairIndex] = useState(0);
  const dragStartXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);

  const getCarouselCards = () =>
    carouselTrackRef.current
      ? Array.from(
          carouselTrackRef.current.querySelectorAll<HTMLElement>("[data-carousel-card]")
        )
      : [];

  const animatePairChange = (nextIdx: number, direction: number) => {
    const cards = getCarouselCards();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (cards.length === 0 || prefersReducedMotion) {
      setPairIndex(nextIdx);
      return;
    }

    gsap.to(cards, {
      x: direction * -48,
      opacity: 0,
      duration: 0.22,
      ease: "power2.in",
      overwrite: true,
      onComplete: () => {
        setPairIndex(nextIdx);
        gsap.fromTo(
          cards,
          { x: direction * 48, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      },
    });
  };

  const cycleNext = () => animatePairChange((pairIndex + 1) % pairCount, 1);
  const cyclePrev = () =>
    animatePairChange((pairIndex - 1 + pairCount) % pairCount, -1);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    if (Math.abs(delta) > 8) didDragRef.current = true;
    const damped = gsap.utils.clamp(-90, 90, delta * 0.4);
    gsap.set(getCarouselCards(), { x: damped });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;

    if (Math.abs(delta) > 45) {
      if (delta < 0) cycleNext();
      else cyclePrev();
    } else {
      gsap.to(getCarouselCards(), {
        x: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.75)",
        clearProps: "transform",
      });
    }
  };

  const handleCarouselClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const masthead = profile.mastheadTitle.trim();
  const mastheadVw = Math.min(
    33,
    Math.max(13, Math.round(184 / Math.max(masthead.length, 4)))
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !rootRef.current) return;

    // Band 1 (Hero + Portrait + Masthead) stays 100% printed during PaperUnfold.
    // All below-the-fold sections animate crisply via ScrollTrigger.
    const ctx = gsap.context(() => {
      // 1. Word-by-word masked reveals grouped per heading
      gsap.utils.toArray<HTMLElement>("[data-word-group]").forEach((group) => {
        const words = group.querySelectorAll<HTMLElement>("[data-word-mask]");
        if (words.length === 0) return;
        gsap.fromTo(
          words,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.85,
            stagger: 0.055,
            ease: "power4.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: group,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // 2. Scrubbed horizontal text drift on section headings
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const dir = el.dataset.drift === "right" ? 1 : -1;
        gsap.fromTo(
          el,
          { xPercent: dir * -2.2 },
          {
            xPercent: dir * 2.2,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // 3. Broadsheet hairline rules drawing left-to-right
      gsap.utils.toArray<HTMLElement>("[data-rule-draw]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: "0% 50%" },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // 4. Subtle stamp entrance on the hero drop-cap block
      const dropCap = rootRef.current?.querySelector<HTMLElement>("[data-drop-cap]");
      if (dropCap) {
        gsap.fromTo(
          dropCap,
          { scale: 0.92 },
          { scale: 1, duration: 0.7, ease: "back.out(1.6)", clearProps: "transform" }
        );
      }

      // 5. Clip-path curtain reveals on below-the-fold project plates
      gsap.utils.toArray<HTMLElement>("[data-plate-reveal]").forEach((el) => {
        const innerImg = el.querySelector("img");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
        tl.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.95,
            ease: "power4.out",
            clearProps: "clipPath",
          }
        );
        if (innerImg) {
          tl.fromTo(
            innerImg,
            { scale: 1.15 },
            { scale: 1, duration: 1.15, ease: "power3.out" },
            0
          );
        }
      });

      // 6. Smooth scroll-scrubbed parallax on portrait
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // 7. Signature animation for "Engr. Mariyam Bushra" (stays fully visible during PaperUnfold)
      const nameChars = gsap.utils.toArray<HTMLElement>("[data-name-char]");
      const nameRule = rootRef.current?.querySelector<HTMLElement>("[data-name-rule]");
      const nameDot = rootRef.current?.querySelector<HTMLElement>("[data-name-dot]");

      if (nameChars.length > 0) {
        const entryTl = gsap.timeline({ delay: 0.48 });
        entryTl.fromTo(
          nameChars,
          { y: 10, color: "#9E310D" },
          {
            y: 0,
            color: "#1C1C19",
            duration: 0.62,
            stagger: 0.032,
            ease: "power3.out",
          }
        );

        if (nameRule) {
          entryTl.fromTo(
            nameRule,
            { scaleX: 0.15, transformOrigin: "0% 50%" },
            { scaleX: 1, duration: 0.85, ease: "power4.out" },
            0.05
          );
        }

        if (nameDot) {
          entryTl.fromTo(
            nameDot,
            { rotate: 45, scale: 0.7 },
            { rotate: 405, scale: 1, duration: 0.9, ease: "power3.out" },
            0.05
          );
        }

        // Gentle recurring terracotta ink sheen across the letters
        const sheenTl = gsap.timeline({
          delay: 1.9,
          repeat: -1,
          repeatDelay: 4.2,
        });
        sheenTl
          .to(nameChars, {
            color: "#9E310D",
            y: -2.5,
            duration: 0.24,
            stagger: 0.035,
            ease: "sine.out",
          })
          .to(
            nameChars,
            {
              color: "#1C1C19",
              y: 0,
              duration: 0.36,
              stagger: 0.035,
              ease: "sine.inOut",
            },
            0.22
          );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const leftFeatured = projects[(pairIndex * 2) % projects.length];
  const rightFeatured = projects[(pairIndex * 2 + 1) % projects.length];

  return (
    <div ref={rootRef} className="bg-[#C4BCB3] text-[#1C1C19]">
      {/* =====================================================================
          BAND 1: CLASSIC LANDING HERO (MASTHEAD + ENGINEER INTRO + PORTRAIT)
         ===================================================================== */}
      <section
        aria-label="Landing hero"
        className="border-b border-[rgba(28,28,25,0.44)] px-[2.5%] pt-5 pb-10 sm:pt-6 sm:pb-12"
      >
        <div className="mx-auto max-w-[1920px] space-y-8 sm:space-y-10">
          {/* Colossal Inverted Nameplate */}
          <div className="w-full overflow-hidden bg-[#1C1C19] px-3 py-2.5 text-center text-[#C4BCB3] sm:py-4">
            <h1
              style={{
                fontSize: `clamp(4.4rem, ${mastheadVw}vw, 27rem)`,
              }}
              className="font-canopee-like leading-[0.8] tracking-[-0.035em] whitespace-nowrap select-none"
            >
              {masthead}
            </h1>
          </div>

          {/* Clean 2-Column Editorial Split: Role & Bio | Portrait */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-0">
            <div className="flex flex-col justify-between gap-7 lg:col-span-8 lg:border-r lg:border-[rgba(28,28,25,0.42)] lg:pr-10">
              <div>
                <div className="inline-flex items-center gap-2.5 border border-[#1C1C19] px-3 py-1">
                  <span className="h-2 w-2 rounded-full bg-[#9E310D]" />
                  <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#1C1C19] uppercase">
                    {profile.availabilityLabel}
                  </span>
                </div>

                <div>
                  <AnimatedNameLockup name={profile.fullName} />
                </div>

                <h2 className="mt-4 font-canopee-like text-[clamp(3.1rem,6.8vw,6.8rem)] leading-[0.88] tracking-[-0.03em] text-[#1C1C19]">
                  COMPUTER ENGINEER
                  <br />
                  <span className="text-[#9E310D]">&amp;</span> WEB DEVELOPER
                </h2>
              </div>

              <div className="max-w-2xl border-t border-[rgba(28,28,25,0.38)] pt-6">
                <DropCapText text={profile.aboutDropCap} />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/work"
                  className="group inline-flex items-center gap-2.5 bg-[#1C1C19] px-6 py-3 font-mono text-[11px] font-bold tracking-[0.14em] text-[#C4BCB3] uppercase transition-colors hover:bg-[#B43B12]"
                >
                  <span>VIEW PROJECTS</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border border-[#1C1C19] px-6 py-3 font-mono text-[11px] font-bold tracking-[0.14em] text-[#1C1C19] uppercase transition-colors hover:bg-[#1C1C19] hover:text-[#C4BCB3]"
                >
                  <span>ABOUT &amp; EXPERIENCE</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-[#1C1C19] px-6 py-3 font-mono text-[11px] font-bold tracking-[0.14em] text-[#1C1C19] uppercase transition-colors hover:border-[#9E310D] hover:bg-[#9E310D] hover:text-[#C4BCB3]"
                >
                  <span>CONTACT</span>
                </Link>
              </div>
            </div>

            {/* Right: Classic Framed B&W Portrait */}
            <div className="lg:col-span-4 lg:pl-10">
              <div
                data-velocity-skew
                className="mx-auto aspect-[3/4] w-full max-w-[400px] overflow-hidden border border-[#1C1C19] bg-[#B8AEA1] lg:mr-0 lg:ml-auto"
              >
                <div data-parallax className="h-[112%] w-full -translate-y-[6%]">
                  <EditorialArtwork
                    variant="editorial-portrait"
                    imageSrc={profile.portraitImage}
                    caption={`${profile.fullName} — Portrait`}
                  />
                </div>
              </div>
              <div className="mx-auto mt-2.5 flex max-w-[400px] items-center justify-between font-editorial text-base font-medium italic text-[#262520] lg:mr-0 lg:ml-auto">
                <span>{profile.fullName}</span>
                <span>{profile.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 2: SELECTED PROJECTS (DRAGGABLE 3-COLUMN STRIP + OVAL "ALL WORK")
         ===================================================================== */}
      <section
        aria-label="Selected projects"
        className="overflow-x-clip border-b border-[rgba(28,28,25,0.44)] px-[2.5%] py-10 sm:py-12"
      >
        <div className="mx-auto max-w-[1920px]">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div data-word-group data-drift="right">
              <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#9E310D] uppercase">
                01 // SELECTED WORK
              </span>
              <h2 className="mt-1 font-canopee-like text-[clamp(2.8rem,5.4vw,5.2rem)] leading-[0.9] text-[#1C1C19]">
                <MaskedWords text="FEATURED PROJECTS" />
              </h2>
            </div>
            <span className="font-editorial text-base font-medium italic text-[#2E2C27]">
              Web apps, UI templates &amp; systems engineering
            </span>
          </div>

          <div
            data-rule-draw
            aria-hidden="true"
            className="mb-7 h-px w-full bg-[rgba(28,28,25,0.44)]"
          />

          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onClickCapture={handleCarouselClickCapture}
            className="overflow-x-clip"
          >
            <div
              ref={carouselTrackRef}
              className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-0"
            >
              <div data-carousel-card className="lg:col-span-4 lg:pr-7">
                {leftFeatured && <ProjectCard project={leftFeatured} />}
              </div>

              {/* Center Column: Classic ALL WORK! + Drag Controls */}
              <div className="flex flex-col items-center justify-center border-y border-[rgba(28,28,25,0.44)] py-7 text-center select-none lg:col-span-4 lg:border-x lg:border-y-0 lg:px-7 lg:py-4">
                <Link href="/work" className="group inline-block">
                  <h3 className="font-canopee-like text-[clamp(2.9rem,4.5vw,4.5rem)] leading-[0.88] text-[#1C1C19] transition-colors duration-200 group-hover:text-[#B43B12]">
                    ALL WORK!
                  </h3>
                </Link>
                <p className="mt-3 max-w-[300px] font-serif text-[clamp(1.5rem,2.2vw,2.2rem)] leading-[1.1] text-[#1C1C19]">
                  A curated selection of
                  <br />
                  web apps &amp; engineering
                  <br />
                  builds from recent years.
                </p>

                <div className="mt-5 flex flex-col items-center gap-2">
                  <div className="flex items-center gap-2.5 font-editorial text-[15px] font-medium text-[#262520]">
                    <button
                      type="button"
                      onClick={cyclePrev}
                      aria-label="Previous featured projects"
                      className="inline-flex h-6 w-6 items-center justify-center border border-[#1C1C19]/60 transition-colors hover:bg-[#1C1C19] hover:text-[#C4BCB3]"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <span>
                      <strong className="font-bold uppercase tracking-[0.04em]">
                        TIP!
                      </strong>{" "}
                      Drag sideways to navigate
                    </span>
                    <button
                      type="button"
                      onClick={cycleNext}
                      aria-label="Next featured projects"
                      className="inline-flex h-6 w-6 items-center justify-center border border-[#1C1C19]/60 transition-colors hover:bg-[#1C1C19] hover:text-[#C4BCB3]"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#2E2C27] uppercase tabular-nums">
                    {`0${pairIndex + 1} / 0${pairCount}`}
                  </span>
                </div>

                {/* Compact Signature Oval CTA */}
                <Link
                  href="/work"
                  className="group relative mt-6 flex h-[76px] w-full max-w-[260px] items-center justify-center overflow-hidden rounded-[50%] border border-[#1C1C19] bg-[#CBC3B9]/80"
                >
                  <span className="font-serif text-[1.95rem] leading-none tracking-[-0.02em] text-[#1C1C19] transition-transform duration-500 ease-[cubic-bezier(0.785,0.135,0.15,0.86)] group-hover:translate-x-[185%]">
                    All Work
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex -translate-x-[120%] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.785,0.135,0.15,0.86)] group-hover:translate-x-0"
                  >
                    <svg
                      viewBox="0 0 180 36"
                      className="w-[52%] text-[#1C1C19]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="6" y1="18" x2="170" y2="18" />
                      <polyline points="150 4 170 18 150 32" />
                    </svg>
                  </span>
                </Link>
              </div>

              <div data-carousel-card className="lg:col-span-4 lg:pl-7">
                {rightFeatured && <ProjectCard project={rightFeatured} />}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 3: VELOCITY-REACTIVE CONTACT MARQUEE
         ===================================================================== */}
      <Marquee />
    </div>
  );
}
