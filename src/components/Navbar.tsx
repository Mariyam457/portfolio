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
        Rendered outside <PaperUnfold> so no transform/spin ancestor can break
        position: fixed or push the menu bar off-screen. Solid background at all
        times guarantees crisp text contrast during rapid toggles and navigation.
      */}
      <header
        className={`fixed top-0 right-0 left-0 z-[9986] h-[76px] border-b transition-colors duration-300 ease-out ${
          menuOpen
            ? "border-[#C4BCB3]/15 bg-[#1C1C19] text-[#C4BCB3]"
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
              className="relative flex h-10 w-10 items-center justify-end focus:outline-none"
            >
              <div className="relative flex h-6 w-7 items-center justify-center">
                <motion.span
                  animate={{
                    rotate: menuOpen ? 45 : 0,
                    y: menuOpen ? 0 : -4,
                    x: !menuOpen && isHoveringToggle ? 2 : 0,
                  }}
                  transition={{ duration: 0.35, ease: [0.785, 0.135, 0.15, 0.86] }}
                  className="absolute left-0 right-0 h-[1.75px] w-7 origin-center bg-current"
                />
                <motion.span
                  animate={{
                    rotate: menuOpen ? -45 : 0,
                    y: menuOpen ? 0 : 4,
                    x: !menuOpen && isHoveringToggle ? -2 : 0,
                  }}
                  transition={{ duration: 0.35, ease: [0.785, 0.135, 0.15, 0.86] }}
                  className="absolute left-0 right-0 h-[1.75px] w-7 origin-center bg-current"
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
