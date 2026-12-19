"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface Ember {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  driftPhase: number;
  driftAmp: number;
  alpha: number;
  hue: string;
}

interface Orb {
  baseX: number;
  baseY: number;
  radius: number;
  color: string;
  parallax: number;
}

const ORBS: Orb[] = [
  { baseX: 0.82, baseY: 0.16, radius: 340, color: "rgba(225, 6, 0, 0.18)", parallax: 48 },
  { baseX: 0.14, baseY: 0.52, radius: 300, color: "rgba(255, 61, 0, 0.12)", parallax: -36 },
  { baseX: 0.62, baseY: 0.86, radius: 280, color: "rgba(255, 106, 0, 0.1)", parallax: 28 },
];

const COLORS = ["#ff2a2a", "#e10600", "#ff6a00", "#ffb000"];

export function EmberCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let hidden = document.hidden;

    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
    let embers: Ember[] = [];

    function createEmber(randomY = true): Ember {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 16 + Math.random() * 60,
        radius: 0.9 + Math.random() * 2.4,
        speedY: 0.35 + Math.random() * 0.95,
        speedX: (Math.random() - 0.5) * 0.28,
        driftPhase: Math.random() * Math.PI * 2,
        driftAmp: 0.25 + Math.random() * 0.65,
        alpha: 0.25 + Math.random() * 0.65,
        hue: COLORS[Math.floor(Math.random() * COLORS.length)] ?? "#ff2a2a",
      };
    }

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 768 ? 28 : 54;
      if (embers.length === 0) {
        embers = Array.from({ length: targetCount }, () => createEmber(true));
      } else if (embers.length < targetCount) {
        embers.push(...Array.from({ length: targetCount - embers.length }, () => createEmber(true)));
      } else if (embers.length > targetCount) {
        embers = embers.slice(0, targetCount);
      }
    }

    function onMouseMove(event: MouseEvent) {
      if (width === 0 || height === 0) return;
      pointer.targetX = event.clientX / width;
      pointer.targetY = event.clientY / height;
    }

    function onVisibilityChange() {
      hidden = document.hidden;
      if (!hidden && !reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    }

    function drawOrbs() {
      if (!ctx) return;
      for (const orb of ORBS) {
        const ox = orb.baseX * width + (pointer.x - 0.5) * orb.parallax;
        const oy = orb.baseY * height + (pointer.y - 0.5) * orb.parallax;
        const scale = width < 768 ? 0.68 : 1;
        const r = orb.radius * scale;
        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, r);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(0.55, orb.color.replace(/[\d.]+\)$/, "0.04)"));
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    let time = 0;

    function render() {
      if (!ctx || hidden) return;
      time += 0.012;
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      ctx.clearRect(0, 0, width, height);
      drawOrbs();

      for (let i = 0; i < embers.length; i += 1) {
        const e = embers[i];
        e.y -= e.speedY;
        e.x += e.speedX + Math.sin(time * 1.4 + e.driftPhase) * e.driftAmp * 0.32;

        if (e.y < -20 || e.x < -30 || e.x > width + 30) {
          embers[i] = createEmber(false);
          continue;
        }

        const flicker = 0.7 + 0.3 * Math.sin(time * 3.1 + e.driftPhase);
        const alpha = e.alpha * flicker;

        // Soft glow halo
        const glowRadius = e.radius * 4.5;
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, glowRadius);
        grad.addColorStop(0, e.hue);
        grad.addColorStop(1, "rgba(225, 6, 0, 0)");
        ctx.globalAlpha = alpha * 0.55;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp hot core
        ctx.globalAlpha = Math.min(1, alpha + 0.2);
        ctx.fillStyle = e.radius > 2.2 ? "#ffb000" : "#ff6a00";
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius * 0.68, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    }

    resize();
    if (reducedMotion) {
      drawOrbs();
    } else {
      rafId = requestAnimationFrame(render);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-95"
    />
  );
}
