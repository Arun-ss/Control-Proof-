import { organizations, threats, campaigns } from "@/lib/mock-data";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import { EyeOff } from "lucide-react";

export default function StatsBand() {
  const corroborated = threats.filter((t) => t.status === "Corroborated").length;
  const activeCampaigns = campaigns.filter((c) => c.status === "Active").length;
  const sectors = new Set(organizations.map((o) => o.sector)).size;

  const stats = [
    { value: organizations.length, label: "Organizations networked" },
    { value: corroborated, label: "Threats corroborated" },
    { value: activeCampaigns, label: "Active campaigns tracked" },
    { value: sectors, label: "Sectors represented" },
  ];

  return (
    <section id="network" className="relative py-20 border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal>
          <p className="text-[12px] font-medium text-emerald-400">Network snapshot</p>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-5 gap-px bg-white/[0.06] rounded-xl overflow-hidden border border-white/[0.06]">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="bg-[#0A0B0D] p-6 sm:p-7">
              <p className="text-[28px] sm:text-[32px] font-semibold tracking-tight text-zinc-50 tabular-nums">
                <CountUp value={s.value} />
              </p>
              <p className="mt-1.5 text-[12px] text-zinc-500">{s.label}</p>
            </Reveal>
          ))}
          <Reveal delay={stats.length * 80} className="bg-[#0A0B0D] p-6 sm:p-7">
            <p className="flex items-center gap-2 text-[28px] sm:text-[32px] font-semibold tracking-tight text-emerald-400 tabular-nums">
              <EyeOff className="h-6 w-6" strokeWidth={1.75} />
              0
            </p>
            <p className="mt-1.5 text-[12px] text-zinc-500">Identities ever exposed</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
