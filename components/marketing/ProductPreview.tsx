import { ShieldCheck, Users, Radar, BellRing } from "lucide-react";
import StatCard from "@/components/StatCard";
import LineChart from "@/components/charts/LineChart";
import DonutChart from "@/components/charts/DonutChart";
import {
  threats,
  campaigns,
  alerts,
  threatActivitySeries,
  threatTypeDistribution,
} from "@/lib/mock-data";
import Reveal from "./Reveal";

const donutColors = ["#34d399", "#38bdf8", "#f87171", "#fbbf24", "#a78bfa", "#71717a"];

export default function ProductPreview() {
  const corroborated = threats.filter((t) => t.status === "Corroborated").length;
  const activeCampaigns = campaigns.filter((c) => c.status === "Active").length;
  const activeAlerts = alerts.filter((a) => a.status !== "Resolved").length;

  return (
    <section className="relative py-24 lg:py-32 border-t border-white/[0.06] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-sky-500/[0.06] blur-[110px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="max-w-xl">
          <p className="text-[12px] font-medium text-emerald-400">The dashboard</p>
          <h2 className="mt-3 text-[30px] sm:text-[34px] font-semibold tracking-tight text-zinc-50">
            The real thing, not a mockup.
          </h2>
          <p className="mt-4 text-[14.5px] leading-relaxed text-zinc-400">
            This is the actual overview every analyst lands on — live counts, activity trends and
            the latest corroborated intelligence from the network.
          </p>
        </Reveal>

        <Reveal delay={150} className="mt-14">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0E0F12] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.6)] overflow-hidden">
            {/* browser chrome */}
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 h-11 bg-[#0A0B0D]">
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
              <div className="ml-3 flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2.5 py-1 text-[10.5px] text-zinc-500">
                <ShieldCheck className="h-3 w-3 text-emerald-400/80" />
                app.pact.network/dashboard
              </div>
            </div>

            {/* condensed dashboard */}
            <div className="p-5 sm:p-7 space-y-4">
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                <StatCard label="Total Threats" value={threats.length} icon={ShieldCheck} delta="+12 this week" deltaTone="up" />
                <StatCard label="Corroborated" value={corroborated} icon={Users} delta={`${Math.round((corroborated / threats.length) * 100)}% of total`} deltaTone="neutral" accent="emerald" />
                <StatCard label="Active Campaigns" value={activeCampaigns} icon={Radar} delta="+2 this week" deltaTone="up" accent="amber" />
                <StatCard label="Active Alerts" value={activeAlerts} icon={BellRing} delta="3 critical" deltaTone="down" accent="rose" />
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-3">
                <div className="xl:col-span-2 rounded-lg border border-white/[0.07] bg-[#0A0B0D] p-4">
                  <h3 className="text-[12.5px] font-semibold text-zinc-100">Threat Activity Overview</h3>
                  <p className="text-[11px] text-zinc-500">Submissions vs. corroborated, last 7 weeks</p>
                  <div className="mt-2">
                    <LineChart
                      height={160}
                      categories={threatActivitySeries.map((d) => d.label)}
                      series={[
                        { label: "Total", data: threatActivitySeries.map((d) => d.total), color: "#a1a1aa" },
                        { label: "Corroborated", data: threatActivitySeries.map((d) => d.corroborated), color: "#34d399" },
                      ]}
                    />
                  </div>
                </div>
                <div className="rounded-lg border border-white/[0.07] bg-[#0A0B0D] p-4">
                  <h3 className="text-[12.5px] font-semibold text-zinc-100">Threat Distribution</h3>
                  <p className="text-[11px] text-zinc-500">By category, last 30 days</p>
                  <div className="mt-3 scale-[0.85] origin-left">
                    <DonutChart
                      size={104}
                      data={threatTypeDistribution.map((d, i) => ({ ...d, color: donutColors[i % donutColors.length] }))}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
