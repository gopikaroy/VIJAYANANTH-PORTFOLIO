"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { siteContent } from "@/content/data";

export function Footer() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="relative z-10 mt-12 overflow-hidden border-t border-white/10 bg-[#040404]/90 pt-16 pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_at_bottom,rgba(225,6,0,0.22),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Row: Quick links, socials, back-to-top */}
        <div className="flex flex-col justify-between gap-8 pb-12 sm:flex-row sm:items-end">
          <div className="space-y-4">
            <p className="eyebrow text-[#ff6a00]">{siteContent.brand.availability}</p>
            <nav aria-label="Footer quick links" className="flex flex-wrap gap-x-6 gap-y-2.5">
              {siteContent.nav.map((item) => (
                <Link
                  key={item.id}
                  href={`/${item.href}`}
                  className="text-sm font-medium text-neutral-300 transition-colors hover:text-[#ff2a2a]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap gap-4">
              {siteContent.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.platform === "email" ? undefined : "_blank"}
                  rel={social.platform === "email" ? undefined : "noreferrer"}
                  className="font-mono text-xs tracking-[0.12em] text-neutral-400 uppercase transition-colors hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#ff2a2a]/45 bg-[#e10600]/15 text-white shadow-[0_0_24px_rgba(225,6,0,0.28)] transition-all hover:-translate-y-1 hover:bg-[#e10600] hover:shadow-[0_0_32px_rgba(255,42,42,0.7)]"
            >
              <ArrowUp className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Giant Outlined Watermark */}
        <div className="select-none border-y border-white/10 py-4 text-center sm:py-6">
          <p className="font-display text-outline-crimson text-[clamp(3.4rem,14.5vw,13.5rem)] leading-[0.88] tracking-[0.01em] uppercase">
            {siteContent.footer.watermark}
          </p>
        </div>

        {/* Copyright Row */}
        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center font-mono text-[11px] tracking-[0.12em] text-neutral-500 uppercase sm:flex-row sm:text-left">
          <span>
            © 2026 {siteContent.footer.copyrightOwner}. All rights reserved.
          </span>
          <span>{siteContent.footer.note}</span>
        </div>
      </div>
    </footer>
  );
}
