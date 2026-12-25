"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "INDEX", href: "/", number: "01" },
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
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#1C1C19] px-[2.5%] pt-24 pb-8 text-[#C4BCB3]"
        >
          <div className="mx-auto flex h-full w-full max-w-[1920px] flex-col justify-between border-y border-dashed border-[#C4BCB3]/25 py-6">
            <div className="flex items-center justify-between border-b border-[#C4BCB3]/20 pb-3">
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#C4BCB3]/65 uppercase">
                {PORTFOLIO_DATA.profile.fullName} — ARCHIVE INDEX
              </span>
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#B43B12] uppercase">
                {PORTFOLIO_DATA.footer.editionNote}
              </span>
            </div>

            <nav aria-label="Curtain menu links" className="my-auto py-4">
              <ul className="flex flex-col items-center gap-1 sm:gap-2">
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
                      initial={{ opacity: 0, y: 26 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{
                        duration: 0.42,
                        delay: 0.14 + idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        onMouseEnter={() => setHoveredHref(item.href)}
                        onMouseLeave={() => setHoveredHref(null)}
                        data-cursor="OPEN"
                        className="relative flex items-center gap-5 px-4 py-1"
                      >
                        <span className="font-mono text-xs tracking-[0.14em] text-[#C4BCB3]/45">
                          {item.number}
                        </span>
                        <span
                          className={`relative font-canopee-like text-[clamp(3.6rem,11vw,8.5rem)] leading-[0.86] transition-colors duration-200 ${
                            isHighlighted ? "text-[#C4BCB3]" : "text-[#C4BCB3]/65"
                          }`}
                        >
                          {item.label}
                          <span
                            className={`absolute right-0 -bottom-1 left-0 h-[4px] origin-left bg-[#B43B12] transition-transform duration-300 ${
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
                          className="h-3.5 w-3.5 rounded-full bg-[#B43B12]"
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex flex-col gap-3 border-t border-[#C4BCB3]/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 font-editorial text-lg">
                <span>{PORTFOLIO_DATA.profile.location}</span>
                <span className="opacity-40">·</span>
                <span className="font-mono text-xs tabular-nums">{localTime}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-editorial text-lg">
                {PORTFOLIO_DATA.socials.map((social, idx) => (
                  <span key={social.label} className="inline-flex items-center gap-3">
                    {idx > 0 && <span className="opacity-40">·</span>}
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="uppercase tracking-[0.06em] transition-colors hover:text-[#B43B12]"
                    >
                      {social.label}
                    </a>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
