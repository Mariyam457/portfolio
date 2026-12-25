"use client";

export function PaperGrain() {
  return (
    <>
      {/* Lightweight tiled CSS cellulose dot/grain texture (no live SVG filter rasterization lag) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9990] opacity-[0.045]"
        style={{
          backgroundImage:
            "radial-gradient(#1C1C19 0.55px, transparent 0.55px), radial-gradient(#1C1C19 0.45px, transparent 0.45px)",
          backgroundSize: "18px 18px, 13px 13px",
          backgroundPosition: "0 0, 7px 6px",
        }}
      />

      {/* Subtle aged-edge broadsheet vignette & warm paper toning */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9989]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(215, 206, 194, 0.12) 0%, rgba(162, 151, 138, 0.14) 72%, rgba(92, 83, 74, 0.2) 100%)",
        }}
      />

      {/* Whisper-soft broadsheet center fold crease */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-1/2 z-[9988] h-[2px] -translate-y-1/2 opacity-[0.1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(28,28,25,0.5) 100%)",
        }}
      />
    </>
  );
}
