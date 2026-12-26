"use client";

import { usePathname } from "next/navigation";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { isMainUnfoldRoute } from "@/lib/routeTransition";

export function Footer() {
  const pathname = usePathname();

  const replayIntro = () => {
    window.scrollTo({ top: 0, behavior: "auto" });
    window.dispatchEvent(new Event("replay-paper-preloader"));
  };

  return (
    <footer className="bg-[#C4BCB3] px-[2.5%] py-6 text-[#1C1C19]">
      <div className="mx-auto flex max-w-[1920px] flex-col items-center justify-between gap-4 sm:flex-row">
        {/* Left: Name © + Small Vintage Ink Seal Emblem + Legal */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
          <span className="font-canopee-like text-[1.25rem] leading-none">
            {PORTFOLIO_DATA.profile.mastheadTitle} ©
          </span>

          {/* Classic tiny broadsheet ink seal */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="text-[#1C1C19]"
          >
            <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 1.5" />
            <path d="M12 6 L13.5 10.5 L18 12 L13.5 13.5 L12 18 L10.5 13.5 L6 12 L10.5 10.5 Z" fill="currentColor" />
          </svg>

          <span className="font-editorial text-lg leading-none">
            {PORTFOLIO_DATA.footer.copyrightYear} · Legal
          </span>

          {isMainUnfoldRoute(pathname) && (
            <button
              type="button"
              onClick={replayIntro}
              className="ml-2 border-b border-[#1C1C19]/50 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors hover:border-[#B43B12] hover:text-[#B43B12]"
            >
              Replay Unfold
            </button>
          )}
        </div>

        {/* Right: Minimal dot-separated social links (Exact Miranda Footer) */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-end">
          {PORTFOLIO_DATA.socials.map((social, idx) => (
            <span key={social.label} className="inline-flex items-center gap-2.5">
              {idx > 0 && (
                <span aria-hidden="true" className="text-[10px] font-bold opacity-60">
                  •
                </span>
              )}
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="font-canopee-like text-[1.05rem] leading-none tracking-[0.01em] transition-colors hover:text-[#B43B12]"
              >
                {social.label}
              </a>
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
