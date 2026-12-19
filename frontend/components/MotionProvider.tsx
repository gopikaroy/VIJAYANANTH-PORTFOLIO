"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { IntroLoader } from "@/components/IntroLoader";

const EmberCanvas = dynamic(
  () => import("@/components/EmberCanvas").then((mod) => mod.EmberCanvas),
  { ssr: false }
);

interface IntroContextValue {
  introDone: boolean;
}

const IntroContext = createContext<IntroContextValue>({ introDone: false });

export function useIntroDone(): boolean {
  return useContext(IntroContext).introDone;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <IntroContext.Provider value={{ introDone }}>
      <EmberCanvas />
      <ScrollProgress />
      <CustomCursor />
      <IntroLoader onComplete={handleIntroComplete} />
      <div className="relative z-10">{children}</div>
    </IntroContext.Provider>
  );
}
