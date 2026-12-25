"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { EditorialArtwork } from "./EditorialArtwork";
import { Marquee } from "./Marquee";

gsap.registerPlugin(ScrollTrigger);

interface CaseStudyClientProps {
  project: Project;
  nextProject: Project;
}

function DropCapParagraph({ text }: { text: string }) {
  const first = text.charAt(0);
  const rest = text.slice(1);
  return (
    <p className="font-editorial text-xl leading-[1.5] text-[#1D1D1B]/90 sm:text-2xl">
      <span aria-hidden="true" className="paper-drop-cap">
        {first}
      </span>
      <span className="sr-only">{first}</span>
      {rest}
    </p>
  );
}

export function CaseStudyClient({ project, nextProject }: CaseStudyClientProps) {
  const heroArtRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !heroArtRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroArtRef.current,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: heroArtRef.current?.parentElement ?? heroArtRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <article className="bg-[#C4BCB3] text-[#1D1D1B]">
      {/* Back to Work + Masthead */}
      <section className="border-b border-[rgba(29,29,27,0.35)] px-5 pt-10 pb-8 sm:px-8 sm:pt-12 md:px-10">
        <div className="mx-auto max-w-[1800px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/work"
              data-cursor="BACK"
              className="inline-flex items-center gap-2 rounded-full border border-[#1D1D1B] px-4 py-1.5 font-mono text-xs font-bold tracking-[0.12em] uppercase transition-colors hover:bg-[#1D1D1B] hover:text-[#C4BCB3]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>BACK TO WORK</span>
            </Link>

            <div className="flex items-center gap-2.5">
              {project.isNew && (
                <span className="rounded-sm bg-[#C03F13] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#C4BCB3] uppercase">
                  NEW RELEASE
                </span>
              )}
              <span className="font-mono text-xs tracking-[0.14em] text-[#1D1D1B]/70 uppercase">
                CLIENT: {project.client}
              </span>
            </div>
          </div>

          <h1 className="mt-7 font-display text-[clamp(3.2rem,9.5vw,9.5rem)] leading-[0.86] tracking-[-0.04em] uppercase">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl font-serif text-2xl leading-[1.25] italic text-[#1D1D1B]/85 sm:text-3xl">
            {project.summary}
          </p>
        </div>
      </section>

      {/* 4-Column Hairline Metadata Strip */}
      <section className="border-b border-[rgba(29,29,27,0.35)] px-5 sm:px-8 md:px-10">
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 divide-y divide-[rgba(29,29,27,0.35)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="py-5 sm:pr-6">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#1D1D1B]/65 uppercase">
              YEAR
            </p>
            <p className="mt-1 font-display text-2xl tracking-[-0.02em] uppercase">
              {project.year}
            </p>
          </div>
          <div className="py-5 sm:px-6">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#1D1D1B]/65 uppercase">
              ROLE
            </p>
            <p className="mt-1 font-display text-2xl tracking-[-0.02em] uppercase">
              {project.role}
            </p>
          </div>
          <div className="border-t border-[rgba(29,29,27,0.35)] py-5 sm:pr-6 lg:border-t-0 lg:px-6">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#1D1D1B]/65 uppercase">
              CATEGORY
            </p>
            <p className="mt-1 font-display text-2xl tracking-[-0.02em] text-[#C03F13] uppercase">
              {project.category}
            </p>
          </div>
          <div className="border-t border-[rgba(29,29,27,0.35)] py-5 sm:px-6 lg:border-t-0 lg:pr-0">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#1D1D1B]/65 uppercase">
              TECH STACK
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-[#1D1D1B]/35 bg-[#CDC6BE] px-2 py-0.5 font-mono text-[10px] font-bold uppercase"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Parallax Hero Artwork Frame */}
      <section className="border-b border-[rgba(29,29,27,0.35)] px-5 py-10 sm:px-8 md:px-10">
        <div className="mx-auto max-w-[1800px]">
          <div className="aspect-[16/9] w-full overflow-hidden border border-[#1D1D1B] bg-[#CDC6BE]">
            <div ref={heroArtRef} className="h-[110%] w-full -translate-y-[5%]">
              <EditorialArtwork
                variant={project.artworkVariant}
                caption={project.artworkCaption}
              />
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-[#1D1D1B]/65 uppercase">
            <span>{project.artworkCaption}</span>
            <span>DIGITAL PRINT SPECIMEN</span>
          </div>
        </div>
      </section>

      {/* Two-Column Editorial Overview & Architecture with Drop-Caps */}
      <section className="border-b border-[rgba(29,29,27,0.35)] px-5 py-14 sm:px-8 md:px-10">
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:border-r lg:border-[rgba(29,29,27,0.35)] lg:pr-10">
            <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#C03F13] uppercase">
              01 // OVERVIEW & CHALLENGE
            </span>
            <h2 className="mt-2 mb-6 font-display text-4xl tracking-[-0.02em] uppercase sm:text-5xl">
              THE PROBLEM SPACE
            </h2>
            <DropCapParagraph text={project.overview} />
          </div>

          <div className="lg:col-span-6 lg:pl-2">
            <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#C03F13] uppercase">
              02 // ARCHITECTURE & CRAFT
            </span>
            <h2 className="mt-2 mb-6 font-display text-4xl tracking-[-0.02em] uppercase sm:text-5xl">
              SYSTEM EXECUTION
            </h2>
            <DropCapParagraph text={project.architecture} />
          </div>
        </div>
      </section>

      {/* Key Outcomes Ledger & Placeholder External Links */}
      <section className="border-b border-[rgba(29,29,27,0.35)] px-5 py-12 sm:px-8 md:px-10">
        <div className="mx-auto max-w-[1800px]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase">
              OUTCOMES LEDGER & REPOSITORY LINKS
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 bg-[#1D1D1B] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.12em] text-[#C4BCB3] uppercase transition-colors hover:bg-[#C03F13]"
              >
                <span>LIVE DEMO</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="CODE"
                className="inline-flex items-center gap-2 border border-[#1D1D1B] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.12em] text-[#1D1D1B] uppercase transition-colors hover:bg-[#1D1D1B] hover:text-[#C4BCB3]"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>GITHUB</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[rgba(29,29,27,0.35)] border border-[#1D1D1B] bg-[#CDC6BE] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="p-6 sm:p-8">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#1D1D1B]/70 uppercase">
                  {metric.label}
                </p>
                <p className="mt-2 font-display text-5xl leading-none tracking-[-0.03em] text-[#1D1D1B] sm:text-6xl">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Width Clickable NEXT PROJECT Banner */}
      <Link
        href={`/work/${nextProject.slug}`}
        data-cursor="NEXT"
        className="group block border-b border-[rgba(29,29,27,0.35)] bg-[#1D1D1B] px-5 py-12 text-[#C4BCB3] transition-colors duration-300 hover:bg-[#C03F13] sm:px-8 sm:py-16 md:px-10"
      >
        <div className="mx-auto flex max-w-[1800px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-mono text-xs tracking-[0.18em] text-[#C4BCB3]/75 uppercase">
              NEXT PROJECT →
            </span>
            <p className="mt-2 font-display text-[clamp(2.8rem,7vw,6.8rem)] leading-[0.86] tracking-[-0.03em] uppercase">
              {nextProject.title}
            </p>
          </div>
          <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#C4BCB3]/45 transition-transform duration-300 group-hover:translate-x-2">
            <ArrowRight className="h-7 w-7" />
          </span>
        </div>
      </Link>

      <Marquee />
    </article>
  );
}
