/**
 * ============================================================================
 * CENTRAL PORTFOLIO DATA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Swap in your own name, links, bio, skills, experience, testimonials, and
 * projects in ~2 minutes right here. Every page, navigation menu, card,
 * marquee, and static case-study route reads directly from this file.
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
  // 1. PERSONAL IDENTITY & HEADER / FOOTER DETAILS
  //    Replace all values below with your own details.
  // --------------------------------------------------------------------------
  profile: {
    // Full name used in page titles, bio, and footer copyright
    fullName: "Elena Vance",
    // Short signature wordmark centered inside the fixed top navigation bar
    wordmark: "Elena Vance",
    // Giant edge-to-edge inverted display masthead on the Home page
    // (Single surname or short 1-2 words looks most authentic in print style)
    mastheadTitle: "VANCE",
    // City & country displayed on the left of the fixed top navigation bar
    location: "AMSTERDAM, NL",
    // IANA timezone used for the live clock in the Curtain Navigation footer
    timeZone: "Europe/Amsterdam",
    // Contact email used in About page, Copy Email action, and Marquee CTA
    email: "hello@elenavance.dev",
    // Availability indicator shown on About & Contact page
    availabilityLabel: "AVAILABLE FOR SELECT ROLES & COLLABORATIONS — Q2 2026",
    // Primary headline & SEO metadata
    headline: "Interactive Developer & AI Product Engineer",
    siteDescription:
      "Editorial paper portfolio showcasing software engineering, AI systems, full-stack applications, and tactile web interactions.",
    // Stacked headline in Section 3 (Left Column)
    aboutHeadlineTop: "INTERACTIVE",
    aboutHeadlineBottom: "DEVELOPER!",
    // Drop-cap intro paragraph in Section 3 (Left Column)
    aboutDropCap:
      "I engineer expressive, high-precision digital products at the intersection of applied machine learning, full-stack architecture, and editorial web craft. Every interface is treated like printed matter—structured with clear hierarchy, tactile motion, and relentless attention to latency.",
    // Massive multi-line condensed statement in Section 3 (Right Column)
    manifestoLines: [
      "CREATIVE ENGINEER",
      "INTERACTIVE UI",
      "FULL-STACK BUILDER",
      "BASED IN AMSTERDAM",
    ],
    // Giant wordmark in Section 4 (Left 70% beside circular "ALL WORK" stamp)
    sectionWordmark: "CRAFT",
    // Extended bio & philosophy for the /about page
    extendedBio: [
      "With over six years designing and shipping production software, my work bridges systems engineering and visual restraint. Rather than treating AI pipelines and frontend motion as separate worlds, I build unified product experiences where model intelligence feels immediate, legible, and calm.",
      "Across startups and research studios, I have architected real-time inference workspaces, Next.js design systems, and WebGL-assisted data storytelling tools—always prioritizing accessibility, clean TypeScript foundations, and enduring craftsmanship.",
    ],
    resumeUrl: "#resume-placeholder",
  },

  // --------------------------------------------------------------------------
  // 2. SOCIAL & EXTERNAL LINKS (used in CurtainMenu & Footer)
  // --------------------------------------------------------------------------
  socials: [
    { label: "GITHUB", href: "https://github.com/your-username" },
    { label: "LINKEDIN", href: "https://linkedin.com/in/your-username" },
    { label: "X / TWITTER", href: "https://x.com/your-username" },
    { label: "READ.CV", href: "https://read.cv/your-username" },
  ] satisfies SocialLink[],

  // --------------------------------------------------------------------------
  // 3. SECTION 5: 4-COLUMN PRINT LEDGER (KEY NUMBERS / ACCOLADES)
  // --------------------------------------------------------------------------
  ledgerStats: [
    { numeral: "06", topLabel: "YEARS OF", bottomLabel: "ENGINEERING" },
    { numeral: "18", topLabel: "SHIPPED", bottomLabel: "PRODUCTS" },
    { numeral: "04", topLabel: "DESIGN", bottomLabel: "SYSTEMS" },
    { numeral: "99", topLabel: "LIGHTHOUSE", bottomLabel: "PERFORMANCE" },
  ] satisfies LedgerStat[],

  // --------------------------------------------------------------------------
  // 4. SECTION 6: ASYMMETRIC MAGAZINE COLLAGE COPY
  // --------------------------------------------------------------------------
  collageSection: {
    leftDropCap:
      "Great software carries the quiet authority of good typography. Beneath every smooth micro-interaction lies disciplined state management, deterministic layout rhythm, and careful performance budgeting—so delight never comes at the cost of clarity or speed.",
    rightHeadingTop: "SYSTEMS",
    rightHeadingBottom: "IN PRINT",
    pullQuote:
      "“Digital craft should feel as deliberate as ink pressed onto archival paper—structured, tactile, and impossible to ignore.”",
    captionCode: "FIG. 04 — EDITORIAL ARCHITECTURE & MOTION STUDY",
  },

  // --------------------------------------------------------------------------
  // 5. SECTION 7: INTERACTIVE EXPANDABLE STACKED CARDS (ENDORSEMENTS)
  // --------------------------------------------------------------------------
  endorsements: [
    {
      id: "card-1",
      issueNumber: "NO. 01",
      quote:
        "Elena brings rare dual fluency: she can fine-tune a retrieval pipeline in the morning and ship an Awwwards-grade React interaction before evening standup.",
      author: "MARCUS HENDRIKS",
      role: "VP of Engineering",
      company: "VERIDIAN LABS",
    },
    {
      id: "card-2",
      issueNumber: "NO. 02",
      quote:
        "Her obsession with editorial hierarchy, edge-case polish, and zero-jank motion elevated our entire flagship product launch from good to unforgettable.",
      author: "SOPHIE LAURENT",
      role: "Head of Design",
      company: "ATELIER NORD",
    },
    {
      id: "card-3",
      issueNumber: "NO. 03",
      quote:
        "Rarely do you find a full-stack engineer who thinks so deeply about typographic cadence, accessibility, and latency budgets at the exact same time.",
      author: "DAVID CHEN",
      role: "Staff Product Architect",
      company: "KINETIC AI",
    },
    {
      id: "card-4",
      issueNumber: "NO. 04",
      quote:
        "Working alongside Elena transformed how our design and ML teams collaborate. Complex model outputs became intuitive, calm interfaces overnight.",
      author: "HANNAH KOWALSKI",
      role: "Founder & CTO",
      company: "FOLIO SYSTEMS",
    },
  ] satisfies EndorsementCard[],

  // --------------------------------------------------------------------------
  // 6. SECTION 8: INFINITE MARQUEE CALL TO ACTION
  // --------------------------------------------------------------------------
  marquee: {
    prefixText: "Let's create something together",
    ctaLabel: "EMAIL ME",
  },

  // --------------------------------------------------------------------------
  // 7. PROJECTS ARCHIVE (6 PROJECTS -> HOME TOP 2, BOTTOM 2, /work ALL 6)
  //    Edit or add items here; slugs generate /work/[slug] automatically!
  // --------------------------------------------------------------------------
  projects: [
    {
      slug: "synapse-canvas",
      title: "SYNAPSE CANVAS",
      shortTitle: "SYNAPSE CANVAS",
      isNew: true,
      year: "2026",
      role: "Lead AI & Frontend Engineer",
      client: "Veridian AI",
      category: "AI & ML",
      summary:
        "Spatial multi-agent research workspace turning fragmented LLM prompts into structured visual citations and branching notebooks.",
      artworkVariant: "neural-lattice",
      artworkCaption: "PLATE I — SPATIAL RAG TOPOLOGY",
      techStack: ["Next.js", "TypeScript", "PyTorch", "FastAPI", "Framer Motion"],
      overview:
        "Conventional linear chat boxes break down during deep technical research. Synapse Canvas replaces single-thread prompting with a tactile two-dimensional workspace where engineers compare model hypotheses, inspect vector citations side by side, and export reproducible briefs.",
      architecture:
        "Built a hybrid vector + BM25 retrieval backend paired with a virtualized React canvas capable of rendering 400+ interactive citation nodes at 60 FPS. Streaming tokens update isolated graph branches without triggering parent re-renders.",
      metrics: [
        { label: "RETRIEVAL PRECISION", value: "96.4%" },
        { label: "MEDIAN LATENCY", value: "145ms" },
        { label: "ACTIVE RESEARCHERS", value: "28K+" },
      ],
      liveUrl: "https://example.com/synapse-canvas",
      githubUrl: "https://github.com/your-username/synapse-canvas",
    },
    {
      slug: "monolith-ledger",
      title: "MONOLITH LEDGER",
      shortTitle: "MONOLITH LEDGER",
      isNew: true,
      year: "2025",
      role: "Staff Full-Stack Engineer",
      client: "Nordic Treasury",
      category: "FULL-STACK",
      summary:
        "High-contrast real-time treasury & audit workbench engineered for sub-second cross-currency reconciliations and calm readability.",
      artworkVariant: "monolith-grid",
      artworkCaption: "PLATE II — DETERMINISTIC GRID SYSTEM",
      techStack: ["TypeScript", "Next.js", "PostgreSQL", "Tailwind CSS", "tRPC"],
      overview:
        "Financial operations teams frequently endure cluttered, blinking spreadsheets that invite costly human errors. Monolith Ledger translates dense multi-currency reconciliation pipelines into an editorial print-inspired ledger where anomalies surface cleanly.",
      architecture:
        "Designed an event-sourced ledger schema with idempotent settlement workers and optimistic UI mutations. Implemented keyboard-first command palettes, tabular-numeral alignment, and zero-CLS virtualized tables.",
      metrics: [
        { label: "RECONCILIATION SPEED", value: "4.8x" },
        { label: "DAILY VOLUME", value: "$140M" },
        { label: "AUDIT ACCURACY", value: "99.99%" },
      ],
      liveUrl: "https://example.com/monolith-ledger",
      githubUrl: "https://github.com/your-username/monolith-ledger",
    },
    {
      slug: "kinetic-type-engine",
      title: "KINETIC TYPE ENGINE",
      shortTitle: "KINETIC TYPE",
      isNew: false,
      year: "2025",
      role: "Creative Technologist",
      client: "Atelier Nord",
      category: "3D & MOTION",
      summary:
        "Browser-native variable font choreography and GSAP scroll physics toolkit crafting editorial micro-interactions at 120Hz.",
      artworkVariant: "kinetic-prism",
      artworkCaption: "PLATE III — VARIABLE AXIS CHOREOGRAPHY",
      techStack: ["GSAP", "Lenis", "React", "Canvas 2D", "CSS Houdini"],
      overview:
        "Atelier Nord needed an expressive interactive exhibition system for their annual digital typography showcase without shipping multi-megabyte WebGL bundles that stall mobile devices.",
      architecture:
        "Engineered a lightweight timeline controller binding scroll velocity from Lenis to variable font axes, SVG displacement masks, and clipped paper reveals—sustaining 60–120 FPS while respecting prefers-reduced-motion.",
      metrics: [
        { label: "BUNDLE FOOTPRINT", value: "38KB" },
        { label: "LIGHTHOUSE SCORE", value: "100" },
        { label: "FRAME STABILITY", value: "120 FPS" },
      ],
      liveUrl: "https://example.com/kinetic-type",
      githubUrl: "https://github.com/your-username/kinetic-type",
    },
    {
      slug: "chronicle-semantic-search",
      title: "CHRONICLE ARCHIVE",
      shortTitle: "CHRONICLE",
      isNew: false,
      year: "2024",
      role: "Full-Stack & ML Engineer",
      client: "Open Press Foundation",
      category: "AI & ML",
      summary:
        "Multimodal semantic indexing engine unlocking 80 years of archival broadsheets via OCR layout segmentation and hybrid search.",
      artworkVariant: "chronicle-index",
      artworkCaption: "PLATE IV — ARCHIVAL COLUMN SEGMENTATION",
      techStack: ["Python", "Transformers", "Next.js", "Qdrant", "TypeScript"],
      overview:
        "Historical newspaper archives store columns in complex multi-article layouts that break standard text extraction. Chronicle recovers exact bounding regions, headlines, and illustrated plates into a searchable digital reading room.",
      architecture:
        "Trained a custom document-layout detector to isolate articles, captions, and mastheads before embedding chunks into a hybrid vector index served behind a static-first Next.js reader interface.",
      metrics: [
        { label: "PAGES INDEXED", value: "1.2M" },
        { label: "OCR ACCURACY", value: "98.1%" },
        { label: "QUERY TIME", value: "92ms" },
      ],
      liveUrl: "https://example.com/chronicle-archive",
      githubUrl: "https://github.com/your-username/chronicle-archive",
    },
    {
      slug: "spectrograph-audio-lab",
      title: "SPECTROGRAPH LAB",
      shortTitle: "SPECTROGRAPH",
      isNew: false,
      year: "2024",
      role: "Creative Frontend Engineer",
      client: "Klangwerk Studio",
      category: "3D & MOTION",
      summary:
        "Real-time WebAudio synthesizer and engraved harmonic plotter transforming modular sound patches into print-ready posters.",
      artworkVariant: "spectrograph",
      artworkCaption: "PLATE V — HARMONIC WAVEFORM ENGRAVING",
      techStack: ["WebAudio API", "TypeScript", "SVG", "Framer Motion", "Tailwind"],
      overview:
        "Sound designers rarely have tactile ways to document modular patches visually. Spectrograph Lab listens directly to live WebAudio nodes and plots high-precision vector frequency engravings exportable straight to print.",
      architecture:
        "Built zero-allocation ring buffers feeding custom FFT analyzers on an AnimationFrame scheduler, rendering crisp SVG polyline manifolds with deterministic ink-weight modulation.",
      metrics: [
        { label: "AUDIO LATENCY", value: "<8ms" },
        { label: "VECTOR EXPORTS", value: "14K+" },
        { label: "COMMUNITY STARS", value: "3.4K" },
      ],
      liveUrl: "https://example.com/spectrograph-lab",
      githubUrl: "https://github.com/your-username/spectrograph-lab",
    },
    {
      slug: "atelier-design-system",
      title: "ATELIER UI KIT",
      shortTitle: "ATELIER UI",
      isNew: false,
      year: "2023",
      role: "Senior Design Engineer",
      client: "Folio Systems",
      category: "FULL-STACK",
      summary:
        "Accessible, token-driven React component architecture powering 14 internal SaaS tools with strict WCAG AAA keyboard ergonomics.",
      artworkVariant: "atelier-orbit",
      artworkCaption: "PLATE VI — ACCESSIBLE PRIMITIVE MATRIX",
      techStack: ["React", "TypeScript", "Radix Primitives", "Tailwind CSS", "Playwright"],
      overview:
        "Rapid product expansion fractured UI consistency across four engineering squads. Atelier UI consolidated 42 primitives into a single rigorously typed, keyboard-accessible library without stifling brand craft.",
      architecture:
        "Authored polymorphic React primitives with automated visual regression tests, CSS custom-property theming, and zero-runtime styling tokens compiled directly to Tailwind.",
      metrics: [
        { label: "UI CODE REDUCTION", value: "-54%" },
        { label: "A11Y COMPLIANCE", value: "WCAG AAA" },
        { label: "SQUAD ADOPTION", value: "100%" },
      ],
      liveUrl: "https://example.com/atelier-ui",
      githubUrl: "https://github.com/your-username/atelier-ui",
    },
  ] satisfies Project[],

  // --------------------------------------------------------------------------
  // 8. EXPERIENCE & EDUCATION TIMELINE (PAGE 4: /about)
  // --------------------------------------------------------------------------
  experience: [
    {
      period: "2024 — PRESENT",
      role: "Senior AI & Creative Software Engineer",
      organization: "Veridian AI",
      location: "Amsterdam, NL",
      summary:
        "Leading frontend architecture and applied LLM product interfaces for collaborative research workflows.",
      highlights: [
        "Architected Synapse Canvas, scaling real-time streaming workspaces to 28,000+ researchers.",
        "Cut UI rendering overhead by 62% through selective state subscriptions and memoized graph layouts.",
      ],
    },
    {
      period: "2022 — 2024",
      role: "Full-Stack Product Engineer",
      organization: "Nordic Treasury",
      location: "Amsterdam, NL",
      summary:
        "Built deterministic financial workbenches, TypeScript APIs, and accessible enterprise design systems.",
      highlights: [
        "Delivered Monolith Ledger end-to-end across React, TypeScript, and PostgreSQL.",
        "Established automated Playwright accessibility & visual regression gates across CI/CD.",
      ],
    },
    {
      period: "2020 — 2022",
      role: "Frontend & Motion Engineer",
      organization: "Atelier Nord Digital",
      location: "Rotterdam, NL",
      summary:
        "Partnered with editorial brands and startups to craft bespoke Next.js sites, interactive exhibitions, and GSAP motion systems.",
      highlights: [
        "Shipped 10+ custom interactive web experiences achieving 98+ Lighthouse scores.",
        "Mentored junior developers on semantic HTML, fluid typography, and progressive enhancement.",
      ],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      period: "2018 — 2020",
      degree: "M.Sc. Computer Science — Human-Centered AI",
      institution: "University of Amsterdam",
      focus: "Thesis on Interactive Information Retrieval & Visual Explanations for Language Models",
    },
    {
      period: "2014 — 2018",
      degree: "B.Sc. Software Engineering",
      institution: "Delft University of Technology",
      focus: "Distributed Systems, Computer Graphics & Interface Design",
    },
  ] satisfies EducationItem[],

  // --------------------------------------------------------------------------
  // 9. CATEGORIZED TECHNICAL SKILLS (PAGE 4: /about)
  // --------------------------------------------------------------------------
  skills: [
    {
      category: "Frontend & Motion",
      code: "01",
      items: [
        "Next.js (App Router)",
        "React 19 & TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "GSAP & ScrollTrigger",
        "Lenis Smooth Scroll",
        "WCAG Accessibility",
        "Design Systems",
      ],
    },
    {
      category: "Backend & Systems",
      code: "02",
      items: [
        "Node.js & Python",
        "FastAPI & REST/GraphQL",
        "PostgreSQL & Redis",
        "Event-Driven Workers",
        "Docker & CI/CD",
        "Playwright Testing",
        "Edge Caching & CDN",
        "Vercel Deployment",
      ],
    },
    {
      category: "AI & 3D",
      code: "03",
      items: [
        "PyTorch & Transformers",
        "RAG & Hybrid Retrieval",
        "Vector Databases",
        "LLM Agent Workflows",
        "Canvas 2D & SVG",
        "Three.js & WebGL",
        "GLSL Shaders",
        "WebAudio DSP",
      ],
    },
  ] satisfies SkillGroup[],

  // --------------------------------------------------------------------------
  // 10. EDITION / FOOTER METADATA
  // --------------------------------------------------------------------------
  footer: {
    copyrightYear: "2026",
    editionNote: "VOL. IV — DIGITAL EDITION",
  },
};
