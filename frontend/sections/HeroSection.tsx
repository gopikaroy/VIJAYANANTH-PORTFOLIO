"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { siteContent } from "@/content/data";
import { MagneticButton } from "@/components/MagneticButton";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useIntroDone } from "@/components/MotionProvider";

export function HeroSection() {
  const panelRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const introDone = useIntroDone();

  const letters = siteContent.brand.firstName.split("");

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    if (reducedMotion || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;

    if (portraitRef.current) {
      portraitRef.current.style.transform = `translate3d(${(nx * -18).toFixed(1)}px, ${(ny * -14).toFixed(1)}px, 0)`;
    }
    if (haloRef.current) {
      haloRef.current.style.transform = `translate3d(${(nx * 24).toFixed(1)}px, ${(ny * 20).toFixed(1)}px, 0)`;
    }
  }

  function handleMouseLeave() {
    if (portraitRef.current) portraitRef.current.style.transform = "translate3d(0, 0, 0)";
    if (haloRef.current) haloRef.current.style.transform = "translate3d(0, 0, 0)";
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center justify-center px-4 pt-28 pb-12 sm:px-6 md:pt-32 lg:px-10"
    >
      {/* Massive atmospheric glow behind panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[min(92vw,1120px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(225,6,0,0.22),rgba(255,61,0,0.08)_45%,transparent_72%)] blur-3xl"
      />

      {/* Outer neon edge frame wrapper */}
      <div
        ref={panelRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative mx-auto w-full max-w-7xl"
      >
        {/* Animated SVG Glowing Edge Trace matching octagon/hex geometry */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 660"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-[1px] z-20 h-[calc(100%+2px)] w-[calc(100%+2px)] overflow-visible"
        >
          <defs>
            <linearGradient id="heroNeonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff2a2a" stopOpacity="0.95" />
              <stop offset="42%" stopColor="#ff6a00" stopOpacity="0.55" />
              <stop offset="72%" stopColor="#e10600" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffb000" stopOpacity="0.8" />
            </linearGradient>
            <filter id="neonBlur" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <polygon
            points="38,1 1142,1 1199,58 1199,622 1162,659 58,659 1,602 1,38"
            fill="none"
            stroke="rgba(255,42,42,0.28)"
            strokeWidth="1.5"
          />
          <polygon
            points="38,1 1142,1 1199,58 1199,622 1162,659 58,659 1,602 1,38"
            fill="none"
            stroke="url(#heroNeonGrad)"
            strokeWidth="2.2"
            strokeDasharray="240 760"
            strokeLinecap="round"
            filter="url(#neonBlur)"
            className="animate-dash-trace"
          />
        </svg>

        {/* Main clipped glass panel */}
        <div className="hero-hex-clip relative overflow-hidden border border-white/12 bg-[linear-gradient(135deg,rgba(14,8,8,0.88)_0%,rgba(6,5,5,0.92)_58%,rgba(34,7,5,0.86)_100%)] shadow-[0_32px_100px_rgba(0,0,0,0.82)] backdrop-blur-2xl">
          {/* Subtle internal grid lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage:
                "radial-gradient(ellipse at 70% 50%, black 0%, transparent 72%)",
            }}
          />

          {/* Diagonal light streaks */}
          <div
            aria-hidden="true"
            className="animate-streak pointer-events-none absolute top-[22%] right-[-10%] h-[1px] w-[52%] -rotate-12 bg-gradient-to-r from-transparent via-[#ff6a00]/80 to-transparent"
          />
          <div
            aria-hidden="true"
            className="animate-streak pointer-events-none absolute right-[-5%] bottom-[26%] h-[1.5px] w-[42%] -rotate-12 bg-gradient-to-r from-transparent via-[#ff2a2a]/85 to-transparent"
            style={{ animationDelay: "2.3s" }}
          />

          <div className="relative z-10 grid min-h-[600px] items-center gap-10 px-6 pt-12 pb-8 sm:px-10 md:px-14 lg:min-h-[650px] lg:grid-cols-12 lg:gap-6 lg:py-0">
            {/* Left Content */}
            <div className="flex flex-col items-start lg:col-span-7 lg:py-16">
              {/* Eyebrow badge */}
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                animate={introDone || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#ff2a2a]/35 bg-[#e10600]/10 px-4 py-1.5 backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-[#ff2a2a] shadow-[0_0_10px_#ff2a2a]" />
                <span className="eyebrow text-[10px] text-[#ff9f6a] sm:text-[11px]">
                  {siteContent.brand.eyebrow}
                </span>
              </motion.div>

              {/* Giant staggered per-letter headline */}
              <h1
                aria-label={siteContent.brand.firstName}
                className="font-display flex flex-wrap items-baseline text-[clamp(3.6rem,11vw,8.6rem)] leading-[0.9] tracking-[-0.02em] text-white uppercase"
              >
                {letters.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    aria-hidden="true"
                    initial={
                      reducedMotion
                        ? undefined
                        : { opacity: 0, y: 42, rotateX: -35, filter: "blur(8px)" }
                    }
                    animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                    transition={{
                      delay: 0.08 + idx * 0.045,
                      duration: 0.62,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block drop-shadow-[0_6px_30px_rgba(225,6,0,0.22)] will-change-transform"
                  >
                    {char}
                  </motion.span>
                ))}
                <motion.span
                  aria-hidden="true"
                  initial={reducedMotion ? undefined : { opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6, duration: 0.45, type: "spring", stiffness: 260 }}
                  className="inline-block text-[#ff2a2a] drop-shadow-[0_0_24px_rgba(255,42,42,0.85)]"
                >
                  .
                </motion.span>
              </h1>

              {/* Role Subtitle */}
              <motion.p
                initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.55 }}
                className="font-syne mt-4 flex items-center gap-3 text-lg font-bold tracking-[0.06em] text-white/90 uppercase sm:text-2xl"
              >
                <span className="h-[2px] w-8 bg-gradient-to-r from-[#ff2a2a] to-[#ff6a00]" />
                {siteContent.brand.role}
              </motion.p>

              {/* Tagline */}
              <motion.p
                initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.56, duration: 0.55 }}
                className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg"
              >
                {siteContent.brand.tagline}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.68, duration: 0.55 }}
                className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
              >
                <MagneticButton strength={0.24}>
                  <Link
                    href={siteContent.hero.primaryCta.href}
                    className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e10600] via-[#ff2a2a] to-[#ff5500] px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase shadow-[0_0_32px_rgba(225,6,0,0.6)] transition-shadow hover:shadow-[0_0_46px_rgba(255,42,42,0.9)] sm:text-sm"
                  >
                    {siteContent.hero.primaryCta.label}
                    <ArrowDownRight className="h-4 w-4" />
                  </Link>
                </MagneticButton>

                <MagneticButton strength={0.2}>
                  <Link
                    href={siteContent.hero.secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.03] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md transition-all hover:border-[#ff2a2a] hover:bg-[#e10600]/15 hover:shadow-[0_0_24px_rgba(225,6,0,0.3)] sm:text-sm"
                  >
                    {siteContent.hero.secondaryCta.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </MagneticButton>

                <a
                  href={siteContent.brand.resumeUrl}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-[11px] tracking-[0.14em] text-neutral-400 uppercase transition-colors hover:text-[#ff6a00]"
                >
                  <Download className="h-3.5 w-3.5" />
                  {siteContent.hero.resumeCtaLabel}
                </a>
              </motion.div>

              {/* Micro corner metadata */}
              <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-5 font-mono text-[11px] tracking-[0.14em] text-neutral-400 uppercase">
                <span>{siteContent.brand.location}</span>
                <span className="h-1 w-1 rounded-full bg-[#ff2a2a]" />
                <span>{siteContent.brand.timezone}</span>
              </div>
            </div>

            {/* Right Portrait Stage */}
            <div className="relative flex items-end justify-center self-end lg:col-span-5 lg:h-full lg:min-h-[620px]">
              {/* Parallax glowing crimson/orange halo circle */}
              <div
                ref={haloRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 transition-transform duration-500 ease-out will-change-transform lg:bottom-16"
              >
                <div className="animate-pulse-glow relative h-[300px] w-[300px] rounded-full sm:h-[380px] sm:w-[380px] lg:h-[430px] lg:w-[430px]">
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,106,0,0.45)_0%,rgba(225,6,0,0.34)_44%,rgba(225,6,0,0)_72%)] blur-2xl" />
                  <div className="animate-spin-slow absolute inset-4 rounded-full border border-[#ff2a2a]/45 border-t-[#ffb000] border-r-transparent shadow-[0_0_32px_rgba(225,6,0,0.45)]" />
                  <div className="absolute inset-10 rounded-full border border-dashed border-white/15" />
                </div>
              </div>

              {/* Portrait image with floating + mouse parallax */}
              <div
                ref={portraitRef}
                className="relative z-10 w-full max-w-[360px] transition-transform duration-500 ease-out will-change-transform sm:max-w-[430px] lg:max-w-[480px]"
              >
                <div className="animate-float-slow relative aspect-[3/4] w-full">
                  <Image
                    src={siteContent.hero.portraitSrc}
                    alt={siteContent.hero.portraitAlt}
                    fill
                    priority
                    sizes="(max-width: 768px) 85vw, (max-width: 1200px) 45vw, 480px"
                    className="portrait-mask object-cover object-top mix-blend-lighten contrast-[1.06] brightness-[0.98]"
                  />
                  {/* Bottom smooth fade to panel */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080505] via-[#080505]/70 to-transparent"
                  />
                </div>
              </div>

              {/* Floating glass status badge */}
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.78, duration: 0.55 }}
                className="glass-panel absolute right-2 bottom-8 z-20 hidden rounded-2xl px-4 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.6)] sm:block lg:right-4"
              >
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#ff6a00] uppercase">
                  {siteContent.hero.focusLabel}
                </p>
                <p className="mt-1 text-xs font-semibold text-white">
                  {siteContent.hero.focusValue}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
