"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { siteContent } from "@/content/data";
import { GlowCard } from "@/components/GlowCard";
import { SplitReveal } from "@/components/SplitReveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

export function AboutSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="about"
      className="relative z-10 w-full scroll-mt-24 py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,61,0,0.14),transparent_68%)] blur-3xl"
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-12">
          <span className="eyebrow text-[#ff6a00]">{siteContent.about.eyebrow}</span>
          <SplitReveal
            text={siteContent.about.heading}
            as="h2"
            mode="words"
            stagger={0.07}
            className="font-display mt-3 text-[clamp(3rem,7.8vw,6.6rem)] leading-[0.92] text-white uppercase"
          />
        </div>

        {/* Bio Card + Hanging Polaroid Photo */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <GlowCard variant="red" className="rounded-3xl p-7 sm:p-10">
              <p className="font-syne text-xl leading-snug font-bold text-white sm:text-2xl">
                {siteContent.about.lead}
              </p>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
                {siteContent.about.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {/* Engineering principles grid */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
                {siteContent.about.principles.map((item) => (
                  <div key={item.label}>
                    <p className="font-mono text-[10px] tracking-[0.18em] text-[#ff6a00] uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs font-medium text-white/90">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* Signature line */}
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="font-syne text-2xl font-extrabold tracking-tight text-white">
                  {siteContent.about.signature}
                  <span className="text-[#ff2a2a]">.</span>
                </span>
                <span className="eyebrow text-[10px] text-neutral-400">
                  {siteContent.brand.availability}
                </span>
              </div>
            </GlowCard>
          </motion.div>

          {/* Hanging Polaroid with Constellation Connector */}
          <div className="relative flex flex-col items-center justify-center lg:col-span-5">
            {/* Constellation SVG lines & nodes behind polaroid */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 440"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            >
              <line x1="180" y1="0" x2="180" y2="58" stroke="#ff2a2a" strokeWidth="1.2" strokeDasharray="4 4" />
              <line x1="180" y1="36" x2="62" y2="112" stroke="rgba(255,106,0,0.45)" strokeWidth="1" />
              <line x1="180" y1="36" x2="312" y2="142" stroke="rgba(255,42,42,0.45)" strokeWidth="1" />
              <line x1="312" y1="142" x2="300" y2="338" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
              <line x1="62" y1="112" x2="48" y2="318" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
              <circle cx="180" cy="36" r="4" fill="#ff2a2a" />
              <circle cx="62" cy="112" r="3" fill="#ff6a00" />
              <circle cx="312" cy="142" r="3" fill="#ffb000" />
              <circle cx="300" cy="338" r="2.5" fill="#ff2a2a" />
              <circle cx="48" cy="318" r="2.5" fill="#ff6a00" />
            </svg>

            {/* Hanging pin & swinging polaroid card */}
            <motion.div
              initial={reducedMotion ? undefined : { rotate: -10, y: -24, opacity: 0 }}
              whileInView={{ rotate: 3.5, y: 0, opacity: 1 }}
              whileHover={reducedMotion ? undefined : { rotate: 0, scale: 1.02 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ type: "spring", stiffness: 90, damping: 12, mass: 1.1 }}
              style={{ transformOrigin: "50% -32px" }}
              className="relative z-10 mt-10 w-full max-w-[330px]"
            >
              {/* Crimson pin */}
              <div
                aria-hidden="true"
                className="mx-auto mb-[-8px] h-4 w-4 rounded-full border border-white/40 bg-[#ff2a2a] shadow-[0_0_18px_rgba(255,42,42,0.95)]"
              />

              <div className="rounded-2xl border border-white/15 bg-[#110d0d]/95 p-3.5 pb-6 shadow-[0_28px_70px_rgba(0,0,0,0.8),0_0_40px_rgba(225,6,0,0.18)] backdrop-blur-xl">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/10">
                  <Image
                    src={siteContent.about.photoSrc}
                    alt={siteContent.about.photoAlt}
                    fill
                    sizes="(max-width: 768px) 85vw, 330px"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                </div>
                <div className="mt-4 flex items-center justify-between px-1">
                  <span className="eyebrow text-[10px] text-neutral-300">
                    {siteContent.about.polaroidCaption}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#ff2a2a] shadow-[0_0_8px_#ff2a2a]" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Services & Focus Accordion */}
        <div id="services" className="mt-24 scroll-mt-28 lg:mt-32">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow text-[#ff6a00]">{siteContent.services.eyebrow}</span>
              <h3 className="font-display mt-2 text-4xl tracking-[0.015em] text-white uppercase sm:text-6xl">
                {siteContent.services.heading}
                <span className="text-[#ff2a2a]">.</span>
              </h3>
            </div>
            <p className="max-w-sm text-sm text-neutral-400">
              Click any discipline to inspect deliverables and architectural focus.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/12 bg-white/[0.02] backdrop-blur-xl">
            {siteContent.services.items.map((service, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={service.index}
                  className={cn(
                    "border-b border-white/10 transition-colors last:border-b-0",
                    isOpen ? "bg-[#e10600]/[0.06]" : "hover:bg-white/[0.03]"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="group flex w-full items-center justify-between gap-4 px-5 py-6 text-left sm:px-8 sm:py-7"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
                      <span
                        className={cn(
                          "font-mono text-sm font-semibold tracking-[0.2em] transition-colors",
                          isOpen ? "text-[#ff2a2a]" : "text-[#ff6a00]/75 group-hover:text-[#ff2a2a]"
                        )}
                      >
                        {service.index}
                      </span>
                      <div>
                        <h4 className="font-syne text-xl font-bold text-white transition-colors group-hover:text-[#ff3d2e] sm:text-2xl">
                          {service.title}
                        </h4>
                        <p className="mt-1 text-sm text-neutral-400">
                          {service.shortDescription}
                        </p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                        isOpen
                          ? "rotate-90 border-[#ff2a2a] bg-[#e10600] text-white shadow-[0_0_20px_rgba(225,6,0,0.65)]"
                          : "border-white/15 bg-white/[0.03] text-white group-hover:rotate-45 group-hover:border-[#ff2a2a]/60 group-hover:text-[#ff2a2a]"
                      )}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-6 px-5 pb-7 sm:px-8 sm:pl-20 md:grid-cols-12">
                          <p className="text-sm leading-relaxed text-neutral-300 md:col-span-7 sm:text-base">
                            {service.fullDescription}
                          </p>
                          <ul className="space-y-2.5 md:col-span-5">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-neutral-200"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff2a2a]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
