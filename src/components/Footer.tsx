"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Footer() {
  const pathname = usePathname();

  const replayIntro = () => {
    window.dispatchEvent(new Event("replay-paper-preloader"));
  };

  return (
    <footer className="bg-[#C4BCB3] px-5 py-7 text-[#1D1D1B] sm:px-8 md:px-10">
      <div className="mx-auto flex max-w-[1800px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display text-xl tracking-[-0.01em] uppercase sm:text-2xl">
            {PORTFOLIO_DATA.profile.fullName} © {PORTFOLIO_DATA.footer.copyrightYear}
          </span>
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#1D1D1B]/60 uppercase">
            · {PORTFOLIO_DATA.footer.editionNote}
          </span>
          {pathname === "/" && (
            <button
              type="button"
              onClick={replayIntro}
              className="ml-1 rounded-full border border-[#1D1D1B]/35 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors hover:border-[#C03F13] hover:text-[#C03F13]"
            >
              REPLAY INTRO
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-5 sm:gap-7">
          {PORTFOLIO_DATA.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs font-bold tracking-[0.12em] uppercase underline-offset-4 transition-colors hover:text-[#C03F13] hover:underline"
            >
              {social.label}
            </a>
          ))}
          <Link
            href="/about#contact"
            className="font-mono text-xs font-bold tracking-[0.12em] text-[#C03F13] uppercase underline-offset-4 hover:underline"
          >
            CONTACT
          </Link>
        </div>
      </div>
    </footer>
  );
}
