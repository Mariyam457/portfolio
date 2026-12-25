"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    const handleLenisScroll = ({ velocity }: { velocity: number }) => {
      ScrollTrigger.update();
      window.dispatchEvent(
        new CustomEvent<number>("lenis-velocity", { detail: velocity })
      );

      const clampedSkew = gsap.utils.clamp(-2.8, 2.8, velocity * 0.14);
      const skewTargets = document.querySelectorAll<HTMLElement>("[data-velocity-skew]");
      if (skewTargets.length > 0) {
        gsap.to(skewTargets, {
          skewY: clampedSkew,
          duration: 0.35,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    };

    lenis.on("scroll", handleLenisScroll);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.off("scroll", handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        setTimeout(() => {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target as HTMLElement, { offset: -76 });
          } else {
            target.scrollIntoView({ behavior: "smooth" });
          }
        }, 80);
        return;
      }
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
