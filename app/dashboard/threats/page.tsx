"use client";

import { useMemo, useState } from "react";
import { Search, Plus, SlidersHorizontal, ShieldPlus, Trash2 } from "lucide-react";
import { useAppData } from "@/lib/data-context";
import { Threat, Severity, ThreatType } from "@/lib/types";
import ThreatTable from "@/components/ThreatTable";
import Modal from "@/components/Modal";
import Drawer from "@/components/Drawer";
import StatusBadge from "@/components/StatusBadge";
import SeverityBadge from "@/components/SeverityBadge";
import { formatDate } from "@/lib/utils";

const threatTypes: ThreatType[] = [
  "Phishing",
  "Malware",
  "Ransomware",
  "Command & Control",
  "Credential Theft",
  "Suspicious Domain",
];
const severities: Severity[] = ["Critical", "High", "Medium", "Low"];

export default function ThreatsPage() {
  const { threats, submitThreat, deleteThreat } = useAppData();
  const [query, setQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState<Severity | "All">("All");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [selected, setSelected] = useState<Threat | null>(null);
  const [rawIndicator, setRawIndicator] = useState("");
  const [threatType, setThreatType] = useState<ThreatType>("Phishing");
  const [severity, setSeverity] = useState<Severity>("Medium");

  const filtered = useMemo(() => {
    return threats.filter((t) => {
      const matchesQuery = t.blindId.toLowerCase().includes(query.toLowerCase());
      const matchesSeverity = severityFilter === "All" || t.severity === severityFilter;
      return matchesQuery && matchesSeverity;
    });
  }, [threats, query, severityFilter]);

  function handleSubmit() {
    if (!rawIndicator.trim()) return;
    submitThreat({ rawIndicator, threatType, severity });
    setRawIndicator("");
    setSubmitOpen(false);
  }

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

        <button
          onClick={() => setFiltersOpen((v) => !v)}
          className="flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-[#0E0F12] px-3 h-9 text-[12.5px] text-zinc-300 hover:bg-white/[0.05] transition-colors"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filters
        </button>

        <button
          onClick={() => setSubmitOpen(true)}
          className="sm:ml-auto flex items-center justify-center gap-1.5 rounded-md bg-zinc-100 hover:bg-white px-3.5 h-9 text-[12.5px] font-medium text-zinc-900 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          Submit Threat
        </button>
      </div>

      {filtersOpen && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-white/[0.07] bg-[#0E0F12] px-4 py-3">
          <span className="text-[11px] uppercase tracking-wider text-zinc-500 mr-1">Severity</span>
          {(["All", ...severities] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSeverityFilter(s)}
              className={`rounded-md border px-2.5 py-1 text-[11.5px] transition-colors ${
                severityFilter === s
                  ? "border-white/[0.2] bg-white/[0.08] text-zinc-100"
                  : "border-white/[0.07] text-zinc-400 hover:bg-white/[0.04]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="rounded-lg border border-white/[0.07] bg-[#0E0F12]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
          <p className="text-[12px] text-zinc-500">{filtered.length} threat records</p>
        </div>
        <ThreatTable threats={filtered} onSelect={setSelected} />
      </div>

      {/* Submit Threat modal */}
      <Modal
        open={submitOpen}
        onClose={() => setSubmitOpen(false)}
        title="Submit Threat Indicator"
        description="Your raw indicator is fingerprinted locally before submission."
        footer={
          <>
            <button
              onClick={() => setSubmitOpen(false)}
              className="rounded-md border border-white/[0.08] px-3.5 h-9 text-[12.5px] text-zinc-300 hover:bg-white/[0.05] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="flex items-center gap-1.5 rounded-md bg-zinc-100 hover:bg-white px-3.5 h-9 text-[12.5px] font-medium text-zinc-900 transition-colors"
            >
              <ShieldPlus className="h-3.5 w-3.5" />
              Submit
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-[11.5px] font-medium text-zinc-400">
              Indicator (IP, domain, URL or file hash)
            </label>
            <input
              value={rawIndicator}
              onChange={(e) => setRawIndicator(e.target.value)}
              placeholder="e.g. malicious-update-portal.net"
              className="w-full rounded-md border border-white/[0.08] bg-white/[0.02] px-3 h-9 font-mono text-[12.5px] text-zinc-200 placeholder:text-zinc-600 outline-none focus:border-white/[0.2] transition-colors"
            />
            <p className="mt-1.5 text-[10.5px] text-zinc-600">
              Never stored in raw form — converted to an HMAC-SHA256 blind fingerprint on submit.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-[11.5px] font-medium text-zinc-400">Threat Type</label>
              <select
                value={threatType}
                onChange={(e) => setThreatType(e.target.value as ThreatType)}
                className="w-full rounded-md border border-white/[0.08] bg-white/[0.02] px-3 h-9 text-[12.5px] text-zinc-200 outline-none focus:border-white/[0.2] transition-colors"
              >
                {threatTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-medium text-zinc-400">Severity</label>
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value as Severity)}
                className="w-full rounded-md border border-white/[0.08] bg-white/[0.02] px-3 h-9 text-[12.5px] text-zinc-200 outline-none focus:border-white/[0.2] transition-colors"
              >
                {severities.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </Modal>

      {/* Threat detail drawer */}
      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.blindId ?? ""}
        description="Threat intelligence record"
      >
        {selected && (
          <div className="space-y-5">
            <DetailRow label="Indicator Type" value={selected.indicatorType} />
            <DetailRow label="Threat Type" value={selected.threatType} />
            <DetailRow label="Severity" value={<SeverityBadge severity={selected.severity} />} />
            <DetailRow label="Status" value={<StatusBadge status={selected.status} />} />
            <DetailRow label="First Seen" value={formatDate(selected.firstSeen)} />
            <DetailRow label="Last Seen" value={formatDate(selected.lastSeen)} />
            <DetailRow label="Corroboration" value={`${selected.corroboration} independent orgs`} />
            {selected.campaignId && <DetailRow label="Related Campaign" value={selected.campaignId} />}
            <div className="rounded-md border border-white/[0.07] bg-white/[0.02] p-3 text-[11.5px] leading-relaxed text-zinc-500">
              Organization identities contributing to this record remain protected. Only the
              blind fingerprint and corroboration count are shared across the network.
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  deleteThreat(selected.id);
                  setSelected(null);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-[12px] font-medium text-rose-400 hover:bg-rose-500/20 transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Threat Record
              </button>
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
