"use client";

import { KeyRound, Fingerprint, Network, ShieldCheck, FileSearch } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: FileSearch,
    title: "Raw Indicator",
    detail: "Submitted locally, never transmitted",
  },
  {
    icon: KeyRound,
    title: "HMAC-SHA256",
    detail: "Keyed hash with a shared network secret",
  },
  {
    icon: Fingerprint,
    title: "Blind ID",
    detail: "Deterministic, irreversible fingerprint",
  },
  {
    icon: Network,
    title: "Federated Lookup",
    detail: "Matched against the network index",
  },
  {
    icon: ShieldCheck,
    title: "Corroboration Check",
    detail: "k ≥ 3 independent sightings required",
  },
];

export default function PrivacyFlow({ activeStep = -1 }: { activeStep?: number }) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-0 sm:divide-x sm:divide-white/[0.06]">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const isActive = i === activeStep;
          const isDone = activeStep > i;
          return (
            <div key={step.title} className="relative px-1 sm:px-4 first:pl-0 last:pr-0">
              <div
                className={cn(
                  "flex flex-col items-start gap-2.5 rounded-lg sm:rounded-none p-3 sm:p-0 transition-colors",
                  isActive && "bg-emerald-400/[0.04] sm:bg-transparent"
                )}
              >
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-md border transition-all duration-300",
                    isActive
                      ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-400 scale-105"
                      : isDone
                      ? "border-white/[0.12] bg-white/[0.06] text-zinc-300"
                      : "border-white/[0.07] bg-white/[0.02] text-zinc-600"
                  )}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div>
                  <p
                    className={cn(
                      "text-[12px] font-medium",
                      isActive || isDone ? "text-zinc-200" : "text-zinc-500"
                    )}
                  >
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-snug text-zinc-600">{step.detail}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
