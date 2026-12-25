"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { CurtainMenu } from "./CurtainMenu";

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 h-[84px] border-b transition-colors duration-300 ${
          menuOpen
            ? "border-[#C4BCB3]/20 bg-[#1D1D1B] text-[#C4BCB3]"
            : "border-[rgba(29,29,27,0.35)] bg-[#C4BCB3]/95 text-[#1D1D1B] backdrop-blur-[2px]"
        }`}
      >
        <div className="mx-auto grid h-full max-w-[1800px] grid-cols-3 items-center px-5 sm:px-8 md:px-10">
          {/* Left: City, Country */}
          <div className="flex items-center gap-2.5">
            <span
              className={`hidden h-1.5 w-1.5 rounded-full sm:inline-block ${
                menuOpen ? "bg-[#C03F13]" : "bg-[#1D1D1B]"
              }`}
            />
            <span className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase sm:text-xs">
              {PORTFOLIO_DATA.profile.location}
            </span>
          </div>

          {/* Center: Editorial Signature Wordmark */}
          <div className="flex justify-center">
            <Link
              href="/"
              onClick={() => setOpenForPath(null)}
              data-cursor="HOME"
              className="group inline-flex flex-col items-center leading-none"
            >
              <span className="font-serif text-2xl italic tracking-[-0.02em] transition-opacity duration-200 group-hover:opacity-75 sm:text-3xl">
                {PORTFOLIO_DATA.profile.wordmark}
              </span>
              <span className="mt-0.5 font-mono text-[8px] tracking-[0.26em] uppercase opacity-65">
                PAPER FOLIO
              </span>
            </Link>
          </div>

          {/* Right: Quick links + Animated Two-Line Hamburger -> X Button */}
          <div className="flex items-center justify-end gap-4">
            <nav aria-label="Quick links" className="hidden items-center gap-5 lg:flex">
              <Link
                href="/work"
                className={`font-mono text-[11px] tracking-[0.14em] uppercase transition-colors hover:text-[#C03F13] ${
                  pathname.startsWith("/work") ? "text-[#C03F13] underline underline-offset-4" : ""
                }`}
              >
                WORK
              </Link>
              <Link
                href="/about"
                className={`font-mono text-[11px] tracking-[0.14em] uppercase transition-colors hover:text-[#C03F13] ${
                  pathname === "/about" ? "text-[#C03F13] underline underline-offset-4" : ""
                }`}
              >
                ABOUT
              </Link>
            </nav>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
              data-cursor={menuOpen ? "CLOSE" : "MENU"}
              className="group flex h-10 w-10 items-center justify-center rounded-full border border-current/25 transition-colors hover:border-[#C03F13]"
            >
              <div className="relative flex h-3.5 w-5 flex-col items-center justify-center">
                <motion.span
                  animate={{
                    rotate: menuOpen ? 45 : 0,
                    y: menuOpen ? 0 : -4,
                  }}
                  transition={{ duration: 0.28, ease: [0.785, 0.135, 0.15, 0.86] }}
                  className="absolute h-[1.75px] w-5 bg-current"
                />
                <motion.span
                  animate={{
                    rotate: menuOpen ? -45 : 0,
                    y: menuOpen ? 0 : 4,
                  }}
                  transition={{ duration: 0.28, ease: [0.785, 0.135, 0.15, 0.86] }}
                  className="absolute h-[1.75px] w-5 bg-current"
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      <CurtainMenu isOpen={menuOpen} onClose={() => setOpenForPath(null)} />
    </>
  );
}
