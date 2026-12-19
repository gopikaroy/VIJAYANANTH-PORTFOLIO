"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type CursorVariant = "default" | "interactive" | "view";

function subscribePointer(callback: () => void) {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPointerSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

function getServerPointerSnapshot() {
  return false;
}

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribePointer,
    getPointerSnapshot,
    getServerPointerSnapshot
  );
  const enabled = finePointer && !reducedMotion;
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("has-custom-cursor");

    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let rafId = 0;

    function handleMove(event: MouseEvent) {
      pos.x = event.clientX;
      pos.y = event.clientY;
      setVisible(true);

      const target = event.target as HTMLElement | null;
      if (target?.closest('[data-cursor="view"]')) {
        setVariant("view");
      } else if (target?.closest("a, button, input, textarea, [role='button']")) {
        setVariant("interactive");
      } else {
        setVariant("default");
      }
    }

    function handleLeave() {
      setVisible(false);
    }

    function tick() {
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed top-0 left-0 z-[90] h-2 w-2 rounded-full bg-[#ff2a2a] shadow-[0_0_12px_rgba(255,42,42,0.95)] transition-opacity duration-200",
          visible && variant !== "view" ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed top-0 left-0 z-[89] flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out",
          !visible && "opacity-0",
          variant === "default" &&
            "h-9 w-9 border-[#ff2a2a]/60 bg-transparent shadow-[0_0_18px_rgba(225,6,0,0.25)]",
          variant === "interactive" &&
            "h-14 w-14 border-[#ff6a00]/80 bg-[#e10600]/12 shadow-[0_0_24px_rgba(225,6,0,0.4)]",
          variant === "view" &&
            "h-20 w-20 border-[#ff2a2a] bg-[#e10600]/90 text-[10px] font-bold tracking-[0.22em] text-white shadow-[0_0_32px_rgba(225,6,0,0.75)]"
        )}
      >
        {variant === "view" && <span className="font-mono">VIEW</span>}
      </div>
    </>
  );
}
