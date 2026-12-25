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
    <div className="bg-[#C4BCB3] text-[#1D1D1B]">
      {/* Masthead */}
      <section className="border-b border-[rgba(29,29,27,0.35)] px-5 pt-10 pb-8 sm:px-8 sm:pt-14 sm:pb-10 md:px-10">
        <div className="mx-auto max-w-[1800px]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(29,29,27,0.35)] pb-4">
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#C03F13] uppercase">
              ARCHIVE — COMPLETE EDITION
            </span>
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#1D1D1B]/70 uppercase">
              SHOWING {filteredProjects.length.toString().padStart(2, "0")} OF {totalCount}
            </span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(3.6rem,10.5vw,10.5rem)] leading-[0.84] tracking-[-0.04em] uppercase">
            SELECTED WORK ({totalCount})
          </h1>

          {/* Controls row: Category filters w/ layoutId + Grid/List Toggle */}
          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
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
                    className={`relative rounded-full border border-[#1D1D1B]/35 px-4 py-2 font-mono text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                      isActive ? "text-[#C4BCB3]" : "text-[#1D1D1B] hover:border-[#1D1D1B]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="work-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#1D1D1B]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center self-start rounded-full border border-[#1D1D1B] p-1">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.12em] uppercase transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#1D1D1B] text-[#C4BCB3]"
                    : "text-[#1D1D1B] hover:text-[#C03F13]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>GRID</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.12em] uppercase transition-colors ${
                  viewMode === "list"
                    ? "bg-[#1D1D1B] text-[#C4BCB3]"
                    : "text-[#1D1D1B] hover:text-[#C03F13]"
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>LEDGER</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Display */}
      <section className="relative border-b border-[rgba(29,29,27,0.35)] px-5 py-12 sm:px-8 md:px-10">
        <div className="mx-auto max-w-[1800px]">
          {viewMode === "grid" ? (
            <motion.div
              layout
              className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.div
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className="border-b border-[rgba(29,29,27,0.25)] pb-8"
                  >
                    <ProjectCard project={project} />
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-sm border border-[#1D1D1B]/30 px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[#1D1D1B]/80 uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div onMouseMove={handleRowMouseMove} className="relative">
              {/* Ledger column header */}
              <div className="hidden grid-cols-12 border-b border-[#1D1D1B] pb-3 font-mono text-[10px] font-bold tracking-[0.16em] text-[#1D1D1B]/65 uppercase md:grid">
                <span className="col-span-1">NO.</span>
                <span className="col-span-4">PROJECT</span>
                <span className="col-span-2">CATEGORY</span>
                <span className="col-span-3">STACK</span>
                <span className="col-span-1">YEAR</span>
                <span className="col-span-1 text-right">CASE</span>
              </div>

              <div className="divide-y divide-[rgba(29,29,27,0.35)]">
                {filteredProjects.map((project, idx) => (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    data-cursor="VIEW"
                    onMouseEnter={() => setHoveredProject(project)}
                    onMouseLeave={() => setHoveredProject(null)}
                    className="group grid grid-cols-1 items-center gap-3 py-6 transition-colors duration-200 hover:bg-[#CDC6BE]/70 md:grid-cols-12 md:px-3"
                  >
                    <span className="font-mono text-xs text-[#1D1D1B]/60 md:col-span-1">
                      {(idx + 1).toString().padStart(2, "0")}
                    </span>

                    <div className="flex items-center gap-3 md:col-span-4">
                      <span className="font-display text-3xl tracking-[-0.02em] uppercase transition-colors group-hover:text-[#C03F13] sm:text-4xl">
                        {project.title}
                      </span>
                      {project.isNew && (
                        <span className="rounded-sm bg-[#C03F13] px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.12em] text-[#C4BCB3] uppercase">
                          NEW
                        </span>
                      )}
                    </div>

                    <span className="font-mono text-xs font-bold tracking-[0.12em] text-[#1D1D1B]/80 uppercase md:col-span-2">
                      {project.category}
                    </span>

                    <div className="flex flex-wrap gap-1.5 md:col-span-3">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-sm border border-[#1D1D1B]/30 px-2 py-0.5 font-mono text-[10px] uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <span className="font-mono text-xs tracking-[0.12em] md:col-span-1">
                      {project.year}
                    </span>

                    <span className="flex items-center justify-end gap-1 font-mono text-xs font-bold tracking-[0.12em] uppercase group-hover:text-[#C03F13] md:col-span-1">
                      <span>OPEN</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                ))}
              </div>

              {/* Floating Cursor-Following Preview Card in List Mode (Desktop) */}
              <AnimatePresence>
                {hoveredProject && (
                  <motion.div
                    aria-hidden="true"
                    style={{ x: smoothX, y: smoothY }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.18 }}
                    className="pointer-events-none fixed top-0 left-0 z-30 hidden w-[300px] overflow-hidden border-2 border-[#1D1D1B] bg-[#C4BCB3] p-2.5 shadow-[8px_10px_0px_#1D1D1B] lg:block"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden border border-[#1D1D1B]">
                      <EditorialArtwork
                        variant={hoveredProject.artworkVariant}
                        caption={hoveredProject.artworkCaption}
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase">
                      <span className="font-bold">{hoveredProject.client}</span>
                      <span className="text-[#C03F13]">{hoveredProject.year}</span>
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
