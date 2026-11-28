"use client";

import { Threat } from "@/lib/types";
import SeverityBadge from "./SeverityBadge";
import StatusBadge from "./StatusBadge";
import { formatDate } from "@/lib/utils";
import { Fingerprint } from "lucide-react";

export default function ThreatTable({
  threats,
  onSelect,
}: {
  threats: Threat[];
  onSelect?: (t: Threat) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left">
        <thead>
          <tr className="border-b border-white/[0.06]">
            {["Blind ID", "Type", "Threat", "Severity", "First Seen", "Corroboration", "Status"].map(
              (h) => (
                <th
                  key={h}
                  className="whitespace-nowrap px-3 py-2.5 text-[10.5px] font-medium uppercase tracking-wider text-zinc-500"
                >
                  {h}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody>
          {threats.map((t) => (
            <tr
              key={t.id}
              onClick={() => onSelect?.(t)}
              className="border-b border-white/[0.04] last:border-0 transition-colors hover:bg-white/[0.025] cursor-pointer"
            >
              <td className="px-3 py-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-zinc-300">
                  <Fingerprint className="h-3 w-3 text-zinc-600" />
                  {t.blindId}
                </span>
              </td>
              <td className="px-3 py-3 text-[12.5px] text-zinc-400">{t.indicatorType}</td>
              <td className="px-3 py-3 text-[12.5px] text-zinc-300">{t.threatType}</td>
              <td className="px-3 py-3">
                <SeverityBadge severity={t.severity} />
              </td>
              <td className="px-3 py-3 text-[12.5px] text-zinc-500">{formatDate(t.firstSeen)}</td>
              <td className="px-3 py-3 text-[12.5px] text-zinc-300">
                {t.corroboration}{" "}
                <span className="text-zinc-600">
                  {t.corroboration >= 3 ? "orgs" : t.corroboration === 1 ? "org" : "orgs"}
                </span>
              </td>
              <td className="px-3 py-3">
                <StatusBadge status={t.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
