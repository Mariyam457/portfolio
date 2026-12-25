"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SESSION_KEY = "paper-portfolio-unfold-seen-v2";

interface PaperUnfoldProps {
  children: React.ReactNode;
}

export function PaperUnfold({ children }: PaperUnfoldProps) {
  const pathname = usePathname();
  const sheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sheetRef.current;
    if (!el || pathname !== "/") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const runUnfold = () => {
      document.body.style.overflow = "hidden";
      window.scrollTo({ top: 0, behavior: "auto" });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(el, { clearProps: "transform,boxShadow,borderRadius" });
          document.body.style.overflow = "";
          ScrollTrigger.refresh();
        },
      });

      tl.set(el, {
        y: "95vh",
        scale: 0.48,
        rotate: 0,
        borderRadius: "8px",
        boxShadow: "0 40px 120px rgba(0, 0, 0, 0.65)",
        transformOrigin: "50% 35vh",
      })
        .to(el, {
          y: "0vh",
          scale: 0.48,
          duration: 0.8,
          ease: "power3.out",
        })
        .to(el, {
          rotate: 360,
          scale: 1,
          borderRadius: "0px",
          duration: 1.05,
          ease: "power4.inOut",
        });

      return tl;
    };

    let activeTimeline: gsap.core.Timeline | null = null;

    if (!sessionStorage.getItem(SESSION_KEY)) {
      sessionStorage.setItem(SESSION_KEY, "1");
      activeTimeline = runUnfold();
    }

    const handleReplay = () => {
      activeTimeline?.kill();
      activeTimeline = runUnfold();
    };

    window.addEventListener("replay-paper-preloader", handleReplay);

    return () => {
      window.removeEventListener("replay-paper-preloader", handleReplay);
      activeTimeline?.kill();
      gsap.set(el, { clearProps: "transform,boxShadow,borderRadius" });
      document.body.style.overflow = "";
    };
  }, [pathname]);

  return (
    <div
      ref={sheetRef}
      className="relative min-h-screen w-full bg-[#C4BCB3] will-change-transform"
    >
      {children}
    </div>
  );
}
