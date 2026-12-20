import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, FileText } from "lucide-react";
import { getAdjacentProjects, getProjectBySlug, siteContent } from "@/content/data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/sections/Footer";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return siteContent.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} — Case Study`,
    description: project.tagline,
    openGraph: {
      title: `${project.title} | ${siteContent.meta.siteName}`,
      description: project.tagline,
      images: [{ url: project.thumbnail, width: 1280, height: 720, alt: project.thumbnailAlt }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <>
      <Navbar />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-28 pb-16 sm:px-6 md:pt-36 lg:px-10">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-neutral-400 uppercase transition-colors hover:text-[#ff2a2a]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        {/* Header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow rounded-full border border-[#ff2a2a]/50 bg-[#e10600]/18 px-3.5 py-1 text-[10px] text-[#ff9f6a]">
              {project.category}
            </span>
            <span className="eyebrow text-[10px] text-neutral-400">{project.year}</span>
            <span className="eyebrow text-[10px] text-neutral-400">{project.caseStudy.duration}</span>
          </div>

          <h1 className="font-display mt-5 text-[clamp(3rem,8vw,6.8rem)] leading-[0.9] text-white uppercase">
            {project.title}
            <span className="text-[#ff2a2a]">.</span>
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-neutral-300 sm:text-xl">
            {project.tagline}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e10600] to-[#ff5500] px-6 py-3 text-xs font-bold tracking-[0.15em] text-white uppercase shadow-[0_0_26px_rgba(225,6,0,0.55)]"
            >
              <ExternalLink className="h-4 w-4" />
              {siteContent.projectsSection.primaryActionLabel}
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-xs font-semibold tracking-[0.15em] text-white uppercase transition-colors hover:border-[#ff2a2a] hover:bg-[#e10600]/15"
            >
              <FileText className="h-4 w-4" />
              {siteContent.projectsSection.secondaryActionLabel}
            </a>
          </div>
        </header>

        {/* Hero Visual */}
        <div className="glass-panel-red relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-3xl">
          <Image
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            fill
            priority
            sizes="(max-width: 1200px) 95vw, 1120px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        </div>

        {/* Meta & Metrics Strip */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-panel rounded-2xl p-5">
            <p className="eyebrow text-[10px] text-[#ff6a00]">Role</p>
            <p className="mt-1.5 text-sm font-semibold text-white">{project.caseStudy.role}</p>
          </div>
          <div className="glass-panel rounded-2xl p-5">
            <p className="eyebrow text-[10px] text-[#ff6a00]">Client</p>
            <p className="mt-1.5 text-sm font-semibold text-white">{project.caseStudy.client}</p>
          </div>
          {project.caseStudy.metrics.slice(0, 2).map((metric) => (
            <div key={metric.label} className="glass-panel-red rounded-2xl p-5">
              <p className="eyebrow text-[10px] text-neutral-300">{metric.label}</p>
              <p className="font-display mt-1 text-3xl text-[#ff2a2a]">{metric.value}</p>
            </div>
          ))}
        </div>

        {/* Narrative Sections */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <section>
              <h2 className="eyebrow text-[#ff6a00]">01 / Overview</h2>
              <p className="mt-3 text-base leading-relaxed text-neutral-200">
                {project.caseStudy.overview}
              </p>
            </section>

            <section className="glass-panel rounded-3xl p-6 sm:p-7">
              <h2 className="eyebrow text-white/80">02 / The Challenge</h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                {project.caseStudy.challenge}
              </p>
            </section>

            <section className="glass-panel-red rounded-3xl p-6 sm:p-7">
              <h2 className="eyebrow text-[#ff6a00]">03 / The Solution</h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-200 sm:text-base">
                {project.caseStudy.solution}
              </p>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6">
              <h2 className="eyebrow text-[#ff6a00]">Architecture Decisions</h2>
              <ul className="mt-4 space-y-3">
                {project.caseStudy.architecture.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-neutral-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff2a2a]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <h2 className="eyebrow text-[#ff6a00]">Key Outcomes</h2>
              <ul className="mt-4 space-y-3">
                {project.caseStudy.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff2a2a]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <h2 className="eyebrow text-[#ff6a00]">Systems & Standards</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-neutral-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Next / Previous Navigation */}
        <nav
          aria-label="Adjacent case studies"
          className="mt-16 grid gap-4 border-t border-white/10 pt-10 sm:grid-cols-2"
        >
          {prev && (
            <Link
              href={`/projects/${prev.slug}`}
              className="glass-panel group flex items-center justify-between rounded-2xl p-6 transition-all hover:border-[#ff2a2a]/60"
            >
              <div>
                <p className="eyebrow text-[10px] text-neutral-400">Previous Project</p>
                <p className="font-display mt-1 text-2xl text-white uppercase group-hover:text-[#ff2a2a]">
                  {prev.title}
                </p>
              </div>
              <ArrowLeft className="h-5 w-5 text-neutral-400 transition-transform group-hover:-translate-x-1 group-hover:text-[#ff2a2a]" />
            </Link>
          )}
          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className="glass-panel group flex items-center justify-between rounded-2xl p-6 text-right transition-all hover:border-[#ff2a2a]/60 sm:flex-row-reverse"
            >
              <div>
                <p className="eyebrow text-[10px] text-neutral-400">Next Project</p>
                <p className="font-display mt-1 text-2xl text-white uppercase group-hover:text-[#ff2a2a]">
                  {next.title}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-[#ff2a2a]" />
            </Link>
          )}
        </nav>
      </main>
      <Footer />
    </>
  );
}
