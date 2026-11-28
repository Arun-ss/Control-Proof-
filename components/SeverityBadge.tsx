import { cn } from "@/lib/utils";
import { Severity } from "@/lib/types";

const styles: Record<Severity, string> = {
  Critical: "text-rose-400 bg-rose-400/10 border-rose-400/20",
  High: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  Medium: "text-sky-400 bg-sky-400/10 border-sky-400/20",
  Low: "text-zinc-400 bg-zinc-400/10 border-zinc-400/20",
};

export default function SeverityBadge({ severity }: { severity: Severity }) {
  const isCritical = severity === "Critical";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium transition-all",
        styles[severity],
        isCritical && "animate-critical-glow"
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full bg-current",
          isCritical && "shadow-[0_0_8px_rgba(244,63,94,0.9)]"
        )}
      />
      {severity}
    </span>
  );
}
