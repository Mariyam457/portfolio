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
  "atelier-orbit": "/images/project-6.jpg",
  "editorial-portrait": "/images/project-5.jpg",
  "manifesto-plate": "/images/project-3.jpg",
  "collage-detail": "/images/project-1.jpg",
  "collage-specimen": "/images/project-4.jpg",
};

/**
 * Renders full-color designed website & app template showcase plates
 * cleanly framed inside the #C4BCB3 broadsheet layout.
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
        alt={caption || "Designed web and app template showcase"}
        loading="lazy"
        decoding="async"
        className="paper-photo-plate h-full w-full object-cover"
      />
      {/* Subtle inner paper frame shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(28,28,25,0.18)]"
      />
    </div>
  );
}
