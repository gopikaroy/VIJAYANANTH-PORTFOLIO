"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

interface SplitRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  mode?: "chars" | "words";
  delay?: number;
  stagger?: number;
  className?: string;
  trigger?: "inView" | "mount";
}

export function SplitReveal({
  text,
  as = "h2",
  mode = "words",
  delay = 0,
  stagger = 0.04,
  className,
  trigger = "inView",
}: SplitRevealProps) {
  const reducedMotion = usePrefersReducedMotion();
  const units = mode === "chars" ? text.split("") : text.split(" ");
  const Tag = motion[as];

  if (reducedMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{text}</StaticTag>;
  }

  const animateProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "visible" }
      : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.35 } };

  return (
    <Tag
      className={cn("overflow-hidden", className)}
      aria-label={text}
      {...animateProps}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {units.map((unit, idx) => (
        <span key={`${unit}-${idx}`} className="inline-block overflow-hidden align-top" aria-hidden="true">
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: "108%", opacity: 0, filter: "blur(6px)" },
              visible: {
                y: "0%",
                opacity: 1,
                filter: "blur(0px)",
                transition: {
                  duration: 0.68,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
          >
            {unit === " " ? "\u00A0" : unit}
            {mode === "words" && idx < units.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
