import { cn } from "@/lib/utils";

type Tone = "positive" | "warning" | "negative" | "neutral" | "info";

const toneMap: Record<Tone, string> = {
  positive: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  warning: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  negative: "text-rose-400 bg-rose-400/10 border-rose-400/20",
  neutral: "text-zinc-400 bg-zinc-400/10 border-zinc-400/20",
  info: "text-sky-400 bg-sky-400/10 border-sky-400/20",
};

const statusToneLookup: Record<string, Tone> = {
  Corroborated: "positive",
  Active: "positive",
  Resolved: "positive",
  Read: "neutral",
  "Under Review": "info",
  Pending: "info",
  Monitoring: "info",
  Insufficient: "warning",
  Unread: "warning",
  Contained: "neutral",
  Closed: "neutral",
  Suspended: "negative",
  Critical: "negative",
};

export default function StatusBadge({
  status,
  tone,
}: {
  status: string;
  tone?: Tone;
}) {
  const resolvedTone = tone ?? statusToneLookup[status] ?? "neutral";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
        toneMap[resolvedTone]
      )}
    >
      {status}
    </span>
  );
}
