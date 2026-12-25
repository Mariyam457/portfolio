"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
        {/* 16:10 Artwork frame with smooth scale(1.06) hover zoom */}
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#1D1D1B] bg-[#CDC6BE]">
          <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
            <EditorialArtwork
              variant={project.artworkVariant}
              caption={project.artworkCaption}
            />
          </div>
          <div className="pointer-events-none absolute right-2.5 bottom-2.5 flex items-center gap-1.5 rounded-full border border-[#1D1D1B]/40 bg-[#C4BCB3]/90 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#1D1D1B] uppercase opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
            <span>CASE</span>
            <ArrowUpRight className="h-3 w-3" />
          </div>
        </div>

        {/* Title row + #C03F13 "NEW" badge */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <h3
              className={`font-display tracking-[-0.02em] text-[#1D1D1B] uppercase transition-colors duration-200 group-hover:text-[#C03F13] ${
                compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-[1.75rem]"
              }`}
            >
              {project.shortTitle}
            </h3>
            {project.isNew && (
              <span className="inline-flex items-center rounded-sm bg-[#C03F13] px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.12em] text-[#C4BCB3] uppercase">
                NEW
              </span>
            )}
          </div>
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#1D1D1B]/65 uppercase">
            {project.year}
          </span>
        </div>

        {/* 2-line editorial serif summary */}
        <p className="mt-2 line-clamp-2 font-editorial text-lg leading-[1.35] text-[#1D1D1B]/85 sm:text-[1.18rem]">
          {project.summary}
        </p>
      </article>
    </Link>
  );
}
