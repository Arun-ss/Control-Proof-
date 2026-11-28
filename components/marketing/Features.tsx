import Link from "next/link";
import { Building2, ShieldAlert, Fingerprint, ScanEye, Radar, BarChart3 } from "lucide-react";
import Reveal from "./Reveal";

const features = [
  {
    icon: ScanEye,
    title: "Anonymous matching",
    body: "Run a blind fingerprint against the network in seconds and get a corroboration count back — with no submitter ever identified.",
    href: "/dashboard/matching",
    flagship: true,
  },
  {
    icon: ShieldAlert,
    title: "Threat intelligence",
    body: "Every corroborated threat carries severity, sighting count and campaign linkage, pulled straight from the collaborative feed.",
    href: "/dashboard/threats",
  },
  {
    icon: Fingerprint,
    title: "Indicator library",
    body: "Browse submitted indicators by type and confidence, from domains and file hashes to IPs and URLs.",
    href: "/dashboard/indicators",
  },
  {
    icon: Radar,
    title: "Campaign tracking",
    body: "Related indicators cluster automatically into campaigns, so a single ransomware run reads as one story, not ten alerts.",
    href: "/dashboard/campaigns",
  },
  {
    icon: Building2,
    title: "Member organizations",
    body: "See which sectors and regions are active on the network, and how much each contributes — without seeing their data.",
    href: "/dashboard/organizations",
  },
  {
    icon: BarChart3,
    title: "Network analytics",
    body: "Track corroboration trends, severity mix and sector exposure over time across the whole collaborative network.",
    href: "/dashboard/analytics",
  },
];

export default function Features() {
  return (
    <section id="platform" className="relative py-24 lg:py-32 border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="max-w-xl">
          <p className="text-[12px] font-medium text-emerald-400">Platform</p>
          <h2 className="mt-3 text-[30px] sm:text-[34px] font-semibold tracking-tight text-zinc-50">
            Everything a SOC needs, none of it tied to a name.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal key={f.title} delay={(i % 3) * 90}>
                <Link
                  href={f.href}
                  className="group flex h-full flex-col rounded-xl border border-white/[0.07] bg-[#0E0F12] p-6 transition-all hover:border-white/[0.16] hover:-translate-y-0.5"
                >
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-md border ${
                      f.flagship
                        ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-400"
                        : "border-white/[0.08] bg-white/[0.05] text-zinc-300"
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-4 text-[14px] font-semibold text-zinc-100">{f.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-zinc-500 flex-1">{f.body}</p>
                  {f.flagship && (
                    <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10.5px] font-medium text-emerald-400">
                      Flagship feature
                    </span>
                  )}
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
