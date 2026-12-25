/**
 * ============================================================================
 * CENTRAL PORTFOLIO DATA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit your name, location, email, bio, projects, experience, testimonials,
 * and social links right here in ~2 minutes. Every page, curtain menu, card,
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
  imagePath?: string;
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
  // 1. PERSONAL IDENTITY & EDITORIAL HEADLINES (REPLACE WITH YOUR DETAILS)
  // --------------------------------------------------------------------------
  profile: {
    fullName: "Clara Laurent",
    wordmark: "The Paper Portfolio",
    // 7-letter masthead fills the full-bleed inverted nameplate just like MIRANDA
    mastheadTitle: "LAURENT",
    location: "Amsterdam, NL",
    timeZone: "Europe/Amsterdam",
    email: "hello@claralaurent.dev",
    availabilityLabel: "AVAILABLE FOR SELECT ROLES & COLLABORATIONS — 2026",
    headline: "Interactive Developer, AI Engineer & Digital Art Director",
    siteDescription:
      "Editorial broadsheet paper portfolio showcasing creative software engineering, AI systems, full-stack architecture, and motion craft.",

    // Section 3 (Left 35% Column)
    aboutHeadlineTop: "INTERACTIVE",
    aboutHeadlineBottom: "ARTIST!",
    portraitImage: "/images/portrait-tall.jpg",
    aboutDropCap:
      "As a multidisciplinary engineer and interactive designer, I'm passionate about creating iconic digital experiences through motion, typography, and creative coding for ambitious teams and studios around the world.",

    // Section 3 (Right 65% Column)
    heroStudioImage: "/images/hero-studio.jpg",
    manifestoLines: [
      "DIGITAL ART DIRECTOR",
      "INTERACTIVE DESIGNER",
      "CREATIVE DEVELOPER",
      "BASED IN AMSTERDAM, NL.",
    ],

    // Section 4 (76% Giant Inverted Block + 24% Circular Ink Stamp)
    sectionWordmark: "WEBSITE",
    stampCircularText: "THE PAPER PORTFOLIO • ARCHIVAL EDITION • 2026 • ",

    // Section 5 (Right 35% Column — Think, Create / Deliver + All Work Oval)
    processHeadlineTop: "THINK, CREATE",
    processHeadlineBottom: "DELIVER",
    processDropCap:
      "A strong project is created by deep collaboration. I design, develop, and deliver websites and intelligent products that drive real outcomes and win industry recognition.",
    processParagraphTwo:
      "Like an artisan, I like to start from raw matter and give life to an iconic product that makes your brand stand out, starting from a clear technical and visual strategy that guides vision to reality.",
    panoramicImage: "/images/brutalist-courtyard.jpg",

    // Extended Biography for /about page
    extendedBio: [
      "With over six years designing and shipping production software, my work bridges systems engineering and visual restraint. Rather than treating AI pipelines and frontend motion as separate worlds, I build unified digital experiences where intelligence feels immediate, tactile, and calm.",
      "Across product studios and technology teams, I have architected real-time inference workspaces, Next.js design systems, and motion-driven web flagships—always prioritizing clean TypeScript foundations, accessibility, and enduring craft.",
    ],
    resumeUrl: "#resume-placeholder",
  },

  // --------------------------------------------------------------------------
  // 2. SOCIAL LINKS (Curtain Menu & Single-Row Footer)
  // --------------------------------------------------------------------------
  socials: [
    { label: "TWITTER", href: "https://x.com/your-username" },
    { label: "INSTAGRAM", href: "https://instagram.com/your-username" },
    { label: "DRIBBBLE", href: "https://dribbble.com/your-username" },
    { label: "GITHUB", href: "https://github.com/your-username" },
  ] satisfies SocialLink[],

  // --------------------------------------------------------------------------
  // 3. SECTION 6: 4-COLUMN AWARDS / MILESTONES SCOREBOARD STRIP
  // --------------------------------------------------------------------------
  ledgerStats: [
    { numeral: "9", topLabel: "SITE OF THE DAY", bottomLabel: "AWARDS" },
    { numeral: "1", topLabel: "SITE OF THE MONTH", bottomLabel: "WINNERS" },
    { numeral: "6", topLabel: "FWA OF THE DAY", bottomLabel: "AWARDS" },
    { numeral: "8", topLabel: "ACCLAIMED", bottomLabel: "MENTIONS" },
  ] satisfies LedgerStat[],

  // --------------------------------------------------------------------------
  // 4. SECTION 7: "THE PIXEL PERFECT ARTISAN" POSTER COLLAGE
  // --------------------------------------------------------------------------
  collageSection: {
    wordOne: "THE",
    wordTwo: "PIXEL",
    wordThree: "PERFECT",
    wordFour: "ARTISAN",
    topLeftImage: "/images/project-1.jpg",
    topRightImage: "/images/project-4.jpg",
    trophyImage: "/images/project-3.jpg",
    creditsTop:
      "Over the past 6+ years, I've teamed up with high-profile clients and engineering partners globally, earning mentions & recognition from digital platforms like The FWA,",
    creditsHighlight: "AWWWARDS",
    creditsBottom:
      "Communication Arts, Site Inspire, Behance, Codrops and many others.",
  },

  // --------------------------------------------------------------------------
  // 5. SECTION 8: 4 OVERLAPPING DASHED-BORDER ENDORSEMENT CARDS
  // --------------------------------------------------------------------------
  endorsements: [
    {
      id: "card-1",
      issueNumber: "NO. 01",
      quote:
        "Blurring the line between design & dev, Clara has an uncanny eye for detail and relentless execution in everything she ships.",
      author: "SAM DAY",
      role: "Creative Director & Designer",
      company: "STUDIO DAY",
    },
    {
      id: "card-2",
      issueNumber: "NO. 02",
      quote:
        "Clara's eye for typography, motion physics, and architectural polish turned our flagship launch into an unforgettable digital artifact.",
      author: "SOPHIE VERRES",
      role: "Art Director",
      company: "ATELIER NORD",
    },
    {
      id: "card-3",
      issueNumber: "NO. 03",
      quote:
        "High-craft creative engineering from first prototype to production build. Working together elevated our entire product standard.",
      author: "BRUNO ARIZIO",
      role: "Creative Director",
      company: "STUDIO BA",
    },
    {
      id: "card-4",
      issueNumber: "NO. 04",
      quote:
        "A very promising creative engineer and interactive developer with natural taste for tactile motion, clean code, and editorial rhythm.",
      author: "ELENA KOWALSKI",
      role: "VP of Product",
      company: "VERIDIAN LABS",
    },
  ] satisfies EndorsementCard[],

  // --------------------------------------------------------------------------
  // 6. INFINITE MARQUEE CALL TO ACTION
  // --------------------------------------------------------------------------
  marquee: {
    prefixText: "Let's create something together",
    ctaLabel: "EMAIL ME",
  },

  // --------------------------------------------------------------------------
  // 7. PROJECTS ARCHIVE (6 PROJECTS -> HOME STRIPS, /work, & /work/[slug])
  // --------------------------------------------------------------------------
  projects: [
    {
      slug: "avro-ko",
      title: "AVRO | KO",
      shortTitle: "AVRO | KO",
      isNew: true,
      year: "2026",
      role: "Lead Creative Developer",
      client: "AvroKO Hospitality",
      category: "3D & MOTION",
      summary:
        "AvroKO is an award-winning global design firm, established itself as a global leader in interior architecture for hospitality, restaurant and bars.",
      artworkVariant: "neural-lattice",
      imagePath: "/images/project-1.jpg",
      artworkCaption: "PLATE I — ARCHITECTURAL HOSPITALITY EXPERIENCE",
      techStack: ["Next.js", "TypeScript", "GSAP", "Lenis", "WebGL"],
      overview:
        "Global architecture and hospitality studios require digital flagships that convey physical warmth, spatial lighting, and material craft rather than sterile corporate grids.",
      architecture:
        "Engineered a tactile broadsheet-inspired editorial grid with custom GSAP scroll timelines, seamless curtain transitions, and zero-CLS progressive image plates running smoothly at 60–120 FPS.",
      metrics: [
        { label: "SITE OF THE DAY", value: "SOTD" },
        { label: "LIGHTHOUSE PERF", value: "99" },
        { label: "SESSION DEPTH", value: "+184%" },
      ],
      liveUrl: "https://example.com/avro-ko",
      githubUrl: "https://github.com/your-username/avro-ko",
    },
    {
      slug: "the-roger-hub",
      title: "THE ROGER HUB",
      shortTitle: "THE ROGER HUB",
      isNew: true,
      year: "2026",
      role: "Interactive Engineer",
      client: "On Running",
      category: "3D & MOTION",
      summary:
        "The Roger Hub is an immersive web experience showcasing the tennis-inspired 'On' sneakers, a collaboration born out of a partnership with Roger Federer.",
      artworkVariant: "monolith-grid",
      imagePath: "/images/project-2.jpg",
      artworkCaption: "PLATE II — SCULPTURAL PRODUCT SHOWCASE",
      techStack: ["React", "TypeScript", "Three.js", "GSAP", "Tailwind CSS"],
      overview:
        "Product storytelling online often falls flat behind static carousels. The Roger Hub turns material details, stitching, and court heritage into a tactile spatial walkthrough.",
      architecture:
        "Synchronized Lenis inertial scroll velocity with multi-angle studio photography sequences, spring-driven hotspot callouts, and instant static route preloading.",
      metrics: [
        { label: "FRAME RATE", value: "120Hz" },
        { label: "FWA RECOGNITION", value: "FOTD" },
        { label: "CONVERSION LIFT", value: "3.2x" },
      ],
      liveUrl: "https://example.com/the-roger-hub",
      githubUrl: "https://github.com/your-username/the-roger-hub",
    },
    {
      slug: "unexpected-time",
      title: "UNEXPECTED TIME",
      shortTitle: "UNEXPECTED TIME",
      isNew: false,
      year: "2025",
      role: "Creative Technologist",
      client: "Chronos Exhibition",
      category: "AI & ML",
      summary:
        "Unexpected Time is a classic-futuristic gamification web experience showcasing the lost history & culture in a world dominated by the virtual reality.",
      artworkVariant: "kinetic-prism",
      imagePath: "/images/project-3.jpg",
      artworkCaption: "PLATE III — ARCHIVAL GAMIFIED CHRONOLOGY",
      techStack: ["Next.js", "TypeScript", "Canvas 2D", "GSAP", "WebAudio"],
      overview:
        "Designed as an interactive museum fable where archival mechanical instruments meet generative storytelling, guiding visitors across five historical chapters.",
      architecture:
        "Built a deterministic state machine coordinating interactive dial puzzles, spatial WebAudio stems, and semantic archival search with zero server latency.",
      metrics: [
        { label: "AVG ENGAGEMENT", value: "6m 40s" },
        { label: "BUNDLE WEIGHT", value: "42KB" },
        { label: "AWWWARDS SCORE", value: "7.82" },
      ],
      liveUrl: "https://example.com/unexpected-time",
      githubUrl: "https://github.com/your-username/unexpected-time",
    },
    {
      slug: "wow-concept",
      title: "WOW CONCEPT",
      shortTitle: "WOW CONCEPT",
      isNew: true,
      year: "2025",
      role: "Full-Stack & UI Engineer",
      client: "WOW Madrid",
      category: "FULL-STACK",
      summary:
        "WOW Concept is a dynamic and interactive shopping experience for a phygital retail concept store based in Madrid, merging physical curation with digital craft.",
      artworkVariant: "chronicle-index",
      imagePath: "/images/project-4.jpg",
      artworkCaption: "PLATE IV — PHYGITAL EDITORIAL COMMERCE",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "GraphQL"],
      overview:
        "WOW Concept bridges physical multi-floor retail installations in Madrid with an editorial online flagship where every collection reads like an art magazine issue.",
      architecture:
        "Architected static-first collection lookbooks paired with optimistic cart drawers, shared-element layout transitions, and sub-100ms edge catalog filtering.",
      metrics: [
        { label: "PAGE TRANSITION", value: "<50ms" },
        { label: "CATALOG SKUS", value: "12K+" },
        { label: "MOBILE SCORE", value: "98" },
      ],
      liveUrl: "https://example.com/wow-concept",
      githubUrl: "https://github.com/your-username/wow-concept",
    },
    {
      slug: "spectrograph-lab",
      title: "SPECTROGRAPH LAB",
      shortTitle: "SPECTROGRAPH",
      isNew: false,
      year: "2024",
      role: "Creative Frontend Engineer",
      client: "Klangwerk Studio",
      category: "AI & ML",
      summary:
        "Real-time WebAudio synthesizer and engraved harmonic plotter transforming modular sound patches into archival broadsheet posters.",
      artworkVariant: "spectrograph",
      imagePath: "/images/project-5.jpg",
      artworkCaption: "PLATE V — HARMONIC WAVEFORM ENGRAVING",
      techStack: ["WebAudio API", "TypeScript", "SVG", "Framer Motion", "Next.js"],
      overview:
        "Sound designers rarely have tactile ways to archive modular synth patches visually. Spectrograph Lab listens to live audio nodes and plots high-precision vector frequency plates.",
      architecture:
        "Built zero-allocation ring buffers feeding custom FFT analyzers on an AnimationFrame scheduler, exporting crisp SVG engravings straight to print.",
      metrics: [
        { label: "AUDIO LATENCY", value: "<8ms" },
        { label: "POSTERS PRINTED", value: "14K+" },
        { label: "GITHUB STARS", value: "3.4K" },
      ],
      liveUrl: "https://example.com/spectrograph-lab",
      githubUrl: "https://github.com/your-username/spectrograph-lab",
    },
    {
      slug: "prada-archive",
      title: "ATELIER ARCHIVE",
      shortTitle: "ATELIER ARCHIVE",
      isNew: false,
      year: "2024",
      role: "Senior Full-Stack Engineer",
      client: "Milan Fashion House",
      category: "FULL-STACK",
      summary:
        "Minimalist-based archival showcase and private seasonal lookbook engineered for ultra-clean typography, speed, and tactile restraint.",
      artworkVariant: "atelier-orbit",
      imagePath: "/images/brutalist-courtyard.jpg",
      artworkCaption: "PLATE VI — MINIMALIST SEASONAL LOOKBOOK",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Radix UI", "Playwright"],
      overview:
        "Luxury archival portals demand whisper-quiet typography, instantaneous filtering across thousands of garments, and zero visual clutter.",
      architecture:
        "Delivered a token-driven accessible component system with keyboard-first navigation, instant static search indexing, and automated Playwright visual regression gates.",
      metrics: [
        { label: "UI LATENCY", value: "16ms" },
        { label: "A11Y STANDARD", value: "WCAG AAA" },
        { label: "UPTIME", value: "99.99%" },
      ],
      liveUrl: "https://example.com/atelier-archive",
      githubUrl: "https://github.com/your-username/atelier-archive",
    },
  ] satisfies Project[],

  // --------------------------------------------------------------------------
  // 8. EXPERIENCE & EDUCATION TIMELINE (PAGE 4: /about)
  // --------------------------------------------------------------------------
  experience: [
    {
      period: "2024 — PRESENT",
      role: "Independent Interactive Developer & Art Director",
      organization: "Paper Studio Amsterdam",
      location: "Amsterdam, NL",
      summary:
        "Partnering with global studios, fashion houses, and AI startups to craft flagship interactive websites and design systems.",
      highlights: [
        "Shipped award-winning Next.js & GSAP experiences sustaining 99+ Lighthouse performance.",
        "Led end-to-end visual direction, motion choreography, and frontend architecture.",
      ],
    },
    {
      period: "2022 — 2024",
      role: "Senior Creative Frontend Engineer",
      organization: "Atelier Nord Digital",
      location: "Amsterdam, NL",
      summary:
        "Engineered high-craft editorial commerce platforms, WebGL product launches, and accessible React component libraries.",
      highlights: [
        "Built custom smooth-scroll & curtain transition engines across 12 flagship launches.",
        "Reduced bundle footprint by 48% while maintaining 60–120Hz animation fidelity.",
      ],
    },
    {
      period: "2020 — 2022",
      role: "Full-Stack Software Engineer",
      organization: "Veridian AI Systems",
      location: "Rotterdam, NL",
      summary:
        "Developed full-stack TypeScript applications, retrieval interfaces, and real-time collaborative workspaces.",
      highlights: [
        "Architected low-latency streaming UIs and automated Playwright CI test suites.",
      ],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      period: "2018 — 2020",
      degree: "M.Sc. Computer Science & Interactive Media",
      institution: "University of Amsterdam",
      focus: "Human-Computer Interaction, Creative Coding & Applied Machine Learning",
    },
    {
      period: "2014 — 2018",
      degree: "B.Sc. Software Engineering & Design",
      institution: "Delft University of Technology",
      focus: "Web Architecture, Computer Graphics & Typography Systems",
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
        "GSAP & ScrollTrigger",
        "Framer Motion",
        "Lenis Smooth Scroll",
        "Editorial Typography",
        "WCAG Accessibility",
      ],
    },
    {
      category: "Backend & Systems",
      code: "02",
      items: [
        "Node.js & Python",
        "REST & GraphQL APIs",
        "PostgreSQL & Redis",
        "Static SSG Architecture",
        "Playwright Testing",
        "Performance Profiling",
        "CI/CD Workflows",
        "Vercel Edge",
      ],
    },
    {
      category: "AI & Creative Code",
      code: "03",
      items: [
        "Three.js & WebGL",
        "Canvas 2D & SVG",
        "GLSL Shaders",
        "WebAudio DSP",
        "LLM & RAG Interfaces",
        "Interactive Data Viz",
        "Art Direction",
        "Design Systems",
      ],
    },
  ] satisfies SkillGroup[],

  // --------------------------------------------------------------------------
  // 10. EDITION / FOOTER METADATA
  // --------------------------------------------------------------------------
  footer: {
    copyrightYear: "2026",
    editionNote: "VOL. IV — ARCHIVAL EDITION",
  },
};
