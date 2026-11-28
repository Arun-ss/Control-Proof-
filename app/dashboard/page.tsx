"use client";

import { ShieldCheck, Users, Radar, BellRing, ArrowRight, ShieldAlert, Info, CheckCircle2, AlertTriangle } from "lucide-react";
import Link from "next/link";
import StatCard from "@/components/StatCard";
import ThreatTable from "@/components/ThreatTable";
import LineChart from "@/components/charts/LineChart";
import DonutChart from "@/components/charts/DonutChart";
import { useAppData } from "@/lib/data-context";
import { timeAgo, cn } from "@/lib/utils";
import { AlertSeverity } from "@/lib/types";

const donutColors = ["#34d399", "#38bdf8", "#f87171", "#fbbf24", "#a78bfa", "#71717a"];

const severityIcon: Record<AlertSeverity, typeof AlertTriangle> = {
  Critical: ShieldAlert,
  High: AlertTriangle,
  Medium: Info,
  Informational: Info,
};

export default function DashboardPage() {
  const { threats, alerts, stats, threatTypeDistribution, activitySeries } = useAppData();

  const activityTrend = activitySeries.map((d) => d.total);
  const recentAlerts = [...alerts]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Threats"
          value={stats.totalThreats}
          icon={ShieldCheck}
          delta={`+${stats.newThreatsThisWeek} this week`}
          deltaTone={stats.newThreatsThisWeek > 0 ? "up" : "neutral"}
          trend={activityTrend}
          delayMs={0}
        />
        <StatCard
          label="Corroborated Threats"
          value={stats.corroboratedThreats}
          icon={Users}
          delta={`${stats.corroborationRate}% of total`}
          deltaTone="neutral"
          accent="emerald"
          trend={activitySeries.map((d) => d.corroborated)}
          delayMs={70}
        />
        <StatCard
          label="Active Campaigns"
          value={stats.activeCampaigns}
          icon={Radar}
          delta={`+${stats.newCampaignsThisWeek} this week`}
          deltaTone={stats.newCampaignsThisWeek > 0 ? "up" : "neutral"}
          accent="amber"
          delayMs={140}
        />
        <StatCard
          label="Active Alerts"
          value={stats.activeAlerts}
          icon={BellRing}
          delta={`${stats.criticalActiveAlerts} critical`}
          deltaTone={stats.criticalActiveAlerts > 0 ? "down" : "neutral"}
          accent="rose"
          delayMs={210}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div
          className="xl:col-span-2 rounded-lg border border-white/[0.07] bg-[#0E0F12] p-5 animate-panel-rise"
          style={{ animationDelay: "80ms" }}
        >
          <div className="flex items-center justify-between mb-1">
            <div>
              <h3 className="text-[13px] font-semibold text-zinc-100">Threat Activity Overview</h3>
              <p className="text-[11.5px] text-zinc-500">Submissions vs. corroborated threats, last 7 weeks</p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-zinc-500">
              <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />Total</span>
              <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Corroborated</span>
            </div>
          </div>
          <div className="mt-3">
            <LineChart
              categories={activitySeries.map((d) => d.label)}
              series={[
                { label: "Total", data: activitySeries.map((d) => d.total), color: "#a1a1aa" },
                { label: "Corroborated", data: activitySeries.map((d) => d.corroborated), color: "#34d399" },
              ]}
            />
          </div>
        </div>

        <div
          className="rounded-lg border border-white/[0.07] bg-[#0E0F12] p-5 animate-panel-rise"
          style={{ animationDelay: "140ms" }}
        >
          <h3 className="text-[13px] font-semibold text-zinc-100">Threat Distribution</h3>
          <p className="text-[11.5px] text-zinc-500">By category, live across all records</p>
          <div className="mt-5">
            <DonutChart
              data={threatTypeDistribution.map((d, i) => ({ ...d, color: donutColors[i % donutColors.length] }))}
              centerLabel="Threats"
            />
          </div>
        </div>
      </div>

      {/* Recent intel + live activity feed */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div
          className="xl:col-span-2 rounded-lg border border-white/[0.07] bg-[#0E0F12] animate-panel-rise"
          style={{ animationDelay: "200ms" }}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
            <div>
              <h3 className="text-[13px] font-semibold text-zinc-100">Recent Threat Intelligence</h3>
              <p className="text-[11.5px] text-zinc-500">Latest submissions across the collaborative network</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[10.5px] font-medium text-emerald-400">
              <ShieldCheck className="h-3 w-3" /> Identities Protected
            </span>
          </div>
          <ThreatTable threats={threats.slice(0, 7)} />
        </div>

        <div
          className="rounded-lg border border-white/[0.07] bg-[#0E0F12] flex flex-col animate-panel-rise"
          style={{ animationDelay: "260ms" }}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
            <div>
              <h3 className="text-[13px] font-semibold text-zinc-100">Live Activity</h3>
              <p className="text-[11.5px] text-zinc-500">Most recent network events</p>
            </div>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
          </div>
          <div className="flex-1 divide-y divide-white/[0.05]">
            {recentAlerts.map((a, i) => {
              const Icon = a.status === "Resolved" ? CheckCircle2 : severityIcon[a.severity];
              return (
                <div
                  key={a.id}
                  className="flex items-start gap-2.5 px-5 py-3 animate-row-fade"
                  style={{ animationDelay: `${300 + i * 70}ms` }}
                >
                  <Icon
                    className={cn(
                      "mt-0.5 h-3.5 w-3.5 shrink-0",
                      a.status === "Resolved"
                        ? "text-emerald-400"
                        : a.severity === "Critical"
                        ? "text-rose-400"
                        : a.severity === "High"
                        ? "text-amber-400"
                        : "text-sky-400"
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-medium text-zinc-300">{a.title}</p>
                    <p className="text-[10.5px] text-zinc-600">{timeAgo(a.timestamp)}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <Link
            href="/dashboard/alerts"
            className="flex items-center justify-center gap-1.5 border-t border-white/[0.06] px-5 py-3 text-[11.5px] text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.03] transition-colors"
          >
            View all alerts <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
