"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteContent } from "@/content/data";
import { useActiveSection } from "@/hooks/useActiveSection";
import { MagneticButton } from "@/components/MagneticButton";
import { cn } from "@/lib/utils";

export function Navbar() {
  const sectionIds = useMemo(() => siteContent.nav.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds, "");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollRef = useRef(0);

  useEffect(() => {
    function onScroll() {
      const current = window.scrollY;
      setScrolled(current > 40);

      if (menuOpen) {
        setHidden(false);
        return;
      }

      if (current > 160 && current > lastScrollRef.current + 6) {
        setHidden(true);
      } else if (current < lastScrollRef.current - 6 || current <= 120) {
        setHidden(false);
      }
      lastScrollRef.current = current;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-4 right-0 left-0 z-50 flex justify-center px-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:top-5",
          hidden ? "-translate-y-28" : "translate-y-0"
        )}
      >
        <nav
          aria-label="Primary navigation"
          className={cn(
            "flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border px-4 py-2.5 backdrop-blur-xl transition-all duration-300 sm:px-5",
            scrolled
              ? "border-white/15 bg-[#090606]/82 shadow-[0_12px_40px_rgba(0,0,0,0.7),0_0_28px_rgba(225,6,0,0.14)]"
              : "border-white/12 bg-black/50 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
          )}
        >
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2 rounded-full py-1 pl-1 focus-visible:outline-[#ff2a2a]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff2a2a] opacity-65" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#e10600] shadow-[0_0_12px_#ff2a2a]" />
            </span>
            <span className="font-display text-lg tracking-[0.04em] text-white sm:text-xl">
              {siteContent.brand.firstName}
              <span className="text-[#ff2a2a]">.</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {siteContent.nav.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={`/${item.href}`}
                    className={cn(
                      "group relative inline-flex items-center px-3.5 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors",
                      isActive ? "text-white" : "text-neutral-300/80 hover:text-white"
                    )}
                  >
                    <span>{item.label}</span>
                    <span
                      className={cn(
                        "absolute right-3.5 bottom-1 left-3.5 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#e10600] to-[#ff6a00] shadow-[0_0_10px_rgba(255,42,42,0.85)] transition-transform duration-300",
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <MagneticButton className="hidden sm:inline-block" strength={0.22}>
              <Link
                href="/#contact"
                className="btn-shimmer inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#e10600] via-[#ff2a2a] to-[#ff5500] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_0_24px_rgba(225,6,0,0.55)] transition-shadow hover:shadow-[0_0_34px_rgba(255,42,42,0.82)]"
              >
                Hire Me
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#ff2a2a]/60 hover:bg-[#e10600]/20 md:hidden"
            >
              {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#050505]/96 px-6 pt-28 pb-10 backdrop-blur-2xl md:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(225,6,0,0.28),transparent_55%)]"
            />
            <nav aria-label="Mobile navigation" className="relative z-10 flex flex-col gap-3">
              {siteContent.nav.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + idx * 0.055, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={`/${item.href}`}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline justify-between border-b border-white/10 py-4"
                  >
                    <span className="font-display text-4xl tracking-[0.02em] text-white uppercase transition-colors group-hover:text-[#ff2a2a]">
                      {item.label}.
                    </span>
                    <span className="eyebrow text-[#ff6a00]/80">0{idx + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32 }}
              className="relative z-10 space-y-4"
            >
              <Link
                href="/#contact"
                onClick={() => setMenuOpen(false)}
                className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e10600] to-[#ff5500] py-4 text-sm font-semibold tracking-[0.16em] text-white uppercase shadow-[0_0_28px_rgba(225,6,0,0.55)]"
              >
                Hire Me
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span>{siteContent.brand.email}</span>
                <span>{siteContent.brand.location}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
