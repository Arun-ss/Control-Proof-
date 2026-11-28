import { LucideIcon, ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import AnimatedNumber from "./AnimatedNumber";
import Sparkline from "./charts/Sparkline";

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  delta?: string;
  deltaTone?: "up" | "down" | "neutral";
  accent?: "default" | "emerald" | "rose" | "amber";
  trend?: number[];
  delayMs?: number;
}

const accentMap: Record<NonNullable<StatCardProps["accent"]>, string> = {
  default: "text-zinc-300 bg-white/[0.06] border-white/[0.08]",
  emerald: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  rose: "text-rose-400 bg-rose-400/10 border-rose-400/20",
  amber: "text-amber-400 bg-amber-400/10 border-amber-400/20",
};

const sparkColor: Record<NonNullable<StatCardProps["accent"]>, string> = {
  default: "#a1a1aa",
  emerald: "#34d399",
  rose: "#fb7185",
  amber: "#fbbf24",
};

const glowMap: Record<NonNullable<StatCardProps["accent"]>, string> = {
  default: "group-hover:shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_18px_40px_-20px_rgba(255,255,255,0.15)]",
  emerald: "group-hover:shadow-[0_0_0_1px_rgba(52,211,153,0.25),0_18px_40px_-18px_rgba(52,211,153,0.35)]",
  rose: "group-hover:shadow-[0_0_0_1px_rgba(251,113,133,0.25),0_18px_40px_-18px_rgba(251,113,133,0.35)]",
  amber: "group-hover:shadow-[0_0_0_1px_rgba(251,191,36,0.25),0_18px_40px_-18px_rgba(251,191,36,0.35)]",
};

const DeltaIcon = { up: ArrowUpRight, down: ArrowDownRight, neutral: Minus };

export default function StatCard({
  label,
  value,
  icon: Icon,
  delta,
  deltaTone = "neutral",
  accent = "default",
  trend,
  delayMs = 0,
}: StatCardProps) {
  const Arrow = DeltaIcon[deltaTone];

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-lg border border-white/[0.07] bg-[#0E0F12] p-4",
        "transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.14]",
        "animate-[card-rise_0.6s_cubic-bezier(0.16,1,0.3,1)_both]",
        glowMap[accent]
      )}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {/* ambient corner glow, purely decorative */}
      <div
        className="pointer-events-none absolute -right-6 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: sparkColor[accent] }}
      />

      <div className="relative flex items-start justify-between">
        <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">{label}</p>
        <div
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-md border transition-transform duration-300 group-hover:scale-110",
            accentMap[accent]
          )}
        >
          <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
        </div>
      </div>

      <div className="relative mt-3 flex items-end justify-between gap-2">
        <div>
          <p className="text-[26px] font-semibold tracking-tight text-zinc-50">
            <AnimatedNumber value={value} />
          </p>
          {delta && (
            <span
              className={cn(
                "mt-1 inline-flex items-center gap-0.5 text-[11px] font-medium",
                deltaTone === "up" && "text-emerald-400",
                deltaTone === "down" && "text-rose-400",
                deltaTone === "neutral" && "text-zinc-500"
              )}
            >
              <Arrow className="h-3 w-3" />
              {delta}
            </span>
          )}
        </div>
        {trend && trend.length > 1 && (
          <div className="pb-0.5 opacity-80 transition-opacity duration-300 group-hover:opacity-100">
            <Sparkline data={trend} color={sparkColor[accent]} />
          </div>
        )}
      </div>
    </div>
  );
}
