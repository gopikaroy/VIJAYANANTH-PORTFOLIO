import { Quote } from "lucide-react";
import { siteContent } from "@/content/data";

export function TestimonialsSection() {
  const track = [...siteContent.testimonials.items, ...siteContent.testimonials.items];

  return (
    <section
      aria-label="Client and collaborator testimonials"
      className="relative z-10 w-full overflow-hidden py-16 sm:py-24"
    >
      <div className="mx-auto mb-10 max-w-7xl px-4 sm:px-6 lg:px-10">
        <span className="eyebrow text-[#ff6a00]">{siteContent.testimonials.eyebrow}</span>
        <h2 className="font-display mt-2 text-4xl tracking-[0.015em] text-white uppercase sm:text-6xl">
          {siteContent.testimonials.heading}
        </h2>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#050505] to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#050505] to-transparent sm:w-32" />

        <div className="animate-marquee flex w-max gap-5 px-4">
          {track.map((item, idx) => (
            <figure
              key={`${item.id}-${idx}`}
              className="glass-panel flex w-[300px] shrink-0 flex-col justify-between rounded-3xl border border-white/12 p-6 transition-colors hover:border-[#ff2a2a]/45 sm:w-[390px] sm:p-7"
            >
              <div>
                <Quote className="h-6 w-6 text-[#ff2a2a]/85" aria-hidden="true" />
                <blockquote className="mt-4 text-sm leading-relaxed text-neutral-200 sm:text-[15px]">
                  “{item.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <p className="font-syne text-sm font-bold text-white">{item.author}</p>
                  <p className="font-mono text-[10px] tracking-[0.12em] text-neutral-400 uppercase">
                    {item.role} • {item.company}
                  </p>
                </div>
                <span className="h-2 w-2 rounded-full bg-[#ff2a2a] shadow-[0_0_10px_#ff2a2a]" />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
