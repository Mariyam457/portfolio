"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EditorialArtwork } from "./EditorialArtwork";
import { Marquee } from "./Marquee";
import { ProjectCard } from "./ProjectCard";
import { StackedCards } from "./StackedCards";

gsap.registerPlugin(ScrollTrigger);

function renderDropCap(text: string) {
  const firstChar = text.charAt(0);
  const rest = text.slice(1);
  return (
    <p className="font-editorial text-xl leading-[1.45] text-[#1D1D1B]/90 sm:text-2xl">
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
  const { profile, projects, ledgerStats, collageSection } = PORTFOLIO_DATA;

  const masthead = profile.mastheadTitle.trim();
  const mastheadVw = Math.min(31, Math.max(12, Math.round(162 / Math.max(masthead.length, 4))));

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -5 },
          {
            yPercent: 5,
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
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const topLeftProject = projects[0];
  const topRightProject = projects[1];
  const bottomLeftProject = projects[2];
  const bottomRightProject = projects[3];

  return (
    <div ref={rootRef} className="bg-[#C4BCB3] text-[#1D1D1B]">
      {/* =====================================================================
          SECTION 1: TOP 3-COLUMN FEATURED STRIP
         ===================================================================== */}
      <section
        aria-label="Featured releases"
        className="border-b border-[rgba(29,29,27,0.35)] px-5 py-8 sm:px-8 sm:py-10 md:px-10"
      >
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0">
          {/* Left Column: Featured Project #1 */}
          <div className="lg:col-span-4 lg:pr-8">
            {topLeftProject && <ProjectCard project={topLeftProject} />}
          </div>

          {/* Center Column: ALL WORK! */}
          <div className="flex flex-col items-center justify-center border-y border-[rgba(29,29,27,0.35)] py-8 text-center lg:col-span-4 lg:border-x lg:border-y-0 lg:px-8 lg:py-4">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#C03F13] uppercase">
              INDEX EDITION — {PORTFOLIO_DATA.footer.copyrightYear}
            </span>
            <Link
              href="/work"
              data-cursor="OPEN"
              className="group mt-3 inline-block"
            >
              <h2 className="font-display text-5xl leading-[0.88] tracking-[-0.03em] uppercase transition-colors duration-200 group-hover:text-[#C03F13] sm:text-6xl xl:text-[4.5rem]">
                ALL WORK!
              </h2>
            </Link>
            <p className="mt-4 max-w-[280px] font-serif text-2xl leading-[1.15] text-[#1D1D1B] sm:text-[1.7rem]">
              A curated dispatch of AI tools, full-stack systems & interactive craft.
            </p>
            <Link
              href="/work"
              data-cursor="OPEN"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#1D1D1B] px-5 py-2 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-colors duration-200 hover:bg-[#1D1D1B] hover:text-[#C4BCB3]"
            >
              <span>TIP: BROWSE ARCHIVE</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Right Column: Featured Project #2 */}
          <div className="lg:col-span-4 lg:pl-8">
            {topRightProject && <ProjectCard project={topRightProject} />}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: GIANT FULL-WIDTH DISPLAY MASTHEAD
         ===================================================================== */}
      <section
        aria-label="Masthead banner"
        className="border-b border-[rgba(29,29,27,0.35)] px-3 py-5 sm:px-6 sm:py-7 md:px-10"
      >
        <div className="mx-auto max-w-[1800px] overflow-hidden bg-[#1D1D1B] px-2 py-4 text-center text-[#C4BCB3] sm:py-6">
          <h1
            style={{
              fontSize: `clamp(4.1rem, ${mastheadVw}vw, 24rem)`,
            }}
            className="font-display leading-[0.83] tracking-[-0.04em] whitespace-nowrap uppercase select-none"
          >
            {masthead}
          </h1>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: SPLIT EDITORIAL ABOUT + MANIFESTO (35% / 65%)
         ===================================================================== */}
      <section
        aria-label="Editorial profile and manifesto"
        className="border-b border-[rgba(29,29,27,0.35)] px-5 py-12 sm:px-8 sm:py-16 md:px-10"
      >
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Left 35% (~4 cols): Headline + Portrait + Drop-Cap Bio */}
          <div
            data-reveal
            className="flex flex-col gap-6 lg:col-span-4 lg:border-r lg:border-[rgba(29,29,27,0.35)] lg:pr-9"
          >
            <div>
              <h2 className="font-display text-[clamp(3rem,5.4vw,5.2rem)] leading-[0.88] tracking-[-0.03em] uppercase">
                <span className="block">{profile.aboutHeadlineTop}</span>
                <span className="block border-b border-[rgba(29,29,27,0.35)] pb-3">
                  {profile.aboutHeadlineBottom}
                </span>
              </h2>
            </div>

            <div className="aspect-[4/5] w-full overflow-hidden border border-[#1D1D1B] bg-[#CDC6BE]">
              <div data-parallax className="h-[110%] w-full -translate-y-[5%]">
                <EditorialArtwork
                  variant="editorial-portrait"
                  caption={`${profile.fullName} — Portrait`}
                />
              </div>
            </div>

            <div>{renderDropCap(profile.aboutDropCap)}</div>

            <div className="pt-1">
              <Link
                href="/about"
                data-cursor="READ"
                className="inline-flex items-center gap-2 border-b border-[#1D1D1B] pb-1 font-mono text-xs font-bold tracking-[0.14em] uppercase transition-colors hover:border-[#C03F13] hover:text-[#C03F13]"
              >
                <span>READ FULL BIOGRAPHY</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right 65% (~8 cols): Framed Artwork + Multi-line Condensed Statement */}
          <div
            data-reveal
            className="flex flex-col justify-between gap-8 lg:col-span-8 lg:pl-9"
          >
            <div className="aspect-[16/9] w-full overflow-hidden border border-[#1D1D1B] bg-[#CDC6BE]">
              <div data-parallax className="h-[110%] w-full -translate-y-[5%]">
                <EditorialArtwork
                  variant="manifesto-plate"
                  caption="Engineering & Editorial Craft"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              {profile.manifestoLines.map((line, index) => (
                <div
                  key={line}
                  className={`border-b border-[rgba(29,29,27,0.35)] pb-2 ${
                    index === profile.manifestoLines.length - 1 ? "border-b-0 pb-0" : ""
                  }`}
                >
                  <p className="font-display text-[clamp(2.5rem,5.9vw,6.2rem)] leading-[0.88] tracking-[-0.03em] text-[#1D1D1B] uppercase">
                    {line}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: MASSIVE WORDMARK + CIRCULAR "ALL WORK" STAMP ROW
         ===================================================================== */}
      <section
        aria-label="Portfolio showcase entry"
        className="border-b border-[rgba(29,29,27,0.35)] px-5 py-10 sm:px-8 sm:py-12 md:px-10"
      >
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 items-center gap-8 lg:grid-cols-10">
          {/* Left 70%: Giant Display Banner Word */}
          <div
            data-reveal
            className="overflow-hidden bg-[#1D1D1B] px-6 py-5 text-[#C4BCB3] lg:col-span-7"
          >
            <p className="font-display text-[clamp(4.5rem,14vw,15rem)] leading-[0.82] tracking-[-0.04em] uppercase">
              {profile.sectionWordmark}
            </p>
          </div>

          {/* Right 30%: Pill/Circular Outline Stamp Button w/ Smooth Arrow Sweep */}
          <div data-reveal className="flex justify-center lg:col-span-3">
            <Link
              href="/work"
              data-cursor="OPEN"
              className="group relative flex h-44 w-full max-w-[340px] items-center justify-center overflow-hidden rounded-full border border-[#1D1D1B] bg-[#CDC6BE]/65 px-8 transition-colors duration-300 hover:bg-[#1D1D1B] hover:text-[#C4BCB3] sm:h-48"
            >
              {/* Arrow sweeping smoothly */}
              <span className="inline-flex items-center gap-4">
                <span className="font-display text-4xl tracking-[-0.02em] uppercase transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-2 sm:text-5xl">
                  ALL WORK
                </span>
                <span className="relative flex h-9 w-11 items-center justify-center overflow-hidden">
                  <ArrowRight className="h-8 w-8 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-12" />
                  <ArrowRight className="absolute -translate-x-12 h-8 w-8 text-[#C03F13] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: 4-COLUMN PRINT LEDGER (KEY NUMBERS / ACCOLADES)
         ===================================================================== */}
      <section
        aria-label="Key milestones ledger"
        className="border-b border-[rgba(29,29,27,0.35)] px-5 py-10 sm:px-8 md:px-10"
      >
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 divide-y divide-[rgba(29,29,27,0.35)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {ledgerStats.map((stat, idx) => (
            <div
              key={stat.bottomLabel}
              data-reveal
              className={`flex items-center justify-between gap-4 py-6 sm:px-6 lg:py-8 ${
                idx === 2 ? "sm:border-t sm:border-[rgba(29,29,27,0.35)] lg:border-t-0" : ""
              } ${
                idx === 3 ? "sm:border-t sm:border-[rgba(29,29,27,0.35)] lg:border-t-0" : ""
              }`}
            >
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl tracking-[0.02em] text-[#1D1D1B]/75 uppercase sm:text-2xl">
                  {stat.topLabel}
                </span>
                <span className="mt-1 font-display text-3xl tracking-[-0.02em] uppercase sm:text-4xl">
                  {stat.bottomLabel}
                </span>
              </div>
              <span className="font-display text-7xl leading-none tracking-[-0.04em] text-[#1D1D1B] sm:text-8xl">
                {stat.numeral}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: ASYMMETRIC MAGAZINE COLLAGE SECTION
         ===================================================================== */}
      <section
        aria-label="Editorial magazine spread"
        className="border-b border-[rgba(29,29,27,0.35)] px-5 py-14 sm:px-8 sm:py-16 md:px-10"
      >
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Overlapping graphic + drop-cap narrative */}
          <div data-reveal className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="relative">
              <div className="aspect-[4/3] w-[92%] overflow-hidden border border-[#1D1D1B] bg-[#CDC6BE]">
                <EditorialArtwork
                  variant="collage-detail"
                  caption={collageSection.captionCode}
                />
              </div>
              <div className="relative -mt-12 ml-auto w-[72%] border border-[#1D1D1B] bg-[#C4BCB3] p-5 shadow-[6px_6px_0px_#1D1D1B]">
                <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#C03F13] uppercase">
                  {collageSection.captionCode}
                </span>
                <p className="mt-2 font-serif text-xl leading-[1.2] italic">
                  Deterministic systems disguised as vintage printmaking.
                </p>
              </div>
            </div>

            <div className="pt-2">{renderDropCap(collageSection.leftDropCap)}</div>
          </div>

          {/* Right Column: Tall showcase card + bold pull-quote */}
          <div
            data-reveal
            className="flex flex-col justify-between gap-8 lg:col-span-7 lg:border-l lg:border-[rgba(29,29,27,0.35)] lg:pl-10"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
              <div className="aspect-[4/5] w-full overflow-hidden border border-[#1D1D1B] bg-[#1D1D1B] md:col-span-6">
                <div data-parallax className="h-[108%] w-full -translate-y-[4%]">
                  <EditorialArtwork
                    variant="collage-specimen"
                    caption="Architectural Print Specimen"
                    inverted
                  />
                </div>
              </div>
              <div className="flex flex-col justify-between gap-6 md:col-span-6">
                <div>
                  <span className="rounded-sm bg-[#C03F13] px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.15em] text-[#C4BCB3] uppercase">
                    CRAFT NOTE
                  </span>
                  <h2 className="mt-3 font-display text-[clamp(3.2rem,5.8vw,5.75rem)] leading-[0.86] tracking-[-0.03em] uppercase">
                    <span className="block">{collageSection.rightHeadingTop}</span>
                    <span className="block">{collageSection.rightHeadingBottom}</span>
                  </h2>
                </div>
                <blockquote className="border-t border-[rgba(29,29,27,0.35)] pt-5 font-serif text-2xl leading-[1.25] italic sm:text-3xl">
                  {collageSection.pullQuote}
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: INTERACTIVE EXPANDABLE STACKED CARDS
         ===================================================================== */}
      <StackedCards />

      {/* =====================================================================
          SECTION 8A: BOTTOM 3-COLUMN MINI SHOWCASE STRIP
         ===================================================================== */}
      <section
        aria-label="More featured projects"
        className="border-b border-[rgba(29,29,27,0.35)] px-5 py-10 sm:px-8 md:px-10"
      >
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-4 lg:pr-8">
            {bottomLeftProject && <ProjectCard project={bottomLeftProject} compact />}
          </div>

          <div className="flex flex-col items-center justify-center border-y border-[rgba(29,29,27,0.35)] py-8 text-center lg:col-span-4 lg:border-x lg:border-y-0 lg:px-8 lg:py-4">
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#1D1D1B]/65 uppercase">
              COMPLETE CATALOGUE
            </span>
            <h3 className="mt-2 font-display text-4xl leading-[0.9] tracking-[-0.03em] uppercase sm:text-5xl">
              {projects.length.toString().padStart(2, "0")} CASE STUDIES
            </h3>
            <p className="mt-3 max-w-[260px] font-editorial text-lg leading-[1.35] text-[#1D1D1B]/80">
              Filter by AI & ML, Full-Stack, or 3D & Motion inside the full work ledger.
            </p>
            <Link
              href="/work"
              data-cursor="OPEN"
              className="mt-5 inline-flex items-center gap-2 bg-[#1D1D1B] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.14em] text-[#C4BCB3] uppercase transition-colors hover:bg-[#C03F13]"
            >
              <span>OPEN ARCHIVE</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-4 lg:pl-8">
            {bottomRightProject && <ProjectCard project={bottomRightProject} compact />}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8B: INFINITE MARQUEE TICKER
         ===================================================================== */}
      <Marquee />
    </div>
  );
}
