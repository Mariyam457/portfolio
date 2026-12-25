import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center border-b border-[rgba(29,29,27,0.35)] px-6 py-20 text-center">
      <span className="rounded-sm bg-[#C03F13] px-3 py-1 font-mono text-xs font-bold tracking-[0.16em] text-[#C4BCB3] uppercase">
        ERROR 404 — MISSING ARCHIVE
      </span>
      <h1 className="mt-5 font-display text-[clamp(4rem,12vw,10rem)] leading-[0.85] tracking-[-0.04em] uppercase">
        PAGE NOT PRINTED
      </h1>
      <p className="mt-4 max-w-md font-editorial text-2xl leading-[1.35] text-[#1D1D1B]/80">
        This dispatch edition does not exist or has moved to another section of the
        broadsheet.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#1D1D1B] bg-[#1D1D1B] px-6 py-3 font-mono text-xs font-bold tracking-[0.14em] text-[#C4BCB3] uppercase transition-colors hover:bg-[#C03F13] hover:border-[#C03F13]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>RETURN TO FRONT PAGE</span>
      </Link>
    </section>
  );
}
