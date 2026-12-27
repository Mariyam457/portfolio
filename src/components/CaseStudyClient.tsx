"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { EditorialArtwork } from "./EditorialArtwork";
import { Marquee } from "./Marquee";
import { TechLogo } from "./TechLogo";

gsap.registerPlugin(ScrollTrigger);

interface CaseStudyClientProps {
  project: Project;
  nextProject: Project;
}

function DropCapParagraph({ text }: { text: string }) {
  const first = text.charAt(0);
  const rest = text.slice(1);
  return (
    <p className="font-editorial text-[1.25rem] leading-[1.42] text-[#1C1C19] sm:text-[1.45rem]">
      <span aria-hidden="true" className="paper-drop-cap">
        {first}
      </span>
      <span className="sr-only">{first}</span>
      {rest}
    </p>
  );
}

export function CaseStudyClient({ project, nextProject }: CaseStudyClientProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const heroArtRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Master Entrance Timeline (timed right as RouteCurtain clears)
      const introTl = gsap.timeline({ delay: 0.28 });

      introTl
        .fromTo(
          "[data-case-topbar]",
          { y: -16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" }
        )
        .fromTo(
          "[data-case-mask]",
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.95,
            stagger: 0.08,
            ease: "power4.out",
            clearProps: "transform",
          },
          "-=0.35"
        )
        .fromTo(
          "[data-case-meta]",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.07,
            ease: "power3.out",
          },
          "-=0.65"
        )
        .fromTo(
          "[data-case-plate]",
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power4.out",
          },
          "-=0.55"
        )
        .fromTo(
          "[data-case-plate-inner]",
          { scale: 1.18 },
          { scale: 1, duration: 1.25, ease: "power3.out" },
          "<"
        );

      // Continuous Scroll-Scrubbed Parallax on Hero Plate
      if (heroArtRef.current) {
        gsap.fromTo(
          heroArtRef.current,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: heroArtRef.current.parentElement ?? heroArtRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Scroll-Triggered Narrative, Detail Plate & Outcomes Stagger
      gsap.utils.toArray<HTMLElement>("[data-case-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-case-detail-plate]").forEach((el) => {
        const innerImg = el.querySelector("img");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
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

      gsap.fromTo(
        "[data-case-metric]",
        { y: 28, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.72,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-case-outcomes]",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <article
      ref={rootRef}
      className="bg-[#C4BCB3] text-[#1C1C19]"
    >
      {/* Back + Broadsheet Case Masthead */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] pt-8 pb-7 sm:pt-10">
        <div className="mx-auto max-w-[1920px]">
          <div
            data-case-topbar
            className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(28,28,25,0.35)] pb-4"
          >
            <Link
              href="/work"
              data-cursor="BACK"
              className="inline-flex items-center gap-2 border border-[#1C1C19] px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.12em] uppercase transition-colors hover:bg-[#1C1C19] hover:text-[#C4BCB3]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>BACK TO WORK</span>
            </Link>

            <div className="flex items-center gap-3">
              {project.isNew && (
                <span className="rounded-[2px] bg-[#B43B12] px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.12em] text-[#C4BCB3] uppercase">
                  NEW
                </span>
              )}
              <span className="font-editorial text-lg italic text-[#262520]">
                Client: {project.client}
              </span>
            </div>
          </div>

          <div className="mt-6 overflow-hidden">
            <h1
              data-case-mask
              className="font-canopee-like text-[clamp(3.6rem,10.5vw,10.5rem)] leading-[0.84] tracking-[-0.04em] will-change-transform"
            >
              {project.title}
            </h1>
          </div>

          <div className="mt-4 overflow-hidden">
            <p
              data-case-mask
              className="max-w-3xl font-serif text-[clamp(1.6rem,2.5vw,2.4rem)] leading-[1.18] italic text-[#262520] will-change-transform"
            >
              {project.summary}
            </p>
          </div>
        </div>
      </section>

      {/* 4-Column Hairline Metadata Strip */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%]">
        <div className="mx-auto grid max-w-[1920px] grid-cols-1 divide-y divide-[rgba(28,28,25,0.38)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div data-case-meta className="py-5 sm:pr-6">
            <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#2E2C27] uppercase">
              YEAR
            </p>
            <p className="mt-1 font-canopee-like text-3xl">{project.year}</p>
          </div>
          <div data-case-meta className="py-5 sm:px-6">
            <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#2E2C27] uppercase">
              ROLE
            </p>
            <p className="mt-1 font-canopee-like text-2xl sm:text-3xl">
              {project.role}
            </p>
          </div>
          <div
            data-case-meta
            className="border-t border-[rgba(28,28,25,0.38)] py-5 sm:pr-6 lg:border-t-0 lg:px-6"
          >
            <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#2E2C27] uppercase">
              CATEGORY
            </p>
            <p className="mt-1 font-canopee-like text-3xl text-[#9E310D]">
              {project.category}
            </p>
          </div>
          <div
            data-case-meta
            className="border-t border-[rgba(28,28,25,0.38)] py-5 sm:px-6 lg:border-t-0 lg:pr-0"
          >
            <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#2E2C27] uppercase">
              STACK
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 border border-[#1C1C19]/30 bg-[#CBC3B9]/70 px-2 py-0.5 font-mono text-[11px] font-bold tracking-[0.04em] text-[#1C1C19]"
                >
                  <TechLogo name={tech} size={14} className="shrink-0" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Parallax Hero Plate */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-9">
        <div className="mx-auto max-w-[1920px]">
          <div
            data-case-plate
            data-velocity-skew
            className="aspect-[16/9] w-full overflow-hidden border border-[#1C1C19] bg-[#B8AEA1]"
          >
            <div ref={heroArtRef} className="h-[114%] w-full -translate-y-[7%]">
              <div data-case-plate-inner className="h-full w-full">
                <EditorialArtwork
                  variant={project.artworkVariant}
                  imageSrc={project.imagePath}
                  caption={project.artworkCaption}
                />
              </div>
            </div>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-editorial text-sm italic text-[#2E2C27]">
            <span>{project.artworkCaption}</span>
            <span>Archival Plate — Full Resolution</span>
          </div>
        </div>
      </section>

      {/* Two-Column Editorial Overview & Architecture */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-12 sm:py-14">
        <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-10 lg:grid-cols-12">
          <div
            data-case-reveal
            className="lg:col-span-6 lg:border-r lg:border-[rgba(28,28,25,0.42)] lg:pr-10"
          >
            <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#9E310D] uppercase">
              I. OVERVIEW & CHALLENGE
            </span>
            <h2 className="mt-1 mb-5 font-canopee-like text-4xl sm:text-5xl">
              THE PROBLEM
            </h2>
            <DropCapParagraph text={project.overview} />
          </div>

          <div data-case-reveal className="lg:col-span-6 lg:pl-2">
            <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#9E310D] uppercase">
              II. ARCHITECTURE & CRAFT
            </span>
            <h2 className="mt-1 mb-5 font-canopee-like text-4xl sm:text-5xl">
              THE EXECUTION
            </h2>
            <DropCapParagraph text={project.architecture} />
          </div>
        </div>
      </section>

      {/* Editorial result spread: large secondary plate + results column */}
      <section
        data-case-outcomes
        className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-10 sm:py-12"
      >
        <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-8 lg:border-r lg:border-[rgba(28,28,25,0.42)] lg:pr-8">
            <div
              data-case-detail-plate
              data-velocity-skew
              className="aspect-[16/10] w-full overflow-hidden border border-[#1C1C19] bg-[#B8AEA1]"
            >
              <EditorialArtwork
                variant={project.artworkVariant}
                imageSrc={project.detailImagePath ?? project.imagePath}
                caption={`${project.title} — engineering specimen`}
              />
            </div>
            <p className="mt-2.5 font-editorial text-sm italic text-[#2E2C27]">
              Engineering Specimen — {project.artworkCaption}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-4 lg:pl-8">
            <div>
              <h2 className="font-canopee-like text-[clamp(3rem,5vw,5rem)] leading-[0.85]">
                THE RESULT
              </h2>
              <ul className="mt-6 border-t border-[#1C1C19]">
                {project.metrics.map((metric) => (
                  <li
                    key={metric.label}
                    data-case-metric
                    className="flex items-baseline justify-between gap-4 border-b border-[rgba(28,28,25,0.38)] py-3"
                  >
                    <span className="font-editorial text-lg italic text-[#262520]">
                      {metric.label.charAt(0) + metric.label.slice(1).toLowerCase()}
                    </span>
                    <span className="font-canopee-like text-[clamp(2rem,3vw,3rem)] leading-none">
                      {metric.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="group relative flex h-[150px] w-full items-center justify-center overflow-hidden rounded-[50%] border border-[#1C1C19] bg-[#CBC3B9]/80"
              >
                <span className="inline-flex items-center gap-2 font-serif text-[clamp(2rem,3vw,3rem)] leading-none transition-transform duration-500 ease-[cubic-bezier(0.785,0.135,0.15,0.86)] group-hover:translate-x-[185%]">
                  Visit project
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
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="CODE"
                className="flex w-full items-center justify-center border border-[#1C1C19] py-2.5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#1C1C19] uppercase transition-colors hover:bg-[#1C1C19] hover:text-[#C4BCB3]"
              >
                VIEW SOURCE ON GITHUB ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width NEXT PROJECT Banner */}
      <Link
        href={`/work/${nextProject.slug}`}
        data-cursor="NEXT"
        className="group block border-b border-[rgba(28,28,25,0.42)] bg-[#1C1C19] px-[2.5%] py-10 text-[#C4BCB3] transition-colors duration-300 hover:bg-[#B43B12] sm:py-14"
      >
        <div className="mx-auto flex max-w-[1920px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-mono text-xs tracking-[0.18em] text-[#C4BCB3] uppercase">
              NEXT PROJECT →
            </span>
            <p className="mt-2 font-canopee-like text-[clamp(3rem,8vw,7.5rem)] leading-[0.84] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
              {nextProject.title}
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden aspect-[16/10] w-44 overflow-hidden border border-[#C4BCB3]/40 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100 sm:block sm:translate-x-4 sm:scale-95">
              <EditorialArtwork
                variant={nextProject.artworkVariant}
                imageSrc={nextProject.imagePath}
                caption={nextProject.artworkCaption}
              />
            </div>

            <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#C4BCB3]/50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:scale-110">
              <ArrowRight className="h-7 w-7" />
            </span>
          </div>
        </div>
      </Link>

      <Marquee />
    </article>
  );
}
