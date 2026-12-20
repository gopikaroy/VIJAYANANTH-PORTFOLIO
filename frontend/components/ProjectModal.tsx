"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, FileText, X } from "lucide-react";
import { siteContent } from "@/content/data";
import type { Project } from "@/types/portfolio";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-red relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study preview"
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-[#ff2a2a] hover:bg-[#e10600]"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            {/* Preview Banner */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10">
              <Image
                src={project.thumbnail}
                alt={project.thumbnailAlt}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090606] via-[#090606]/30 to-transparent" />
              <div className="absolute bottom-5 left-6 flex flex-wrap items-center gap-2">
                <span className="eyebrow rounded-full border border-[#ff2a2a]/60 bg-[#e10600]/25 px-3 py-1 text-white backdrop-blur-md">
                  {project.category}
                </span>
                <span className="eyebrow rounded-full border border-white/15 bg-black/60 px-3 py-1 text-neutral-300 backdrop-blur-md">
                  {project.year}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl tracking-[0.015em] text-white uppercase sm:text-5xl"
                >
                  {project.title}
                  <span className="text-[#ff2a2a]">.</span>
                </h3>
                <p className="mt-2 text-base text-neutral-300">{project.tagline}</p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3">
                {project.caseStudy.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-center"
                  >
                    <p className="font-display text-2xl text-[#ff2a2a] sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-neutral-400 uppercase">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
                <div>
                  <h4 className="eyebrow mb-1.5 text-[#ff6a00]">Overview</h4>
                  <p>{project.caseStudy.overview}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                    <h4 className="eyebrow mb-1.5 text-white/75">The Challenge</h4>
                    <p className="text-sm text-neutral-300">{project.caseStudy.challenge}</p>
                  </div>
                  <div className="rounded-2xl border border-[#e10600]/25 bg-[#e10600]/[0.06] p-4">
                    <h4 className="eyebrow mb-1.5 text-[#ff6a00]">The Solution</h4>
                    <p className="text-sm text-neutral-200">{project.caseStudy.solution}</p>
                  </div>
                </div>
              </div>

              {/* Stack */}
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] tracking-wide text-neutral-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:border-[#ff2a2a] hover:bg-[#e10600]/20"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {siteContent.projectsSection.primaryActionLabel}
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:border-[#ff2a2a] hover:bg-[#e10600]/20"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    {siteContent.projectsSection.secondaryActionLabel}
                  </a>
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e10600] to-[#ff5500] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_0_24px_rgba(225,6,0,0.5)]"
                >
                  Full Case Study
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
