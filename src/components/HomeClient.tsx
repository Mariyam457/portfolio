"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EditorialArtwork } from "./EditorialArtwork";
import { Marquee } from "./Marquee";
import { ProjectCard } from "./ProjectCard";
import { StackedCards } from "./StackedCards";

gsap.registerPlugin(ScrollTrigger);

function DropCapText({ text }: { text: string }) {
  const firstChar = text.charAt(0);
  const rest = text.slice(1);
  return (
    <p className="font-editorial text-[1.24rem] leading-[1.36] text-[#1C1C19] sm:text-[1.42rem]">
      <span aria-hidden="true" className="paper-drop-cap">
        {firstChar}
      </span>
      <span className="sr-only">{firstChar}</span>
      {rest}
    </p>
  );
}

export function HomeClient() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const carouselTrackRef = useRef<HTMLDivElement | null>(null);
  const stampId = useId().replace(/:/g, "");
  const { profile, projects, ledgerStats, collageSection } = PORTFOLIO_DATA;

  // Draggable Top 3-Column Carousel with live elastic pointer tracking
  const pairCount = Math.max(1, Math.floor(projects.length / 2));
  const [pairIndex, setPairIndex] = useState(0);
  const dragStartXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);

  // Only the two project card columns move — the centre "ALL WORK!" panel stays fixed.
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

    // First fold (top strip + masthead) is NOT hidden: it must be fully printed on the
    // sheet while the paper unfold spins in, exactly like a real broadsheet.
    const ctx = gsap.context(() => {

      // Masked Display Headline Unmasks
      gsap.utils.toArray<HTMLElement>("[data-headline-mask]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.95,
            ease: "power4.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // Clip-Path Curtain Reveals on Editorial Plates + Image Scale Settle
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
            duration: 1.0,
            ease: "power4.out",
            clearProps: "clipPath",
          }
        );
        if (innerImg) {
          tl.fromTo(
            innerImg,
            { scale: 1.18 },
            { scale: 1, duration: 1.2, ease: "power3.out" },
            0
          );
        }
      });

      // Editorial Block Reveals (keep opacity clean without 3D tilt distortion)
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // Smooth Scroll-Scrubbed Parallax
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -8 },
          {
            yPercent: 8,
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

      // Scoreboard Numeral Roll-Up Animation
      gsap.utils.toArray<HTMLElement>("[data-stat-num]").forEach((el) => {
        const targetVal = Number.parseInt(el.dataset.statNum || "0", 10);
        if (Number.isNaN(targetVal)) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: targetVal,
          duration: 1.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.val));
          },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const leftFeatured = projects[(pairIndex * 2) % projects.length];
  const rightFeatured = projects[(pairIndex * 2 + 1) % projects.length];
  const upcomingProject = projects[2];
  const bottomLeftProject = projects[3];
  const bottomRightProject = projects[4];

  return (
    <div
      ref={rootRef}
      className="bg-[#C4BCB3] text-[#1C1C19]"
    >
      {/* =====================================================================
          FIRST FOLD (100vh): TOP 3-COLUMN DRAGGABLE STRIP + GIANT MASTHEAD
         ===================================================================== */}
      <div className="flex flex-col border-b border-[rgba(28,28,25,0.44)] lg:min-h-[calc(100vh-76px)]">
        {/* SECTION 1: Top 3-Column Draggable Featured Strip */}
        <section
          aria-label="Featured releases carousel"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onClickCapture={handleCarouselClickCapture}
          data-cursor="DRAG"
          className="overflow-x-clip px-[2%] py-5 sm:py-6"
        >
          <div
            ref={carouselTrackRef}
            className="mx-auto grid max-w-[1920px] grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-0"
          >
            <div data-carousel-card className="lg:col-span-4 lg:pr-7">
              {leftFeatured && <ProjectCard project={leftFeatured} firstFold />}
            </div>

            {/* Center Column: ALL WORK! */}
            <div className="flex flex-col items-center justify-center border-y border-[rgba(28,28,25,0.44)] py-6 text-center select-none lg:col-span-4 lg:border-x lg:border-y-0 lg:px-7 lg:py-2">
              <Link href="/work" data-cursor="OPEN" className="group inline-block">
                <h2 className="font-canopee-like text-[clamp(3rem,4.7vw,4.7rem)] leading-[0.84] text-[#1C1C19] transition-colors duration-200 group-hover:text-[#B43B12]">
                  ALL WORK!
                </h2>
              </Link>
              <p className="mt-3 max-w-[310px] font-serif text-[clamp(1.7rem,2.45vw,2.45rem)] leading-[1.06] text-[#1C1C19]">
                A Featured selection
                <br />
                the latest work –
                <br />
                of the last years.
              </p>

              <div className="mt-5 flex items-center gap-2.5 font-editorial text-[15px] text-[#1C1C19]/85">
                <button
                  type="button"
                  onClick={cyclePrev}
                  aria-label="Previous featured projects"
                  className="inline-flex h-6 w-6 items-center justify-center border border-[#1C1C19]/35 transition-colors hover:bg-[#1C1C19] hover:text-[#C4BCB3]"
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
                  className="inline-flex h-6 w-6 items-center justify-center border border-[#1C1C19]/35 transition-colors hover:bg-[#1C1C19] hover:text-[#C4BCB3]"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div data-carousel-card className="lg:col-span-4 lg:pl-7">
              {rightFeatured && <ProjectCard project={rightFeatured} firstFold />}
            </div>
          </div>
        </section>

        {/* SECTION 2: Colossal Edge-to-Edge Inverted Nameplate */}
        <section
          aria-label="Broadsheet masthead"
          className="flex flex-1 items-end px-[2%] pb-6 pt-1"
        >
          <div className="mx-auto w-full max-w-[1920px] overflow-hidden bg-[#1C1C19] px-3 py-2.5 text-center text-[#C4BCB3] sm:py-4">
            <h1
              style={{
                fontSize: `clamp(4.4rem, ${mastheadVw}vw, 27rem)`,
              }}
              className="font-canopee-like leading-[0.78] tracking-[-0.035em] whitespace-nowrap select-none will-change-transform"
            >
              {masthead}
            </h1>
          </div>
        </section>
      </div>

      {/* =====================================================================
          SECTION 3: SPLIT "INTERACTIVE ARTIST!" + STUDIO HERO (35% / 65%)
         ===================================================================== */}
      <section
        aria-label="Editorial profile and studio manifesto"
        className="border-b border-[rgba(28,28,25,0.44)] px-[2%] py-10 sm:py-12 md:py-14"
      >
        <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Left 35% (~4 cols): Stacked Display + Portrait + Drop-Cap Bio */}
          <div className="flex flex-col gap-6 lg:col-span-4 lg:border-r lg:border-[rgba(28,28,25,0.44)] lg:pr-8">
            <h2 className="text-center font-canopee-like text-[#1C1C19]">
              <span className="block overflow-hidden py-[0.04em]">
                <span
                  data-headline-mask
                  className="relative inline-block text-[clamp(3.3rem,5.4vw,5.4rem)] leading-[0.88] will-change-transform"
                >
                  {profile.aboutHeadlineTop}
                </span>
              </span>
              <span className="block overflow-hidden py-[0.04em]">
                <span
                  data-headline-mask
                  className="block text-[clamp(4.8rem,8.4vw,8.6rem)] leading-[0.88] will-change-transform"
                >
                  {profile.aboutHeadlineBottom}
                </span>
              </span>
            </h2>

            <div
              data-plate-reveal
              data-velocity-skew
              className="aspect-[3/4] w-full overflow-hidden border border-[#1C1C19] bg-[#B8AEA1]"
            >
              <div data-parallax className="h-[116%] w-full -translate-y-[8%]">
                <EditorialArtwork
                  variant="editorial-portrait"
                  imageSrc={profile.portraitImage}
                  caption={`${profile.fullName} — Portrait`}
                />
              </div>
            </div>

            <div className="pt-1">
              <DropCapText text={profile.aboutDropCap} />
            </div>
          </div>

          {/* Right 65% (~8 cols): Large Framed Studio Photo + 4 Stacked Manifesto Lines */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-8 lg:pl-8">
            <div
              data-plate-reveal
              data-velocity-skew
              className="aspect-[16/10] w-full overflow-hidden border border-[#1C1C19] bg-[#B8AEA1]"
            >
              <div data-parallax className="h-[116%] w-full -translate-y-[8%]">
                <EditorialArtwork
                  variant="manifesto-plate"
                  imageSrc={profile.heroStudioImage}
                  caption="Studio Editorial Plate"
                />
              </div>
            </div>

            <div className="flex flex-col">
              {profile.manifestoLines.map((line) => (
                <div
                  key={line}
                  className="overflow-hidden border-b border-[rgba(28,28,25,0.28)] py-1 last:border-b-0"
                >
                  <p
                    data-headline-mask
                    className="font-canopee-like text-[clamp(2.8rem,6.5vw,7.1rem)] leading-[0.86] text-[#1C1C19] will-change-transform"
                  >
                    {line}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: COLOSSAL "WEBSITE" BANNER (76%) + ROTATING POSTAL STAMP (24%)
         ===================================================================== */}
      <section
        aria-label="Website banner and archival stamp"
        className="border-b border-[rgba(28,28,25,0.44)] px-[2%] py-8 sm:py-10"
      >
        <div className="mx-auto grid max-w-[1920px] grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="overflow-hidden bg-[#1C1C19] px-4 py-3 text-center text-[#C4BCB3] lg:col-span-9">
            <p
              data-headline-mask
              className="font-canopee-like text-[clamp(5rem,17.5vw,19rem)] leading-[0.78] tracking-[-0.04em] select-none will-change-transform"
            >
              {profile.sectionWordmark}
            </p>
          </div>

          {/* Right 24%: Vintage Circular Rotating Postal Ink Stamp */}
          <div data-reveal className="flex items-center justify-center lg:col-span-3">
            <Link
              href="/work"
              data-cursor="OPEN"
              aria-label="Explore archival works"
              className="group relative flex h-48 w-48 items-center justify-center sm:h-56 sm:w-56"
            >
              <svg
                viewBox="0 0 220 220"
                className="animate-paper-stamp h-full w-full text-[#1C1C19] transition-colors duration-300 group-hover:text-[#B43B12]"
              >
                <defs>
                  <path
                    id={`stamp-circle-${stampId}`}
                    d="M 110, 110 m -78, 0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
                  />
                </defs>
                <circle
                  cx="110"
                  cy="110"
                  r="102"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle
                  cx="110"
                  cy="110"
                  r="94"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="4 3"
                />
                <circle
                  cx="110"
                  cy="110"
                  r="58"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <text
                  fill="currentColor"
                  fontSize="12.5"
                  fontFamily="monospace"
                  fontWeight="bold"
                  letterSpacing="3.1"
                >
                  <textPath href={`#stamp-circle-${stampId}`} startOffset="0%">
                    {profile.stampCircularText}
                  </textPath>
                </text>
              </svg>
              {/* Stationary central compass star */}
              <svg
                viewBox="0 0 64 64"
                aria-hidden="true"
                className="pointer-events-none absolute h-14 w-14 text-[#1C1C19] transition-transform duration-500 group-hover:scale-110 group-hover:text-[#B43B12]"
              >
                <path
                  d="M32 4 L37 27 L60 32 L37 37 L32 60 L27 37 L4 32 L27 27 Z"
                  fill="currentColor"
                />
                <circle cx="32" cy="32" r="5" fill="#C4BCB3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: THE ICONIC 65% / 35% SPLIT
          LEFT: UPCOMING NEXT + PROJECT #3 + LARGE PANORAMIC PHOTO
          RIGHT: THINK, CREATE / DELIVER + ARTISAN COPY + OVAL "All Work" STAMP
         ===================================================================== */}
      <section
        aria-label="Upcoming release and creative philosophy"
        className="border-b border-[rgba(28,28,25,0.44)] px-[2%] py-10 sm:py-12 md:py-14"
      >
        <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Left 65% (~8 cols) */}
          <div className="flex flex-col justify-between gap-9 lg:col-span-8 lg:border-r lg:border-[rgba(28,28,25,0.44)] lg:pr-8">
            {/* Top 2-Column Sub-Grid */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-0">
              <div className="flex flex-col justify-between md:col-span-5 md:border-r md:border-[rgba(28,28,25,0.44)] md:pr-6">
                <div>
                  <h2 className="font-canopee-like text-[clamp(2.8rem,4.4vw,4.4rem)] leading-[0.84]">
                    UPCOMING NEXT
                  </h2>
                  <p className="mt-3 font-serif text-[clamp(1.55rem,2.2vw,2.25rem)] leading-[1.1] text-[#1C1C19]">
                    Fresh entry – A selected
                    <br />
                    work from the latest
                    <br />
                    digital releases.
                  </p>
                </div>
                <p className="mt-6 font-editorial text-[15px] text-[#1C1C19]/85">
                  <strong className="font-bold uppercase tracking-[0.04em]">
                    TIP!
                  </strong>{" "}
                  Click on the image to explore
                </p>
              </div>

              <div className="md:col-span-7 md:pl-6">
                {upcomingProject && <ProjectCard project={upcomingProject} compact />}
              </div>
            </div>

            {/* Bottom Panoramic Architectural Plate */}
            <div
              data-plate-reveal
              data-velocity-skew
              className="aspect-[16/10] w-full overflow-hidden border border-[#1C1C19] bg-[#B8AEA1]"
            >
              <div data-parallax className="h-[116%] w-full -translate-y-[8%]">
                <EditorialArtwork
                  variant="atelier-orbit"
                  imageSrc={profile.panoramicImage}
                  caption="Architectural Courtyard Plate"
                />
              </div>
            </div>
          </div>

          {/* Right 35% (~4 cols): THINK, CREATE / DELIVER + Copy + Giant Oval Stamp */}
          <div className="flex flex-col justify-between gap-7 lg:col-span-4 lg:pl-8">
            <div>
              <h2 className="font-canopee-like text-[#1C1C19]">
                <span className="block overflow-hidden py-[0.04em]">
                  <span
                    data-headline-mask
                    className="relative inline-block text-[clamp(3.1rem,5vw,5.1rem)] leading-[0.88] will-change-transform"
                  >
                    {profile.processHeadlineTop}
                  </span>
                </span>
                <span className="block overflow-hidden py-[0.04em]">
                  <span
                    data-headline-mask
                    className="block text-[clamp(4.6rem,7.8vw,8rem)] leading-[0.88] will-change-transform"
                  >
                    {profile.processHeadlineBottom}
                  </span>
                </span>
              </h2>

              <div className="mt-6">
                <DropCapText text={profile.processDropCap} />
              </div>

              <p className="mt-5 font-editorial text-[1.22rem] leading-[1.36] text-[#1C1C19]/90 sm:text-[1.38rem]">
                {profile.processParagraphTwo}
              </p>
            </div>

            {/* THE SIGNATURE GIANT OVAL "All Work" BUTTON WITH SWEEPING ARROW */}
            <div className="pt-3">
              <Link
                href="/work"
                data-cursor="OPEN"
                className="group relative flex h-[175px] w-full items-center justify-center overflow-hidden rounded-[50%] border border-[#1C1C19] bg-[#CBC3B9]/80 sm:h-[195px]"
              >
                <span className="font-serif text-[clamp(2.6rem,4vw,4.1rem)] leading-none tracking-[-0.02em] text-[#1C1C19] transition-transform duration-500 ease-[cubic-bezier(0.785,0.135,0.15,0.86)] group-hover:translate-x-[185%]">
                  All Work
                </span>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex -translate-x-[120%] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.785,0.135,0.15,0.86)] group-hover:translate-x-0"
                >
                  <svg
                    viewBox="0 0 220 48"
                    className="w-[56%] text-[#1C1C19]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="6" y1="24" x2="210" y2="24" />
                    <polyline points="184 6 210 24 184 42" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: 4-COLUMN AWARDS / MILESTONES SCOREBOARD STRIP
         ===================================================================== */}
      <section
        aria-label="Awards and accolades scoreboard"
        className="border-b border-[rgba(28,28,25,0.44)] px-[2%] py-6 sm:py-8"
      >
        <div className="mx-auto grid max-w-[1920px] grid-cols-2 gap-y-6 lg:grid-cols-4 lg:gap-y-0">
          {ledgerStats.map((stat, idx) => (
            <div
              key={`${stat.topLabel}-${stat.bottomLabel}`}
              data-reveal
              className={`flex items-center justify-center gap-3.5 px-3 sm:gap-5 ${
                idx > 0 ? "lg:border-l lg:border-[rgba(28,28,25,0.32)]" : ""
              }`}
            >
              <div className="flex flex-col text-center leading-[0.95]">
                <span className="font-serif text-[clamp(1.05rem,1.55vw,1.6rem)] uppercase tracking-[0.02em] text-[#1C1C19]/85">
                  {stat.topLabel}
                </span>
                <span className="font-canopee-like text-[clamp(1.85rem,2.9vw,3rem)] leading-[0.88]">
                  {stat.bottomLabel}
                </span>
              </div>
              <span
                data-stat-num={stat.numeral}
                className="font-canopee-like text-[clamp(4.4rem,7.8vw,8.2rem)] leading-[0.78] text-[#1C1C19]"
              >
                {stat.numeral}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: "THE PIXEL PERFECT ARTISAN + AWWWARDS" MAGAZINE SPREAD
         ===================================================================== */}
      <section
        aria-label="The Pixel Perfect Artisan editorial collage"
        className="border-b border-[rgba(28,28,25,0.44)] px-[2%] py-10 sm:py-12 md:py-14"
      >
        <div className="mx-auto max-w-[1920px] space-y-7">
          {/* Top Half: [Photo + THE / PIXEL] on Left 50% | [Big Studio Photo] on Right 50% */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <div className="grid grid-cols-12 items-center gap-4 sm:gap-6">
                <div
                  data-plate-reveal
                  className="col-span-5 aspect-[4/3] overflow-hidden border border-[#1C1C19] bg-[#B8AEA1]"
                >
                  <EditorialArtwork
                    variant="collage-detail"
                    imageSrc={collageSection.topLeftImage}
                    caption="Architectural Detail"
                  />
                </div>
                <div className="col-span-7 overflow-hidden py-[0.05em]">
                  <p
                    data-headline-mask
                    className="font-canopee-like text-[clamp(5.4rem,16vw,17rem)] leading-[0.82] tracking-[-0.04em] will-change-transform"
                  >
                    {collageSection.wordOne}
                  </p>
                </div>
              </div>

              <div className="overflow-hidden py-[0.05em]">
                <p
                  data-headline-mask
                  className="font-canopee-like text-[clamp(5.8rem,17.5vw,18.5rem)] leading-[0.82] tracking-[-0.04em] will-change-transform"
                >
                  {collageSection.wordTwo}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                data-plate-reveal
                data-velocity-skew
                className="aspect-[4/3] h-full w-full overflow-hidden border border-[#1C1C19] bg-[#B8AEA1]"
              >
                <div data-parallax className="h-[116%] w-full -translate-y-[8%]">
                  <EditorialArtwork
                    variant="collage-specimen"
                    imageSrc={collageSection.topRightImage}
                    caption="Editorial Fashion Specimen"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Lower Row 1: [Trophy/Instrument Plate] + Colossal "PERFECT" */}
          <div className="grid grid-cols-1 items-center gap-6 pt-2 md:grid-cols-12">
            <div
              data-plate-reveal
              className="aspect-[16/10] overflow-hidden border border-[#1C1C19] bg-[#B8AEA1] md:col-span-4"
            >
              <EditorialArtwork
                variant="kinetic-prism"
                imageSrc={collageSection.trophyImage}
                caption="Craft Instrument Plate"
              />
            </div>
            <div className="overflow-hidden py-[0.05em] md:col-span-8">
              <p
                data-headline-mask
                className="font-canopee-like text-[clamp(5.2rem,16.5vw,18rem)] leading-[0.82] tracking-[-0.04em] will-change-transform"
              >
                {collageSection.wordThree}
              </p>
            </div>
          </div>

          {/* Lower Row 2: Inverted Dark Block "ARTISAN" (66%) + AWWWARDS Credits (34%) */}
          <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
            <div className="flex items-center justify-center overflow-hidden bg-[#1C1C19] px-4 py-4 text-[#C4BCB3] lg:col-span-8">
              <p
                data-headline-mask
                className="font-canopee-like text-[clamp(4.8rem,14.5vw,15.5rem)] leading-[0.84] tracking-[-0.04em] select-none will-change-transform"
              >
                {collageSection.wordFour}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-3 lg:col-span-4 lg:pl-2">
              <p className="font-editorial text-[1.18rem] leading-[1.32] text-[#1C1C19]/90 sm:text-[1.3rem]">
                {collageSection.creditsTop}
              </p>
              <p className="font-canopee-like text-[clamp(3.2rem,5.4vw,5.6rem)] leading-[0.84] text-[#1C1C19]">
                {collageSection.creditsHighlight}
              </p>
              <p className="font-editorial text-[1.18rem] leading-[1.32] text-[#1C1C19]/90 sm:text-[1.3rem]">
                {collageSection.creditsBottom}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: 4 OVERLAPPING DASHED-BORDER ENDORSEMENT CARDS
         ===================================================================== */}
      <StackedCards />

      {/* =====================================================================
          SECTION 9: BOTTOM 3-COLUMN FEATURED STRIP + MARQUEE
         ===================================================================== */}
      <section
        aria-label="More archival works"
        className="border-b border-[rgba(28,28,25,0.44)] px-[2%] py-7 sm:py-9"
      >
        <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-4 lg:pr-7">
            {bottomLeftProject && <ProjectCard project={bottomLeftProject} />}
          </div>

          <div className="flex flex-col items-center justify-center border-y border-[rgba(28,28,25,0.44)] py-6 text-center lg:col-span-4 lg:border-x lg:border-y-0 lg:px-7 lg:py-2">
            <Link href="/work" data-cursor="OPEN" className="group inline-block">
              <h2 className="font-canopee-like text-[clamp(2.9rem,4.5vw,4.5rem)] leading-[0.84] transition-colors group-hover:text-[#B43B12]">
                ALL WORK!
              </h2>
            </Link>
            <p className="mt-3 max-w-[300px] font-serif text-[clamp(1.6rem,2.3vw,2.3rem)] leading-[1.08] text-[#1C1C19]">
              A Handpicked selection
              <br />
              whose craftsmanship –
              <br />
              stands the test of time.
            </p>
            <p className="mt-4 font-editorial text-[15px] text-[#1C1C19]/80">
              <strong className="font-bold uppercase tracking-[0.04em]">
                TIP!
              </strong>{" "}
              Click on a project to explore
            </p>
          </div>

          <div className="lg:col-span-4 lg:pl-7">
            {bottomRightProject && <ProjectCard project={bottomRightProject} />}
          </div>
        </div>
      </section>

      <Marquee />
    </div>
  );
}
