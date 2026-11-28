"use client";

import { useMemo, useState } from "react";
import { Search, Fingerprint, Eye } from "lucide-react";
import { useAppData } from "@/lib/data-context";
import { Indicator, IndicatorType } from "@/lib/types";
import Drawer from "@/components/Drawer";
import StatusBadge from "@/components/StatusBadge";
import PrivacyBadge from "@/components/PrivacyBadge";
import { formatDate } from "@/lib/utils";

const types: IndicatorType[] = ["IP Address", "Domain", "URL", "File Hash"];

export default function IndicatorsPage() {
  const { indicators } = useAppData();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<IndicatorType | "All">("All");
  const [selected, setSelected] = useState<Indicator | null>(null);

  const filtered = useMemo(() => {
    return indicators.filter((i) => {
      const matchesQuery = i.blindId.toLowerCase().includes(query.toLowerCase());
      const matchesType = typeFilter === "All" || i.indicatorType === typeFilter;
      return matchesQuery && matchesType;
    });
  }, [indicators, query, typeFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-2 rounded-md border border-white/[0.07] bg-[#0E0F12] px-3 h-9 w-full sm:w-72 focus-within:border-white/[0.15] transition-colors">
          <Search className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by Blind ID…"
            className="w-full bg-transparent text-[12.5px] text-zinc-200 placeholder:text-zinc-600 outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {(["All", ...types] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`rounded-md border px-2.5 h-9 text-[11.5px] transition-colors ${
                typeFilter === t
                  ? "border-white/[0.2] bg-white/[0.08] text-zinc-100"
                  : "border-white/[0.07] bg-[#0E0F12] text-zinc-400 hover:bg-white/[0.04]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-white/[0.07] bg-[#0E0F12]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {["Blind ID", "Type", "Category", "Confidence", "First Seen", "Last Seen", "Status", ""].map(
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
              {filtered.map((i) => (
                <tr key={i.id} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.025] transition-colors">
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-zinc-300">
                      <Fingerprint className="h-3 w-3 text-zinc-600" />
                      {i.blindId}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[12.5px] text-zinc-400">{i.indicatorType}</td>
                  <td className="px-4 py-3 text-[12.5px] text-zinc-300">{i.threatCategory}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 w-28">
                      <div className="h-1 flex-1 rounded-full bg-white/[0.06]">
                        <div
                          className="h-1 rounded-full bg-zinc-300"
                          style={{ width: `${i.confidence}%` }}
                        />
                      </div>
                      <span className="text-[11px] text-zinc-500 w-7 text-right">{i.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[12.5px] text-zinc-500">{formatDate(i.firstSeen)}</td>
                  <td className="px-4 py-3 text-[12.5px] text-zinc-500">{formatDate(i.lastSeen)}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={i.status} />
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setSelected(i)}
                      className="flex items-center gap-1.5 rounded-md border border-white/[0.07] px-2.5 h-7 text-[11px] text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06] transition-colors ml-auto"
                    >
                      <Eye className="h-3 w-3" />
                      View Intelligence
                    </button>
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
        title="Indicator Intelligence"
        description={selected?.blindId}
      >
        {selected && (
          <div className="space-y-5">
            <DetailRow label="Indicator Type" value={selected.indicatorType} />
            <DetailRow label="Threat Type" value={selected.threatCategory} />
            <DetailRow label="Confidence" value={`${selected.confidence}%`} />
            <DetailRow label="First Seen" value={formatDate(selected.firstSeen)} />
            <DetailRow label="Last Seen" value={formatDate(selected.lastSeen)} />
            <DetailRow label="Corroboration Status" value={<StatusBadge status={selected.status} />} />
            <DetailRow label="Related Campaign" value={selected.campaignId ?? "—"} />
            <DetailRow label="Privacy Status" value={<PrivacyBadge status={selected.privacy} />} />
            <div className="rounded-md border border-white/[0.07] bg-white/[0.02] p-3 text-[11.5px] leading-relaxed text-zinc-500">
              This intelligence record is shared using a blind fingerprint. No organization
              identity or raw indicator value is ever exposed through this view.
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-white/[0.05] pb-3">
      <span className="text-[11.5px] text-zinc-500">{label}</span>
      <span className="text-[12.5px] text-zinc-200">{value}</span>
    </div>
  );
}
