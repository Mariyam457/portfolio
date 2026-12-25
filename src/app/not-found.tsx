import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center border-b border-[rgba(28,28,25,0.42)] bg-[#C4BCB3] px-6 py-20 text-center text-[#1C1C19]">
      <span className="rounded-[2px] bg-[#B43B12] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-[#C4BCB3] uppercase">
        ERROR 404 — MISSING SHEET
      </span>
      <h1 className="mt-5 font-canopee-like text-[clamp(4rem,12vw,10rem)] leading-[0.84]">
        PAGE NOT PRINTED
      </h1>
      <p className="mt-4 max-w-md font-editorial text-2xl leading-[1.35] text-[#1C1C19]/80">
        This dispatch edition does not exist or has moved elsewhere in the broadsheet.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 border border-[#1C1C19] bg-[#1C1C19] px-6 py-3 font-mono text-xs font-bold tracking-[0.14em] text-[#C4BCB3] uppercase transition-colors hover:border-[#B43B12] hover:bg-[#B43B12]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>RETURN TO FRONT PAGE</span>
      </Link>
    </section>
  );
}
