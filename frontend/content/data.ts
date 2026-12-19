import type { Project, SiteContent } from "@/types/portfolio";

/**
 * CENTRAL CONTENT FILE
 * --------------------
 * Replace every clearly marked placeholder below with Vijayanand's final
 * bio, projects, links, portrait photos, resume PDF, and contact details.
 * No component needs to be edited to swap content.
 */
export const siteContent: SiteContent = {
  meta: {
    siteName: "VIJAYANAND.",
    title: "VIJAYANAND. — Full Stack Web Developer",
    description:
      "Cinematic full-stack engineering portfolio of Vijayanand — building high-performance web applications, scalable APIs, and precision digital interfaces.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    locale: "en_US",
    keywords: [
      "Vijayanand",
      "Full Stack Web Developer",
      "Next.js",
      "React",
      "TypeScript",
      "Django",
      "Node.js",
      "Portfolio",
    ],
  },
  loader: {
    phrase: "THE DEVELOPER YOU NEED.",
    sublabel: "INITIALIZING PORTFOLIO",
  },
  brand: {
    firstName: "VIJAYANAND",
    fullName: "Vijayanand", // [PLACEHOLDER] Replace with full name if desired
    mark: "VIJAYANAND.",
    role: "Full Stack Web Developer", // [PLACEHOLDER] Final role title
    eyebrow: "AVAILABLE FOR SELECT PROJECTS • 2026",
    tagline:
      "Engineering ultra-fast, high-contrast web products from database architecture to cinematic front-end motion.",
    availability: "Open for full-time roles & freelance builds",
    location: "Chennai, India", // [PLACEHOLDER] Replace with location
    timezone: "IST (UTC+5:30)", // [PLACEHOLDER] Replace with timezone
    email: "hello@vijayanand.dev", // [PLACEHOLDER] Replace with real email
    resumeUrl: "/resume-vijayanand.pdf", // [PLACEHOLDER] Drop PDF inside /public
  },
  nav: [
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "About", href: "#about", id: "about" },
    { label: "Services", href: "#services", id: "services" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Contact", href: "#contact", id: "contact" },
  ],
  hero: {
    portraitSrc: "/images/hero-portrait.jpg", // [PLACEHOLDER] Replace with cut-out portrait
    portraitAlt: "Portrait of Vijayanand, Full Stack Web Developer",
    primaryCta: { label: "Explore My Work", href: "#projects" },
    secondaryCta: { label: "Get In Touch", href: "#contact" },
    resumeCtaLabel: "Download Resume",
  },
  stats: [
    {
      id: "projects",
      value: 32,
      suffix: "+",
      label: "PRODUCTION LAUNCHES",
      detail: "Full-stack platforms & interfaces shipped",
    },
    {
      id: "lighthouse",
      value: 98,
      suffix: "%",
      label: "PERFORMANCE SCORE",
      detail: "Average Lighthouse & reliability benchmark",
    },
    {
      id: "users",
      value: 140,
      suffix: "K+",
      label: "USERS REACHED",
      detail: "Combined monthly active product users",
    },
  ],
  marquees: {
    afterHero: [
      "FULL STACK ARCHITECTURE",
      "CINEMATIC INTERFACES",
      "NEXT.JS & REACT",
      "DJANGO & NODE.JS",
      "HIGH-SPEED APIS",
      "CLOUD DEPLOYMENTS",
    ],
    afterProjects: [
      "ENGINEERED FOR SPEED",
      "BUILT TO SCALE",
      "CRAFTED IN DARKNESS",
      "ZERO COMPROMISE UX",
    ],
    afterSkills: [
      "CLEAN CODE",
      "DESIGN SYSTEMS",
      "TYPE SAFETY",
      "REAL-TIME DATA",
      "PRODUCTION READY",
    ],
  },
  projectsSection: {
    eyebrow: "SELECTED WORKS • 2024—2026",
    heading: "PROJECTS.",
    sublabel: "06 CASE STUDIES",
    description:
      "Production systems, SaaS dashboards, and interactive web experiences built for speed, visual authority, and measurable business outcomes.",
  },
  projects: [
    {
      slug: "krono-fintech-analytics",
      title: "Krono Analytics",
      tagline: "Real-time treasury & revenue intelligence cockpit for modern SaaS teams.",
      category: "Full-stack",
      featured: true,
      year: "2026",
      thumbnail: "/images/project-krono.jpg",
      thumbnailAlt: "Krono Analytics dark crimson dashboard interface showcase",
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Node.js", "Tailwind"],
      liveUrl: "https://example.com/krono", // [PLACEHOLDER]
      githubUrl: "https://github.com/vijayanand-dev/krono-analytics", // [PLACEHOLDER]
      accentColor: "#e10600",
      caseStudy: {
        overview:
          "Krono consolidates billing streams, subscription cohorts, and burn-rate projections into one sub-second workspace engineered for finance leads and founders.",
        challenge:
          "Legacy spreadsheets and delayed ETL pipelines forced teams to wait 48 hours for MRR reconciliation while struggling with sluggish multi-million row queries.",
        solution:
          "Architected an incremental PostgreSQL materialized view pipeline behind a typed Node.js ingestion API and a virtualized Next.js App Router dashboard with WebSocket delta updates.",
        architecture: [
          "Next.js App Router with streaming server components for instant shell loads",
          "PostgreSQL time-series partitioning & indexed materialized views",
          "Redis-backed job queue handling webhook deduplication and anomaly alerts",
          "Row-level multi-tenant security and encrypted audit trails",
        ],
        highlights: [
          "Reduced dashboard P95 query latency from 4.2s down to 140ms",
          "Processed 1.8M+ monthly billing events with zero duplicate ledgers",
          "Keyboard-first command palette and exportable board-ready reports",
        ],
        metrics: [
          { label: "P95 Query Latency", value: "140ms" },
          { label: "Monthly Events", value: "1.8M+" },
          { label: "Lighthouse Score", value: "99/100" },
        ],
        duration: "10 Weeks",
        role: "Lead Full Stack Engineer",
        year: "2026",
        client: "Krono Labs [Placeholder]",
      },
    },
    {
      slug: "vellox-flagship-store",
      title: "Vellox Hardware",
      tagline: "High-contrast headless commerce flagship with 3D-like product storytelling.",
      category: "Web",
      featured: true,
      year: "2025",
      thumbnail: "/images/project-vellox.jpg",
      thumbnailAlt: "Vellox Hardware dark flagship e-commerce mockup",
      techStack: ["React", "Next.js", "Tailwind", "Stripe", "Framer Motion"],
      liveUrl: "https://example.com/vellox", // [PLACEHOLDER]
      githubUrl: "https://github.com/vijayanand-dev/vellox-storefront", // [PLACEHOLDER]
      accentColor: "#ff2a2a",
      caseStudy: {
        overview:
          "A bespoke dark-luxury storefront designed for an audio hardware drop brand, marrying cinematic scroll choreography with instant edge-cached checkout.",
        challenge:
          "The client's previous monolith dropped frames on mobile during launch peaks and suffered a 64% cart abandonment rate under flash-sale traffic.",
        solution:
          "Rebuilt as a statically generated Next.js storefront with partial prerendering, GPU-composited motion primitives, and streamlined single-page Stripe checkout.",
        architecture: [
          "Edge-cached product catalog with instant webhook revalidation",
          "Image pipeline serving responsive AVIF assets with zero layout shift",
          "Optimistic cart drawer synchronized across browser tabs",
          "Automated inventory reservation lock preventing oversells",
        ],
        highlights: [
          "38% lift in mobile checkout conversion during launch week",
          "Maintained 60fps scroll choreography across mid-range mobile devices",
          "Zero downtime handling 22K concurrent launch-day visitors",
        ],
        metrics: [
          { label: "Conversion Lift", value: "+38%" },
          { label: "Peak Visitors", value: "22K" },
          { label: "CLS Score", value: "0.00" },
        ],
        duration: "6 Weeks",
        role: "Frontend Architect",
        year: "2025",
        client: "Vellox Acoustics [Placeholder]",
      },
    },
    {
      slug: "neuralforge-workflow-studio",
      title: "NeuralForge",
      tagline: "Visual AI workflow orchestration platform with live streaming execution logs.",
      category: "Full-stack",
      featured: true,
      year: "2026",
      thumbnail: "/images/project-neuralforge.jpg",
      thumbnailAlt: "NeuralForge node graph AI developer platform UI",
      techStack: ["React", "TypeScript", "Python", "Django", "Docker"],
      liveUrl: "https://example.com/neuralforge", // [PLACEHOLDER]
      githubUrl: "https://github.com/vijayanand-dev/neuralforge", // [PLACEHOLDER]
      accentColor: "#ff6a00",
      caseStudy: {
        overview:
          "NeuralForge enables engineering teams to visually chain LLM prompts, vector lookups, and webhook actions with full version control and token cost telemetry.",
        challenge:
          "Developers struggled to debug multi-step AI pipelines across fragmented scripts, making prompt regressions and runaway costs hard to catch.",
        solution:
          "Built a DAG node editor paired with a Django REST & Celery execution engine streaming real-time run diffs over Server-Sent Events.",
        architecture: [
          "Custom canvas graph renderer supporting undo/redo and keyboard shortcuts",
          "Django REST backend orchestrating sandboxed Docker worker tasks",
          "SSE event bus streaming token-by-token latency and cost traces",
          "Encrypted API vault for third-party model keys",
        ],
        highlights: [
          "Cut average AI workflow debugging time by 70%",
          "Built-in regression snapshots comparing model outputs side-by-side",
          "Role-based workspace sharing for enterprise engineering teams",
        ],
        metrics: [
          { label: "Debug Time Saved", value: "70%" },
          { label: "Daily Runs", value: "48K+" },
          { label: "Uptime", value: "99.98%" },
        ],
        duration: "12 Weeks",
        role: "Full Stack Developer",
        year: "2026",
        client: "Internal R&D [Placeholder]",
      },
    },
    {
      slug: "pulseops-observability",
      title: "PulseOps Console",
      tagline: "Cloud infrastructure observability, uptime rings, and incident command center.",
      category: "Full-stack",
      featured: false,
      year: "2025",
      thumbnail: "/images/project-pulseops.jpg",
      thumbnailAlt: "PulseOps cloud infrastructure monitoring console",
      techStack: ["Next.js", "Node.js", "MongoDB", "Docker", "AWS"],
      liveUrl: "https://example.com/pulseops", // [PLACEHOLDER]
      githubUrl: "https://github.com/vijayanand-dev/pulseops", // [PLACEHOLDER]
      accentColor: "#e10600",
      caseStudy: {
        overview:
          "A unified mission control for DevOps squads tracking microservices health, deployment rollbacks, and alert escalations from one dark high-contrast console.",
        challenge:
          "On-call engineers were toggling between four bloated vendor dashboards during production outages, losing critical minutes diagnosing root causes.",
        solution:
          "Designed a topology-first alerting view backed by MongoDB aggregation pipelines, AWS CloudWatch collectors, and Slack/PagerDuty webhook escalations.",
        architecture: [
          "Lightweight Go/Node collector agents streaming heartbeats",
          "MongoDB capped time-series collections for high-write ingestion",
          "Automated incident timeline generator capturing deploy markers",
          "One-click ECS service rollback hooks via AWS SDK",
        ],
        highlights: [
          "Trimmed mean time to recovery (MTTR) from 34 min to 11 min",
          "Reduced monitoring spend by 42% compared to legacy SaaS stack",
          "Sub-second live topology pulse indicators across 120+ nodes",
        ],
        metrics: [
          { label: "MTTR Reduction", value: "-68%" },
          { label: "Nodes Tracked", value: "120+" },
          { label: "Cost Savings", value: "42%" },
        ],
        duration: "8 Weeks",
        role: "Backend & UI Engineer",
        year: "2025",
        client: "PulseOps Systems [Placeholder]",
      },
    },
    {
      slug: "aether-ui-system",
      title: "Aether UI Kit",
      tagline: "Accessible dark-first design system and token engine with 60+ React primitives.",
      category: "UI",
      featured: false,
      year: "2025",
      thumbnail: "/images/project-aetherui.jpg",
      thumbnailAlt: "Aether UI component library dark glass cards showcase",
      techStack: ["React", "TypeScript", "Tailwind", "Figma"],
      liveUrl: "https://example.com/aether-ui", // [PLACEHOLDER]
      githubUrl: "https://github.com/vijayanand-dev/aether-ui", // [PLACEHOLDER]
      accentColor: "#ff2a2a",
      caseStudy: {
        overview:
          "An opinionated component library and Figma token pipeline built to keep product teams visually consistent while hitting WCAG AA accessibility out of the box.",
        challenge:
          "Multiple product squads were duplicating modal, table, and form primitives, creating jarring visual drift and recurring keyboard navigation bugs.",
        solution:
          "Authored a strict TypeScript package synced directly from Figma variables into CSS custom properties, paired with interactive documentation and focus-trap tests.",
        architecture: [
          "Composable headless primitives styled with Tailwind v4 tokens",
          "Automated Style Dictionary build translating Figma JSON to CSS",
          "Playwright accessibility checks enforced on every pull request",
          "Tree-shakable ESM bundle under 14kB gzipped",
        ],
        highlights: [
          "Adopted across 4 internal apps within the first quarter",
          "Accelerated new feature UI delivery speed by 2.4x",
          "100% keyboard-navigable dialogs, menus, and data grids",
        ],
        metrics: [
          { label: "Components", value: "60+" },
          { label: "Gzipped Core", value: "14kB" },
          { label: "UI Speedup", value: "2.4x" },
        ],
        duration: "5 Weeks",
        role: "Design Systems Engineer",
        year: "2025",
        client: "Open Source [Placeholder]",
      },
    },
    {
      slug: "meridian-workspace",
      title: "Meridian Flow",
      tagline: "Real-time sprint planning and client delivery workspace built for speed.",
      category: "Web",
      featured: false,
      year: "2024",
      thumbnail: "/images/project-meridian.jpg",
      thumbnailAlt: "Meridian Flow real-time collaboration workspace UI",
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind", "Prisma"],
      liveUrl: "https://example.com/meridian", // [PLACEHOLDER]
      githubUrl: "https://github.com/vijayanand-dev/meridian-flow", // [PLACEHOLDER]
      accentColor: "#ff6a00",
      caseStudy: {
        overview:
          "Meridian replaces bloated project trackers with a razor-sharp keyboard-driven board, live presence indicators, and client-facing milestone timelines.",
        challenge:
          "Creative agencies needed a client portal that felt bespoke and instant instead of overwhelming stakeholders with dense engineering ticket clutter.",
        solution:
          "Engineered optimistic drag-and-drop boards with conflict-free state syncing, granular share links, and automated weekly digest emails.",
        architecture: [
          "Optimistic UI mutations backed by PostgreSQL transactions",
          "Broadcast presence cursors and instant comment threads",
          "Custom role views separating internal tasks from client summaries",
          "Automated PDF status snapshot exports",
        ],
        highlights: [
          "Zero-latency card dragging across 200+ active tasks",
          "Saved account managers 6+ hours weekly on client status updates",
          "Mobile-responsive triage inbox for on-the-go approvals",
        ],
        metrics: [
          { label: "Time Saved", value: "6h/wk" },
          { label: "Active Teams", value: "85+" },
          { label: "Interaction FPS", value: "60fps" },
        ],
        duration: "7 Weeks",
        role: "Full Stack Developer",
        year: "2024",
        client: "Meridian Studio [Placeholder]",
      },
    },
  ],
  about: {
    eyebrow: "THE ENGINEER BEHIND THE CODE",
    heading: "ABOUT VIJAYANAND.",
    photoSrc: "/images/about-photo.jpg", // [PLACEHOLDER] Replace with candid developer photo
    photoAlt: "Vijayanand working at his dark minimalist developer workstation",
    polaroidCaption: "BUILDING AFTER MIDNIGHT • 2026",
    lead: "I bridge sharp product engineering with atmospheric visual craft — shipping systems that feel effortless on the surface and rock-solid underneath.",
    paragraphs: [
      "As a full-stack web developer [PLACEHOLDER: replace with exact years of experience & background], I specialize in end-to-end delivery across React, Next.js, TypeScript, Node.js, and Django. Whether architecting multi-tenant APIs or sculpting 60fps interactive front-ends, I obsess over every millisecond and pixel.",
      "My process blends clarity, speed, and zero-fluff communication: clean modular codebases, predictable deployments, accessible UX, and measurable performance benchmarks. I love working with ambitious founders, agencies, and engineering teams building category-defining digital products.",
    ],
    signature: "Vijayanand",
    principles: [
      { label: "ARCHITECTURE", value: "Typed, Modular & Scalable" },
      { label: "PERFORMANCE", value: "60fps & Sub-Second Loads" },
      { label: "CRAFT", value: "Pixel-Level Motion & Detail" },
      { label: "DELIVERY", value: "CI/CD, Docs & Zero Drama" },
    ],
  },
  services: {
    eyebrow: "CAPABILITIES",
    heading: "SERVICES & FOCUS",
    items: [
      {
        index: "01",
        title: "Full-Stack Web Applications",
        shortDescription: "End-to-end SaaS platforms, dashboards, and internal tools built to scale.",
        fullDescription:
          "From PostgreSQL schema modeling and hardened REST/GraphQL APIs to responsive Next.js front-ends, I deliver complete production systems ready for real users and rapid iteration.",
        deliverables: [
          "System architecture & database design",
          "Auth, RBAC, webhooks & billing integration",
          "Automated testing, CI/CD & cloud deployment",
        ],
      },
      {
        index: "02",
        title: "Cinematic Frontend & Motion",
        shortDescription: "High-impact marketing sites, interactive portfolios, and product launches.",
        fullDescription:
          "Custom visual identities powered by GSAP ScrollTrigger, Lenis smooth scrolling, micro-interactions, and GPU-optimized effects that respect reduced-motion preferences and stay blazing fast.",
        deliverables: [
          "Responsive Figma-to-code implementation",
          "Scroll choreography & 3D tilt interactions",
          "Core Web Vitals & SEO optimization",
        ],
      },
      {
        index: "03",
        title: "API Engineering & Backend Systems",
        shortDescription: "Resilient Django, Python, and Node.js services built for heavy traffic.",
        fullDescription:
          "Clean, documented, rate-limited backend architectures with caching strategies, asynchronous job queues, third-party integrations, and observability built in from day one.",
        deliverables: [
          "REST / Webhook / SSE service architecture",
          "PostgreSQL & MongoDB query optimization",
          "Dockerized deployment pipelines on AWS",
        ],
      },
      {
        index: "04",
        title: "Design Systems & UI Architecture",
        shortDescription: "Reusable React component libraries engineered for speed and consistency.",
        fullDescription:
          "Scalable design tokens, accessible keyboard-first primitives, and strict TypeScript APIs that empower product teams to ship cohesive interfaces twice as fast.",
        deliverables: [
          "Tailwind token & theme architecture",
          "WCAG AA accessible component kits",
          "Interactive docs & Storybook guidelines",
        ],
      },
    ],
  },
  skills: {
    eyebrow: "TECHNICAL PROFICIENCY",
    heading: "TECHNICAL SKILLS.",
    subtitle: "Full-stack depth across modern web architecture, API engineering, and precision UI craft.",
    items: [
      { name: "React & Next.js", level: 96, category: "frontend", highlight: "App Router, RSC, SSR" },
      { name: "TypeScript", level: 94, category: "frontend", highlight: "Strict type architecture" },
      { name: "Tailwind CSS & Motion", level: 95, category: "frontend", highlight: "GSAP, Framer, Lenis" },
      { name: "UI/UX & Accessibility", level: 90, category: "frontend", highlight: "WCAG AA, design systems" },
      { name: "Node.js & Express", level: 92, category: "backend", highlight: "APIs, queues, websockets" },
      { name: "Python & Django", level: 91, category: "backend", highlight: "DRF, Celery, automation" },
      { name: "PostgreSQL & MongoDB", level: 89, category: "backend", highlight: "Modeling & indexing" },
      { name: "Docker, Git & AWS", level: 86, category: "backend", highlight: "CI/CD, cloud deploys" },
    ],
    arsenalHeading: "MY ARSENAL",
    arsenalSublabel: "CORE STACK & DAILY INSTRUMENTS",
    arsenal: [
      { name: "React", key: "react", group: "Frontend", color: "#61DAFB" },
      { name: "Next.js", key: "nextjs", group: "Framework", color: "#FFFFFF" },
      { name: "TypeScript", key: "typescript", group: "Language", color: "#3178C6" },
      { name: "Node.js", key: "nodejs", group: "Runtime", color: "#5FA04E" },
      { name: "Django", key: "django", group: "Backend", color: "#44B78B" },
      { name: "Python", key: "python", group: "Language", color: "#FFD43B" },
      { name: "PostgreSQL", key: "postgresql", group: "Database", color: "#4169E1" },
      { name: "MongoDB", key: "mongodb", group: "Database", color: "#47A248" },
      { name: "Tailwind", key: "tailwind", group: "Styling", color: "#38BDF8" },
      { name: "Docker", key: "docker", group: "DevOps", color: "#2496ED" },
      { name: "Git", key: "git", group: "Version Ctrl", color: "#F05032" },
      { name: "AWS", key: "aws", group: "Cloud", color: "#FF9900" },
      { name: "Figma", key: "figma", group: "Design", color: "#F24E1E" },
    ],
  },
  testimonials: {
    eyebrow: "SIGNAL FROM COLLABORATORS",
    heading: "KIND WORDS.",
    items: [
      {
        id: "t1",
        quote:
          "Vijayanand turned a dense legacy dashboard into an extraordinarily fast, sharp product our enterprise clients genuinely love opening every morning.",
        author: "Arjun Nair", // [PLACEHOLDER]
        role: "CTO",
        company: "Krono Labs",
      },
      {
        id: "t2",
        quote:
          "Rare mix of deep backend rigor and unmistakable visual taste. Our flagship launch handled peak traffic smoothly and outperformed every conversion target.",
        author: "Priya Menon", // [PLACEHOLDER]
        role: "Founder",
        company: "Vellox Acoustics",
      },
      {
        id: "t3",
        quote:
          "Clean TypeScript, clear daily updates, zero surprises. Easily the smoothest full-stack build our team has shipped this year.",
        author: "Daniel Brooks", // [PLACEHOLDER]
        role: "VP Engineering",
        company: "PulseOps Systems",
      },
      {
        id: "t4",
        quote:
          "He cares as much about millisecond latency and keyboard accessibility as he does about cinematic polish. A true force multiplier.",
        author: "Meera Krishnan", // [PLACEHOLDER]
        role: "Head of Design",
        company: "Meridian Studio",
      },
    ],
  },
  contact: {
    eyebrow: "START A CONVERSATION",
    heading: "CONTACT.",
    subheading:
      "Have a bold product, redesign, or full-stack role in mind? Drop a message and let's engineer something unforgettable.",
    availabilityNote: "Currently booking Q1 / Q2 2027 freelance engagements & full-time roles.",
    responseTime: "Avg. response under 24 hours",
  },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/vijayanand-dev", // [PLACEHOLDER]
      handle: "@vijayanand-dev",
      platform: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/vijayanand-dev", // [PLACEHOLDER]
      handle: "in/vijayanand-dev",
      platform: "linkedin",
    },
    {
      label: "X / Twitter",
      href: "https://x.com/vijayanand_dev", // [PLACEHOLDER]
      handle: "@vijayanand_dev",
      platform: "twitter",
    },
    {
      label: "Email",
      href: "mailto:hello@vijayanand.dev", // [PLACEHOLDER]
      handle: "hello@vijayanand.dev",
      platform: "email",
    },
  ],
  footer: {
    watermark: "VIJAYANAND.",
    copyrightOwner: "Vijayanand",
    note: "Designed & engineered with precision.",
  },
};

export function getProjectBySlug(slug: string): Project | undefined {
  return siteContent.projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | undefined;
  next: Project | undefined;
} {
  const index = siteContent.projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  const total = siteContent.projects.length;
  return {
    prev: siteContent.projects[(index - 1 + total) % total],
    next: siteContent.projects[(index + 1) % total],
  };
}
