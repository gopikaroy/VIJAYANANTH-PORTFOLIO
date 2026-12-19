"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { siteContent } from "@/content/data";
import { GlowCard } from "@/components/GlowCard";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { StatItem } from "@/types/portfolio";

function AnimatedCounter({ stat, active }: { stat: StatItem; active: boolean }) {
  const reducedMotion = usePrefersReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active || reducedMotion) return;

    const duration = 1500;
    const start = performance.now();
    let rafId = 0;

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(Math.round(stat.value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, reducedMotion, stat.value]);

  const displayValue = reducedMotion ? stat.value : value;

  return (
    <span className="font-display inline-flex items-baseline text-5xl tracking-[0.01em] text-white tabular-nums sm:text-6xl lg:text-7xl">
      {displayValue}
      <span className="ml-0.5 bg-gradient-to-b from-[#ffb000] via-[#ff2a2a] to-[#e10600] bg-clip-text text-transparent">
        {stat.suffix}
      </span>
    </span>
  );
}

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section
      aria-label="Key career statistics"
      className="relative z-10 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <GlowCard variant="red" className="rounded-3xl p-2">
          <div className="grid grid-cols-1 divide-y divide-[#ff2a2a]/25 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {siteContent.stats.map((stat) => (
              <div
                key={stat.id}
                className="group relative flex flex-col items-center justify-center px-6 py-8 text-center transition-colors sm:py-10"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-12 top-1/2 h-20 -translate-y-1/2 rounded-full bg-[#e10600]/0 blur-2xl transition-colors duration-500 group-hover:bg-[#e10600]/22"
                />
                <AnimatedCounter stat={stat} active={inView} />
                <p className="eyebrow mt-3 text-[#ff9f6a]">{stat.label}</p>
                <p className="mt-1.5 text-xs text-neutral-400">{stat.detail}</p>
              </div>
            ))}
          </div>
        </GlowCard>
      </motion.div>
    </section>
  );
}
