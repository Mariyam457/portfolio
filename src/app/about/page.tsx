"use client";

import { useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EditorialArtwork } from "@/components/EditorialArtwork";
import { Marquee } from "@/components/Marquee";

export default function AboutPage() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const { profile, experience, education, skills, socials } = PORTFOLIO_DATA;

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
    <div className="bg-[#C4BCB3] text-[#1D1D1B]">
      {/* Asymmetric Editorial Hero */}
      <section className="border-b border-[rgba(29,29,27,0.35)] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 md:px-10">
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div>
              {/* Pulsing terracotta availability badge */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#1D1D1B]/35 bg-[#CDC6BE] px-4 py-1.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C03F13] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C03F13]" />
                </span>
                <span className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase">
                  {profile.availabilityLabel}
                </span>
              </div>

              <h1 className="mt-6 font-display text-[clamp(3.2rem,8.5vw,8.2rem)] leading-[0.86] tracking-[-0.04em] uppercase">
                ABOUT &<br />
                EXPERIENCE
              </h1>

              <p className="mt-5 font-serif text-2xl leading-[1.2] italic text-[#1D1D1B]/85 sm:text-3xl">
                {profile.headline} — {profile.location}
              </p>
            </div>

            <div className="space-y-5 border-t border-[rgba(29,29,27,0.35)] pt-6">
              {profile.extendedBio.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-editorial text-xl leading-[1.5] text-[#1D1D1B]/90 sm:text-2xl"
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

          <div className="lg:col-span-5 lg:border-l lg:border-[rgba(29,29,27,0.35)] lg:pl-10">
            <div className="aspect-[4/5] w-full overflow-hidden border border-[#1D1D1B] bg-[#CDC6BE]">
              <EditorialArtwork
                variant="editorial-portrait"
                caption={`${profile.fullName} — Studio Plate`}
              />
            </div>
            <div className="mt-4 flex items-center justify-between border-b border-[rgba(29,29,27,0.35)] pb-3 font-mono text-[10px] tracking-[0.14em] uppercase">
              <span>{profile.fullName}</span>
              <span className="text-[#C03F13]">{profile.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education Print-Table Timeline */}
      <section className="border-b border-[rgba(29,29,27,0.35)] px-5 py-14 sm:px-8 md:px-10">
        <div className="mx-auto max-w-[1800px]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#C03F13] uppercase">
                CHRONICLE // CAREER LEDGER
              </span>
              <h2 className="mt-1 font-display text-4xl tracking-[-0.02em] uppercase sm:text-5xl">
                WORK EXPERIENCE
              </h2>
            </div>
          </div>

          <div className="divide-y divide-[rgba(29,29,27,0.35)] border-y border-[rgba(29,29,27,0.35)]">
            {experience.map((item) => (
              <div
                key={`${item.organization}-${item.period}`}
                className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-3">
                  <p className="font-mono text-xs font-bold tracking-[0.14em] text-[#C03F13] uppercase">
                    {item.period}
                  </p>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-[#1D1D1B]/65 uppercase">
                    {item.location}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="font-display text-3xl leading-none tracking-[-0.02em] uppercase">
                    {item.role}
                  </h3>
                  <p className="mt-1.5 font-serif text-2xl italic text-[#1D1D1B]/80">
                    {item.organization}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <p className="font-editorial text-xl leading-[1.45]">
                    {item.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-l-2 border-[#1D1D1B]/35 pl-4">
                    {item.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="font-editorial text-lg leading-[1.35] text-[#1D1D1B]/80"
                      >
                        {hl}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Education subsection */}
          <div className="mt-12">
            <h3 className="mb-6 font-display text-3xl tracking-[-0.02em] uppercase sm:text-4xl">
              EDUCATION
            </h3>
            <div className="grid grid-cols-1 divide-y divide-[rgba(29,29,27,0.35)] border border-[#1D1D1B] bg-[#CDC6BE] md:grid-cols-2 md:divide-x md:divide-y-0">
              {education.map((edu) => (
                <div key={edu.degree} className="p-6 sm:p-8">
                  <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#C03F13] uppercase">
                    {edu.period}
                  </span>
                  <h4 className="mt-2 font-display text-2xl tracking-[-0.02em] uppercase sm:text-3xl">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 font-serif text-xl italic text-[#1D1D1B]/80">
                    {edu.institution}
                  </p>
                  <p className="mt-3 font-editorial text-lg leading-[1.4] text-[#1D1D1B]/85">
                    {edu.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categorized Technical Skills Grid */}
      <section className="border-b border-[rgba(29,29,27,0.35)] px-5 py-14 sm:px-8 md:px-10">
        <div className="mx-auto max-w-[1800px]">
          <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#C03F13] uppercase">
            TOOLKIT // CAPABILITIES
          </span>
          <h2 className="mt-1 mb-8 font-display text-4xl tracking-[-0.02em] uppercase sm:text-5xl">
            TECHNICAL SKILLS
          </h2>

          <div className="grid grid-cols-1 divide-y divide-[rgba(29,29,27,0.35)] border border-[#1D1D1B] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {skills.map((group) => (
              <div key={group.category} className="p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-[rgba(29,29,27,0.35)] pb-4">
                  <h3 className="font-display text-3xl tracking-[-0.02em] uppercase">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs font-bold text-[#C03F13]">
                    {group.code}
                  </span>
                </div>
                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 font-mono text-xs tracking-[0.06em] uppercase"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 bg-[#1D1D1B]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Copy Email + Contact Inquiry Form */}
      <section
        id="contact"
        className="border-b border-[rgba(29,29,27,0.35)] px-5 py-16 sm:px-8 md:px-10"
      >
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Direct Dispatch / Copy Email */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#C03F13] uppercase">
                DISPATCH // DIRECT LINE
              </span>
              <h2 className="mt-2 font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.86] tracking-[-0.03em] uppercase">
                LET&apos;S BUILD
                <br />
                TOGETHER
              </h2>
              <p className="mt-5 font-editorial text-xl leading-[1.45] text-[#1D1D1B]/85 sm:text-2xl">
                Open to senior software engineering roles, AI product engineering, and
                bespoke interactive collaborations. Copy my email directly or dispatch
                a note using the form.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="COPY"
                  className="inline-flex items-center gap-3 border-2 border-[#1D1D1B] bg-[#CDC6BE] px-5 py-3 font-mono text-xs font-bold tracking-[0.1em] uppercase transition-colors hover:bg-[#1D1D1B] hover:text-[#C4BCB3]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#C03F13]" />
                      <span>{profile.email}</span>
                      <span className="rounded-sm bg-[#C03F13] px-2 py-0.5 text-[10px] text-[#C4BCB3]">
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
            </div>

            <div className="border-t border-[rgba(29,29,27,0.35)] pt-6">
              <p className="mb-3 font-mono text-[10px] tracking-[0.16em] text-[#1D1D1B]/65 uppercase">
                CHANNELS
              </p>
              <div className="flex flex-wrap gap-4">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs font-bold tracking-[0.12em] uppercase underline-offset-4 hover:text-[#C03F13] hover:underline"
                  >
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Editorial Contact Form (100% client-side, zero backend) */}
          <div className="border border-[#1D1D1B] bg-[#CDC6BE] p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex min-h-[340px] flex-col items-start justify-center gap-4">
                <span className="rounded-sm bg-[#C03F13] px-3 py-1 font-mono text-xs font-bold tracking-[0.16em] text-[#C4BCB3] uppercase">
                  DISPATCH LOGGED
                </span>
                <h3 className="font-display text-4xl tracking-[-0.02em] uppercase sm:text-5xl">
                  THANK YOU, {name.toUpperCase()}!
                </h3>
                <p className="max-w-lg font-editorial text-xl leading-[1.45] text-[#1D1D1B]/85">
                  Your message has been drafted cleanly in this static preview. Because
                  this portfolio runs 100% serverless with zero backend, you can wire
                  this form to Formspree/Resend later—or reach out directly at{" "}
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-bold text-[#C03F13] underline"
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
                  className="mt-2 border border-[#1D1D1B] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.12em] uppercase transition-colors hover:bg-[#1D1D1B] hover:text-[#C4BCB3]"
                >
                  SEND ANOTHER NOTE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex items-center justify-between border-b border-[rgba(29,29,27,0.35)] pb-3">
                  <span className="font-mono text-xs font-bold tracking-[0.14em] uppercase">
                    INQUIRY FORM
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#1D1D1B]/65 uppercase">
                    STATIC FRONTEND PREVIEW
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] font-bold tracking-[0.14em] uppercase"
                    >
                      YOUR NAME *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ada Lovelace"
                      className="mt-2 w-full border border-[#1D1D1B]/45 bg-[#C4BCB3]/70 px-4 py-3 font-editorial text-xl text-[#1D1D1B] placeholder:text-[#1D1D1B]/45 focus:border-[#C03F13] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] font-bold tracking-[0.14em] uppercase"
                    >
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ada@studio.dev"
                      className="mt-2 w-full border border-[#1D1D1B]/45 bg-[#C4BCB3]/70 px-4 py-3 font-editorial text-xl text-[#1D1D1B] placeholder:text-[#1D1D1B]/45 focus:border-[#C03F13] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] font-bold tracking-[0.14em] uppercase"
                  >
                    PROJECT OR ROLE DETAILS *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief overview, timeline, or engineering challenge..."
                    className="mt-2 w-full resize-none border border-[#1D1D1B]/45 bg-[#C4BCB3]/70 px-4 py-3 font-editorial text-xl text-[#1D1D1B] placeholder:text-[#1D1D1B]/45 focus:border-[#C03F13] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#1D1D1B]/65 uppercase">
                    ZERO BACKEND · INSTANT PREVIEW
                  </span>
                  <button
                    type="submit"
                    data-cursor="SEND"
                    className="inline-flex items-center gap-2.5 bg-[#1D1D1B] px-7 py-3.5 font-mono text-xs font-bold tracking-[0.14em] text-[#C4BCB3] uppercase transition-colors hover:bg-[#C03F13]"
                  >
                    <span>DISPATCH MESSAGE</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <Marquee />
    </div>
  );
}
