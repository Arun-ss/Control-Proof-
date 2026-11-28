"use client";

import { useState } from "react";
import { Radar, ArrowDown, Shield, Layers, Building2 } from "lucide-react";
import { useAppData } from "@/lib/data-context";
import { Campaign } from "@/lib/types";
import Drawer from "@/components/Drawer";
import StatusBadge from "@/components/StatusBadge";
import { formatDate } from "@/lib/utils";

export default function CampaignsPage() {
  const { campaigns, threats } = useAppData();
  const [selected, setSelected] = useState<Campaign | null>(null);

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-white/[0.07] bg-[#0E0F12]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {["Campaign ID", "Threat Type", "First Observed", "Last Observed", "Corroboration", "Indicators", "Status"].map(
                  (h) => (
                    <th
                      key={h}
                      className="whitespace-nowrap px-4 py-2.5 text-[10.5px] font-medium uppercase tracking-wider text-zinc-500"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => setSelected(c)}
                  className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.025] transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[12.5px] font-medium text-zinc-200">
                      <Radar className="h-3.5 w-3.5 text-zinc-600" />
                      {c.id}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[12.5px] text-zinc-400">{c.threatType}</td>
                  <td className="px-4 py-3 text-[12.5px] text-zinc-500">{formatDate(c.firstObserved)}</td>
                  <td className="px-4 py-3 text-[12.5px] text-zinc-500">{formatDate(c.lastObserved)}</td>
                  <td className="px-4 py-3 text-[12.5px] text-zinc-300">{c.corroboration} orgs</td>
                  <td className="px-4 py-3 text-[12.5px] text-zinc-300">{c.indicatorCount}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={c.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.id ?? ""}
        description="Campaign relationship overview"
      >
        {selected && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3">
              <MiniStat label="Corroboration" value={`${selected.corroboration} orgs`} />
              <MiniStat label="Indicators" value={String(selected.indicatorCount)} />
              <MiniStat label="First Observed" value={formatDate(selected.firstObserved)} />
              <MiniStat label="Last Observed" value={formatDate(selected.lastObserved)} />
            </div>

            {/* Relationship visualization */}
            <div>
              <p className="mb-3 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                Relationship Map
              </p>
              <div className="rounded-lg border border-white/[0.07] bg-white/[0.015] p-4 space-y-1">
                <RelNode icon={Radar} label={selected.id} sub="Campaign" />
                <Connector />
                <RelNode
                  icon={Shield}
                  label={`${selected.indicatorCount} Threat Indicators`}
                  sub="Blind-fingerprinted"
                />
                <Connector />
                <RelNode icon={Layers} label={selected.threatType} sub="Threat Type" />
                <Connector />
                <RelNode
                  icon={Building2}
                  label={selected.sectors.join(" · ")}
                  sub="Affected Sectors"
                />
              </div>
            </div>

            <div>
              <p className="mb-3 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                Linked Threat Records
              </p>
              <div className="space-y-1.5">
                {threats
                  .filter((t) => t.campaignId === selected.id)
                  .map((t) => (
                    <div
                      key={t.id}
                      className="flex items-center justify-between rounded-md border border-white/[0.06] px-3 py-2"
                    >
                      <span className="font-mono text-[11.5px] text-zinc-400">{t.blindId}</span>
                      <StatusBadge status={t.status} />
                    </div>
                  ))}
                {threats.filter((t) => t.campaignId === selected.id).length === 0 && (
                  <p className="text-[11.5px] text-zinc-600">No linked threat records yet.</p>
                )}
              </div>
            </div>

            <div className="rounded-md border border-white/[0.07] bg-white/[0.02] p-3 text-[11.5px] leading-relaxed text-zinc-500">
              Campaign correlation is derived entirely from blind fingerprints and behavioral
              similarity. No organization identity is used to link these records.
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-white/[0.07] bg-white/[0.02] p-3">
      <p className="text-[10px] uppercase tracking-wider text-zinc-600">{label}</p>
      <p className="mt-1 text-[13px] font-medium text-zinc-200">{value}</p>
    </div>
  );
}

function RelNode({
  icon: Icon,
  label,
  sub,
}: {
  icon: typeof Radar;
  label: string;
  sub: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-white/[0.07] bg-[#0E0F12] px-3.5 py-2.5">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/[0.06] border border-white/[0.08] text-zinc-400">
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div className="min-w-0">
        <p className="text-[12.5px] font-medium text-zinc-200 truncate">{label}</p>
        <p className="text-[10px] text-zinc-600">{sub}</p>
      </div>
    </div>
  );
}

function Connector() {
  return (
    <div className="flex justify-center py-0.5">
      <ArrowDown className="h-3.5 w-3.5 text-zinc-700" />
    </div>
  );
}
