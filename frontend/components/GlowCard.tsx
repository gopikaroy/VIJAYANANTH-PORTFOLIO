"use client";

import type { HTMLAttributes, MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlowCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "red";
}

export function GlowCard({
  children,
  className,
  variant = "default",
  onMouseMove,
  ...props
}: GlowCardProps) {
  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty("--mx", `${x}px`);
    event.currentTarget.style.setProperty("--my", `${y}px`);
    onMouseMove?.(event);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn(
        "glow-card overflow-hidden",
        variant === "red" ? "glass-panel-red" : "glass-panel",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
