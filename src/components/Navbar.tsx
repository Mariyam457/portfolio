"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  markMenuClosingToHome,
  markSkipNextRouteCurtain,
} from "@/lib/routeTransition";
import { CurtainMenu } from "./CurtainMenu";

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [isHoveringToggle, setIsHoveringToggle] = useState(false);
  const menuOpen = openForPath === pathname;

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setOpenForPath(null);

  return (
    <>
      {/*
        The header becomes transparent while the menu is open so the dark curtain
        (which slides down underneath it) reads as one continuous sheet — no seam.
        Colour swaps are delayed to land exactly when the curtain passes the header.
      */}
      <header
        style={{ transitionDelay: menuOpen ? "0.26s" : "0.78s" }}
        className={`fixed top-0 right-0 left-0 z-50 h-[76px] border-b transition-[background-color,color,border-color] duration-300 ease-out ${
          menuOpen
            ? "border-[#C4BCB3]/15 bg-transparent text-[#C4BCB3]"
            : "border-[rgba(28,28,25,0.38)] bg-[#C4BCB3] text-[#1C1C19]"
        }`}
      >
        <div className="mx-auto grid h-full max-w-[1920px] grid-cols-3 items-center px-[2.5%]">
          <div className="flex items-center">
            <span className="font-editorial text-[14px] font-medium tracking-[0.01em] sm:text-[16px]">
              {PORTFOLIO_DATA.profile.location}
            </span>
          </div>

          <div className="flex justify-center">
            <Link
              href="/"
              onClick={() => {
                if (menuOpen) {
                  markSkipNextRouteCurtain();
                  if (pathname !== "/") markMenuClosingToHome();
                }
                closeMenu();
              }}
              data-cursor="HOME"
              className="inline-flex items-center whitespace-nowrap transition-opacity duration-200 hover:opacity-70"
            >
              <span
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                className="text-[17px] font-bold tracking-[-0.025em] sm:text-[21px]"
              >
                {PORTFOLIO_DATA.profile.wordmark}
              </span>
            </Link>
          </div>

          <div className="flex items-center justify-end">
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              onMouseEnter={() => setIsHoveringToggle(true)}
              onMouseLeave={() => setIsHoveringToggle(false)}
              data-cursor={menuOpen ? "CLOSE" : "MENU"}
              className="relative flex h-10 w-10 items-center justify-end focus:outline-none"
            >
              <div className="relative flex h-4 w-7 items-center justify-center">
                <motion.span
                  animate={{
                    rotate: menuOpen ? 45 : 0,
                    y: menuOpen ? 0 : -3.5,
                    scaleX: !menuOpen && isHoveringToggle ? 0.7 : 1,
                  }}
                  style={{ originX: 1 }}
                  transition={{ duration: 0.4, ease: [0.785, 0.135, 0.15, 0.86] }}
                  className="absolute right-0 h-[1.5px] w-7 bg-current"
                />
                <motion.span
                  animate={{
                    rotate: menuOpen ? -45 : 0,
                    y: menuOpen ? 0 : 3.5,
                  }}
                  transition={{ duration: 0.4, ease: [0.785, 0.135, 0.15, 0.86] }}
                  className="absolute right-0 h-[1.5px] w-7 bg-current"
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      <CurtainMenu isOpen={menuOpen} onClose={closeMenu} />
    </>
  );
}
