"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  consumeSkipNextRouteCurtain,
  isMainUnfoldRoute,
} from "@/lib/routeTransition";

export function RouteCurtain() {
  const pathname = usePathname();
  const isFirstRenderRef = useRef(true);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    if (consumeSkipNextRouteCurtain() || isMainUnfoldRoute(pathname)) {
      return;
    }

    const curtain = curtainRef.current;
    const labelEl = labelRef.current;
    if (!curtain || !labelEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const label =
      pathname === "/"
        ? PORTFOLIO_DATA.profile.mastheadTitle
        : pathname === "/work"
          ? "SELECTED WORK"
          : pathname === "/about"
            ? "ABOUT"
            : pathname.replace("/work/", "").replace(/-/g, " ").toUpperCase();

    labelEl.textContent = label;

    const tl = gsap.timeline();
    tl.set(curtain, {
      display: "flex",
      clipPath: "inset(0% 0% 0% 0%)",
    })
      .to(curtain, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.68,
        ease: "power4.inOut",
      })
      .set(curtain, { display: "none", clearProps: "clipPath" });

    return () => {
      tl.kill();
      gsap.set(curtain, { display: "none", clearProps: "clipPath" });
    };
  }, [pathname]);

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      style={{ display: "none" }}
      className="pointer-events-none fixed inset-0 z-[9980] flex-col items-center justify-center bg-[#1C1C19] px-6 text-[#C4BCB3] will-change-[clip-path]"
    >
      <span className="font-mono text-[10px] tracking-[0.22em] text-[#B43B12] uppercase">
        {PORTFOLIO_DATA.footer.editionNote}
      </span>
      <p
        ref={labelRef}
        className="mt-2 text-center font-canopee-like text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.9]"
      />
    </div>
  );
}
