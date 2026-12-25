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
    <article className="bg-[#C4BCB3] text-[#1C1C19]">
      {/* Back + Broadsheet Case Masthead */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] pt-8 pb-7 sm:pt-10">
        <div className="mx-auto max-w-[1920px]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(28,28,25,0.35)] pb-4">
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
              <span className="font-editorial text-lg italic text-[#1C1C19]/80">
                Client: {project.client}
              </span>
            </div>
          </div>

          <h1 className="mt-6 font-canopee-like text-[clamp(3.6rem,10.5vw,10.5rem)] leading-[0.84] tracking-[-0.04em]">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl font-serif text-[clamp(1.6rem,2.5vw,2.4rem)] leading-[1.18] italic text-[#1C1C19]/85">
            {project.summary}
          </p>
        </div>
      </section>

      {/* 4-Column Hairline Metadata Strip */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%]">
        <div className="mx-auto grid max-w-[1920px] grid-cols-1 divide-y divide-[rgba(28,28,25,0.38)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="py-5 sm:pr-6">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#1C1C19]/65 uppercase">
              YEAR
            </p>
            <p className="mt-1 font-canopee-like text-3xl">{project.year}</p>
          </div>
          <div className="py-5 sm:px-6">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#1C1C19]/65 uppercase">
              ROLE
            </p>
            <p className="mt-1 font-canopee-like text-2xl sm:text-3xl">
              {project.role}
            </p>
          </div>
          <div className="border-t border-[rgba(28,28,25,0.38)] py-5 sm:pr-6 lg:border-t-0 lg:px-6">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#1C1C19]/65 uppercase">
              CATEGORY
            </p>
            <p className="mt-1 font-canopee-like text-3xl text-[#B43B12]">
              {project.category}
            </p>
          </div>
          <div className="border-t border-[rgba(28,28,25,0.38)] py-5 sm:px-6 lg:border-t-0 lg:pr-0">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#1C1C19]/65 uppercase">
              STACK
            </p>
            <p className="mt-1.5 font-editorial text-lg leading-[1.3]">
              {project.techStack.join(" · ")}
            </p>
          </div>
        </div>
      </section>

      {/* Parallax Hero Plate */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-9">
        <div className="mx-auto max-w-[1920px]">
          <div className="aspect-[16/9] w-full overflow-hidden border border-[#1C1C19] bg-[#B8AEA1]">
            <div ref={heroArtRef} className="h-[110%] w-full -translate-y-[5%]">
              <EditorialArtwork
                variant={project.artworkVariant}
                imageSrc={project.imagePath}
                caption={project.artworkCaption}
              />
            </div>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-editorial text-sm italic text-[#1C1C19]/70">
            <span>{project.artworkCaption}</span>
            <span>Archival Plate — Full Resolution</span>
          </div>
        </div>
      </section>

      {/* Two-Column Editorial Overview & Architecture */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-12 sm:py-14">
        <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:border-r lg:border-[rgba(28,28,25,0.42)] lg:pr-10">
            <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#B43B12] uppercase">
              I. OVERVIEW & CHALLENGE
            </span>
            <h2 className="mt-1 mb-5 font-canopee-like text-4xl sm:text-5xl">
              THE PROBLEM
            </h2>
            <DropCapParagraph text={project.overview} />
          </div>

          <div className="lg:col-span-6 lg:pl-2">
            <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#B43B12] uppercase">
              II. ARCHITECTURE & CRAFT
            </span>
            <h2 className="mt-1 mb-5 font-canopee-like text-4xl sm:text-5xl">
              THE EXECUTION
            </h2>
            <DropCapParagraph text={project.architecture} />
          </div>
        </div>
      </section>

      {/* Outcomes Ledger */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-10">
        <div className="mx-auto max-w-[1920px]">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase">
              RECORDED OUTCOMES
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 bg-[#1C1C19] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.12em] text-[#C4BCB3] uppercase transition-colors hover:bg-[#B43B12]"
              >
                <span>LIVE DEMO</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="CODE"
                className="inline-flex items-center gap-2 border border-[#1C1C19] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.12em] text-[#1C1C19] uppercase transition-colors hover:bg-[#1C1C19] hover:text-[#C4BCB3]"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>GITHUB</span>
              </a>
            </div>
          </div>

          <div className="border-2 border-[#1C1C19] p-2">
            <div className="grid grid-cols-1 divide-y divide-dashed divide-[#1C1C19]/50 border border-dashed border-[#1C1C19]/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="p-6 text-center sm:p-7">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#1C1C19]/70 uppercase">
                    {metric.label}
                  </p>
                  <p className="mt-2 font-canopee-like text-5xl sm:text-6xl">
                    {metric.value}
                  </p>
                </div>
              ))}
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
        <div className="mx-auto flex max-w-[1920px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-mono text-xs tracking-[0.18em] text-[#C4BCB3]/75 uppercase">
              NEXT PROJECT →
            </span>
            <p className="mt-2 font-canopee-like text-[clamp(3rem,8vw,7.5rem)] leading-[0.84]">
              {nextProject.title}
            </p>
          </div>
          <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#C4BCB3]/50 transition-transform duration-300 group-hover:translate-x-2">
            <ArrowRight className="h-7 w-7" />
          </span>
        </div>
      </Link>

      <Marquee />
    </article>
  );
}
