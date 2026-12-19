"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteContent } from "@/content/data";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface IntroLoaderProps {
  onComplete: () => void;
}

const SESSION_KEY = "vijayanand-intro-seen";

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState<"idle" | "typing" | "wiping" | "done">("idle");

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage restrictions
    }
    setPhase("done");
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (reducedMotion) return;

    let wipeTimer = 0;
    let doneTimer = 0;
    const startTimer = window.setTimeout(() => {
      try {
        if (sessionStorage.getItem(SESSION_KEY) === "1") {
          finish();
          return;
        }
      } catch {
        // continue intro
      }

      setPhase("typing");
      wipeTimer = window.setTimeout(() => setPhase("wiping"), 1480);
      doneTimer = window.setTimeout(() => finish(), 2280);
    }, 0);

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        window.clearTimeout(startTimer);
        window.clearTimeout(wipeTimer);
        window.clearTimeout(doneTimer);
        finish();
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(wipeTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", handleKey);
    };
  }, [finish, reducedMotion]);

  if (reducedMotion || phase === "done" || phase === "idle") return null;

  const letters = siteContent.loader.phrase.split("");

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-label="Portfolio intro loading screen"
        aria-modal="true"
        onClick={finish}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-[#050505]"
      >
        {/* Subtle radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(225,6,0,0.22),transparent_58%)]"
        />

        {/* Letter-by-letter phrase */}
        <div className="relative z-10 flex flex-col items-center gap-5 px-6 text-center">
          <span className="eyebrow text-[#ff6a00]/80">{siteContent.loader.sublabel}</span>
          <p className="font-display text-4xl tracking-[0.04em] text-white uppercase sm:text-6xl md:text-7xl">
            {letters.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  delay: 0.08 + idx * 0.038,
                  duration: 0.42,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  char === "." ? "inline-block text-[#ff2a2a]" : "inline-block text-white"
                }
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </p>

          <div className="mt-2 h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.38, ease: [0.22, 1, 0.36, 1] }}
              className="h-full origin-left bg-gradient-to-r from-[#e10600] via-[#ff2a2a] to-[#ffb000] shadow-[0_0_16px_rgba(255,42,42,0.9)]"
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              finish();
            }}
            className="eyebrow mt-4 text-white/50 transition-colors hover:text-white"
          >
            Click or press Esc to skip
          </button>
        </div>

        {/* Crimson wipe curtain */}
        <motion.div
          aria-hidden="true"
          initial={{ y: "100%" }}
          animate={phase === "wiping" ? { y: ["100%", "0%", "-100%"] } : { y: "100%" }}
          transition={{ duration: 0.82, times: [0, 0.48, 1], ease: [0.77, 0, 0.175, 1] }}
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-[#ff2a2a] via-[#e10600] to-[#7a0000] shadow-[0_-24px_80px_rgba(225,6,0,0.85)]"
        />
      </motion.div>
    </AnimatePresence>
  );
}
