"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import type { Project } from "@/data/portfolio";
import { EditorialArtwork } from "./EditorialArtwork";

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
  firstFold?: boolean;
}

export function ProjectCard({
  project,
  compact = false,
  firstFold = false,
}: ProjectCardProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const rotateXTo = useRef<gsap.QuickToFunc | null>(null);
  const rotateYTo = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReducedMotion || !finePointer) return;

    rotateXTo.current = gsap.quickTo(frame, "rotateX", {
      duration: 0.45,
      ease: "power3.out",
    });
    rotateYTo.current = gsap.quickTo(frame, "rotateY", {
      duration: 0.45,
      ease: "power3.out",
    });
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame || !rotateXTo.current || !rotateYTo.current) return;
    const rect = frame.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotateXTo.current(-ny * 8);
    rotateYTo.current(nx * 10);
  };

  const handlePointerLeave = () => {
    rotateXTo.current?.(0);
    rotateYTo.current?.(0);
  };

  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="VIEW"
      className="group block h-full"
    >
      <article className="flex h-full flex-col">
        {/* Bare sharp-cornered 16:9 ink-framed plate with 3D perspective tilt + scale(1.06) hover zoom */}
        <div
          style={{ perspective: "900px" }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div
            ref={frameRef}
            {...(firstFold ? {} : { "data-plate-reveal": true })}
            style={{ transformStyle: "preserve-3d" }}
            className="relative aspect-[16/9] w-full overflow-hidden border border-[#1C1C19] bg-[#B8AEA1] will-change-transform"
          >
            <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
              <EditorialArtwork
                variant={project.artworkVariant}
                imageSrc={project.imagePath}
                caption={project.artworkCaption}
              />
            </div>
          </div>
        </div>

        {/* Plate caption tag */}
        <p className="mt-2.5 truncate font-mono text-[10px] font-medium tracking-[0.12em] text-[#2E2C27] uppercase">
          {project.artworkCaption}
        </p>

        {/* Inline Canopee-matched serif title + tight brick-red NEW badge */}
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <h3
            className={`font-canopee-like leading-none text-[#1C1C19] transition-colors duration-200 group-hover:text-[#B43B12] ${
              compact ? "text-[1.35rem] sm:text-[1.5rem]" : "text-[1.45rem] sm:text-[1.65rem]"
            }`}
          >
            {project.shortTitle}
          </h3>
          {project.isNew && (
            <span className="inline-flex items-center rounded-[2px] bg-[#B43B12] px-1.5 py-[3px] font-mono text-[9px] font-bold leading-none tracking-[0.08em] text-[#C4BCB3] uppercase">
              NEW
            </span>
          )}
        </div>

        {/* Compact 2-3 line editorial serif summary */}
        <p className="mt-1.5 line-clamp-3 font-editorial text-[1.06rem] leading-[1.28] text-[#262520] sm:text-[1.14rem]">
          {project.summary}
        </p>
      </article>
    </Link>
  );
}
