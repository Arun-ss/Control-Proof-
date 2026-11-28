"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, ShieldAlert, Info, CheckCircle2, ArrowRight } from "lucide-react";
import { useAppData } from "@/lib/data-context";
import { AlertSeverity } from "@/lib/types";
import { timeAgo } from "@/lib/utils";
import { cn } from "@/lib/utils";

const filters = ["All", "Unread", "Critical", "High", "Resolved"] as const;
type Filter = (typeof filters)[number];

const severityIcon: Record<AlertSeverity, typeof AlertTriangle> = {
  Critical: ShieldAlert,
  High: AlertTriangle,
  Medium: Info,
  Informational: Info,
};

const severityTone: Record<AlertSeverity, string> = {
  Critical: "text-rose-400 bg-rose-400/10 border-rose-400/20",
  High: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  Medium: "text-sky-400 bg-sky-400/10 border-sky-400/20",
  Informational: "text-zinc-400 bg-zinc-400/10 border-zinc-400/20",
};

export default function AlertsPage() {
  const { alerts, markAlertRead, resolveAlert } = useAppData();
  const [filter, setFilter] = useState<Filter>("All");

  const sorted = useMemo(
    () => [...alerts].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()),
    [alerts]
  );

  const filtered = useMemo(() => {
    return sorted.filter((a) => {
      if (filter === "All") return true;
      if (filter === "Unread") return a.status === "Unread";
      if (filter === "Resolved") return a.status === "Resolved";
      return a.severity === filter;
    });
  }, [sorted, filter]);

  function markRead(id: string) {
    markAlertRead(id);
  }

  function resolve(id: string) {
    resolveAlert(id);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-1.5">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-md border px-3 h-8 text-[12px] transition-colors",
              filter === f
                ? "border-white/[0.2] bg-white/[0.08] text-zinc-100"
                : "border-white/[0.07] bg-[#0E0F12] text-zinc-400 hover:bg-white/[0.04]"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-white/[0.07] bg-[#0E0F12] divide-y divide-white/[0.05]">
        {filtered.length === 0 && (
          <p className="px-5 py-10 text-center text-[12.5px] text-zinc-500">No alerts match this filter.</p>
        )}
        {filtered.map((a, i) => {
          const Icon = severityIcon[a.severity];
          return (
            <div
              key={a.id}
              onClick={() => markRead(a.id)}
              className={cn(
                "flex items-start gap-3.5 px-5 py-4 transition-colors cursor-pointer hover:bg-white/[0.02] animate-row-fade",
                a.status === "Unread" && "bg-white/[0.015]"
              )}
              style={{ animationDelay: `${Math.min(i, 10) * 40}ms` }}
            >
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-md border mt-0.5",
                  severityTone[a.severity],
                  a.severity === "Critical" && a.status !== "Resolved" && "animate-critical-glow"
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={1.75} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[13px] font-medium text-zinc-200">
                    {a.title}
                    {a.status === "Unread" && (
                      <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 align-middle" />
                    )}
                  </p>
                  <span className="shrink-0 text-[11px] text-zinc-600">{timeAgo(a.timestamp)}</span>
                </div>
                <p className="mt-1 text-[12px] leading-relaxed text-zinc-500">{a.description}</p>

                <div className="mt-2.5 flex items-center gap-2 flex-wrap">
                  <span
                    className={cn(
                      "rounded-md border px-2 py-0.5 text-[10.5px] font-medium",
                      severityTone[a.severity],
                      a.severity === "Critical" && a.status !== "Resolved" && "animate-critical-glow"
                    )}
                  >
                    {a.severity}
                  </span>
                  {a.campaignId && (
                    <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-zinc-400">
                      {a.campaignId}
                    </span>
                  )}
                  {a.status !== "Resolved" && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        resolve(a.id);
                      }}
                      className="ml-auto flex items-center gap-1 rounded-md border border-white/[0.07] px-2.5 py-1 text-[10.5px] text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06] transition-colors"
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      Resolve
                    </button>
                  )}
                  {a.campaignId && (
                    <a
                      href="/dashboard/campaigns"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 text-[10.5px] text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                      View campaign <ArrowRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
