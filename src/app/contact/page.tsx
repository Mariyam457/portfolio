"use client";

import { useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const { profile, socials } = PORTFOLIO_DATA;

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
    <div className="bg-[#C4BCB3] text-[#1C1C19]">
      {/* Broadsheet Contact Masthead */}
      <section className="border-b border-[rgba(28,28,25,0.44)] px-[2.5%] pt-8 pb-7 sm:pt-10">
        <div className="mx-auto max-w-[1920px]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(28,28,25,0.42)] pb-3 font-editorial text-lg text-[#1C1C19]">
            <span>Direct Correspondence — {profile.fullName}</span>
            <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#9E310D] uppercase">
              {profile.location}
            </span>
          </div>

          <div className="mt-5 overflow-hidden bg-[#1C1C19] px-4 py-3 text-center text-[#C4BCB3] sm:py-4">
            <h1 className="font-canopee-like text-[clamp(4rem,15vw,15rem)] leading-[0.82] tracking-[-0.035em] whitespace-nowrap">
              CONTACT
            </h1>
          </div>
        </div>
      </section>

      {/* Copy Email + Dashed Correspondence Dispatch Sheet */}
      <section className="border-b border-[rgba(28,28,25,0.44)] px-[2.5%] py-12 sm:py-16">
        <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#9E310D] uppercase">
                DISPATCH // DIRECT LINE
              </span>
              <h2 className="mt-2 font-canopee-like text-[clamp(3.2rem,6vw,5.6rem)] leading-[0.86] text-[#1C1C19]">
                LET&apos;S BUILD
                <br />
                TOGETHER
              </h2>
              <p className="mt-4 font-editorial text-[1.24rem] leading-[1.42] text-[#262520]">
                Available for software engineering roles, systems architecture, and
                full-stack interactive web builds. Copy my email directly or write via
                the dispatch sheet.
              </p>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-6 inline-flex items-center gap-3 border-2 border-[#1C1C19] bg-[#C4BCB3] px-5 py-3 font-mono text-xs font-bold tracking-[0.08em] text-[#1C1C19] uppercase transition-colors hover:bg-[#1C1C19] hover:text-[#C4BCB3]"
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
                  {idx > 0 && <span className="text-[#2E2C27]">•</span>}
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-canopee-like text-xl text-[#1C1C19] transition-colors hover:text-[#B43B12]"
                  >
                    {s.label}
                  </a>
                </span>
              ))}
            </div>
          </div>

          <div className="border-2 border-[#1C1C19] bg-[#C4BCB3] p-2.5 lg:col-span-7">
            <div className="h-full border-2 border-dashed border-[#1C1C19]/65 p-6 sm:p-8">
              {submitted ? (
                <div className="flex min-h-[300px] flex-col items-start justify-center gap-4">
                  <span className="bg-[#B43B12] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-[#C4BCB3] uppercase">
                    DISPATCH RECEIVED
                  </span>
                  <h3 className="font-canopee-like text-4xl text-[#1C1C19] sm:text-5xl">
                    THANK YOU, {name.toUpperCase()}!
                  </h3>
                  <p className="max-w-lg font-editorial text-xl leading-[1.42] text-[#262520]">
                    This portfolio runs 100% static with zero backend. Connect this form
                    to Formspree or Resend anytime—or email directly at{" "}
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-bold text-[#9E310D] underline"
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
                    className="border border-[#1C1C19] px-5 py-2 font-mono text-xs font-bold text-[#1C1C19] uppercase transition-colors hover:bg-[#1C1C19] hover:text-[#C4BCB3]"
                  >
                    WRITE ANOTHER NOTE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-[rgba(28,28,25,0.45)] pb-3 font-mono text-[10px] font-bold tracking-[0.14em] text-[#1C1C19] uppercase">
                    <span>CORRESPONDENCE SHEET</span>
                    <span className="text-[#2E2C27]">FRONTEND ONLY</span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[10px] font-bold tracking-[0.14em] text-[#1C1C19] uppercase"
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
                        className="mt-1.5 w-full border-b-2 border-[#1C1C19]/65 bg-transparent px-1 py-2.5 font-editorial text-xl text-[#1C1C19] placeholder:text-[#4B4840] focus:border-[#B43B12] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[10px] font-bold tracking-[0.14em] text-[#1C1C19] uppercase"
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
                        className="mt-1.5 w-full border-b-2 border-[#1C1C19]/65 bg-transparent px-1 py-2.5 font-editorial text-xl text-[#1C1C19] placeholder:text-[#4B4840] focus:border-[#B43B12] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[10px] font-bold tracking-[0.14em] text-[#1C1C19] uppercase"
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
                      className="mt-1.5 w-full resize-none border-b-2 border-[#1C1C19]/65 bg-transparent px-1 py-2.5 font-editorial text-xl text-[#1C1C19] placeholder:text-[#4B4840] focus:border-[#B43B12] focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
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
    </div>
  );
}
