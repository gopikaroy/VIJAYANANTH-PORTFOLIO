export type ProjectCategory = "All" | "Commercial" | "Residential" | "Industrial";

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  platform: "github" | "linkedin" | "twitter" | "instagram" | "email";
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface ProjectCaseStudy {
  overview: string;
  challenge: string;
  solution: string;
  architecture: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  duration: string;
  role: string;
  year: string;
  client: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  featured: boolean;
  year: string;
  thumbnail: string;
  thumbnailAlt: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  accentColor: string;
  caseStudy: ProjectCaseStudy;
}

export interface ServiceItem {
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
}

export interface SkillItem {
  name: string;
  level: number;
  category: "mep" | "coordination";
  highlight: string;
}

export type TechIconKey =
  | "hvac"
  | "electrical"
  | "plumbing"
  | "fire"
  | "bim"
  | "cad"
  | "bms"
  | "ventilation"
  | "hydronics"
  | "energy"
  | "acoustics"
  | "controls"
  | "codes";

export interface ArsenalItem {
  name: string;
  key: TechIconKey;
  group: string;
  color: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface SiteContent {
  meta: {
    siteName: string;
    title: string;
    description: string;
    url: string;
    locale: string;
    keywords: string[];
  };
  loader: {
    phrase: string;
    sublabel: string;
  };
  brand: {
    firstName: string;
    fullName: string;
    mark: string;
    role: string;
    eyebrow: string;
    tagline: string;
    availability: string;
    location: string;
    timezone: string;
    email: string;
    resumeUrl: string;
  };
  nav: NavItem[];
  hero: {
    portraitSrc: string;
    portraitAlt: string;
    focusLabel: string;
    focusValue: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    resumeCtaLabel: string;
  };
  stats: StatItem[];
  marquees: {
    afterHero: string[];
    afterProjects: string[];
    afterSkills: string[];
  };
  projectsSection: {
    eyebrow: string;
    heading: string;
    sublabel: string;
    description: string;
    primaryActionLabel: string;
    secondaryActionLabel: string;
  };
  projects: Project[];
  about: {
    eyebrow: string;
    heading: string;
    photoSrc: string;
    photoAlt: string;
    polaroidCaption: string;
    lead: string;
    paragraphs: string[];
    signature: string;
    principles: { label: string; value: string }[];
  };
  services: {
    eyebrow: string;
    heading: string;
    items: ServiceItem[];
  };
  skills: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: SkillItem[];
    arsenalHeading: string;
    arsenalSublabel: string;
    arsenalMeta: string;
    arsenal: ArsenalItem[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    items: Testimonial[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    availabilityNote: string;
    responseTime: string;
  };
  socials: SocialLink[];
  footer: {
    watermark: string;
    copyrightOwner: string;
    note: string;
  };
}
