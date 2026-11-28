"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Bell,
  ChevronDown,
  Fingerprint,
  Radar,
  Building2,
  ShieldAlert,
  CheckCircle2,
  LogOut,
  UserCheck,
} from "lucide-react";
import { useAppData } from "@/lib/data-context";
import { timeAgo, cn } from "@/lib/utils";

const pageMeta: Record<string, { title: string; description: string }> = {
  "/dashboard": {
    title: "Dashboard",
    description: "Real-time overview of collaborative threat intelligence.",
  },
  "/dashboard/organizations": {
    title: "Organizations",
    description: "Manage member organizations across the network.",
  },
  "/dashboard/threats": {
    title: "Threat Intelligence",
    description: "Monitor, manage and investigate collaborative threat intelligence.",
  },
  "/dashboard/indicators": {
    title: "Indicators",
    description: "Browse and inspect submitted threat indicators.",
  },
  "/dashboard/matching": {
    title: "Anonymous Matching",
    description: "Check corroboration across the network without exposing identities.",
  },
  "/dashboard/campaigns": {
    title: "Campaigns",
    description: "Explore linked threat campaigns and their footprint.",
  },
  "/dashboard/alerts": {
    title: "Alerts",
    description: "Security alert center for the collaborative network.",
  },
  "/dashboard/analytics": {
    title: "Analytics",
    description: "Trends and patterns across corroborated threat intelligence.",
  },
  "/dashboard/settings": {
    title: "Settings",
    description: "Manage account, privacy and system preferences.",
  },
};

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const meta = pageMeta[pathname] ?? { title: "PACT", description: "" };
  const { stats, alerts, search, markAlertRead } = useAppData();

  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; username: string } | null>(null);
  const searchRef = useRef<HTMLDivElement | null>(null);
  const bellRef = useRef<HTMLDivElement | null>(null);
  const userMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("pact_user");
      if (stored) {
        setCurrentUser(JSON.parse(stored));
      }
    } catch (e) {}
  }, []);

  const results = search(query);
  const hasResults =
    results.threats.length + results.indicators.length + results.campaigns.length + results.organizations.length > 0;

  const recentAlerts = [...alerts]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 5);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false);
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) setBellOpen(false);
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) setUserMenuOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function goTo(path: string) {
    setSearchOpen(false);
    setQuery("");
    router.push(path);
  }

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-white/[0.06] bg-[#0A0B0D]/90 backdrop-blur px-5 lg:px-7">
      <div className="min-w-0">
        <h1 className="text-[15px] font-semibold text-zinc-100 leading-tight truncate">
          {meta.title}
        </h1>
        {meta.description && (
          <p className="hidden sm:block text-[12px] text-zinc-500 truncate">{meta.description}</p>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2.5">
        {/* Global search */}
        <div ref={searchRef} className="relative hidden md:block">
          <div className="flex items-center gap-2 rounded-md border border-white/[0.07] bg-white/[0.03] px-3 h-9 w-64 lg:w-80 text-zinc-500 focus-within:border-white/[0.18] transition-colors">
            <Search className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => query && setSearchOpen(true)}
              placeholder="Search indicators, campaigns, orgs…"
              className="w-full bg-transparent text-[12.5px] text-zinc-200 placeholder:text-zinc-600 outline-none"
            />
          </div>

          {searchOpen && query.trim() && (
            <div className="absolute right-0 z-30 mt-2 w-96 rounded-lg border border-white/[0.08] bg-[#0E0F12] shadow-2xl shadow-black/50 animate-in fade-in zoom-in-95 duration-150 overflow-hidden">
              {!hasResults && (
                <p className="px-4 py-6 text-center text-[12px] text-zinc-500">
                  No records match &ldquo;{query}&rdquo;.
                </p>
              )}
              {hasResults && (
                <div className="max-h-96 overflow-y-auto py-1.5">
                  {results.threats.length > 0 && (
                    <SearchGroup label="Threat Records">
                      {results.threats.map((t) => (
                        <SearchRow
                          key={t.id}
                          icon={Fingerprint}
                          primary={t.blindId}
                          secondary={t.threatType}
                          onClick={() => goTo("/dashboard/threats")}
                        />
                      ))}
                    </SearchGroup>
                  )}
                  {results.indicators.length > 0 && (
                    <SearchGroup label="Indicators">
                      {results.indicators.map((i) => (
                        <SearchRow
                          key={i.id}
                          icon={Fingerprint}
                          primary={i.blindId}
                          secondary={i.threatCategory}
                          onClick={() => goTo("/dashboard/indicators")}
                        />
                      ))}
                    </SearchGroup>
                  )}
                  {results.campaigns.length > 0 && (
                    <SearchGroup label="Campaigns">
                      {results.campaigns.map((c) => (
                        <SearchRow
                          key={c.id}
                          icon={Radar}
                          primary={c.id}
                          secondary={c.threatType}
                          onClick={() => goTo("/dashboard/campaigns")}
                        />
                      ))}
                    </SearchGroup>
                  )}
                  {results.organizations.length > 0 && (
                    <SearchGroup label="Organizations">
                      {results.organizations.map((o) => (
                        <SearchRow
                          key={o.id}
                          icon={Building2}
                          primary={o.name}
                          secondary={o.sector}
                          onClick={() => goTo("/dashboard/organizations")}
                        />
                      ))}
                    </SearchGroup>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div ref={bellRef} className="relative">
          <button
            aria-label="Notifications"
            onClick={() => setBellOpen((v) => !v)}
            className="relative flex h-9 w-9 items-center justify-center rounded-md border border-white/[0.07] bg-white/[0.03] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors"
          >
            <Bell className="h-4 w-4" strokeWidth={1.75} />
            {stats.unreadAlerts > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-semibold text-white animate-pulse-dot">
                {stats.unreadAlerts}
              </span>
            )}
          </button>

          {bellOpen && (
            <div className="absolute right-0 z-30 mt-2 w-80 rounded-lg border border-white/[0.08] bg-[#0E0F12] shadow-2xl shadow-black/50 animate-in fade-in zoom-in-95 duration-150 overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
                <p className="text-[12.5px] font-semibold text-zinc-200">Notifications</p>
                <span className="text-[10.5px] text-zinc-500">{stats.unreadAlerts} unread</span>
              </div>
              <div className="max-h-80 overflow-y-auto divide-y divide-white/[0.05]">
                {recentAlerts.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => {
                      markAlertRead(a.id);
                      goTo("/dashboard/alerts");
                    }}
                    className="flex w-full items-start gap-2.5 px-4 py-3 text-left hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="mt-0.5 shrink-0">
                      {a.status === "Resolved" ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <ShieldAlert
                          className={cn(
                            "h-3.5 w-3.5",
                            a.severity === "Critical" ? "text-rose-400" : "text-amber-400"
                          )}
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-medium text-zinc-200">
                        {a.title}
                        {a.status === "Unread" && (
                          <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 align-middle" />
                        )}
                      </p>
                      <p className="text-[10.5px] text-zinc-600">{timeAgo(a.timestamp)}</p>
                    </div>
                  </button>
                ))}
              </div>
              <button
                onClick={() => goTo("/dashboard/alerts")}
                className="block w-full border-t border-white/[0.06] px-4 py-2.5 text-center text-[11.5px] text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.03] transition-colors"
              >
                View all alerts
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 pl-1">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)] animate-pulse-dot" />
          <span className="hidden lg:inline text-[11px] text-zinc-500 mr-2">Operational</span>
        </div>

        <div className="relative" ref={userMenuRef}>
          <button
            onClick={() => setUserMenuOpen((v) => !v)}
            className="flex items-center gap-2 rounded-md border border-white/[0.07] bg-white/[0.03] pl-1.5 pr-2 h-9 hover:bg-white/[0.06] transition-colors"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 text-[10px] font-bold text-zinc-950">
              {currentUser?.username ? currentUser.username.slice(0, 2).toUpperCase() : "AS"}
            </div>
            <span className="hidden lg:inline text-[12px] text-zinc-300">
              {currentUser?.name || "Arun Shajan"}
            </span>
            <ChevronDown className="hidden lg:inline h-3.5 w-3.5 text-zinc-500" />
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 rounded-lg border border-white/[0.08] bg-[#0E0F12] p-1.5 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-2.5 py-2 border-b border-white/[0.06] mb-1">
                <p className="text-[12.5px] font-medium text-zinc-200 truncate">
                  {currentUser?.name || "Arun Shajan"}
                </p>
                <p className="text-[11px] text-zinc-500 font-mono">
                  @{currentUser?.username || "aruns"}
                </p>
              </div>

              <button
                onClick={async () => {
                  try {
                    await fetch("/api/auth/login", { method: "DELETE" });
                    localStorage.removeItem("pact_user");
                    router.push("/login");
                  } catch (e) {
                    router.push("/login");
                  }
                }}
                className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-[12px] text-rose-400 hover:bg-rose-500/10 transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function SearchGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="px-1.5 py-1">
      <p className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-zinc-600">{label}</p>
      {children}
    </div>
  );
}

function SearchRow({
  icon: Icon,
  primary,
  secondary,
  onClick,
}: {
  icon: typeof Search;
  primary: string;
  secondary: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left hover:bg-white/[0.05] transition-colors"
    >
      <Icon className="h-3.5 w-3.5 shrink-0 text-zinc-600" />
      <span className="min-w-0 flex-1 truncate font-mono text-[12px] text-zinc-300">{primary}</span>
      <span className="shrink-0 text-[10.5px] text-zinc-600">{secondary}</span>
    </button>
  );
}
