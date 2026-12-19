"use client";

import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function update() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed top-0 right-0 left-0 z-[80] h-[2.5px] bg-white/[0.04]"
      aria-hidden="true"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#e10600] via-[#ff2a2a] to-[#ff6a00] shadow-[0_0_12px_rgba(255,42,42,0.85)] will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
