import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import Reveal from "./Reveal";
import MatchVisual from "./MatchVisual";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 lg:pt-44 lg:pb-32">
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-drift opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <div className="absolute left-1/2 top-[-120px] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[110px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6">
            <Reveal delay={90}>
              <h1 className="mt-5 text-[38px] sm:text-[46px] lg:text-[52px] font-semibold tracking-tight text-zinc-50 leading-[1.08]">
                Know a threat is real before your name is on the line.
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-5 text-[15.5px] leading-relaxed text-zinc-400 max-w-md">
                PACT lets organizations check whether an indicator has been independently
                observed elsewhere on the network — corroborating attacks in real time, without
                ever exposing who reported what.
              </p>
            </Reveal>

            <Reveal delay={270}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/login"
                  className="group inline-flex items-center gap-2 rounded-md bg-zinc-50 hover:bg-white px-4 h-11 text-[13.5px] font-medium text-zinc-900 transition-colors"
                >
                  Open the dashboard
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-md border border-white/[0.1] hover:border-white/[0.2] hover:bg-white/[0.04] px-4 h-11 text-[13.5px] font-medium text-zinc-200 transition-colors"
                >
                  <PlayCircle className="h-4 w-4 text-zinc-400" />
                  See how matching works
                </a>
              </div>
            </Reveal>

            <Reveal delay={360}>
              <div className="mt-10 flex items-center gap-6 text-[11.5px] text-zinc-500">
                <span>No raw indicators ever leave your perimeter</span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={200} className="relative">
              <div className="rounded-2xl border border-white/[0.07] bg-[#0E0F12]/70 backdrop-blur p-6 sm:p-8">
                <MatchVisual />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
