"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Copy, Send } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EditorialArtwork } from "@/components/EditorialArtwork";
import { Marquee } from "@/components/Marquee";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const { profile, experience, education, skills, socials } = PORTFOLIO_DATA;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-about-mask]",
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: 0.92,
          stagger: 0.08,
          ease: "power4.out",
          clearProps: "transform",
          delay: 0.12,
        }
      );

      gsap.utils.toArray<HTMLElement>("[data-about-plate]").forEach((el) => {
        const innerImg = el.querySelector("img");
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            delay: 0.18,
            ease: "power4.out",
            clearProps: "clipPath",
          }
        );
        if (innerImg) {
          gsap.fromTo(
            innerImg,
            { scale: 1.16 },
            { scale: 1, duration: 1.2, delay: 0.18, ease: "power3.out" }
          );
        }
      });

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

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

              <p className="mt-4 font-serif text-[clamp(1.6rem,2.5vw,2.35rem)] leading-[1.2] italic text-[#1C1C19]/85">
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
                caption={`${profile.fullName} — Studio Plate`}
              />
            </div>
            <div className="mt-3 flex items-center justify-between border-b border-[rgba(28,28,25,0.42)] pb-2.5 font-editorial text-lg italic">
              <span>{profile.fullName}</span>
              <span className="text-[#B43B12]">{profile.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education Print-Table Ledger */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-12">
        <div className="mx-auto max-w-[1920px]">
          <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#B43B12] uppercase">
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
                  <p className="font-mono text-xs font-bold tracking-[0.12em] text-[#B43B12] uppercase">
                    {item.period}
                  </p>
                  <p className="mt-0.5 font-editorial text-base italic text-[#1C1C19]/75">
                    {item.location}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="font-canopee-like text-3xl leading-[0.92]">
                    {item.role}
                  </h3>
                  <p className="mt-1 font-serif text-2xl italic text-[#1C1C19]/80">
                    {item.organization}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <p className="font-editorial text-[1.2rem] leading-[1.4]">
                    {item.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-l border-[#1C1C19]/50 pl-4">
                    {item.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="font-editorial text-lg leading-[1.32] text-[#1C1C19]/82"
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
                    <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#B43B12] uppercase">
                      {edu.period}
                    </span>
                    <h4 className="mt-1.5 font-canopee-like text-2xl sm:text-3xl">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 font-serif text-xl italic text-[#1C1C19]/80">
                      {edu.institution}
                    </p>
                    <p className="mt-2 font-editorial text-lg leading-[1.35] text-[#1C1C19]/85">
                      {edu.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-12">
        <div className="mx-auto max-w-[1920px]">
          <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#B43B12] uppercase">
            TOOLKIT // DISCIPLINES
          </span>
          <h2 className="mt-1 mb-6 font-canopee-like text-4xl sm:text-5xl">
            TECHNICAL SKILLS
          </h2>

          <div className="grid grid-cols-1 divide-y divide-[rgba(28,28,25,0.4)] border-y-2 border-[#1C1C19] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {skills.map((group) => (
              <div key={group.category} data-about-reveal className="p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-dashed border-[#1C1C19]/50 pb-3">
                  <h3 className="font-canopee-like text-3xl">{group.category}</h3>
                  <span className="font-mono text-xs font-bold text-[#B43B12]">
                    {group.code}
                  </span>
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 font-editorial text-lg font-medium"
                    >
                      <span className="h-1 w-1 shrink-0 bg-[#1C1C19]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Copy Email + Contact Dispatch Form */}
      <section
        id="contact"
        className="border-b border-[rgba(28,28,25,0.42)] px-[2.5%] py-14"
      >
        <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#B43B12] uppercase">
                DISPATCH // DIRECT LINE
              </span>
              <h2 className="mt-2 font-canopee-like text-[clamp(3.2rem,6vw,5.6rem)] leading-[0.85]">
                LET&apos;S BUILD
                <br />
                TOGETHER
              </h2>
              <p className="mt-4 font-editorial text-[1.22rem] leading-[1.4] text-[#1C1C19]/88">
                Available for senior engineering roles, AI product builds, and bespoke
                interactive web projects. Copy my email directly or write via the
                dispatch sheet.
              </p>

              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="COPY"
                className="mt-6 inline-flex items-center gap-3 border-2 border-[#1C1C19] bg-[#C4BCB3] px-5 py-3 font-mono text-xs font-bold tracking-[0.08em] uppercase transition-colors hover:bg-[#1C1C19] hover:text-[#C4BCB3]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#B43B12]" />
                    <span>{profile.email}</span>
                    <span className="bg-[#B43B12] px-2 py-0.5 text-[10px] text-[#C4BCB3]">
                      COPIED!
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{profile.email}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-[rgba(28,28,25,0.42)] pt-5">
              {socials.map((s, idx) => (
                <span key={s.label} className="inline-flex items-center gap-3">
                  {idx > 0 && <span className="opacity-50">•</span>}
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-canopee-like text-xl transition-colors hover:text-[#B43B12]"
                  >
                    {s.label}
                  </a>
                </span>
              ))}
            </div>
          </div>

          {/* Dashed Broadsheet Dispatch Form */}
          <div className="border-2 border-[#1C1C19] bg-[#C4BCB3] p-2.5 lg:col-span-7">
            <div className="h-full border-2 border-dashed border-[#1C1C19]/55 p-6 sm:p-8">
              {submitted ? (
                <div className="flex min-h-[300px] flex-col items-start justify-center gap-4">
                  <span className="bg-[#B43B12] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-[#C4BCB3] uppercase">
                    DISPATCH RECEIVED
                  </span>
                  <h3 className="font-canopee-like text-4xl sm:text-5xl">
                    THANK YOU, {name.toUpperCase()}!
                  </h3>
                  <p className="max-w-lg font-editorial text-xl leading-[1.4]">
                    This portfolio runs 100% static with zero backend. Connect this form
                    to Formspree or Resend anytime—or email directly at{" "}
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-bold text-[#B43B12] underline"
                    >
                      {profile.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="border border-[#1C1C19] px-5 py-2 font-mono text-xs font-bold uppercase hover:bg-[#1C1C19] hover:text-[#C4BCB3]"
                  >
                    WRITE ANOTHER NOTE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-[rgba(28,28,25,0.4)] pb-3 font-mono text-[10px] font-bold tracking-[0.14em] uppercase">
                    <span>CORRESPONDENCE SHEET</span>
                    <span className="text-[#1C1C19]/60">FRONTEND ONLY</span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[10px] font-bold tracking-[0.14em] uppercase"
                      >
                        NAME *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ada Lovelace"
                        className="mt-1.5 w-full border-b-2 border-[#1C1C19]/50 bg-transparent px-1 py-2.5 font-editorial text-xl text-[#1C1C19] placeholder:text-[#1C1C19]/40 focus:border-[#B43B12] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[10px] font-bold tracking-[0.14em] uppercase"
                      >
                        EMAIL *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ada@studio.dev"
                        className="mt-1.5 w-full border-b-2 border-[#1C1C19]/50 bg-transparent px-1 py-2.5 font-editorial text-xl text-[#1C1C19] placeholder:text-[#1C1C19]/40 focus:border-[#B43B12] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[10px] font-bold tracking-[0.14em] uppercase"
                    >
                      MESSAGE *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write a brief note about your role, project, or timeline..."
                      className="mt-1.5 w-full resize-none border-b-2 border-[#1C1C19]/50 bg-transparent px-1 py-2.5 font-editorial text-xl text-[#1C1C19] placeholder:text-[#1C1C19]/40 focus:border-[#B43B12] focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      data-cursor="SEND"
                      className="inline-flex items-center gap-2.5 bg-[#1C1C19] px-7 py-3 font-mono text-xs font-bold tracking-[0.14em] text-[#C4BCB3] uppercase transition-colors hover:bg-[#B43B12]"
                    >
                      <span>DISPATCH NOTE</span>
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Marquee />
    </div>
  );
}
