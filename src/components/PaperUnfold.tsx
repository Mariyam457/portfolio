"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  consumeMenuClosingDelay,
  isMainUnfoldRoute,
} from "@/lib/routeTransition";

gsap.registerPlugin(ScrollTrigger);

interface PaperUnfoldProps {
  children: React.ReactNode;
}

export function PaperUnfold({ children }: PaperUnfoldProps) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sheetRef.current;
    const wrapper = wrapperRef.current;
    if (!el || !wrapper) return;

    const clearTransformProps = () => {
      gsap.set(el, {
        clearProps: "transform,boxShadow,borderRadius,willChange,transformStyle",
      });
      wrapper.style.perspective = "";
    };

    if (!isMainUnfoldRoute(pathname)) {
      clearTransformProps();
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      clearTransformProps();
      window.dispatchEvent(new Event("paper-unfold-complete"));
      return;
    }

    const runUnfold = (startDelay = 0) => {
      document.body.style.overflow = "hidden";
      window.scrollTo({ top: 0, behavior: "auto" });

      const tl = gsap.timeline({
        delay: startDelay,
        onComplete: () => {
          clearTransformProps();
          document.body.style.overflow = "";
          ScrollTrigger.refresh();
          window.dispatchEvent(new Event("paper-unfold-complete"));
        },
      });

      // Signature broadsheet unfold: rises from below at 0.42 scale, then spins 360deg
      // while scaling up to fill the screen. Runs on every load/navigation on /, /work, and /about.
      tl.set(el, {
        y: "100vh",
        scale: 0.42,
        rotate: 0,
        borderRadius: "6px",
        boxShadow: "0 40px 120px rgba(0, 0, 0, 0.6)",
        transformOrigin: "50% 50vh",
        willChange: "transform",
      })
        .to(el, {
          y: "0vh",
          duration: 0.85,
          ease: "power3.out",
        })
        .to(el, {
          rotate: 360,
          scale: 1,
          borderRadius: "0px",
          boxShadow: "0 0px 0px rgba(0, 0, 0, 0)",
          duration: 1.2,
          ease: "power4.inOut",
        });

      return tl;
    };

    let activeTimeline: gsap.core.Timeline | null = runUnfold(
      consumeMenuClosingDelay()
    );

    const handleReplay = () => {
      activeTimeline?.kill();
      activeTimeline = runUnfold();
    };

    window.addEventListener("replay-paper-preloader", handleReplay);

    return () => {
      window.removeEventListener("replay-paper-preloader", handleReplay);
      activeTimeline?.kill();
      clearTransformProps();
      document.body.style.overflow = "";
    };
  }, [pathname]);

  return (
    <div ref={wrapperRef} className="w-full overflow-x-clip">
      <div
        ref={sheetRef}
        id="paper-page-shell"
        className="relative min-h-screen w-full bg-[#C4BCB3]"
      >
        {children}
      </div>
    </div>
  );
}
