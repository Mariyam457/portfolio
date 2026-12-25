"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Marquee() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const items = [0, 1, 2, 3];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 24,
      repeat: -1,
      ease: "none",
    });
    tweenRef.current = tween;

    let idleReset: number | null = null;

    const onVelocity = (event: Event) => {
      const custom = event as CustomEvent<number>;
      const vel = custom.detail ?? 0;
      const boost = gsap.utils.clamp(0.4, 4.2, 1 + Math.abs(vel) * 0.18);
      const dir = vel < -0.5 ? -1 : 1;

      gsap.to(tween, {
        timeScale: boost * dir,
        duration: 0.25,
        ease: "power2.out",
        overwrite: true,
      });

      if (idleReset) window.clearTimeout(idleReset);
      idleReset = window.setTimeout(() => {
        gsap.to(tween, {
          timeScale: 1,
          duration: 0.85,
          ease: "power3.out",
          overwrite: true,
        });
      }, 160);
    };

    window.addEventListener("lenis-velocity", onVelocity);

    return () => {
      window.removeEventListener("lenis-velocity", onVelocity);
      if (idleReset) window.clearTimeout(idleReset);
      tween.kill();
      tweenRef.current = null;
    };
  }, []);

  return (
    <section
      aria-label="Contact invitation ticker"
      onMouseEnter={() => tweenRef.current?.pause()}
      onMouseLeave={() => tweenRef.current?.play()}
      className="marquee-wrapper overflow-hidden border-b border-[rgba(28,28,25,0.42)] bg-[#C4BCB3] py-5 sm:py-6"
    >
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {items.map((item) => (
          <div
            key={`track-a-${item}`}
            className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
          >
            <span className="font-serif text-[clamp(2.6rem,5.2vw,4.9rem)] leading-none tracking-[-0.02em] text-[#1C1C19]">
              {PORTFOLIO_DATA.marquee.prefixText}
            </span>
            <Link
              href="/about#contact"
              data-cursor="OPEN"
              className="inline-flex items-center bg-[#1C1C19] px-4 py-1.5 font-canopee-like text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.88] text-[#C4BCB3] transition-colors duration-200 hover:bg-[#B43B12]"
            >
              {PORTFOLIO_DATA.marquee.ctaLabel}
            </Link>
          </div>
        ))}
        {items.map((item) => (
          <div
            key={`track-b-${item}`}
            aria-hidden="true"
            className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
          >
            <span className="font-serif text-[clamp(2.6rem,5.2vw,4.9rem)] leading-none tracking-[-0.02em] text-[#1C1C19]">
              {PORTFOLIO_DATA.marquee.prefixText}
            </span>
            <Link
              href="/about#contact"
              tabIndex={-1}
              data-cursor="OPEN"
              className="inline-flex items-center bg-[#1C1C19] px-4 py-1.5 font-canopee-like text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.88] text-[#C4BCB3] transition-colors duration-200 hover:bg-[#B43B12]"
            >
              {PORTFOLIO_DATA.marquee.ctaLabel}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
