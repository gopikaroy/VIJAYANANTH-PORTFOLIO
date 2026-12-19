import { cn } from "@/lib/utils";

interface MarqueeBandProps {
  items: string[];
  reverse?: boolean;
  className?: string;
}

export function MarqueeBand({ items, reverse = false, className }: MarqueeBandProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-y border-white/10 bg-black/50 py-4 backdrop-blur-md",
        className
      )}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#050505] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#050505] to-transparent" />
      <div
        className={cn(
          "flex w-max items-center gap-10 whitespace-nowrap",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-xl tracking-[0.06em] text-white/75 uppercase sm:text-2xl">
              {item}
            </span>
            <span className="h-2 w-2 rounded-full bg-[#ff2a2a] shadow-[0_0_12px_rgba(255,42,42,0.95)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
