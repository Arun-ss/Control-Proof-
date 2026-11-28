"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  ShieldAlert,
  Fingerprint,
  ScanEye,
  Radar,
  Bell,
  BarChart3,
  Settings,
  Activity,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

const primaryNav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/organizations", label: "Organizations", icon: Building2 },
  { href: "/dashboard/threats", label: "Threat Intelligence", icon: ShieldAlert },
  { href: "/dashboard/indicators", label: "Indicators", icon: Fingerprint },
  { href: "/dashboard/matching", label: "Anonymous Matching", icon: ScanEye },
  { href: "/dashboard/campaigns", label: "Campaigns", icon: Radar },
  { href: "/dashboard/alerts", label: "Alerts", icon: Bell },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
];

const secondaryNav = [
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:w-64 xl:w-72 flex-col shrink-0 h-screen sticky top-0 border-r border-white/[0.06] bg-[#0A0B0D]">
      {/* Brand */}
      <Link
        href="/"
        className="flex items-center gap-3 px-5 h-16 border-b border-white/[0.06] hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/[0.06] border border-white/[0.08]">
          <ShieldCheck className="h-4 w-4 text-zinc-200" strokeWidth={1.75} />
        </div>
        <div className="leading-tight">
          <p className="text-[13px] font-semibold tracking-wide text-zinc-100">PACT</p>
          <p className="text-[10.5px] text-zinc-500">Privacy-Aware Threat Intel</p>
        </div>
      </Link>

      {/* Primary nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <p className="px-2.5 pb-2 text-[10.5px] font-medium uppercase tracking-wider text-zinc-600">
          Platform
        </p>
        <ul className="space-y-0.5">
          {primaryNav.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] transition-colors",
                    active
                      ? "bg-white/[0.07] text-zinc-100"
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-[15px] w-[15px] shrink-0",
                      active ? "text-emerald-400/90" : "text-zinc-500 group-hover:text-zinc-300"
                    )}
                    strokeWidth={1.75}
                  />
                  <span className="truncate">{item.label}</span>
                  {active && (
                    <span className="ml-auto h-1 w-1 rounded-full bg-emerald-400/80" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Secondary / footer */}
      <div className="border-t border-white/[0.06] px-3 py-4 space-y-0.5">
        {secondaryNav.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] transition-colors",
                active
                  ? "bg-white/[0.07] text-zinc-100"
                  : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
              )}
            >
              <Icon className="h-[15px] w-[15px] text-zinc-500" strokeWidth={1.75} />
              {item.label}
            </Link>
          );
        })}

        <div className="mt-2 flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] text-zinc-500">
          <Activity className="h-[15px] w-[15px] text-emerald-400/80" strokeWidth={1.75} />
          <span className="flex-1">System Status</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]" />
        </div>
      </div>
    </aside>
  );
}
