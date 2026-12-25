"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, type Project } from "@/data/portfolio";
import { EditorialArtwork } from "@/components/EditorialArtwork";
import { Marquee } from "@/components/Marquee";
import { ProjectCard } from "@/components/ProjectCard";

gsap.registerPlugin(ScrollTrigger);

export default function WorkPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);
  const [hovered, setHovered] = useState<Project | null>(null);

  const { projects } = PORTFOLIO_DATA;
  const total = projects.length.toString().padStart(2, "0");

  useEffect(() => {
    const root = rootRef.current;
    const preview = previewRef.current;
    if (!root) return;

    if (preview) {
      xTo.current = gsap.quickTo(preview, "x", { duration: 0.55, ease: "power3.out" });
      yTo.current = gsap.quickTo(preview, "y", { duration: 0.55, ease: "power3.out" });
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-work-mask]",
        { yPercent: 110 },
        { yPercent: 0, duration: 1, stagger: 0.08, ease: "power4.out", delay: 0.1 }
      );

      gsap.fromTo(
        "[data-work-row]",
        { yPercent: 40, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.06,
          ease: "power3.out",
          delay: 0.35,
        }
      );

      gsap.utils.toArray<HTMLElement>("[data-plate-reveal]").forEach((el) => {
        const img = el.querySelector("img");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
        tl.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            ease: "power4.out",
            clearProps: "clipPath",
          }
        );
        if (img) {
          tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.2, ease: "power3.out" }, 0);
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const handleListMove = (e: React.MouseEvent<HTMLDivElement>) => {
    xTo.current?.(e.clientX + 28);
    yTo.current?.(e.clientY - 110);
  };

  return (
    <div ref={rootRef} className="bg-[#C4BCB3] text-[#1C1C19]">
      {/* Masthead */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] pt-8 pb-6 sm:pt-10">
        <div className="mx-auto max-w-[1920px]">
          <div className="flex items-center justify-between border-b border-[rgba(28,28,25,0.42)] pb-3 font-editorial text-lg">
            <span>A selection of the latest work</span>
            <span>({total}) Projects</span>
          </div>

          <div className="mt-5 overflow-hidden bg-[#1C1C19] px-4 py-3 text-center text-[#C4BCB3] sm:py-4">
            <div className="overflow-hidden">
              <h1
                data-work-mask
                className="font-canopee-like text-[clamp(4rem,15vw,15rem)] leading-[0.82] tracking-[-0.035em] whitespace-nowrap"
              >
                ALL WORK!
              </h1>
            </div>
          </div>

          <p className="mt-4 text-center font-editorial text-[15px] text-[#1C1C19]/80">
            <strong className="font-bold uppercase tracking-[0.04em]">TIP!</strong>{" "}
            Hover a title to preview, click to read the full story
          </p>
        </div>
      </section>

      {/* Editorial index list with cursor-following preview plate */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-8 sm:py-10">
        <div
          className="relative mx-auto max-w-[1920px]"
          onMouseMove={handleListMove}
          onMouseLeave={() => setHovered(null)}
        >
          <div className="hidden grid-cols-12 border-b border-[#1C1C19] pb-2 font-editorial text-[15px] italic text-[#1C1C19]/70 md:grid">
            <span className="col-span-1">No.</span>
            <span className="col-span-6">Project</span>
            <span className="col-span-3">Client</span>
            <span className="col-span-2 text-right">Year</span>
          </div>

          <ul>
            {projects.map((project, idx) => {
              const isDimmed = hovered !== null && hovered.slug !== project.slug;
              return (
                <li
                  key={project.slug}
                  className="overflow-hidden border-b border-[rgba(28,28,25,0.38)]"
                >
                  <div data-work-row>
                    <Link
                      href={`/work/${project.slug}`}
                      data-cursor="VIEW"
                      onMouseEnter={() => setHovered(project)}
                      className={`group grid grid-cols-12 items-baseline gap-2 py-4 transition-opacity duration-300 sm:py-5 ${
                        isDimmed ? "opacity-35" : "opacity-100"
                      }`}
                    >
                      <span className="col-span-2 font-editorial text-lg text-[#1C1C19]/60 md:col-span-1">
                        {(idx + 1).toString().padStart(2, "0")}
                      </span>
                      <span className="col-span-10 flex items-center gap-3 md:col-span-6">
                        <span className="font-canopee-like text-[clamp(2.2rem,5.2vw,5.4rem)] leading-[0.9] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
                          {project.title}
                        </span>
                        {project.isNew && (
                          <span className="rounded-[2px] bg-[#B43B12] px-1.5 py-[3px] font-mono text-[9px] font-bold leading-none tracking-[0.08em] text-[#C4BCB3]">
                            NEW
                          </span>
                        )}
                      </span>
                      <span className="col-span-8 col-start-3 font-editorial text-lg italic md:col-span-3 md:col-start-auto">
                        {project.client}
                      </span>
                      <span className="col-span-2 text-right font-editorial text-lg">
                        {project.year}
                      </span>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Floating preview */}
          <div
            ref={previewRef}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-30 hidden w-[320px] lg:block"
          >
            <div
              className={`aspect-[16/10] w-full overflow-hidden border border-[#1C1C19] bg-[#B8AEA1] shadow-[0_18px_40px_rgba(28,28,25,0.28)] transition-[opacity,transform] duration-300 ease-out ${
                hovered ? "scale-100 opacity-100" : "scale-90 opacity-0"
              }`}
            >
              {hovered && (
                <EditorialArtwork
                  variant={hovered.artworkVariant}
                  imageSrc={hovered.imagePath}
                  caption={hovered.artworkCaption}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Broadsheet plates grid — 3 columns separated by hairline rules */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-8 sm:py-10">
        <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <div
              key={project.slug}
              className={`md:px-6 ${
                idx % 3 !== 0 ? "lg:border-l lg:border-[rgba(28,28,25,0.42)]" : "lg:pl-0"
              } ${idx % 3 === 2 ? "lg:pr-0" : ""}`}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </section>

      <Marquee />
    </div>
  );
}
