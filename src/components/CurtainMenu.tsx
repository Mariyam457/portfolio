"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  isMainUnfoldRoute,
  markMenuClosingToHome,
  markSkipNextRouteCurtain,
} from "@/lib/routeTransition";

const emptySubscribe = () => () => {};

const NAV_ITEMS = [
  { label: "INDEX", href: "/" },
  { label: "WORK", href: "/work" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

interface CurtainMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CurtainMenu({ isOpen, onClose }: CurtainMenuProps) {
  const pathname = usePathname();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [localTime, setLocalTime] = useState<string>("--:--");
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            timeZone: PORTFOLIO_DATA.profile.timeZone,
          }).format(new Date())
        );
      } catch {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const links = overlay.querySelectorAll<HTMLElement>("[data-curtain-link]");
    const meta = overlay.querySelectorAll<HTMLElement>("[data-curtain-meta]");

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      gsap.set(overlay, { yPercent: -100, visibility: "hidden" });
      gsap.set(links, { yPercent: 115 });
      gsap.set(meta, { opacity: 0, y: 16 });
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    activeTlRef.current?.kill();

    if (prefersReducedMotion) {
      gsap.set(overlay, {
        visibility: isOpen ? "visible" : "hidden",
        yPercent: isOpen ? 0 : -100,
      });
      gsap.set(links, { yPercent: 0 });
      gsap.set(meta, { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline();
    activeTlRef.current = tl;

    if (isOpen) {
      tl.set(overlay, { visibility: "visible" })
        .set(links, { yPercent: 115 })
        .set(meta, { opacity: 0, y: 16 })
        .to(overlay, {
          yPercent: 0,
          duration: 1.05,
          ease: "power3.inOut",
        })
        .to(
          links,
          {
            yPercent: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: "power4.out",
          },
          "-=0.45"
        )
        .to(
          meta,
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: "power3.out",
          },
          "-=0.65"
        );
    } else {
      tl.to(meta, {
        opacity: 0,
        y: -10,
        duration: 0.28,
        ease: "power2.in",
      })
        .to(
          links,
          {
            yPercent: -115,
            duration: 0.55,
            stagger: 0.05,
            ease: "power3.inOut",
          },
          "<"
        )
        .to(
          overlay,
          {
            yPercent: -100,
            duration: 0.95,
            ease: "power3.inOut",
          },
          "-=0.32"
        )
        .set(overlay, { visibility: "hidden" });
    }

    return () => {
      tl.kill();
    };
  }, [isOpen]);

  const handleLinkClick = (href: string) => {
    setHoveredHref(null);
    if (href !== pathname) {
      markSkipNextRouteCurtain();
      if (isMainUnfoldRoute(href)) {
        markMenuClosingToHome();
      }
    }
    onClose();
  };

  if (!isClient) return null;

  return createPortal(
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal={isOpen}
      aria-hidden={!isOpen}
      aria-label="Site navigation"
      style={{ visibility: "hidden" }}
      className={`fixed inset-0 z-[9984] flex flex-col bg-[#1C1C19] px-[2.5%] pt-[76px] text-[#C4BCB3] ${
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-[1920px] flex-1 items-center justify-center"
      >
        <ul
          className="flex flex-col items-center gap-1"
          onMouseLeave={() => setHoveredHref(null)}
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const activeHover = isOpen ? hoveredHref : null;
            const isHovered = activeHover === item.href;
            const isDimmed = activeHover !== null && !isHovered;

            return (
              <li key={item.href} className="overflow-hidden px-6 pt-[0.06em] pb-[0.12em]">
                <div data-curtain-link className="will-change-transform">
                  <Link
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    data-cursor="OPEN"
                    className={`group relative inline-flex items-center justify-center transition-opacity duration-300 ease-out ${
                      isDimmed ? "opacity-30" : "opacity-100"
                    }`}
                  >
                    <span
                      className={`relative font-canopee-like text-[clamp(3.6rem,10.5vw,9.2rem)] leading-[0.9] transition-colors duration-300 ${
                        isHovered ? "text-[#B43B12]" : "text-[#C4BCB3]"
                      }`}
                    >
                      {item.label}
                      {/* Miranda-style horizontal strike line across active route & hover */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-[52%] right-[-4%] left-[-4%] h-[3px] origin-left bg-[#B43B12] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive || isHovered ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-3 border-t border-[#C4BCB3]/15 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div
          data-curtain-meta
          className="flex items-center gap-3 font-editorial text-lg text-[#C4BCB3]"
        >
          <span>{PORTFOLIO_DATA.profile.location}</span>
          <span className="text-[#C4BCB3]/70">—</span>
          <span className="tabular-nums">{localTime}</span>
        </div>

        <a
          data-curtain-meta
          href={`mailto:${PORTFOLIO_DATA.profile.email}`}
          className="font-editorial text-lg text-[#C4BCB3] underline decoration-[#C4BCB3]/55 underline-offset-4 transition-colors hover:text-[#E5DED4]"
        >
          {PORTFOLIO_DATA.profile.email}
        </a>

        <div data-curtain-meta className="flex flex-wrap items-center gap-2.5">
          {PORTFOLIO_DATA.socials.map((social, idx) => (
            <span key={social.label} className="inline-flex items-center gap-2.5">
              {idx > 0 && (
                <span aria-hidden="true" className="text-[10px] text-[#C4BCB3]/70">
                  •
                </span>
              )}
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="font-canopee-like text-[1.05rem] text-[#C4BCB3] transition-colors hover:text-[#E5DED4]"
              >
                {social.label}
              </a>
            </span>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}
