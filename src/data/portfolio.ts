/**
 * ============================================================================
 * CENTRAL PORTFOLIO DATA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Web Developer & Computer Engineer broadsheet portfolio configuration.
 * Every page, curtain menu, card, marquee, and static case-study route reads
 * directly from this file.
 * ============================================================================
 */

export type ProjectCategory = "AI & ML" | "FULL-STACK" | "3D & MOTION";

export type ArtworkVariant =
  | "neural-lattice"
  | "monolith-grid"
  | "kinetic-prism"
  | "chronicle-index"
  | "spectrograph"
  | "atelier-orbit"
  | "editorial-portrait"
  | "manifesto-plate"
  | "collage-detail"
  | "collage-specimen";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  isNew?: boolean;
  year: string;
  role: string;
  client: string;
  category: ProjectCategory;
  summary: string;
  artworkVariant: ArtworkVariant;
  imagePath?: string;
  detailImagePath?: string;
  artworkCaption: string;
  techStack: string[];
  overview: string;
  architecture: string;
  metrics: ProjectMetric[];
  liveUrl: string;
  githubUrl: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  focus: string;
}

export interface SkillGroup {
  category: string;
  code: string;
  items: string[];
}

export interface EndorsementCard {
  id: string;
  issueNumber: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface LedgerStat {
  numeral: string;
  topLabel: string;
  bottomLabel: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const PORTFOLIO_DATA = {
  // --------------------------------------------------------------------------
  // 1. PERSONAL IDENTITY & EDITORIAL HEADLINES
  // --------------------------------------------------------------------------
  profile: {
    fullName: "Engr. Mariyam Bushra",
    wordmark: "The Paper Portfolio",
    // 7-letter masthead fills the full-bleed inverted nameplate just like MIRANDA
    mastheadTitle: "MARIYAM",
    location: "Worldwide · UTC+5",
    timeZone: "Asia/Karachi",
    email: "hello@mariyam.dev",
    availabilityLabel: "AVAILABLE FOR ENGINEERING ROLES & WEB BUILDS — 2026",
    headline: "Computer Engineer & Full-Stack Web Developer",
    siteDescription:
      "Editorial broadsheet portfolio of a Computer Engineer & Web Developer showcasing systems architecture, WebGL graphics, edge AI, and full-stack products.",

    // Section 3 (Left 35% Column)
    aboutHeadlineTop: "WEB & APP",
    aboutHeadlineBottom: "ENGINEER!",
    portraitImage: "/images/portrait-tall.jpg",
    aboutDropCap:
      "As a Computer Engineer and full-stack web developer, I build interactive web applications, multi-device UI templates, and low-level systems software—uniting clean TypeScript architecture, WebGL motion, and scalable backends.",

    // Section 3 (Right 65% Column)
    heroStudioImage: "/images/project-3.jpg",
    manifestoLines: [
      "WEB & APP DEVELOPER",
      "COMPUTER ENGINEER",
      "UI TEMPLATE ARCHITECT",
      "FULL-STACK & WEBGL.",
    ],

    // Section 4 (76% Giant Inverted Block + 24% Circular Ink Stamp)
    sectionWordmark: "WEBAPPS",
    stampCircularText: "WEB & APP TEMPLATES • COMPUTER ENGINEERING • 2026 • ",

    // Section 5 (Right 35% Column — Think, Code / Ship + All Work Oval)
    processHeadlineTop: "ARCHITECT, CODE",
    processHeadlineBottom: "DEPLOY",
    processDropCap:
      "Great software starts with first principles. I design clean APIs, deterministic state machines, and high-frame-rate UIs that hold up under real production load.",
    processParagraphTwo:
      "From Rust and C++ compute kernels to Next.js edge applications and GSAP motion choreography, every layer is profiled for memory safety, sub-50ms latency, and visual clarity.",
    panoramicImage: "/images/project-6.jpg",

    // Extended Biography for /about page
    extendedBio: [
      "Trained in computer engineering and passionate about modern web architecture, my work connects hardware-aware performance with tactile editorial interfaces. Rather than treating backend reliability and frontend craft as separate silos, I engineer cohesive products end to end.",
      "Across full-stack TypeScript platforms, WebAssembly toolchains, and embedded telemetry consoles, I focus on deterministic execution, accessible typography, and measurable performance benchmarks.",
    ],
    resumeUrl: "https://github.com/Mariyam457",
  },

  // --------------------------------------------------------------------------
  // 2. SOCIAL LINKS (Curtain Menu & Single-Row Footer)
  // --------------------------------------------------------------------------
  socials: [
    { label: "GITHUB", href: "https://github.com/Mariyam457" },
    { label: "LINKEDIN", href: "https://www.linkedin.com" },
    { label: "X / TWITTER", href: "https://x.com" },
    { label: "CODEPEN", href: "https://codepen.io" },
  ] satisfies SocialLink[],

  // --------------------------------------------------------------------------
  // 3. SECTION 6: 4-COLUMN ENGINEERING MILESTONES SCOREBOARD STRIP
  // --------------------------------------------------------------------------
  ledgerStats: [
    { numeral: "14", topLabel: "PRODUCTION", bottomLabel: "SYSTEMS" },
    { numeral: "99", topLabel: "LIGHTHOUSE", bottomLabel: "SCORE" },
    { numeral: "8", topLabel: "OPEN SOURCE", bottomLabel: "REPOS" },
    { numeral: "6", topLabel: "HARDWARE", bottomLabel: "BUILDS" },
  ] satisfies LedgerStat[],

  // --------------------------------------------------------------------------
  // 4. SECTION 7: "THE PIXEL PERFECT ENGINEER" POSTER COLLAGE
  // --------------------------------------------------------------------------
  collageSection: {
    wordOne: "THE",
    wordTwo: "PIXEL",
    wordThree: "PERFECT",
    wordFour: "ENGINEER",
    topLeftImage: "/images/project-1.jpg",
    topRightImage: "/images/project-4.jpg",
    trophyImage: "/images/project-5.jpg",
    creditsTop:
      "Over the past 5+ years spanning computer engineering and full-stack web delivery, I've architected production platforms powered by TypeScript, Rust,",
    creditsHighlight: "WEBGL & AI",
    creditsBottom:
      "Next.js, WebAssembly, Three.js, GSAP, PostgreSQL, and low-latency edge runtimes.",
  },

  // --------------------------------------------------------------------------
  // 5. SECTION 8: 4 OVERLAPPING DASHED-BORDER ENDORSEMENT CARDS
  // --------------------------------------------------------------------------
  endorsements: [
    {
      id: "card-1",
      issueNumber: "NO. 01",
      quote:
        "Mariyam combines deep computer engineering fundamentals with sharp frontend taste—delivering sub-50ms dashboards that feel effortless.",
      author: "SAMIR PATEL",
      role: "Principal Systems Architect",
      company: "HYPERION CLOUD",
    },
    {
      id: "card-2",
      issueNumber: "NO. 02",
      quote:
        "Rarely do you find an engineer who can write lock-free WebAssembly parsers in the morning and polish GSAP scroll physics by afternoon.",
      author: "SOPHIE VERRES",
      role: "VP of Engineering",
      company: "KINETIC LABS",
    },
    {
      id: "card-3",
      issueNumber: "NO. 03",
      quote:
        "Clean TypeScript abstractions, zero-regression CI gates, and crystal-clear architecture docs. Working together raised our whole team's bar.",
      author: "DAVID CHEN",
      role: "Staff Infrastructure Lead",
      company: "VERTEX CORE",
    },
    {
      id: "card-4",
      issueNumber: "NO. 04",
      quote:
        "Turned our noisy hardware telemetry stream into an intuitive, 120Hz real-time web console with impeccable reliability.",
      author: "ELENA KOWALSKI",
      role: "Head of Embedded Systems",
      company: "SILICON BENCH",
    },
  ] satisfies EndorsementCard[],

  // --------------------------------------------------------------------------
  // 6. INFINITE MARQUEE CALL TO ACTION
  // --------------------------------------------------------------------------
  marquee: {
    prefixText: "Let's engineer something together",
    ctaLabel: "EMAIL ME",
  },

  // --------------------------------------------------------------------------
  // 7. PROJECTS ARCHIVE (6 PROJECTS -> HOME STRIPS, /work, & /work/[slug])
  // --------------------------------------------------------------------------
  projects: [
    {
      slug: "neural-kernel",
      title: "NEURAL KERNEL",
      shortTitle: "NEURAL KERNEL",
      isNew: true,
      year: "2026",
      role: "Systems & ML Engineer",
      client: "Edge Silicon Lab",
      category: "AI & ML",
      summary:
        "Low-latency C++20 and WebGPU tensor runtime compiling quantized transformer kernels straight to browser compute shaders and edge FPGA accelerators.",
      artworkVariant: "neural-lattice",
      imagePath: "/images/project-1.jpg",
      detailImagePath: "/images/project-4.jpg",
      artworkCaption: "PLATE I — AI WORKFLOW SAAS WEB & TABLET TEMPLATE",
      techStack: ["C++20", "WebGPU", "TypeScript", "FPGA", "ONNX"],
      overview:
        "Running multi-billion-parameter inference close to hardware sensors normally forces teams into brittle Python servers. Neural Kernel compiles static computation graphs into lightweight WebGPU shaders and quantized FPGA bitstreams.",
      architecture:
        "Engineered zero-copy ring buffers over SharedArrayBuffer paired with custom WGSL matrix-multiply kernels and a browser telemetry profiler capturing kernel occupancy at 120Hz.",
      metrics: [
        { label: "INFERENCE LATENCY", value: "4.2ms" },
        { label: "MEMORY FOOTPRINT", value: "-64%" },
        { label: "THROUGHPUT", value: "180 tok/s" },
      ],
      liveUrl: "https://github.com/Mariyam457",
      githubUrl: "https://github.com/Mariyam457",
    },
    {
      slug: "hyperion-mesh",
      title: "HYPERION MESH",
      shortTitle: "HYPERION MESH",
      isNew: true,
      year: "2026",
      role: "Full-Stack & Distributed Engineer",
      client: "Hyperion Cloud",
      category: "FULL-STACK",
      summary:
        "Fault-tolerant Raft consensus telemetry plane and edge service mesh visualizing sub-millisecond gRPC routing across bare-metal clusters.",
      artworkVariant: "monolith-grid",
      imagePath: "/images/project-2.jpg",
      detailImagePath: "/images/project-1.jpg",
      artworkCaption: "PLATE II — CLOUD CLUSTER WEB & MOBILE APP TEMPLATE",
      techStack: ["Go", "Next.js", "TypeScript", "gRPC", "PostgreSQL"],
      overview:
        "Debugging split-brain elections and tail-latency spikes across regional Kubernetes nodes is painful in flat log tables. Hyperion Mesh turns live Raft heartbeats into an inspectable topology console.",
      architecture:
        "Built a Go control-plane collector streaming compressed protobuf diffs over WebSockets into a virtualized Next.js canvas capable of rendering 5,000+ live service edges smoothly.",
      metrics: [
        { label: "P99 ROUTING", value: "0.8ms" },
        { label: "CLUSTER NODES", value: "2,400+" },
        { label: "UPTIME SLA", value: "99.99%" },
      ],
      liveUrl: "https://github.com/Mariyam457",
      githubUrl: "https://github.com/Mariyam457",
    },
    {
      slug: "geodesic-gl",
      title: "GEODESIC GL",
      shortTitle: "GEODESIC GL",
      isNew: false,
      year: "2025",
      role: "Graphics & Web Engineer",
      client: "Spatial CAD Studio",
      category: "3D & MOTION",
      summary:
        "Procedural WebGL2 and Three.js spatial graphics engine rendering adaptive signed-distance meshes and cloth-physics shaders at 120 FPS.",
      artworkVariant: "kinetic-prism",
      imagePath: "/images/project-3.jpg",
      detailImagePath: "/images/project-5.jpg",
      artworkCaption: "PLATE III — INTERACTIVE 3D WEBGL SHOWCASE TEMPLATE",
      techStack: ["Three.js", "GLSL", "TypeScript", "GSAP", "WebGL2"],
      overview:
        "Browser-based CAD previews frequently stall on heavy STL payloads and flat Lambert shading. Geodesic GL replaces static uploads with mathematical signed-distance fields evaluated directly on the GPU.",
      architecture:
        "Authored custom raymarched fragment shaders, instanced wireframe buffers, and Lenis scroll-scrubbed camera splines maintaining locked frame pacing across desktop and mobile GPUs.",
      metrics: [
        { label: "FRAME RATE", value: "120Hz" },
        { label: "DRAW CALLS", value: "12" },
        { label: "BUNDLE WEIGHT", value: "38KB" },
      ],
      liveUrl: "https://github.com/Mariyam457",
      githubUrl: "https://github.com/Mariyam457",
    },
    {
      slug: "chronos-ast",
      title: "CHRONOS AST",
      shortTitle: "CHRONOS AST",
      isNew: true,
      year: "2025",
      role: "Compiler & Tooling Developer",
      client: "Open Source DevTools",
      category: "FULL-STACK",
      summary:
        "Browser-native Rust and WebAssembly AST workbench mapping TypeScript bundle graphs, dead branches, and heap allocations in real time.",
      artworkVariant: "chronicle-index",
      imagePath: "/images/project-4.jpg",
      detailImagePath: "/images/project-2.jpg",
      artworkCaption: "PLATE IV — DEVELOPER IDE & AST ANALYZER APP TEMPLATE",
      techStack: ["Rust", "WebAssembly", "React", "TypeScript", "Tailwind CSS"],
      overview:
        "Inspecting bundler treemaps rarely reveals why tree-shaking failed inside nested barrel exports. Chronos AST parses full monorepo dependency graphs client-side in milliseconds.",
      architecture:
        "Compiled a custom Rust SWC visitor to WebAssembly running inside a dedicated Web Worker, streaming interactive symbol-dependency maps straight to the React UI.",
      metrics: [
        { label: "PARSE SPEED", value: "140K LOC/s" },
        { label: "BUNDLE SAVINGS", value: "-41%" },
        { label: "GITHUB STARS", value: "2.9K" },
      ],
      liveUrl: "https://github.com/Mariyam457",
      githubUrl: "https://github.com/Mariyam457",
    },
    {
      slug: "spectrograph-dsp",
      title: "SPECTROGRAPH DSP",
      shortTitle: "SPECTROGRAPH",
      isNew: false,
      year: "2024",
      role: "Embedded & WebAudio Engineer",
      client: "Klangwerk Hardware",
      category: "AI & ML",
      summary:
        "Zero-allocation WebAudio DSP engine and hardware logic-analyzer visualizer plotting live Lissajous harmonic waveforms to crisp vector SVG.",
      artworkVariant: "spectrograph",
      imagePath: "/images/project-5.jpg",
      detailImagePath: "/images/project-6.jpg",
      artworkCaption: "PLATE V — AUDIO SYNTH & WAVEFORM WEB APP TEMPLATE",
      techStack: ["WebAudio API", "WebUSB", "TypeScript", "SVG", "Next.js"],
      overview:
        "Hardware synth designers and DSP engineers need deterministic spectral feedback without installing bulky desktop oscilloscope suites.",
      architecture:
        "Implemented lock-free AudioWorklet ring buffers and WebUSB probe streaming feeding an AnimationFrame FFT plotter that exports archival SVG schematics.",
      metrics: [
        { label: "AUDIO LATENCY", value: "<6ms" },
        { label: "FFT BINS", value: "4096" },
        { label: "EXPORTS SAVED", value: "18K+" },
      ],
      liveUrl: "https://github.com/Mariyam457",
      githubUrl: "https://github.com/Mariyam457",
    },
    {
      slug: "vortex-runtime",
      title: "VORTEX RUNTIME",
      shortTitle: "VORTEX RUNTIME",
      isNew: false,
      year: "2024",
      role: "Systems & Frontend Architect",
      client: "Vortex Compute",
      category: "3D & MOTION",
      summary:
        "Deterministic WebAssembly micro-VM orchestration console pairing live register snapshots with a keyboard-first broadsheet observability UI.",
      artworkVariant: "atelier-orbit",
      imagePath: "/images/project-6.jpg",
      detailImagePath: "/images/project-4.jpg",
      artworkCaption: "PLATE VI — DESIGN SYSTEM & RUNTIME CONSOLE TEMPLATE",
      techStack: ["Next.js", "WebAssembly", "Redis", "TypeScript", "Playwright"],
      overview:
        "Sandboxed edge compute platforms demand instant cold-start diagnostics and rewindable execution traces for untrusted tenant workloads.",
      architecture:
        "Built a snapshot-driven micro-VM timeline inspector with sub-20ms state scrubbing, accessible keyboard shortcuts, and automated Playwright visual regression gates.",
      metrics: [
        { label: "COLD START", value: "11ms" },
        { label: "A11Y STANDARD", value: "WCAG AAA" },
        { label: "AVAILABILITY", value: "99.99%" },
      ],
      liveUrl: "https://github.com/Mariyam457",
      githubUrl: "https://github.com/Mariyam457",
    },
  ] satisfies Project[],

  // --------------------------------------------------------------------------
  // 8. EXPERIENCE & EDUCATION TIMELINE (PAGE 4: /about)
  // --------------------------------------------------------------------------
  experience: [
    {
      period: "2024 — PRESENT",
      role: "Full-Stack Web Developer & Systems Engineer",
      organization: "Independent Engineering Studio",
      location: "Worldwide · Remote",
      summary:
        "Architecting high-performance Next.js platforms, WebGL/GSAP interactive experiences, and low-latency AI tooling for technology teams.",
      highlights: [
        "Shipped production TypeScript & Next.js builds sustaining 99 Lighthouse performance.",
        "Engineered custom WebAssembly & Three.js visualization pipelines for developer tools.",
      ],
    },
    {
      period: "2022 — 2024",
      role: "Software & Systems Engineer",
      organization: "Hyperion Cloud Systems",
      location: "Remote",
      summary:
        "Built distributed telemetry dashboards, Go/gRPC microservices, and deterministic UI state machines for bare-metal infrastructure.",
      highlights: [
        "Cut frontend bundle size by 44% while rendering 2,000+ live cluster nodes at 60Hz.",
        "Established end-to-end Playwright testing and zero-downtime edge deployments.",
      ],
    },
    {
      period: "2020 — 2022",
      role: "Junior Computer Engineer (Embedded & Web)",
      organization: "Silicon Bench Labs",
      location: "Hybrid",
      summary:
        "Developed C/C++ firmware diagnostics, WebUSB hardware bridges, and real-time browser oscilloscope interfaces.",
      highlights: [
        "Delivered cross-platform WebUSB tooling eliminating legacy native driver installs.",
      ],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      period: "2018 — 2022",
      degree: "B.S. Computer Engineering",
      institution: "Faculty of Engineering & Computing",
      focus: "Computer Architecture, Embedded Systems, Operating Systems & Full-Stack Web",
    },
    {
      period: "2022 — 2024",
      degree: "Specialization — Distributed Systems & Graphics",
      institution: "Independent Research & Open Source",
      focus: "WebAssembly Runtimes, WebGL/GLSL Shaders, Compiler Tooling & Edge AI",
    },
  ] satisfies EducationItem[],

  // --------------------------------------------------------------------------
  // 9. CATEGORIZED TECHNICAL SKILLS (PAGE 4: /about)
  // --------------------------------------------------------------------------
  skills: [
    {
      category: "Web & Motion",
      code: "01",
      items: [
        "Next.js & React 19",
        "TypeScript & Tailwind",
        "GSAP & ScrollTrigger",
        "Three.js & WebGL2",
        "Lenis Smooth Scroll",
        "Framer Motion",
        "REST & GraphQL",
        "WCAG Accessibility",
      ],
    },
    {
      category: "Computer Engineering",
      code: "02",
      items: [
        "C / C++20 & Rust",
        "Digital Logic & FPGA",
        "Microcontrollers & WebUSB",
        "OS & Concurrency",
        "Computer Architecture",
        "WebAssembly (WASM)",
        "Network Protocols",
        "Memory Profiling",
      ],
    },
    {
      category: "Systems & AI",
      code: "03",
      items: [
        "Node.js & Go",
        "PostgreSQL & Redis",
        "WebGPU & GLSL",
        "Compiler AST Tooling",
        "Docker & Linux",
        "Playwright CI/CD",
        "WebAudio DSP",
        "Edge Inference",
      ],
    },
  ] satisfies SkillGroup[],

  // --------------------------------------------------------------------------
  // 10. EDITION / FOOTER METADATA
  // --------------------------------------------------------------------------
  footer: {
    copyrightYear: "2026",
    editionNote: "VOL. IV — ENGINEERING EDITION",
  },
};
