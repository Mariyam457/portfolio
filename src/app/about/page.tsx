"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EditorialArtwork } from "@/components/EditorialArtwork";
import { Marquee } from "@/components/Marquee";
import { StackedCards } from "@/components/StackedCards";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  const { profile, experience, education } = PORTFOLIO_DATA;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero headline & portrait remain fully printed during PaperUnfold spin;
      // lower timeline sections reveal smoothly as the user scrolls.
      gsap.utils.toArray<HTMLElement>("[data-about-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="bg-[#C4BCB3] text-[#1C1C19]">
      {/* Asymmetric Editorial Hero */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] pt-8 pb-12 sm:pt-10">
        <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2.5 border border-[#1C1C19] px-3.5 py-1">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B43B12] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B43B12]" />
                </span>
                <span className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase">
                  {profile.availabilityLabel}
                </span>
              </div>

              <h1 className="mt-5 font-canopee-like text-[clamp(3.6rem,9.2vw,9rem)] leading-[0.9] tracking-[-0.04em]">
                <span className="block overflow-hidden py-[0.04em]">
                  <span data-about-mask className="block will-change-transform">
                    ABOUT &amp;
                  </span>
                </span>
                <span className="block overflow-hidden py-[0.04em]">
                  <span data-about-mask className="block will-change-transform">
                    BIOGRAPHY
                  </span>
                </span>
              </h1>

              <p className="mt-4 font-serif text-[clamp(1.6rem,2.5vw,2.35rem)] leading-[1.2] italic text-[#262520]">
                {profile.headline} — {profile.location}
              </p>
            </div>

            <div className="space-y-5 border-t border-[rgba(28,28,25,0.42)] pt-6">
              {profile.extendedBio.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-editorial text-[1.25rem] leading-[1.42] text-[#1C1C19] sm:text-[1.42rem]"
                >
                  {idx === 0 && (
                    <span aria-hidden="true" className="paper-drop-cap">
                      {paragraph.charAt(0)}
                    </span>
                  )}
                  {idx === 0 ? paragraph.slice(1) : paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[rgba(28,28,25,0.42)] lg:pl-10">
            <div
              data-about-plate
              data-velocity-skew
              className="aspect-[4/5] w-full overflow-hidden border border-[#1C1C19] bg-[#B8AEA1]"
            >
              <EditorialArtwork
                variant="editorial-portrait"
                imageSrc={profile.portraitImage}
                caption={`${profile.fullName} — Portrait`}
              />
            </div>
            <div className="mt-3 flex items-center justify-between border-b border-[rgba(28,28,25,0.42)] pb-2.5 font-editorial text-lg italic">
              <span>{profile.fullName} — Web &amp; Computer Engineer</span>
              <span className="font-semibold text-[#9E310D]">{profile.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education Print-Table Ledger */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-12">
        <div className="mx-auto max-w-[1920px]">
          <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#9E310D] uppercase">
            CHRONICLE // CAREER LEDGER
          </span>
          <h2 className="mt-1 mb-6 font-canopee-like text-4xl sm:text-5xl">
            WORK EXPERIENCE
          </h2>

          <div className="divide-y divide-[rgba(28,28,25,0.4)] border-y-2 border-[#1C1C19]">
            {experience.map((item) => (
              <div
                key={`${item.organization}-${item.period}`}
                data-about-reveal
                className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-3">
                  <p className="font-mono text-xs font-bold tracking-[0.12em] text-[#9E310D] uppercase">
                    {item.period}
                  </p>
                  <p className="mt-0.5 font-editorial text-base italic text-[#2E2C27]">
                    {item.location}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="font-canopee-like text-3xl leading-[0.92]">
                    {item.role}
                  </h3>
                  <p className="mt-1 font-serif text-2xl italic text-[#262520]">
                    {item.organization}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <p className="font-editorial text-[1.2rem] leading-[1.4] text-[#1C1C19]">
                    {item.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-l border-[#1C1C19]/55 pl-4">
                    {item.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="font-editorial text-lg leading-[1.32] text-[#262520]"
                      >
                        {hl}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="mb-5 font-canopee-like text-3xl sm:text-4xl">
              EDUCATION
            </h3>
            <div className="border-2 border-[#1C1C19] p-2">
              <div className="grid grid-cols-1 divide-y divide-dashed divide-[#1C1C19]/55 border border-dashed border-[#1C1C19]/60 md:grid-cols-2 md:divide-x md:divide-y-0">
                {education.map((edu) => (
                  <div key={edu.degree} className="p-6 sm:p-7">
                    <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#9E310D] uppercase">
                      {edu.period}
                    </span>
                    <h4 className="mt-1.5 font-canopee-like text-2xl sm:text-3xl">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 font-serif text-xl italic text-[#262520]">
                      {edu.institution}
                    </p>
                    <p className="mt-2 font-editorial text-lg leading-[1.35] text-[#262520]">
                      {edu.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills — Homepage Fanning Card Deck Reused for Tech Stack */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-12">
        <div className="mx-auto max-w-[1920px]">
          <div className="mb-2 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#9E310D] uppercase">
                TOOLKIT // DISCIPLINES
              </span>
              <h2 className="mt-1 font-canopee-like text-4xl sm:text-5xl">
                TECHNICAL SKILLS
              </h2>
            </div>
            <span className="font-editorial text-base italic text-[#2E2C27]">
              Hover or tap any card to fan out the engineering stack
            </span>
          </div>

          <StackedCards mode="tech" />
        </div>
      </section>

      {/* Compact CTA directing visitors to the dedicated /contact sheet */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-12">
        <div className="mx-auto flex max-w-[1920px] flex-col items-start justify-between gap-6 border-2 border-[#1C1C19] bg-[#CBC3B9] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#9E310D] uppercase">
              DISPATCH // DIRECT LINE
            </span>
            <h2 className="mt-1 font-canopee-like text-3xl leading-[0.9] text-[#1C1C19] sm:text-5xl">
              LET&apos;S BUILD TOGETHER
            </h2>
            <p className="mt-2 font-editorial text-lg leading-[1.35] text-[#262520]">
              Have a role, architecture challenge, or web build in mind? Send a note via
              the dedicated contact page.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-2.5 bg-[#1C1C19] px-7 py-3.5 font-mono text-xs font-bold tracking-[0.14em] text-[#C4BCB3] uppercase transition-colors hover:bg-[#B43B12]"
          >
            <span>OPEN CONTACT PAGE</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <Marquee />
    </div>
  );
}
