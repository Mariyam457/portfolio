"use client";

interface TechLogoProps {
  name: string;
  size?: number;
  className?: string;
}

/**
 * Renders accurate vector brand & engineering marks for web, systems, and
 * hardware technologies across the About skills matrix and Case Study stack.
 */
export function TechLogo({ name, size = 18, className = "" }: TechLogoProps) {
  const key = name.toLowerCase();

  // Next.js (diagonal slash N inside circle)
  if (key.includes("next")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <circle cx="12" cy="12" r="10.5" fill="#1C1C19" />
        <path
          d="M8.5 16.5V7.5L17.2 18.8M15.5 7.5V13.2"
          stroke="#F4EFE9"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // React (3 orbital ellipses + nucleus)
  if (key.includes("react")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <circle cx="12" cy="12" r="2.1" fill="#087EA4" />
        <g stroke="#087EA4" strokeWidth="1.4" fill="none">
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </g>
      </svg>
    );
  }

  // TypeScript (TS badge)
  if (key.includes("typescript") || key === "ts") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <rect x="2" y="2" width="20" height="20" rx="2.5" fill="#3178C6" />
        <path
          d="M7.2 11.4H12.4M9.8 11.4V18M17.8 12.2C17.2 11.6 16.3 11.3 15.4 11.4C14.3 11.5 13.7 12.1 13.7 12.9C13.7 14.5 18 14.2 18 16.4C18 17.5 17 18.2 15.5 18.2C14.4 18.2 13.5 17.8 13 17.2"
          stroke="#FFFFFF"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // Tailwind CSS (twin curved waves)
  if (key.includes("tailwind")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path
          d="M12 6C8.8 6 6.8 7.6 6 10.8C7.2 9.2 8.6 8.6 10.2 9C11.1 9.2 11.8 9.9 12.5 10.6C13.7 11.8 15.1 13.2 18 13.2C21.2 13.2 23.2 11.6 24 8.4C22.8 10 21.4 10.6 19.8 10.2C18.9 10 18.2 9.3 17.5 8.6C16.3 7.4 14.9 6 12 6ZM6 13.2C2.8 13.2 0.8 14.8 0 18C1.2 16.4 2.6 15.8 4.2 16.2C5.1 16.4 5.8 17.1 6.5 17.8C7.7 19 9.1 20.4 12 20.4C15.2 20.4 17.2 18.8 18 15.6C16.8 17.2 15.4 17.8 13.8 17.4C12.9 17.2 12.2 16.5 11.5 15.8C10.3 14.6 8.9 13.2 6 13.2Z"
          fill="#0284C7"
        />
      </svg>
    );
  }

  // GSAP (GreenSock dynamic arc + bolt)
  if (key.includes("gsap") || key.includes("scrolltrigger")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <circle cx="12" cy="12" r="10" fill="#15803D" />
        <path
          d="M15.8 8.6A5.2 5.2 0 1 0 17 13.5H12.5V11.2H19.4"
          stroke="#ECFDF5"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // Three.js / WebGL2 / GLSL (subdivided triangular pyramid)
  if (key.includes("three") || key.includes("webgl") || key.includes("glsl")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <g stroke="#1C1C19" strokeWidth="1.5" strokeLinejoin="round" fill="none">
          <polygon points="4,4 21,9 9,21" />
          <polygon points="10.2,10 15.5,11.6 11.8,15.3" />
          <line x1="4" y1="4" x2="10.2" y2="10" />
          <line x1="21" y1="9" x2="15.5" y2="11.6" />
          <line x1="9" y1="21" x2="11.8" y2="15.3" />
        </g>
      </svg>
    );
  }

  // Framer Motion (geometric ribbon M/arrow)
  if (key.includes("framer")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path d="M5 3H19V9H12L5 3Z" fill="#1C1C19" />
        <path d="M5 9H12L19 15H5V9Z" fill="#5B21B6" />
        <path d="M5 15H12V21L5 15Z" fill="#1C1C19" />
      </svg>
    );
  }

  // Lenis Smooth Scroll
  if (key.includes("lenis")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <rect x="2.5" y="2.5" width="19" height="19" rx="9.5" fill="none" stroke="#1C1C19" strokeWidth="1.8" />
        <path
          d="M6.5 14C8.5 9.5 11.5 9.5 12.5 12C13.5 14.5 16 14.5 17.5 10"
          stroke="#B43B12"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  // Rust (gear cog + R)
  if (key.includes("rust")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <circle cx="12" cy="12" r="8" fill="none" stroke="#B43B12" strokeWidth="2.4" strokeDasharray="2.5 1.8" />
        <circle cx="12" cy="12" r="5.5" fill="#1C1C19" />
        <path
          d="M9.5 15.5V8.5H12.8C14 8.5 14.7 9.1 14.7 10.2C14.7 11.2 14 11.8 12.8 11.8H9.5M12.5 11.8L14.8 15.5"
          stroke="#F4EFE9"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // C / C++20 (Blue hexagon)
  if (key.includes("c++") || key.startsWith("c /")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
        <path
          d="M11.8 9.2A3.6 3.6 0 1 0 11.8 14.8M15 12H18M16.5 10.5V13.5"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  // WebAssembly (WASM notch square)
  if (key.includes("webassembly") || key.includes("wasm")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path
          d="M14.5 2.5C14.5 4 13.4 5 12 5C10.6 5 9.5 4 9.5 2.5H3V21.5H21V2.5H14.5Z"
          fill="#654FF0"
        />
        <path
          d="M6.5 12L7.8 17.5L9.4 13.2L11 17.5L12.3 12M14.2 17.5L15.8 12L17.4 17.5M14.7 15.8H16.9"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // Node.js (Green hexagon)
  if (key.includes("node")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" fill="#339933" />
        <path
          d="M9.5 15V9L14.5 15V9"
          stroke="#FFFFFF"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // Go (Gopher cyan badge)
  if (key === "go" || key.includes("& go") || key.startsWith("go ")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <rect x="2" y="5.5" width="20" height="13" rx="6.5" fill="#00ADD8" />
        <path
          d="M9.8 10.2C8.4 9.8 7 10.6 7 12C7 13.5 8.3 14.3 9.7 13.8V12.2H8.5M14.8 10A2 2 0 1 0 14.8 14A2 2 0 1 0 14.8 10Z"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // PostgreSQL (blue cylinder/shield)
  if (key.includes("postgres")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <ellipse cx="12" cy="6.5" rx="7.5" ry="3.5" fill="#336791" />
        <path
          d="M4.5 6.5V17.5C4.5 19.4 7.9 21 12 21C16.1 21 19.5 19.4 19.5 17.5V6.5"
          fill="#336791"
          fillOpacity="0.85"
          stroke="#1E3A5F"
          strokeWidth="1.4"
        />
        <path d="M4.5 12C4.5 13.9 7.9 15.5 12 15.5C16.1 15.5 19.5 13.9 19.5 12" stroke="#FFFFFF" strokeWidth="1.3" fill="none" />
      </svg>
    );
  }

  // Redis (stacked prism layers)
  if (key.includes("redis")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <polygon points="12,13 21,16.5 12,20 3,16.5" fill="#A41E11" />
        <polygon points="12,9.2 21,12.7 12,16.2 3,12.7" fill="#DC382D" />
        <polygon points="12,5 21,8.5 12,12 3,8.5" fill="#EF4444" />
      </svg>
    );
  }

  // Docker (containers + whale hull)
  if (key.includes("docker")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <g fill="#2496ED">
          <rect x="6" y="7" width="3" height="2.6" rx="0.3" />
          <rect x="9.6" y="7" width="3" height="2.6" rx="0.3" />
          <rect x="9.6" y="10" width="3" height="2.6" rx="0.3" />
          <rect x="13.2" y="10" width="3" height="2.6" rx="0.3" />
          <rect x="6" y="10" width="3" height="2.6" rx="0.3" />
          <path d="M2.5 13.5H18.5C19.8 13.5 21 12.6 21.5 11.4C22.2 12.2 22.3 13.4 21.8 14.3C20.4 17.5 16.5 19.5 11.5 19.5C5.8 19.5 2.5 16.6 2.5 13.5Z" />
        </g>
      </svg>
    );
  }

  // Playwright (twin stage masks)
  if (key.includes("playwright")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path d="M3 5.5L11 4V13.5C11 16.5 7 18.5 3 16.5V5.5Z" fill="#2EAD33" />
        <path d="M13 6.5L21 8V16.5C21 19 17 20.5 13 18.5V6.5Z" fill="#E25A1C" />
      </svg>
    );
  }

  // GraphQL / REST APIs (hex lattice)
  if (key.includes("graphql") || key.includes("rest")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <g stroke="#E10098" strokeWidth="1.4" fill="none">
          <polygon points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5" />
          <polygon points="12,3 19.8,16.5 4.2,16.5" />
        </g>
        <circle cx="12" cy="3" r="1.6" fill="#E10098" />
        <circle cx="19.8" cy="16.5" r="1.6" fill="#E10098" />
        <circle cx="4.2" cy="16.5" r="1.6" fill="#E10098" />
      </svg>
    );
  }

  // FPGA / Hardware / Silicon / Architecture / Microcontrollers
  if (
    key.includes("fpga") ||
    key.includes("logic") ||
    key.includes("microcontroller") ||
    key.includes("architecture") ||
    key.includes("webusb")
  ) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <rect x="6.5" y="6.5" width="11" height="11" rx="1.2" fill="#1C1C19" />
        <rect x="9.5" y="9.5" width="5" height="5" fill="#B43B12" />
        <g stroke="#1C1C19" strokeWidth="1.6" strokeLinecap="round">
          <line x1="9" y1="3" x2="9" y2="6" />
          <line x1="12" y1="3" x2="12" y2="6" />
          <line x1="15" y1="3" x2="15" y2="6" />
          <line x1="9" y1="18" x2="9" y2="21" />
          <line x1="12" y1="18" x2="12" y2="21" />
          <line x1="15" y1="18" x2="15" y2="21" />
          <line x1="3" y1="9" x2="6" y2="9" />
          <line x1="3" y1="15" x2="6" y2="15" />
          <line x1="18" y1="9" x2="21" y2="9" />
          <line x1="18" y1="15" x2="21" y2="15" />
        </g>
      </svg>
    );
  }

  // WebGPU / AI / ONNX / Edge Inference (3D cube + spark)
  if (key.includes("webgpu") || key.includes("onnx") || key.includes("inference") || key.includes("ai")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <polygon points="12,2.5 20.5,7.3 12,12 3.5,7.3" fill="#B43B12" />
        <polygon points="3.5,7.3 12,12 12,21.5 3.5,16.7" fill="#1C1C19" />
        <polygon points="20.5,7.3 12,12 12,21.5 20.5,16.7" fill="#57534E" />
      </svg>
    );
  }

  // WebAudio / DSP / SVG Waveform
  if (key.includes("webaudio") || key.includes("dsp") || key.includes("svg")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#1C1C19" />
        <path
          d="M5 12H7.5L9.5 6.5L12 17.5L14.5 8.5L16.5 14L19 12"
          stroke="#B43B12"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // gRPC / Network / Protocols / Linux / OS / Compiler / Accessibility fallback
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect x="2.5" y="3.5" width="19" height="17" rx="2" fill="#1C1C19" />
      <path
        d="M6.5 9.5L10 12.2L6.5 15M12 15H17.5"
        stroke="#C4BCB3"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
