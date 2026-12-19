"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { siteContent } from "@/content/data";
import { SplitReveal } from "@/components/SplitReveal";
import { ProjectModal } from "@/components/ProjectModal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";
import type { Project, ProjectCategory } from "@/types/portfolio";

const CATEGORIES: ProjectCategory[] = ["All", "Web", "Full-stack", "UI"];

const FLY_ORIGINS = [
  { x: -160, y: -60, rot: -10 },
  { x: 0, y: -150, rot: 7 },
  { x: 160, y: -50, rot: 11 },
  { x: -150, y: 120, rot: 9 },
  { x: 0, y: 150, rot: -8 },
  { x: 160, y: 110, rot: -10 },
];

function ProjectTiltCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    el.style.setProperty("--mx", `${px}px`);
    el.style.setProperty("--my", `${py}px`);

    if (!reducedMotion) {
      const rx = ((py / rect.height) - 0.5) * -9;
      const ry = ((px / rect.width) - 0.5) * 9;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
    }
  }

  function handleMouseLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  }

  return (
    <article className="project-fly-card h-full will-change-transform">
      <div
        ref={cardRef}
        data-cursor="view"
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(project);
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glow-card glass-panel group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/12 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-[#ff2a2a]/60 hover:shadow-[0_24px_70px_rgba(0,0,0,0.75),0_0_40px_rgba(225,6,0,0.28)]"
      >
        {/* Thumbnail */}
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10">
          <Image
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            fill
            sizes="(max-width: 767px) 95vw, (max-width: 1200px) 48vw, 32vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080505] via-[#080505]/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65" />

          {/* Top tags */}
          <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
            <span className="eyebrow rounded-full border border-[#ff2a2a]/50 bg-black/70 px-3 py-1 text-[10px] text-[#ff9f6a] backdrop-blur-md">
              {project.category}
            </span>
            <span className="eyebrow rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] text-neutral-300 backdrop-blur-md">
              {project.year}
            </span>
          </div>

          {/* Hover quick action overlay */}
          <div className="absolute inset-x-4 bottom-3.5 flex translate-y-3 items-center justify-between gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="flex gap-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Open ${project.title} live demo`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/80 text-white backdrop-blur-md transition-colors hover:border-[#ff2a2a] hover:bg-[#e10600]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Open ${project.title} GitHub repository`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/80 text-white backdrop-blur-md transition-colors hover:border-[#ff2a2a] hover:bg-[#e10600]"
              >
                <SiGithub className="h-3.5 w-3.5" />
              </a>
            </div>
            <Link
              href={`/projects/${project.slug}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 rounded-full bg-[#e10600] px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-white uppercase shadow-[0_0_16px_rgba(225,6,0,0.75)] hover:bg-[#ff2a2a]"
            >
              Case Study
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-2xl tracking-[0.02em] text-white uppercase transition-colors group-hover:text-[#ff3d2e] sm:text-[1.75rem]">
                {project.title}
                <span className="text-[#ff2a2a]">.</span>
              </h3>
              <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff2a2a]" />
            </div>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-400">
              {project.tagline}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-neutral-300"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="rounded-full border border-[#ff2a2a]/25 bg-[#e10600]/10 px-2.5 py-1 font-mono text-[10px] text-[#ff9f6a]">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return siteContent.projects;
    return siteContent.projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  // Pinned GSAP ScrollTrigger flying-cards entrance on desktop for "All" view
  useEffect(() => {
    if (reducedMotion || activeCategory !== "All" || !pinRef.current || !gridRef.current) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".project-fly-card", gridRef.current!);
      if (cards.length === 0) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top 10%",
          end: "+=950",
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
        },
      });

      cards.forEach((card, index) => {
        const origin = FLY_ORIGINS[index % FLY_ORIGINS.length];
        tl.fromTo(
          card,
          {
            x: origin.x,
            y: origin.y,
            rotation: origin.rot,
            scale: 0.84,
            opacity: 0.08,
            filter: "blur(10px)",
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.75,
            ease: "power3.out",
          },
          index * 0.08
        );
      });
    });

    return () => mm.revert();
  }, [activeCategory, reducedMotion]);

  return (
    <section
      id="projects"
      className="relative z-10 w-full scroll-mt-24 py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 h-[420px] w-[min(90vw,960px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(225,6,0,0.14),transparent_70%)] blur-3xl"
      />

      <div ref={pinRef} className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading + Filter Row */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span className="eyebrow text-[#ff6a00]">{siteContent.projectsSection.eyebrow}</span>
              <span className="eyebrow rounded-full border border-[#ff2a2a]/50 bg-[#e10600]/18 px-3 py-1 text-[10px] text-white shadow-[0_0_16px_rgba(225,6,0,0.35)]">
                {siteContent.projectsSection.sublabel}
              </span>
            </div>
            <SplitReveal
              text={siteContent.projectsSection.heading}
              as="h2"
              mode="chars"
              stagger={0.03}
              className="font-display text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.9] text-white uppercase"
            />
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
              {siteContent.projectsSection.description}
            </p>
          </div>

          {/* Animated category filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="glass-panel inline-flex w-fit flex-wrap items-center gap-1 rounded-full p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative rounded-full px-4 py-2 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors",
                    active ? "text-white" : "text-neutral-400 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#e10600] to-[#ff4d00] shadow-[0_0_20px_rgba(225,6,0,0.55)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.slug}
                layout={activeCategory !== "All"}
                initial={activeCategory !== "All" ? { opacity: 0, scale: 0.94, y: 18 } : false}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectTiltCard project={project} onSelect={setSelectedProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
