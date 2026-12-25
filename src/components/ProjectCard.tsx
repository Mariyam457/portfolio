"use client";

import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { EditorialArtwork } from "./EditorialArtwork";

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
}

export function ProjectCard({ project, compact = false }: ProjectCardProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="VIEW"
      className="group block h-full"
    >
      <article className="flex h-full flex-col">
        {/* Bare sharp-cornered 16:9 / 16:10 ink-framed plate with smooth scale(1.06) hover zoom */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#1C1C19] bg-[#B8AEA1]">
          <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
            <EditorialArtwork
              variant={project.artworkVariant}
              imageSrc={project.imagePath}
              caption={project.artworkCaption}
            />
          </div>
        </div>

        {/* Inline Canopee-matched serif title + tight brick-red NEW badge */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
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
        <p className="mt-1.5 line-clamp-3 font-editorial text-[1.06rem] leading-[1.28] text-[#1C1C19]/85 sm:text-[1.14rem]">
          {project.summary}
        </p>
      </article>
    </Link>
  );
}
