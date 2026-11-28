import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="relative py-24 lg:py-28 border-t border-white/[0.06] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.08] blur-[120px]" />
      </div>

      <div className="mx-auto max-w-3xl px-5 lg:px-8 text-center">
        <Reveal>
          <h2 className="text-[30px] sm:text-[38px] font-semibold tracking-tight text-zinc-50 leading-tight">
            See what's already been corroborated on the network.
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-4 text-[14.5px] text-zinc-400 max-w-lg mx-auto">
            The dashboard is populated and ready — walk through Anonymous Matching first, it's
            the fastest way to see the whole idea click into place.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link
              href="/login"
              className="group inline-flex items-center gap-2 rounded-md bg-zinc-50 hover:bg-white px-5 h-11 text-[13.5px] font-medium text-zinc-900 transition-colors"
            >
              Open the dashboard
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/dashboard/matching"
              className="inline-flex items-center gap-2 rounded-md border border-white/[0.1] hover:border-white/[0.2] hover:bg-white/[0.04] px-5 h-11 text-[13.5px] font-medium text-zinc-200 transition-colors"
            >
              Try anonymous matching
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
