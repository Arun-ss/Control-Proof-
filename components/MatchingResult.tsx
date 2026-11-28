import { ShieldCheck, ShieldAlert, ShieldQuestion, Users, Fingerprint, Radar } from "lucide-react";
import { cn } from "@/lib/utils";
import { MatchResult } from "@/lib/types";

const presentation = {
  corroborated: {
    icon: ShieldCheck,
    label: "THREAT CORROBORATED",
    tone: "border-emerald-400/25 bg-emerald-400/[0.05]",
    iconTone: "text-emerald-400 bg-emerald-400/10 border-emerald-400/25",
    headline: "text-emerald-400",
    explanation:
      "This threat has reached the collaborative corroboration threshold. Organization identities and raw indicators remain protected.",
  },
  insufficient: {
    icon: ShieldQuestion,
    label: "INSUFFICIENT CORROBORATION",
    tone: "border-amber-400/25 bg-amber-400/[0.05]",
    iconTone: "text-amber-400 bg-amber-400/10 border-amber-400/25",
    headline: "text-amber-400",
    explanation:
      "The current evidence does not meet the minimum collaborative threshold. Continue monitoring for additional independent sightings.",
  },
  none: {
    icon: ShieldAlert,
    label: "NO MATCH FOUND",
    tone: "border-white/[0.08] bg-white/[0.02]",
    iconTone: "text-zinc-400 bg-white/[0.06] border-white/[0.1]",
    headline: "text-zinc-300",
    explanation:
      "No prior record of this indicator exists in the collaborative network. Your submission has been recorded as the first observation.",
  },
} as const;

export default function MatchingResult({ result }: { result: MatchResult }) {
  const cfg = presentation[result.outcome];
  const Icon = cfg.icon;

  return (
    <div className={cn("rounded-lg border p-5 sm:p-6 animate-in fade-in duration-300", cfg.tone)}>
      <div className="flex items-start gap-4">
        <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border", cfg.iconTone)}>
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <div className="min-w-0">
          <p className={cn("text-[13px] font-semibold tracking-wide", cfg.headline)}>{cfg.label}</p>
          <p className="mt-1 font-mono text-[12px] text-zinc-500">{result.blindId}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/[0.06] pt-5">
        <Field
          icon={Users}
          label="Independent Sightings"
          value={result.outcome === "none" ? "0" : `${result.sightings}${result.outcome === "corroborated" ? "+" : ""}`}
        />
        <Field icon={ShieldCheck} label="Organizations" value="Protected" />
        {result.threatType && <Field icon={Radar} label="Threat Type" value={result.threatType} />}
        {result.campaignId && <Field icon={Fingerprint} label="Campaign" value={result.campaignId} />}
      </div>

      <p className="mt-5 border-t border-white/[0.06] pt-4 text-[12px] leading-relaxed text-zinc-500">
        {cfg.explanation}
      </p>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Users;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-zinc-600">
        <Icon className="h-3 w-3" />
        {label}
      </div>
      <p className="mt-1 text-[13px] font-medium text-zinc-200 truncate">{value}</p>
    </div>
  );
}
