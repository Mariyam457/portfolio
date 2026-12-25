"use client";

import { useId } from "react";
import type { ArtworkVariant } from "@/data/portfolio";

interface EditorialArtworkProps {
  variant: ArtworkVariant;
  className?: string;
  caption?: string;
  inverted?: boolean;
}

export function EditorialArtwork({
  variant,
  className = "",
  caption,
  inverted = false,
}: EditorialArtworkProps) {
  const uid = useId().replace(/:/g, "");
  const bg = inverted ? "#1D1D1B" : "#CDC6BE";
  const ink = inverted ? "#C4BCB3" : "#1D1D1B";
  const mutedInk = inverted ? "rgba(196,188,179,0.28)" : "rgba(29,29,27,0.28)";
  const accent = "#C03F13";

  const renderGraphic = () => {
    switch (variant) {
      case "neural-lattice":
        return (
          <svg
            viewBox="0 0 800 500"
            className="h-full w-full"
            aria-label={caption || "Spatial RAG Topology"}
          >
            <defs>
              <pattern
                id={`dots-${uid}`}
                width="18"
                height="18"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="1.15" fill={mutedInk} />
              </pattern>
            </defs>
            <rect width="800" height="500" fill={bg} />
            <rect width="800" height="500" fill={`url(#dots-${uid})`} />

            {/* Architectural frame lines */}
            <rect
              x="28"
              y="28"
              width="744"
              height="444"
              fill="none"
              stroke={ink}
              strokeWidth="1.2"
              opacity="0.45"
            />
            <line x1="28" y1="92" x2="772" y2="92" stroke={ink} strokeWidth="1" opacity="0.3" />
            <text
              x="48"
              y="68"
              fill={ink}
              fontSize="14"
              fontFamily="monospace"
              letterSpacing="4"
            >
              FIG. 01 // SPATIAL RAG TOPOLOGY
            </text>
            <circle cx="732" cy="60" r="10" fill={accent} />

            {/* Knowledge graph nodes & edges */}
            <g stroke={ink} strokeWidth="1.5" fill="none">
              <path d="M160 280 C 260 150, 340 360, 440 220 S 600 180, 670 310" />
              <path d="M160 280 L 320 170 L 510 340 L 670 310" strokeDasharray="5 5" />
              <path d="M230 370 L 440 220 L 580 150" opacity="0.65" />
              <circle cx="440" cy="220" r="95" strokeDasharray="3 6" opacity="0.5" />
              <circle cx="440" cy="220" r="150" opacity="0.25" />
            </g>

            {/* Primary paper cards inside illustration */}
            <g>
              <rect x="115" y="235" width="90" height="72" fill="#C4BCB3" stroke={ink} strokeWidth="2" />
              <line x1="128" y1="256" x2="188" y2="256" stroke={ink} strokeWidth="2" />
              <line x1="128" y1="270" x2="176" y2="270" stroke={ink} strokeWidth="1.2" />
              <line x1="128" y1="282" x2="164" y2="282" stroke={ink} strokeWidth="1.2" />

              <rect x="385" y="175" width="110" height="90" fill={ink} stroke={ink} strokeWidth="2" />
              <circle cx="440" cy="212" r="18" fill={accent} />
              <line x1="406" y1="246" x2="474" y2="246" stroke="#C4BCB3" strokeWidth="1.6" />

              <rect x="595" y="268" width="96" height="78" fill="#C4BCB3" stroke={ink} strokeWidth="2" />
              <circle cx="614" cy="288" r="5" fill={accent} />
              <line x1="610" y1="308" x2="672" y2="308" stroke={ink} strokeWidth="1.8" />
              <line x1="610" y1="322" x2="658" y2="322" stroke={ink} strokeWidth="1.2" />
            </g>

            <text
              x="48"
              y="448"
              fill={ink}
              fontSize="12"
              fontFamily="monospace"
              opacity="0.7"
            >
              VECTOR WEIGHT: 0.964 // LATENCY: 145MS
            </text>
          </svg>
        );

      case "monolith-grid":
        return (
          <svg
            viewBox="0 0 800 500"
            className="h-full w-full"
            aria-label={caption || "Deterministic Ledger Grid"}
          >
            <defs>
              <pattern
                id={`hatch-${uid}`}
                width="10"
                height="10"
                patternTransform="rotate(45 0 0)"
                patternUnits="userSpaceOnUse"
              >
                <line x1="0" y1="0" x2="0" y2="10" stroke={ink} strokeWidth="1.2" opacity="0.22" />
              </pattern>
            </defs>
            <rect width="800" height="500" fill={bg} />
            <rect x="36" y="36" width="728" height="428" fill="none" stroke={ink} strokeWidth="1.5" />

            {/* Brutalist newspaper ledger columns */}
            {[180, 340, 500, 640].map((x) => (
              <line
                key={x}
                x1={x}
                y1="36"
                x2={x}
                y2="464"
                stroke={ink}
                strokeWidth="1"
                opacity="0.35"
              />
            ))}
            {[130, 230, 330, 410].map((y) => (
              <line
                key={y}
                x1="36"
                y1={y}
                x2="764"
                y2={y}
                stroke={ink}
                strokeWidth="1"
                opacity="0.3"
              />
            ))}

            <rect x="180" y="130" width="320" height="200" fill={`url(#hatch-${uid})`} />
            <rect x="210" y="158" width="260" height="144" fill={ink} />
            <rect x="228" y="176" width="78" height="108" fill="#C4BCB3" />
            <rect x="322" y="176" width="130" height="44" fill={accent} />
            <line x1="322" y1="242" x2="444" y2="242" stroke="#C4BCB3" strokeWidth="2.5" />
            <line x1="322" y1="262" x2="418" y2="262" stroke="#C4BCB3" strokeWidth="1.5" opacity="0.7" />
            <line x1="322" y1="280" x2="395" y2="280" stroke="#C4BCB3" strokeWidth="1.5" opacity="0.7" />

            <text x="54" y="96" fill={ink} fontSize="28" fontFamily="serif" fontStyle="italic">
              Ledger 02
            </text>
            <text x="520" y="94" fill={ink} fontSize="13" fontFamily="monospace" letterSpacing="3">
              99.99% AUDIT
            </text>
            <circle cx="718" cy="86" r="14" fill="none" stroke={accent} strokeWidth="2" />
            <circle cx="718" cy="86" r="5" fill={accent} />
          </svg>
        );

      case "kinetic-prism":
        return (
          <svg
            viewBox="0 0 800 500"
            className="h-full w-full"
            aria-label={caption || "Variable Font Axis Study"}
          >
            <rect width="800" height="500" fill={ink} />
            <rect x="24" y="24" width="752" height="452" fill="none" stroke="#C4BCB3" strokeWidth="1" opacity="0.35" />

            {/* Kinetic typographic repetition */}
            {[0, 1, 2, 3, 4].map((idx) => (
              <g key={idx} transform={`translate(${idx * 14}, ${idx * 12})`} opacity={0.18 + idx * 0.2}>
                <rect
                  x="110"
                  y="78"
                  width="510"
                  height="295"
                  fill="none"
                  stroke={idx === 4 ? accent : "#C4BCB3"}
                  strokeWidth={idx === 4 ? "2.4" : "1.2"}
                />
              </g>
            ))}

            <text
              x="400"
              y="265"
              textAnchor="middle"
              fill="#C4BCB3"
              fontSize="132"
              fontFamily="serif"
              fontStyle="italic"
              letterSpacing="-6"
            >
              Aa Bb
            </text>
            <circle cx="630" cy="145" r="24" fill={accent} />
            <line x1="80" y1="418" x2="720" y2="418" stroke="#C4BCB3" strokeWidth="1" opacity="0.4" />
            <text x="80" y="446" fill="#C4BCB3" fontSize="12" fontFamily="monospace" letterSpacing="3">
              AXIS: WGHT 400..900 // VELOCITY BOUND 120HZ
            </text>
          </svg>
        );

      case "chronicle-index":
        return (
          <svg
            viewBox="0 0 800 500"
            className="h-full w-full"
            aria-label={caption || "Archival Column Segmentation"}
          >
            <rect width="800" height="500" fill={bg} />
            <rect x="44" y="34" width="712" height="432" fill="#C4BCB3" stroke={ink} strokeWidth="2" />
            <line x1="44" y1="106" x2="756" y2="106" stroke={ink} strokeWidth="2" />
            <text x="68" y="82" fill={ink} fontSize="34" fontFamily="serif" fontWeight="bold">
              THE DAILY ARCHIVE
            </text>
            <rect x="598" y="54" width="134" height="32" fill={accent} />
            <text x="665" y="75" textAnchor="middle" fill="#C4BCB3" fontSize="12" fontFamily="monospace" fontWeight="bold">
              INDEXED: 1.2M
            </text>

            {/* Newspaper segmented columns */}
            <rect x="72" y="132" width="210" height="190" fill={ink} />
            <circle cx="177" cy="227" r="54" fill="none" stroke="#C4BCB3" strokeWidth="1.5" />
            <circle cx="177" cy="227" r="22" fill={accent} />
            {[0, 1, 2, 3, 4].map((row) => (
              <line
                key={`c1-${row}`}
                x1="72"
                y1={348 + row * 20}
                x2="282"
                y2={348 + row * 20}
                stroke={ink}
                strokeWidth="2"
                opacity="0.7"
              />
            ))}

            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((row) => (
              <line
                key={`c2-${row}`}
                x1="318"
                y1={142 + row * 30}
                x2="518"
                y2={142 + row * 30}
                stroke={ink}
                strokeWidth={row % 3 === 0 ? "4" : "1.5"}
                opacity={row % 3 === 0 ? "0.9" : "0.55"}
              />
            ))}

            <rect x="550" y="132" width="180" height="296" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="6 4" />
            <rect x="568" y="152" width="144" height="118" fill={ink} opacity="0.12" />
            <text x="640" y="216" textAnchor="middle" fill={ink} fontSize="14" fontFamily="monospace">
              OCR BBOX 04
            </text>
            <line x1="568" y1="296" x2="712" y2="296" stroke={ink} strokeWidth="2" />
            <line x1="568" y1="322" x2="684" y2="322" stroke={ink} strokeWidth="1.5" />
            <line x1="568" y1="348" x2="700" y2="348" stroke={ink} strokeWidth="1.5" />
          </svg>
        );

      case "spectrograph":
        return (
          <svg
            viewBox="0 0 800 500"
            className="h-full w-full"
            aria-label={caption || "Harmonic Waveform Engraving"}
          >
            <rect width="800" height="500" fill={bg} />
            <rect x="30" y="30" width="740" height="440" fill="none" stroke={ink} strokeWidth="1.5" />
            {Array.from({ length: 16 }).map((_, i) => {
              const yBase = 85 + i * 22;
              const amp = Math.sin((i + 1) * 0.45) * 28 + 14;
              return (
                <path
                  key={i}
                  d={`M 60 ${yBase} Q 180 ${yBase - amp}, 300 ${yBase} T 540 ${yBase} T 740 ${yBase}`}
                  fill="none"
                  stroke={i === 7 || i === 8 ? accent : ink}
                  strokeWidth={i === 7 || i === 8 ? "2.6" : "1.2"}
                  opacity={i === 7 || i === 8 ? 1 : 0.72}
                />
              );
            })}
            <circle cx="400" cy="250" r="110" fill="none" stroke={ink} strokeWidth="1.2" strokeDasharray="4 4" />
            <text x="58" y="452" fill={ink} fontSize="12" fontFamily="monospace" letterSpacing="3">
              DSP // FFT HARMONIC PLOT — 48KHZ
            </text>
          </svg>
        );

      case "atelier-orbit":
        return (
          <svg
            viewBox="0 0 800 500"
            className="h-full w-full"
            aria-label={caption || "Accessible Primitive Matrix"}
          >
            <rect width="800" height="500" fill={bg} />
            <rect x="40" y="40" width="720" height="420" fill="none" stroke={ink} strokeWidth="1.5" />
            <g transform="translate(400,250)">
              <circle r="175" fill="none" stroke={ink} strokeWidth="1.5" />
              <circle r="125" fill="none" stroke={ink} strokeWidth="1" strokeDasharray="5 5" />
              <circle r="72" fill={ink} />
              <circle r="24" fill={accent} />
              <ellipse rx="235" ry="70" transform="rotate(-18)" fill="none" stroke={ink} strokeWidth="1.4" />
              <ellipse rx="235" ry="70" transform="rotate(18)" fill="none" stroke={accent} strokeWidth="1.4" />
              <circle cx="175" cy="0" r="8" fill={ink} />
              <circle cx="-175" cy="0" r="8" fill={accent} />
            </g>
            <text x="64" y="80" fill={ink} fontSize="12" fontFamily="monospace" letterSpacing="3">
              PRIMITIVE MATRIX // WCAG AAA
            </text>
          </svg>
        );

      case "editorial-portrait":
        return (
          <svg
            viewBox="0 0 540 680"
            className="h-full w-full"
            aria-label={caption || "Monochrome Engraved Editorial Portrait"}
          >
            <defs>
              <pattern
                id={`engraving-${uid}`}
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(28)"
              >
                <line x1="0" y1="0" x2="0" y2="6" stroke={ink} strokeWidth="1.2" opacity="0.28" />
              </pattern>
              <pattern
                id={`crosshatch-${uid}`}
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
              >
                <line x1="0" y1="0" x2="8" y2="8" stroke={ink} strokeWidth="0.9" opacity="0.22" />
                <line x1="8" y1="0" x2="0" y2="8" stroke={ink} strokeWidth="0.9" opacity="0.16" />
              </pattern>
            </defs>

            <rect width="540" height="680" fill={bg} />
            <rect x="20" y="20" width="500" height="640" fill={`url(#engraving-${uid})`} stroke={ink} strokeWidth="1.5" />

            {/* Sunburst halo / studio print frame */}
            <circle cx="270" cy="255" r="165" fill="#C4BCB3" stroke={ink} strokeWidth="1.5" />
            <circle cx="270" cy="255" r="142" fill={`url(#crosshatch-${uid})`} stroke={ink} strokeWidth="1" strokeDasharray="3 4" />

            {/* Stylized editorial silhouette portrait */}
            <g fill={ink}>
              {/* Sculptural shoulders & tailored lapel */}
              <path d="M 88 640 C 102 495, 165 442, 270 442 C 375 442, 438 495, 452 640 Z" />
              {/* Cream collar cut */}
              <polygon points="222,445 270,545 318,445" fill="#C4BCB3" />
              {/* Neck */}
              <rect x="238" y="346" width="64" height="108" rx="20" fill={ink} />
              {/* Hair back sweep */}
              <path d="M 164 252 C 160 155, 215 110, 270 110 C 325 110, 380 155, 376 252 C 376 325, 355 375, 336 392 L 204 392 C 185 375, 164 325, 164 252 Z" />
            </g>

            {/* Face engraving plane */}
            <path
              d="M 205 224 C 205 174, 232 150, 270 150 C 308 150, 335 174, 335 224 C 335 292, 308 352, 270 352 C 232 352, 205 292, 205 224 Z"
              fill="#C4BCB3"
              stroke={ink}
              strokeWidth="2.2"
            />
            {/* Editorial glasses / eyes */}
            <rect x="223" y="222" width="38" height="24" rx="4" fill="none" stroke={ink} strokeWidth="2.4" />
            <rect x="279" y="222" width="38" height="24" rx="4" fill="none" stroke={ink} strokeWidth="2.4" />
            <line x1="261" y1="232" x2="279" y2="232" stroke={ink} strokeWidth="2.4" />
            <circle cx="242" cy="234" r="4" fill={ink} />
            <circle cx="298" cy="234" r="4" fill={ink} />
            <path d="M 270 236 L 265 276 L 276 278" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
            <path d="M 250 304 Q 270 314 290 304" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />

            {/* Terracotta studio stamp */}
            <circle cx="436" cy="108" r="32" fill="none" stroke={accent} strokeWidth="2" />
            <text x="436" y="104" textAnchor="middle" fill={accent} fontSize="10" fontFamily="monospace" fontWeight="bold">
              PRESS
            </text>
            <text x="436" y="118" textAnchor="middle" fill={accent} fontSize="10" fontFamily="monospace" fontWeight="bold">
              2026
            </text>

            <text x="38" y="638" fill="#C4BCB3" fontSize="11" fontFamily="monospace" letterSpacing="3">
              PORTRAIT PLATE // ARCHIVE NO. 01
            </text>
          </svg>
        );

      case "manifesto-plate":
        return (
          <svg
            viewBox="0 0 900 540"
            className="h-full w-full"
            aria-label={caption || "Engineering & Editorial Studio Plate"}
          >
            <defs>
              <pattern
                id={`grid-${uid}`}
                width="36"
                height="36"
                patternUnits="userSpaceOnUse"
              >
                <path d="M 36 0 L 0 0 0 36" fill="none" stroke={ink} strokeWidth="0.8" opacity="0.22" />
              </pattern>
            </defs>
            <rect width="900" height="540" fill={bg} />
            <rect width="900" height="540" fill={`url(#grid-${uid})`} />

            {/* Large central mechanical/architectural prism */}
            <rect x="44" y="44" width="812" height="452" fill="none" stroke={ink} strokeWidth="1.5" />
            <g stroke={ink} fill="none">
              <circle cx="450" cy="270" r="188" strokeWidth="1.6" />
              <circle cx="450" cy="270" r="136" strokeDasharray="6 6" strokeWidth="1.2" />
              <polygon points="450,82 612,364 288,364" strokeWidth="2" fill="#C4BCB3" fillOpacity="0.65" />
              <polygon points="450,458 612,176 288,176" strokeWidth="1.4" strokeDasharray="4 4" />
            </g>

            {/* Offset paper card overlapping */}
            <rect x="128" y="138" width="215" height="140" fill={ink} />
            <text x="150" y="182" fill="#C4BCB3" fontSize="12" fontFamily="monospace" letterSpacing="2">
              SYSTEM STATUS
            </text>
            <text x="150" y="226" fill={accent} fontSize="34" fontFamily="serif" fontStyle="italic">
              60–120 Hz
            </text>
            <line x1="150" y1="248" x2="318" y2="248" stroke="#C4BCB3" strokeWidth="1" opacity="0.5" />

            <rect x="572" y="294" width="216" height="122" fill="#C4BCB3" stroke={ink} strokeWidth="2" />
            <circle cx="598" cy="322" r="7" fill={accent} />
            <text x="615" y="326" fill={ink} fontSize="12" fontFamily="monospace" fontWeight="bold">
              STATIC + MOTION
            </text>
            <line x1="592" y1="354" x2="764" y2="354" stroke={ink} strokeWidth="2" />
            <line x1="592" y1="376" x2="732" y2="376" stroke={ink} strokeWidth="1.2" />
            <line x1="592" y1="394" x2="704" y2="394" stroke={ink} strokeWidth="1.2" />
          </svg>
        );

      case "collage-detail":
        return (
          <svg
            viewBox="0 0 600 440"
            className="h-full w-full"
            aria-label={caption || "Editorial Composition Study"}
          >
            <rect width="600" height="440" fill={bg} />
            <rect x="26" y="26" width="548" height="388" fill="none" stroke={ink} strokeWidth="1.5" />
            <rect x="64" y="64" width="290" height="290" fill={ink} />
            <circle cx="209" cy="209" r="96" fill="#C4BCB3" />
            <path d="M 209 113 A 96 96 0 0 1 305 209 L 209 209 Z" fill={accent} />
            <rect x="312" y="130" width="210" height="218" fill="#C4BCB3" stroke={ink} strokeWidth="2" />
            <text x="336" y="180" fill={ink} fontSize="28" fontFamily="serif" fontStyle="italic">
              Print Craft
            </text>
            <line x1="336" y1="205" x2="494" y2="205" stroke={ink} strokeWidth="1.5" />
            <line x1="336" y1="230" x2="478" y2="230" stroke={ink} strokeWidth="1.2" />
            <line x1="336" y1="252" x2="452" y2="252" stroke={ink} strokeWidth="1.2" />
            <line x1="336" y1="274" x2="466" y2="274" stroke={ink} strokeWidth="1.2" />
          </svg>
        );

      case "collage-specimen":
      default:
        return (
          <svg
            viewBox="0 0 640 720"
            className="h-full w-full"
            aria-label={caption || "Architectural Print Specimen"}
          >
            <rect width="640" height="720" fill={ink} />
            <rect x="28" y="28" width="584" height="664" fill="none" stroke="#C4BCB3" strokeWidth="1.2" opacity="0.4" />
            <circle cx="320" cy="300" r="196" fill="none" stroke="#C4BCB3" strokeWidth="1.4" />
            <circle cx="320" cy="300" r="136" fill="none" stroke={accent} strokeWidth="2" />
            <line x1="60" y1="300" x2="580" y2="300" stroke="#C4BCB3" strokeWidth="1" opacity="0.45" />
            <line x1="320" y1="60" x2="320" y2="540" stroke="#C4BCB3" strokeWidth="1" opacity="0.45" />
            <rect x="198" y="178" width="244" height="244" transform="rotate(45 320 300)" fill="none" stroke="#C4BCB3" strokeWidth="1.5" />
            <circle cx="320" cy="300" r="32" fill={accent} />
            <text x="64" y="610" fill="#C4BCB3" fontSize="44" fontFamily="serif" fontStyle="italic">
              Edition IV
            </text>
            <text x="64" y="648" fill="#C4BCB3" fontSize="12" fontFamily="monospace" letterSpacing="3" opacity="0.72">
              SWISS GRID // INK & PAPER SYSTEM
            </text>
          </svg>
        );
    }
  };

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      {renderGraphic()}
    </div>
  );
}
