"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const SESSION_KEY = "paper-portfolio-preloader-seen";

export function Preloader() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const rafId = window.requestAnimationFrame(() => {
      if (!sessionStorage.getItem(SESSION_KEY)) {
        setActive(true);
      }
    });

    const handleReplay = () => {
      sessionStorage.removeItem(SESSION_KEY);
      setActive(true);
    };

    window.addEventListener("replay-paper-preloader", handleReplay);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("replay-paper-preloader", handleReplay);
    };
  }, [pathname]);

  useEffect(() => {
    if (!active) return;
    const overlay = overlayRef.current;
    const sheet = sheetRef.current;
    const text = textRef.current;
    if (!overlay || !sheet || !text) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem(SESSION_KEY, "1");
          setActive(false);
        },
      });

      tl.set(overlay, { opacity: 1 })
        .set(sheet, {
          scale: 0.22,
          rotate: -8,
          yPercent: 18,
          opacity: 0.92,
          transformOrigin: "50% 50%",
        })
        .set(text, { opacity: 0, y: 14 })
        .to(text, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" })
        .to(
          sheet,
          {
            scale: 1.04,
            rotate: 0,
            yPercent: 0,
            duration: 0.9,
            ease: "power4.inOut",
          },
          "+=0.12"
        )
        .to(
          text,
          {
            opacity: 0,
            y: -12,
            duration: 0.25,
            ease: "power2.in",
          },
          "<0.2"
        )
        .to(overlay, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
        });
    }, overlayRef);

    return () => ctx.revert();
  }, [active]);

  if (!active || pathname !== "/") return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9998] flex items-center justify-center overflow-hidden bg-[#1D1D1B]"
    >
      <div
        ref={sheetRef}
        className="relative flex h-screen w-screen flex-col items-center justify-center border border-[#1D1D1B]/30 bg-[#C4BCB3] text-[#1D1D1B] shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
      >
        <div className="pointer-events-none absolute inset-6 border border-[#1D1D1B]/25" />
        <div ref={textRef} className="flex flex-col items-center gap-3 px-6 text-center">
          <span className="rounded-sm bg-[#C03F13] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.2em] text-[#C4BCB3] uppercase">
            {PORTFOLIO_DATA.footer.editionNote}
          </span>
          <p className="font-display text-5xl tracking-[-0.04em] uppercase sm:text-7xl">
            {PORTFOLIO_DATA.profile.mastheadTitle}
          </p>
          <p className="font-serif text-lg italic text-[#1D1D1B]/75">
            {PORTFOLIO_DATA.profile.headline}
          </p>
        </div>
      </div>
    </div>
  );
}
