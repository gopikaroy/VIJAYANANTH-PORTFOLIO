"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { siteContent } from "@/content/data";
import { GlowCard } from "@/components/GlowCard";
import { SplitReveal } from "@/components/SplitReveal";
import { TechIcon } from "@/components/TechIcon";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { ArsenalItem } from "@/types/portfolio";

function MagneticArsenalTile({ item, index }: { item: ArsenalItem; index: number }) {
  const tileRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  function handleMove(event: React.MouseEvent<HTMLDivElement>) {
    if (!tileRef.current) return;
    const rect = tileRef.current.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    tileRef.current.style.setProperty("--mx", `${px}px`);
    tileRef.current.style.setProperty("--my", `${py}px`);

    if (!reducedMotion) {
      const dx = (px - rect.width / 2) * 0.22;
      const dy = (py - rect.height / 2) * 0.22;
      tileRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(1.06)`;
    }
  }

  function handleLeave() {
    if (!tileRef.current) return;
    tileRef.current.style.transform = "translate3d(0, 0, 0) scale(1)";
  }

  return (
    <motion.div
      initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: (index % 7) * 0.045, duration: 0.45 }}
      className={reducedMotion ? undefined : "animate-float-slow"}
      style={
        reducedMotion
          ? undefined
          : {
              animationDelay: `${(index % 5) * 0.45}s`,
              animationDuration: `${5.8 + (index % 4) * 0.7}s`,
            }
      }
    >
      <div
        ref={tileRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="glow-card glass-panel group flex h-full flex-col items-center justify-center gap-2.5 rounded-2xl border border-white/12 px-4 py-5 text-center transition-[transform,box-shadow,border-color] duration-250 ease-out will-change-transform hover:border-[#ff2a2a]/60 hover:shadow-[0_14px_38px_rgba(0,0,0,0.65),0_0_26px_rgba(225,6,0,0.28)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-25"
          style={{ backgroundColor: item.color }}
        />
        <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-black/50 transition-transform duration-300 group-hover:scale-110">
          <TechIcon iconKey={item.key} className="h-6 w-6 transition-all duration-300" color={item.color} />
        </div>
        <div className="relative z-10">
          <p className="text-xs font-semibold text-white">{item.name}</p>
          <p className="mt-0.5 font-mono text-[9px] tracking-[0.14em] text-neutral-400 uppercase">
            {item.group}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="skills"
      className="relative z-10 w-full scroll-mt-24 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading with glowing red ember halo behind it */}
        <div className="relative mb-14 text-center sm:text-left">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 left-1/2 h-56 w-[min(86vw,560px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(225,6,0,0.34),rgba(255,106,0,0.12)_48%,transparent_75%)] blur-3xl sm:left-0 sm:translate-x-0"
          />
          <span className="eyebrow relative z-10 text-[#ff6a00]">{siteContent.skills.eyebrow}</span>
          <SplitReveal
            text={siteContent.skills.heading}
            as="h2"
            mode="words"
            stagger={0.07}
            className="font-display relative z-10 mt-3 text-[clamp(3rem,7.8vw,6.4rem)] leading-[0.92] text-white uppercase"
          />
          <p className="relative z-10 mt-4 max-w-2xl text-sm text-neutral-400 sm:text-base">
            {siteContent.skills.subtitle}
          </p>
        </div>

        {/* Two-column animated progress bars */}
        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {siteContent.skills.items.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: idx * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlowCard className="rounded-2xl p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-syne text-base font-bold text-white sm:text-lg">
                      {skill.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-[10px] tracking-[0.14em] text-neutral-400 uppercase">
                      {skill.highlight}
                    </p>
                  </div>
                  <span className="font-display text-2xl text-[#ff2a2a] tabular-nums sm:text-3xl">
                    {skill.level}
                    <span className="text-lg text-[#ff6a00]">%</span>
                  </span>
                </div>

                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
                  <motion.div
                    initial={reducedMotion ? { width: `${skill.level}%` } : { width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      delay: 0.12 + idx * 0.05,
                      duration: 0.95,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative h-full rounded-full bg-gradient-to-r from-[#e10600] via-[#ff2a2a] to-[#ff6a00] shadow-[0_0_16px_rgba(255,42,42,0.75)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-0 right-0 h-full w-4 rounded-full bg-[#ffb000] opacity-80 blur-[3px]"
                    />
                  </motion.div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>

        {/* MY ARSENAL Magnetic Tiles */}
        <div className="mt-20">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow text-[#ff6a00]">{siteContent.skills.arsenalSublabel}</span>
              <h3 className="font-display mt-2 text-3xl tracking-[0.02em] text-white uppercase sm:text-5xl">
                {siteContent.skills.arsenalHeading}
                <span className="text-[#ff2a2a]">.</span>
              </h3>
            </div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-neutral-400 uppercase">
              {siteContent.skills.arsenal.length} technologies • hover to magnetize
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">
            {siteContent.skills.arsenal.map((item, idx) => (
              <MagneticArsenalTile key={item.key} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
