"use client";

import type { ArtworkVariant } from "@/data/portfolio";

interface EditorialArtworkProps {
  variant: ArtworkVariant;
  imageSrc?: string;
  className?: string;
  caption?: string;
  inverted?: boolean;
}

const DEFAULT_VARIANT_IMAGES: Record<ArtworkVariant, string> = {
  "neural-lattice": "/images/project-1.jpg",
  "monolith-grid": "/images/project-2.jpg",
  "kinetic-prism": "/images/project-3.jpg",
  "chronicle-index": "/images/project-4.jpg",
  spectrograph: "/images/project-5.jpg",
  "atelier-orbit": "/images/brutalist-courtyard.jpg",
  "editorial-portrait": "/images/portrait-tall.jpg",
  "manifesto-plate": "/images/hero-studio.jpg",
  "collage-detail": "/images/project-1.jpg",
  "collage-specimen": "/images/project-4.jpg",
};

/**
 * Renders local archival sepia/monochrome editorial photography plates
 * fused onto #C4BCB3 newsprint stock with subtle ink-vignette & warm paper glaze.
 */
export function EditorialArtwork({
  variant,
  imageSrc,
  className = "",
  caption,
}: EditorialArtworkProps) {
  const resolvedSrc = imageSrc || DEFAULT_VARIANT_IMAGES[variant];

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#B5ABA0] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={resolvedSrc}
        alt={caption || "Editorial broadsheet plate"}
        loading="lazy"
        decoding="async"
        className="paper-photo-plate h-full w-full object-cover"
      />
      {/* Warm newsprint ink glaze so photographs blend organically into #C4BCB3 paper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#C4BCB3]/14 mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_rgba(28,28,25,0.28)]"
      />
    </div>
  );
}
