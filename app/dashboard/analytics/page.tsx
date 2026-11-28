"use client";

import { TrendingUp, ShieldCheck, Radar, Building2 } from "lucide-react";
import LineChart from "@/components/charts/LineChart";
import BarChart from "@/components/charts/BarChart";
import DonutChart from "@/components/charts/DonutChart";
import { useAppData } from "@/lib/data-context";

const severityColors: Record<string, string> = {
  Critical: "#f87171",
  High: "#fbbf24",
  Medium: "#38bdf8",
  Low: "#71717a",
};
const typeColors = ["#34d399", "#38bdf8", "#f87171", "#fbbf24", "#a78bfa", "#71717a"];

export default function AnalyticsPage() {
  const { stats, threats, campaigns, severityDistribution, threatTypeDistribution, sectorDistribution, activitySeries } =
    useAppData();

  const totalThreats = stats.totalThreats;
  const totalCorroborated = stats.corroboratedThreats;
  const avgCorroboration = threats.length
    ? (threats.reduce((s, t) => s + t.corroboration, 0) / threats.length).toFixed(1)
    : "0";
  const avgIndicatorsPerCampaign = campaigns.length
    ? Math.round(campaigns.reduce((s, c) => s + c.indicatorCount, 0) / campaigns.length)
    : 0;

  return (
    <div className="space-y-5">
      {/* Summary strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          icon={ShieldCheck}
          label="Corroboration Rate"
          value={`${stats.corroborationRate}%`}
          hint={`${totalCorroborated} of ${totalThreats} records corroborated`}
          accent="emerald"
          delayMs={0}
        />
        <SummaryCard
          icon={TrendingUp}
          label="Avg. Corroboration Depth"
          value={`${avgCorroboration} orgs`}
          hint="Independent sightings per threat record"
          accent="default"
          delayMs={80}
        />
        <SummaryCard
          icon={Radar}
          label="Indicators / Campaign"
          value={String(avgIndicatorsPerCampaign)}
          hint={`${campaigns.length} active or historical campaigns`}
          accent="amber"
          delayMs={160}
        />
      </div>

      <div className="rounded-lg border border-white/[0.07] bg-[#0E0F12] p-5 animate-panel-rise" style={{ animationDelay: "120ms" }}>
        <div className="flex items-center justify-between mb-1">
          <div>
            <h3 className="text-[13px] font-semibold text-zinc-100">Threat Activity Over Time</h3>
            <p className="text-[11.5px] text-zinc-500">Network-wide submissions vs. corroborated threats</p>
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
            height={240}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-lg border border-white/[0.07] bg-[#0E0F12] p-5 animate-panel-rise" style={{ animationDelay: "180ms" }}>
          <h3 className="text-[13px] font-semibold text-zinc-100">Threats by Category</h3>
          <p className="text-[11.5px] text-zinc-500 mb-5">Live distribution across threat types</p>
          <DonutChart
            data={threatTypeDistribution.map((d, i) => ({ ...d, color: typeColors[i % typeColors.length] }))}
          />
        </div>

        <div className="rounded-lg border border-white/[0.07] bg-[#0E0F12] p-5 animate-panel-rise" style={{ animationDelay: "240ms" }}>
          <h3 className="text-[13px] font-semibold text-zinc-100">Threats by Severity</h3>
          <p className="text-[11.5px] text-zinc-500 mb-5">Current open threat records</p>
          <DonutChart
            data={severityDistribution.map((d) => ({ ...d, color: severityColors[d.label] ?? "#71717a" }))}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-lg border border-white/[0.07] bg-[#0E0F12] p-5 animate-panel-rise" style={{ animationDelay: "300ms" }}>
          <h3 className="text-[13px] font-semibold text-zinc-100">Corroborated vs. Uncorroborated</h3>
          <p className="text-[11.5px] text-zinc-500 mb-5">
            {stats.corroborationRate}% of current threat records have reached the corroboration threshold
          </p>
          <BarChart
            color="#34d399"
            data={[
              { label: "Corroborated", value: totalCorroborated },
              { label: "Not yet corroborated", value: totalThreats - totalCorroborated },
            ]}
          />
        </div>

        <div className="rounded-lg border border-white/[0.07] bg-[#0E0F12] p-5 animate-panel-rise" style={{ animationDelay: "360ms" }}>
          <div className="mb-1 flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5 text-zinc-500" />
            <h3 className="text-[13px] font-semibold text-zinc-100">Contributions by Sector</h3>
          </div>
          <p className="text-[11.5px] text-zinc-500 mb-5">Blind-fingerprinted submissions by member sector</p>
          <BarChart data={sectorDistribution} color="#a1a1aa" />
        </div>
      </div>
    </div>
  );
}

function SummaryCard({
  icon: Icon,
  label,
  value,
  hint,
  accent,
  delayMs,
}: {
  icon: typeof TrendingUp;
  label: string;
  value: string;
  hint: string;
  accent: "default" | "emerald" | "amber";
  delayMs: number;
}) {
  const tone =
    accent === "emerald"
      ? "text-emerald-400 bg-emerald-400/10 border-emerald-400/20"
      : accent === "amber"
      ? "text-amber-400 bg-amber-400/10 border-amber-400/20"
      : "text-zinc-300 bg-white/[0.06] border-white/[0.08]";

  return (
    <div
      className="rounded-lg border border-white/[0.07] bg-[#0E0F12] p-4 animate-panel-rise transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.14]"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">{label}</p>
        <div className={`flex h-7 w-7 items-center justify-center rounded-md border ${tone}`}>
          <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
        </div>
      </div>
      <p className="mt-2 text-[22px] font-semibold tracking-tight text-zinc-50">{value}</p>
      <p className="mt-0.5 text-[11px] text-zinc-500">{hint}</p>
    </div>
  );
}
