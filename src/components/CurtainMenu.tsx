"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "HOME", href: "/", number: "01" },
  { label: "WORK", href: "/work", number: "02" },
  { label: "ABOUT", href: "/about", number: "03" },
  { label: "CONTACT", href: "/about#contact", number: "04" },
];

interface CurtainMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CurtainMenu({ isOpen, onClose }: CurtainMenuProps) {
  const pathname = usePathname();
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [localTime, setLocalTime] = useState<string>("--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: PORTFOLIO_DATA.profile.timeZone,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Primary Navigation Curtain"
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.65, ease: [0.785, 0.135, 0.15, 0.86] }}
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#1D1D1B] px-6 pt-28 pb-8 text-[#C4BCB3] sm:px-10 md:px-14"
        >
          {/* Decorative print hairline grid */}
          <div className="pointer-events-none mx-auto flex h-full w-full max-w-[1600px] flex-col justify-between border-x border-[#C4BCB3]/15 px-4 sm:px-8">
            <div className="pointer-events-auto flex items-center justify-between border-b border-[#C4BCB3]/20 py-3">
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#C4BCB3]/70 uppercase">
                INDEX — DIRECTORY
              </span>
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#C03F13] uppercase">
                {PORTFOLIO_DATA.footer.editionNote}
              </span>
            </div>

            {/* Massive Display Navigation Links */}
            <nav aria-label="Curtain menu links" className="pointer-events-auto my-auto py-6">
              <ul className="flex flex-col items-center gap-2 sm:gap-3">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : item.href === "/about#contact"
                        ? false
                        : pathname.startsWith(item.href);
                  const isHighlighted = hoveredHref === item.href || isActive;

                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{
                        duration: 0.42,
                        delay: 0.15 + idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group relative"
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        onMouseEnter={() => setHoveredHref(item.href)}
                        onMouseLeave={() => setHoveredHref(null)}
                        data-cursor="OPEN"
                        className="relative flex items-center gap-4 px-4 py-1"
                      >
                        <span className="font-mono text-xs tracking-[0.14em] text-[#C4BCB3]/50">
                          {item.number}
                        </span>

                        <span
                          className={`relative font-display text-[clamp(3.25rem,10vw,7.5rem)] leading-[0.88] tracking-[-0.04em] uppercase transition-colors duration-200 ${
                            isHighlighted ? "text-[#C4BCB3]" : "text-[#C4BCB3]/70"
                          }`}
                        >
                          {item.label}
                          <span
                            className={`absolute right-0 -bottom-1 left-0 h-[3px] origin-left bg-[#C03F13] transition-transform duration-300 ${
                              isHighlighted ? "scale-x-100" : "scale-x-0"
                            }`}
                          />
                        </span>

                        <motion.span
                          animate={{
                            scale: isHighlighted ? 1 : 0,
                            opacity: isHighlighted ? 1 : 0,
                          }}
                          transition={{ type: "spring", stiffness: 400, damping: 24 }}
                          className="h-3 w-3 rounded-full bg-[#C03F13] sm:h-4 sm:w-4"
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Footer bar with live local clock & placeholder socials */}
            <div className="pointer-events-auto flex flex-col gap-4 border-t border-[#C4BCB3]/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-4 font-mono text-xs tracking-[0.14em] uppercase">
                <span className="flex items-center gap-2 text-[#C4BCB3]/80">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#C03F13]" />
                  {PORTFOLIO_DATA.profile.location}
                </span>
                <span className="text-[#C4BCB3]/50">/</span>
                <span className="tabular-nums text-[#C4BCB3]">{localTime}</span>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                {PORTFOLIO_DATA.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs tracking-[0.14em] text-[#C4BCB3]/75 uppercase underline-offset-4 transition-colors hover:text-[#C03F13] hover:underline"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
