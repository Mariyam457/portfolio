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
        className={`fixed top-0 right-0 left-0 z-50 h-[76px] border-b transition-colors duration-300 ${
          menuOpen
            ? "border-[#C4BCB3]/20 bg-[#1C1C19] text-[#C4BCB3]"
            : "border-[rgba(28,28,25,0.45)] bg-[#C4BCB3]/96 text-[#1C1C19]"
        }`}
      >
        <div className="mx-auto grid h-full max-w-[1920px] grid-cols-3 items-center px-[2.5%]">
          {/* Left: Clean Editorial Location (No dot, no monospace) */}
          <div className="flex items-center">
            <span className="font-editorial text-[15px] font-medium tracking-[0.01em] sm:text-[17px]">
              {PORTFOLIO_DATA.profile.location}
            </span>
          </div>

          {/* Center: Classic Broadsheet Wordmark */}
          <div className="flex justify-center">
            <Link
              href="/"
              onClick={() => setOpenForPath(null)}
              data-cursor="HOME"
              className="group inline-flex items-center gap-2 whitespace-nowrap transition-opacity duration-200 hover:opacity-70"
            >
              <span
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                className="text-[17px] font-bold tracking-[-0.025em] sm:text-[21px]"
              >
                The Paper Portfolio
              </span>
            </Link>
          </div>

          {/* Right: Bare Minimal Two-Line Hamburger -> X (Exact Miranda Style) */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
              data-cursor={menuOpen ? "CLOSE" : "MENU"}
              className="relative flex h-9 w-9 items-center justify-end focus:outline-none"
            >
              <div className="relative flex h-4 w-7 flex-col items-center justify-center">
                <motion.span
                  animate={{
                    rotate: menuOpen ? 45 : 0,
                    y: menuOpen ? 0 : -3.5,
                  }}
                  transition={{ duration: 0.28, ease: [0.785, 0.135, 0.15, 0.86] }}
                  className="absolute h-[1.75px] w-7 bg-current"
                />
                <motion.span
                  animate={{
                    rotate: menuOpen ? -45 : 0,
                    y: menuOpen ? 0 : 3.5,
                  }}
                  transition={{ duration: 0.28, ease: [0.785, 0.135, 0.15, 0.86] }}
                  className="absolute h-[1.75px] w-7 bg-current"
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
