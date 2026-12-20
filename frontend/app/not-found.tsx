import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow text-[#ff6a00]">ERROR 404</p>
      <h1 className="font-display mt-3 text-[clamp(4rem,16vw,11rem)] leading-none text-white uppercase">
        LOST<span className="text-[#ff2a2a]">.</span>
      </h1>
      <p className="mt-4 max-w-md text-neutral-400">
        The page you requested could not be found in this portfolio.
      </p>
      <Link
        href="/"
        className="btn-shimmer mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e10600] to-[#ff5500] px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase shadow-[0_0_28px_rgba(225,6,0,0.55)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Return Home
      </Link>
    </main>
  );
}
