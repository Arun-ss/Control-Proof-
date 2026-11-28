import { FileKey2, Send, ShieldCheck, BellRing } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  {
    icon: FileKey2,
    title: "Hash it locally",
    body: "An analyst submits an indicator — a domain, hash, IP or URL. It's fingerprinted on your own infrastructure before anything leaves your network.",
  },
  {
    icon: Send,
    title: "Broadcast the fingerprint",
    body: "Only the blind fingerprint is checked against the network. The underlying indicator, and your organization's identity, never travel with it.",
  },
  {
    icon: ShieldCheck,
    title: "Match without exposure",
    body: "If another member independently reported the same threat, PACT confirms the match. Neither side learns who the other one is.",
  },
  {
    icon: BellRing,
    title: "Act with confidence",
    body: "Corroborated threats land in your dashboard with severity, campaign linkage and sighting count — ready to act on immediately.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="max-w-xl">
          <p className="text-[12px] font-medium text-emerald-400">How matching works</p>
          <h2 className="mt-3 text-[30px] sm:text-[34px] font-semibold tracking-tight text-zinc-50">
            Corroboration, without a shared database of secrets.
          </h2>
          <p className="mt-4 text-[14.5px] leading-relaxed text-zinc-400">
            Every submission follows the same four-step path from raw indicator to confirmed,
            anonymous corroboration.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-4 gap-px bg-white/[0.06] rounded-xl overflow-hidden border border-white/[0.06]">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={i * 110} className="bg-[#0A0B0D] p-7">
                <div className="flex items-center justify-between">
                  <span className="text-[28px] font-semibold tabular-nums text-zinc-800">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                </div>
                <h3 className="mt-5 text-[14.5px] font-semibold text-zinc-100">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-zinc-500">{step.body}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
