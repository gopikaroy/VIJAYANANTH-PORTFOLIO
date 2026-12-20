// DUMMY CONTENT – replace with final details
import type { Project, SiteContent } from "@/types/portfolio";

export const siteContent: SiteContent = {
  meta: {
    siteName: "VIJAYANAND.",
    title: "VIJAYANAND. — Lead MEP Engineer",
    description:
      "Designing and delivering high-performance mechanical, electrical, and plumbing systems for landmark buildings.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    locale: "en_GB",
    keywords: [
      "Vijayanand",
      "Lead MEP Engineer",
      "HVAC System Design",
      "Electrical Power Distribution",
      "Plumbing & Drainage",
      "Fire Fighting Systems",
      "BIM Coordination",
      "Energy-Efficient Buildings",
    ],
  },
  loader: {
    phrase: "THE ENGINEER YOU NEED.",
    sublabel: "INITIALISING PORTFOLIO",
  },
  brand: {
    firstName: "VIJAYANAND",
    fullName: "Vijayanand",
    mark: "VIJAYANAND.",
    role: "LEAD MEP ENGINEER • BIM COORDINATOR",
    eyebrow: "PORTFOLIO • LEAD MEP ENGINEER",
    tagline:
      "Designing and delivering high-performance mechanical, electrical, and plumbing systems for landmark buildings.",
    availability: "Available for MEP consultancy & project leadership",
    location: "Chennai, India",
    timezone: "IST (UTC+5:30)",
    email: "hello@vijayanand-mep.com",
    resumeUrl: "/resume-vijayanand.pdf",
  },
  nav: [
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "About", href: "#about", id: "about" },
    { label: "Services", href: "#services", id: "services" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Contact", href: "#contact", id: "contact" },
  ],
  hero: {
    portraitSrc: "/images/hero-portrait.jpg",
    portraitAlt: "Vijayanand – Lead MEP Engineer",
    focusLabel: "CURRENT FOCUS",
    focusValue: "HVAC • Electrical • Plumbing",
    primaryCta: { label: "Explore My Work", href: "#projects" },
    secondaryCta: { label: "Get In Touch", href: "#contact" },
    resumeCtaLabel: "Download Resume",
  },
  stats: [
    {
      id: "experience",
      value: 12,
      suffix: "+",
      label: "YEARS OF EXPERIENCE",
      detail: "Leading MEP design and site delivery",
    },
    {
      id: "handover",
      value: 98,
      suffix: "%",
      label: "ON-TIME HANDOVER",
      detail: "Delivered on schedule and to specification",
    },
    {
      id: "projects",
      value: 85,
      suffix: "+",
      label: "PROJECTS DELIVERED",
      detail: "Commercial, residential, and industrial",
    },
  ],
  marquees: {
    afterHero: [
      "HVAC SYSTEM DESIGN",
      "ELECTRICAL POWER DISTRIBUTION",
      "PLUMBING & DRAINAGE",
      "FIRE FIGHTING SYSTEMS",
      "BIM COORDINATION",
      "ENERGY-EFFICIENT BUILDINGS",
    ],
    afterProjects: [
      "ENGINEERED FOR EFFICIENCY",
      "BUILT TO CODE",
      "CLASH-FREE COORDINATION",
      "PRECISION SITE DELIVERY",
    ],
    afterSkills: [
      "HVAC & CHILLED WATER",
      "MV/LV DISTRIBUTION",
      "FIRE & LIFE SAFETY",
      "ACOUSTIC COMPLIANCE",
      "SUSTAINABLE DESIGN",
    ],
  },
  projectsSection: {
    eyebrow: "SELECTED WORKS • 2020—2026",
    heading: "PROJECTS.",
    sublabel: "06 CASE STUDIES",
    description:
      "Commercial towers, business parks, residential developments, healthcare facilities, and industrial utilities engineered for reliability and energy performance.",
    primaryActionLabel: "Project Brief",
    secondaryActionLabel: "Drawings",
  },
  projects: [
    {
      slug: "skyline-tower-hvac",
      title: "Skyline Tower – HVAC & Chilled Water Plant",
      tagline: "Full MEP design for a 42-storey mixed-use tower.",
      category: "Commercial",
      featured: true,
      year: "2026",
      thumbnail: "/images/project-krono.jpg",
      thumbnailAlt: "Skyline Tower HVAC and chilled water plant overview",
      techStack: ["HVAC", "Chilled Water", "BMS"],
      liveUrl: "#",
      githubUrl: "#",
      accentColor: "#e10600",
      caseStudy: {
        overview:
          "Comprehensive MEP design and central chilled water plant coordination for a 42-storey commercial and hospitality tower.",
        challenge:
          "Tight floor-to-floor ceiling voids required dense routing of chilled water headers, primary ducts, and electrical risers without compromising acoustic comfort.",
        solution:
          "Delivered federated BIM coordination with variable-flow chilled water optimisation, low-velocity acoustic duct attenuation, and integrated BMS controls.",
        architecture: [
          "Central water-cooled chiller plant with primary-variable pumping",
          "Federated Revit MEP & Navisworks clash resolution across 42 levels",
          "Acoustic attenuation silencers and vibration-isolated plant mounts",
          "Integrated BMS monitoring for energy and indoor air quality",
        ],
        highlights: [
          "Achieved significant reduction in peak cooling plant energy demand",
          "Zero major on-site ductwork clashes during floor-by-floor erection",
          "Full compliance with ASHRAE indoor comfort and acoustic criteria",
        ],
        metrics: [
          { label: "Storeys", value: "42" },
          { label: "Energy Saving", value: "24%" },
          { label: "Handover", value: "On Time" },
        ],
        duration: "14 Months",
        role: "Lead MEP Engineer",
        year: "2026",
        client: "Skyline Developments",
      },
    },
    {
      slug: "meridian-business-park-power",
      title: "Meridian Business Park – Power Distribution",
      tagline: "LV/MV distribution, backup power and lighting design.",
      category: "Commercial",
      featured: true,
      year: "2025",
      thumbnail: "/images/project-vellox.jpg",
      thumbnailAlt: "Meridian Business Park power distribution overview",
      techStack: ["Electrical", "MV/LV", "Lighting"],
      liveUrl: "#",
      githubUrl: "#",
      accentColor: "#ff2a2a",
      caseStudy: {
        overview:
          "End-to-end medium- and low-voltage electrical infrastructure, standby generation, earthing, and energy-efficient lighting for a multi-block corporate campus.",
        challenge:
          "High power density tenant demands required redundant distribution paths while minimising voltage drop across long basement cable runs.",
        solution:
          "Engineered dual-feed MV switchgear rings, busduct risers, harmonic-mitigated UPS rooms, and daylight-linked LED lighting controls.",
        architecture: [
          "Dual-redundant MV/LV substation and transformer layout",
          "Synchronised standby generator array with automatic changeover",
          "Low-loss busbar trunking serving commercial floor plates",
          "DALI lighting automation with emergency exit compliance",
        ],
        highlights: [
          "Delivered N+1 power resilience across all critical tenant floors",
          "Balanced harmonic distortion well within utility compliance limits",
          "Coordinated overhead containment seamlessly with chilled water mains",
        ],
        metrics: [
          { label: "Voltage Class", value: "MV/LV" },
          { label: "Redundancy", value: "N+1" },
          { label: "Handover", value: "On Time" },
        ],
        duration: "11 Months",
        role: "Lead Electrical & MEP Coordinator",
        year: "2025",
        client: "Meridian Estates",
      },
    },
    {
      slug: "azure-residences-plumbing",
      title: "Azure Residences – Plumbing & Drainage",
      tagline: "Water supply, drainage, and stormwater for 480 residences.",
      category: "Residential",
      featured: true,
      year: "2025",
      thumbnail: "/images/project-neuralforge.jpg",
      thumbnailAlt: "Azure Residences plumbing and drainage systems overview",
      techStack: ["Plumbing", "Drainage", "Water Treatment"],
      liveUrl: "#",
      githubUrl: "#",
      accentColor: "#ff6a00",
      caseStudy: {
        overview:
          "Integrated domestic water supply, low-noise soil/waste drainage, rainwater harvesting, and sewage treatment systems across 480 apartments.",
        challenge:
          "Maintaining balanced water pressure across high- and low-zone towers while keeping drainage acoustics quiet inside living spaces.",
        solution:
          "Designed pressure-zoned hydro-pneumatic boosters, acoustic-wrapped drainage stacks, greywater recycling, and automated level monitoring.",
        architecture: [
          "Hydro-pneumatic pressure boosting with split pressure zones",
          "Acoustic-insulated drainage risers isolating living areas",
          "Rainwater harvesting pits and STP reuse for landscape irrigation",
          "Dual-line domestic and recycled flushing distribution network",
        ],
        highlights: [
          "Reduced potable water consumption through greywater recovery",
          "Achieved quiet drainage acoustic ratings across residential floors",
          "Simplified shaft access for long-term maintenance efficiency",
        ],
        metrics: [
          { label: "Residences", value: "480" },
          { label: "Water Reuse", value: "38%" },
          { label: "Handover", value: "On Time" },
        ],
        duration: "10 Months",
        role: "Lead MEP Engineer",
        year: "2025",
        client: "Azure Housing Group",
      },
    },
    {
      slug: "nova-medical-centre-mep",
      title: "Nova Medical Centre – Critical Care MEP",
      tagline: "Medical gas, HEPA HVAC, and emergency power systems.",
      category: "Commercial",
      featured: false,
      year: "2024",
      thumbnail: "/images/project-pulseops.jpg",
      thumbnailAlt: "Nova Medical Centre critical care MEP systems overview",
      techStack: ["HVAC", "Medical Gas", "Electrical"],
      liveUrl: "#",
      githubUrl: "#",
      accentColor: "#e10600",
      caseStudy: {
        overview:
          "Precision hospital-grade HVAC filtration, isolated power systems, and medical gas piping engineered for operating theatres and intensive care units.",
        challenge:
          "Strict pressure cascades, zero-downtime emergency power, and tight acoustic thresholds demanded exacting cross-discipline coordination.",
        solution:
          "Implemented dedicated HEPA-filtered air handling units, automated differential pressure controls, isolated medical IT power, and alarmed gas manifolds.",
        architecture: [
          "Positive/negative pressure cascades for OTs and isolation suites",
          "Redundant medical gas manifolds with zone valve boxes",
          "Automatic UPS & DG transfer for life-support electrical circuits",
          "Vibration-isolated rooftop equipment preserving ward acoustics",
        ],
        highlights: [
          "Passed sterile commissioning and particulate validation on first test",
          "Maintained strict ambient noise compliance across inpatient wards",
          "Zero service interruptions during phased floor handovers",
        ],
        metrics: [
          { label: "Air Filtration", value: "HEPA" },
          { label: "Power Uptime", value: "99.99%" },
          { label: "Compliance", value: "100%" },
        ],
        duration: "16 Months",
        role: "Lead MEP Engineer",
        year: "2024",
        client: "Nova Healthcare",
      },
    },
    {
      slug: "titan-logistics-hub-fire",
      title: "Titan Logistics Hub – Fire & Utilities",
      tagline: "Sprinkler network, pump rooms, and warehouse ventilation.",
      category: "Industrial",
      featured: false,
      year: "2024",
      thumbnail: "/images/project-aetherui.jpg",
      thumbnailAlt: "Titan Logistics Hub fire fighting and ventilation overview",
      techStack: ["Fire Fighting", "Ventilation", "Plumbing"],
      liveUrl: "#",
      githubUrl: "#",
      accentColor: "#ff2a2a",
      caseStudy: {
        overview:
          "High-hazard fire protection, smoke extract ventilation, and site utility infrastructure across a large-span logistics and warehousing campus.",
        challenge:
          "High-bay rack configurations required early-suppression sprinkler coverage coordinated carefully around steel roof trusses and high-bay lighting.",
        solution:
          "Engineered an ESFR sprinkler grid, duty/standby fire pump house, powered smoke exhaust fans, and external hydrant ring mains.",
        architecture: [
          "High-capacity fire pump house with electric, diesel, and jockey pumps",
          "ESFR roof-level and in-rack sprinkler hydraulic network",
          "Automated smoke extract and natural make-up air ventilation",
          "External fire hydrant ring and stormwater retention basin",
        ],
        highlights: [
          "Civil defence and fire safety approval achieved ahead of schedule",
          "Optimised pipe sizing, reducing steel tonnage without pressure loss",
          "Seamless integration with high-bay LED lighting & structural bays",
        ],
        metrics: [
          { label: "Network", value: "ESFR" },
          { label: "Pump Setup", value: "3-Unit" },
          { label: "Approval", value: "1st Pass" },
        ],
        duration: "9 Months",
        role: "Senior MEP Coordinator",
        year: "2024",
        client: "Titan Industrial Parks",
      },
    },
    {
      slug: "apex-manufacturing-utilities",
      title: "Apex Manufacturing Plant – Process Utilities",
      tagline: "Compressed air, chilled water, and HT switchgear systems.",
      category: "Industrial",
      featured: false,
      year: "2023",
      thumbnail: "/images/project-meridian.jpg",
      thumbnailAlt: "Apex Manufacturing Plant utilities and switchgear overview",
      techStack: ["Mechanical", "HT/LT", "Piping"],
      liveUrl: "#",
      githubUrl: "#",
      accentColor: "#ff6a00",
      caseStudy: {
        overview:
          "Industrial utility backbone covering compressed air loops, process chilled water, heavy-duty ventilation, and HT/LT electrical substations.",
        challenge:
          "Continuous multi-shift production loads demanded durable piping routes, easy maintenance isolation, and strict thermal/acoustic management.",
        solution:
          "Engineered looped header systems with strategic isolation valves, acoustic compressor enclosures, and expandable HT/LT switchgear bays.",
        architecture: [
          "Ring-main compressed air system with air dryers and filtration",
          "Process chilled water loop with plate heat exchangers",
          "Expandable HT/LT electrical substation with capacitor banks",
          "Industrial dust and heat exhaust ventilation hoods",
        ],
        highlights: [
          "Improved plant power factor, minimising utility demand penalties",
          "Reduced compressor room noise transmission to adjacent offices",
          "Built-in expansion provisions for future production lines",
        ],
        metrics: [
          { label: "Power Factor", value: "0.98" },
          { label: "Operation", value: "24/7" },
          { label: "Handover", value: "On Time" },
        ],
        duration: "12 Months",
        role: "Lead MEP Engineer",
        year: "2023",
        client: "Apex Industries",
      },
    },
  ],
  about: {
    eyebrow: "THE ENGINEER BEHIND THE SYSTEMS",
    heading: "ABOUT VIJAYANAND.",
    photoSrc: "/images/about-photo.jpg",
    photoAlt: "Vijayanand reviewing MEP plans and building services coordination",
    polaroidCaption: "SITE & DESIGN DELIVERY • 2026",
    lead: "I bridge multidisciplinary building services engineering with acoustic precision — delivering MEP systems that perform quietly and reliably for decades.",
    paragraphs: [
      "As a Lead MEP Engineer with over 12 years of experience, I lead the design, BIM coordination, and site delivery of mechanical, electrical, plumbing, and HVAC systems across landmark commercial, residential, and industrial developments.",
      "My approach combines code rigour, clash-free coordination, and acoustic alignment: integrating plant rooms, risers, ductwork, and power distribution smoothly with architecture so buildings operate efficiently, safely, and on schedule.",
    ],
    signature: "Vijayanand",
    principles: [
      { label: "COORDINATION", value: "Clash-Free BIM Delivery" },
      { label: "EFFICIENCY", value: "Energy-Optimised Systems" },
      { label: "ACOUSTICS", value: "Quiet Building Services" },
      { label: "COMPLIANCE", value: "ASHRAE, IEC & Fire Codes" },
    ],
  },
  services: {
    eyebrow: "CAPABILITIES",
    heading: "SERVICES & FOCUS",
    items: [
      {
        index: "01",
        title: "HVAC & Mechanical Systems",
        shortDescription: "Chilled water plants, VRF systems, ventilation, and acoustic control.",
        fullDescription:
          "Complete load calculations, equipment selection, duct sizing, and plant room layouts engineered for thermal comfort, energy efficiency, and strict indoor acoustic ratings.",
        deliverables: [
          "Cooling load & energy modelling",
          "Chilled water & VRF piping layouts",
          "Ductwork acoustic & vibration control",
        ],
      },
      {
        index: "02",
        title: "Electrical Power Distribution",
        shortDescription: "MV/LV substations, standby power, earthing, and lighting systems.",
        fullDescription:
          "Reliable power infrastructure engineered for safety and continuity, covering transformer sizing, switchgear coordination, UPS backup, lightning protection, and smart lighting controls.",
        deliverables: [
          "Single-line diagrams & load schedules",
          "MV/LV switchgear & busduct routing",
          "Emergency power & lighting design",
        ],
      },
      {
        index: "03",
        title: "Plumbing, Drainage & Fire Fighting",
        shortDescription: "Domestic water, STP reuse, stormwater, and fire protection networks.",
        fullDescription:
          "Code-compliant wet services encompassing pressure-zoned water supply, acoustic drainage stacks, rainwater harvesting, pump houses, sprinklers, and hydrant systems.",
        deliverables: [
          "Water supply & hydraulic calculations",
          "Low-noise drainage & STP integration",
          "Sprinkler, hydrant & fire pump layouts",
        ],
      },
      {
        index: "04",
        title: "BIM Coordination & Site Supervision",
        shortDescription: "Federated Revit models, clash resolution, and commissioning oversight.",
        fullDescription:
          "End-to-end multidisciplinary coordination uniting structural, architectural, acoustic, and MEP teams — carrying coordinated drawings cleanly from design through testing and handover.",
        deliverables: [
          "Revit MEP & Navisworks clash detection",
          "Shop drawing & technical submittal reviews",
          "Testing, commissioning & handover sign-off",
        ],
      },
    ],
  },
  skills: {
    eyebrow: "TECHNICAL PROFICIENCY",
    heading: "TECHNICAL SKILLS.",
    subtitle: "Hands-on engineering depth across HVAC, electrical, plumbing, fire fighting, and BIM coordination.",
    items: [
      { name: "HVAC & Chilled Water Design", level: 96, category: "mep", highlight: "ASHRAE, VRF, AHU, BMS" },
      { name: "Electrical MV/LV Distribution", level: 94, category: "mep", highlight: "Switchgear, UPS, Lighting" },
      { name: "Plumbing & Drainage Systems", level: 93, category: "mep", highlight: "Hydronics, STP, Stormwater" },
      { name: "Fire Fighting & Life Safety", level: 92, category: "mep", highlight: "NFPA, ESFR, Smoke Extract" },
      { name: "BIM & Revit MEP Coordination", level: 95, category: "coordination", highlight: "Navisworks, Clash Resolution" },
      { name: "Acoustic Requirements Alignment", level: 91, category: "coordination", highlight: "Vibration & Noise Control" },
      { name: "Energy Efficiency & LEED", level: 88, category: "coordination", highlight: "Load Optimisation, Metering" },
      { name: "Site Supervision & Handover", level: 94, category: "coordination", highlight: "T&C, Snagging, Compliance" },
    ],
    arsenalHeading: "MY ARSENAL",
    arsenalSublabel: "CORE DISCIPLINES & ENGINEERING INSTRUMENTS",
    arsenalMeta: "13 core systems • hover to magnetise",
    arsenal: [
      { name: "HVAC", key: "hvac", group: "Mechanical", color: "#38BDF8" },
      { name: "MV/LV Power", key: "electrical", group: "Electrical", color: "#FFD43B" },
      { name: "Plumbing", key: "plumbing", group: "Public Health", color: "#60A5FA" },
      { name: "Fire Safety", key: "fire", group: "Protection", color: "#FF4530" },
      { name: "Revit BIM", key: "bim", group: "Coordination", color: "#4169E1" },
      { name: "AutoCAD", key: "cad", group: "Drafting", color: "#E10600" },
      { name: "BMS", key: "bms", group: "Controls", color: "#44B78B" },
      { name: "Ventilation", key: "ventilation", group: "Airflow", color: "#67E8F9" },
      { name: "Chilled Water", key: "hydronics", group: "Plant", color: "#2496ED" },
      { name: "Energy Audit", key: "energy", group: "Efficiency", color: "#47A248" },
      { name: "Acoustics", key: "acoustics", group: "Noise Ctrl", color: "#FF6A00" },
      { name: "Navisworks", key: "controls", group: "Clash Check", color: "#5FA04E" },
      { name: "ASHRAE/NFPA", key: "codes", group: "Standards", color: "#FFFFFF" },
    ],
  },
  testimonials: {
    eyebrow: "CLIENT & PEER FEEDBACK",
    heading: "KIND WORDS.",
    items: [
      {
        id: "t1",
        quote:
          "Vijayanand coordinated a dense 42-storey chilled water and electrical riser layout with zero major ceiling clashes during construction.",
        author: "Arjun Nair",
        role: "Project Director",
        company: "Skyline Developments",
      },
      {
        id: "t2",
        quote:
          "Rare balance of technical code rigour and practical site foresight. His power distribution design delivered resilient uptime ahead of schedule.",
        author: "Priya Menon",
        role: "Chief Architect",
        company: "Meridian Estates",
      },
      {
        id: "t3",
        quote:
          "Clear BIM reports, thorough technical reviews, and calm leadership on site. Easily the most dependable MEP handover our team has completed.",
        author: "Daniel Brooks",
        role: "VP Construction",
        company: "Titan Industrial Parks",
      },
      {
        id: "t4",
        quote:
          "He pays close attention to acoustic isolation and maintenance access just as much as core capacity calculations.",
        author: "Meera Krishnan",
        role: "Lead Acoustic Consultant",
        company: "Nova Healthcare",
      },
    ],
  },
  contact: {
    eyebrow: "START A CONVERSATION",
    heading: "CONTACT.",
    subheading:
      "Planning a commercial, residential, or industrial development? Reach out to discuss MEP design, BIM coordination, or leadership roles.",
    availabilityNote: "Currently available for MEP advisory & lead engineering engagements.",
    responseTime: "Typical response within 24 hours",
  },
  socials: [
    {
      label: "LinkedIn",
      href: "#",
      handle: "in/vijayanand-mep",
      platform: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:hello@vijayanand-mep.com",
      handle: "hello@vijayanand-mep.com",
      platform: "email",
    },
  ],
  footer: {
    watermark: "VIJAYANAND.",
    copyrightOwner: "Vijayanand",
    note: "Lead MEP Engineer • Building Services & BIM Coordination",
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
