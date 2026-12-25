"use client";

export function PaperGrain() {
  return (
    <>
      {/* Tactile aged newsprint cellulose grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9990] opacity-[0.14] mix-blend-multiply"
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="paper-newsprint-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.92"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0.55 0 0 0 0.22  0.5 0 0 0 0.2  0.42 0 0 0 0.16  0 0 0 0.85 0"
            />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#paper-newsprint-grain)"
          />
        </svg>
      </div>

      {/* Subtle aged-edge broadsheet vignette & warm paper toning */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9989]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(215, 206, 194, 0.14) 0%, rgba(162, 151, 138, 0.16) 72%, rgba(92, 83, 74, 0.22) 100%)",
        }}
      />

      {/* Whisper-soft broadsheet center fold crease */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-1/2 z-[9988] h-[2px] -translate-y-1/2 opacity-[0.12]"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(28,28,25,0.5) 100%)",
        }}
      />
    </>
  );
}
