"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { PORTFOLIO_DATA, type Project, type ProjectCategory } from "@/data/portfolio";
import { EditorialArtwork } from "@/components/EditorialArtwork";
import { Marquee } from "@/components/Marquee";
import { ProjectCard } from "@/components/ProjectCard";

const CATEGORIES: Array<"ALL" | ProjectCategory> = [
  "ALL",
  "AI & ML",
  "FULL-STACK",
  "3D & MOTION",
];

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState<"ALL" | ProjectCategory>("ALL");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);

  const previewX = useMotionValue(0);
  const previewY = useMotionValue(0);
  const smoothX = useSpring(previewX, { stiffness: 260, damping: 28 });
  const smoothY = useSpring(previewY, { stiffness: 260, damping: 28 });

  const filteredProjects =
    selectedCategory === "ALL"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === selectedCategory);

  const totalCount = PORTFOLIO_DATA.projects.length.toString().padStart(2, "0");

  const handleRowMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    previewX.set(event.clientX + 26);
    previewY.set(event.clientY - 95);
  };

  return (
    <div className="bg-[#C4BCB3] text-[#1C1C19]">
      {/* Broadsheet Archive Masthead */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] pt-8 pb-7 sm:pt-10">
        <div className="mx-auto max-w-[1920px]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(28,28,25,0.42)] pb-3 font-editorial text-lg">
            <span>Complete Index — Archival Edition</span>
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#1C1C19]/70 uppercase">
              {filteredProjects.length.toString().padStart(2, "0")} / {totalCount} ENTRIES
            </span>
          </div>

          <div className="mt-5 overflow-hidden bg-[#1C1C19] px-4 py-3 text-center text-[#C4BCB3] sm:py-4">
            <h1 className="font-canopee-like text-[clamp(3.6rem,11vw,11rem)] leading-[0.84] tracking-[-0.04em]">
              SELECTED WORK ({totalCount})
            </h1>
          </div>

          {/* Sharp editorial controls: inverted ink tabs w/ layoutId + view toggle */}
          <div className="mt-6 flex flex-col gap-4 border-t border-[rgba(28,28,25,0.3)] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative border border-[#1C1C19] px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.12em] uppercase transition-colors ${
                      isActive ? "text-[#C4BCB3]" : "text-[#1C1C19] hover:bg-[#1C1C19]/10"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="work-filter-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 bg-[#1C1C19]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center self-start border border-[#1C1C19]">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.12em] uppercase transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#1C1C19] text-[#C4BCB3]"
                    : "text-[#1C1C19] hover:text-[#B43B12]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>GRID</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`inline-flex items-center gap-1.5 border-l border-[#1C1C19] px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.12em] uppercase transition-colors ${
                  viewMode === "list"
                    ? "bg-[#1C1C19] text-[#C4BCB3]"
                    : "text-[#1C1C19] hover:text-[#B43B12]"
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>LEDGER</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid / Ledger */}
      <section className="relative border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-10 sm:py-12">
        <div className="mx-auto max-w-[1920px]">
          {viewMode === "grid" ? (
            <motion.div
              layout
              className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.div
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.32, delay: idx * 0.04 }}
                    className="border-b border-dashed border-[rgba(28,28,25,0.4)] pb-7"
                  >
                    <ProjectCard project={project} />
                    <div className="mt-3 flex flex-wrap gap-2 font-mono text-[10px] tracking-[0.1em] text-[#1C1C19]/70 uppercase">
                      {project.techStack.slice(0, 3).map((tag, i) => (
                        <span key={tag} className="inline-flex items-center gap-2">
                          {i > 0 && <span aria-hidden="true">·</span>}
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div onMouseMove={handleRowMouseMove} className="relative">
              <div className="hidden grid-cols-12 border-b-2 border-[#1C1C19] pb-2.5 font-mono text-[10px] font-bold tracking-[0.16em] text-[#1C1C19]/70 uppercase md:grid">
                <span className="col-span-1">NO.</span>
                <span className="col-span-4">PROJECT</span>
                <span className="col-span-2">CATEGORY</span>
                <span className="col-span-3">STACK</span>
                <span className="col-span-1">YEAR</span>
                <span className="col-span-1 text-right">OPEN</span>
              </div>

              <div className="divide-y divide-[rgba(28,28,25,0.38)]">
                {filteredProjects.map((project, idx) => (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    data-cursor="VIEW"
                    onMouseEnter={() => setHoveredProject(project)}
                    onMouseLeave={() => setHoveredProject(null)}
                    className="group grid grid-cols-1 items-center gap-3 py-5 transition-colors duration-200 hover:bg-[#1C1C19]/[0.05] md:grid-cols-12 md:px-2"
                  >
                    <span className="font-mono text-xs text-[#1C1C19]/60 md:col-span-1">
                      {(idx + 1).toString().padStart(2, "0")}
                    </span>

                    <div className="flex items-center gap-2.5 md:col-span-4">
                      <span className="font-canopee-like text-3xl leading-none transition-colors group-hover:text-[#B43B12] sm:text-4xl">
                        {project.title}
                      </span>
                      {project.isNew && (
                        <span className="rounded-[2px] bg-[#B43B12] px-1.5 py-[2px] font-mono text-[9px] font-bold text-[#C4BCB3] uppercase">
                          NEW
                        </span>
                      )}
                    </div>

                    <span className="font-mono text-xs font-bold tracking-[0.1em] uppercase md:col-span-2">
                      {project.category}
                    </span>

                    <div className="flex flex-wrap gap-1.5 font-editorial text-base text-[#1C1C19]/80 md:col-span-3">
                      {project.techStack.slice(0, 3).join(" · ")}
                    </div>

                    <span className="font-mono text-xs md:col-span-1">{project.year}</span>

                    <span className="flex items-center justify-end gap-1 font-mono text-xs font-bold tracking-[0.1em] uppercase group-hover:text-[#B43B12] md:col-span-1">
                      <span>CASE</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                ))}
              </div>

              {/* Soft paper floating preview card in Ledger mode */}
              <AnimatePresence>
                {hoveredProject && (
                  <motion.div
                    aria-hidden="true"
                    style={{ x: smoothX, y: smoothY }}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.16 }}
                    className="paper-deck-shadow pointer-events-none fixed top-0 left-0 z-30 hidden w-[300px] border-2 border-[#1C1C19] bg-[#C4BCB3] p-2 lg:block"
                  >
                    <div className="border border-dashed border-[#1C1C19]/60 p-1.5">
                      <div className="aspect-[16/10] w-full overflow-hidden border border-[#1C1C19]">
                        <EditorialArtwork
                          variant={hoveredProject.artworkVariant}
                          imageSrc={hoveredProject.imagePath}
                          caption={hoveredProject.artworkCaption}
                        />
                      </div>
                      <div className="mt-1.5 flex items-center justify-between font-editorial text-sm">
                        <span className="font-semibold">{hoveredProject.client}</span>
                        <span className="font-mono text-[10px] text-[#B43B12]">
                          {hoveredProject.year}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      <Marquee />
    </div>
  );
}
