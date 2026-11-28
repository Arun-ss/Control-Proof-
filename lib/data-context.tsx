"use client";

// lib/data-context.tsx
//
// Single source of truth for the dashboard. Previously every page seeded its
// own local useState from the mock arrays, which meant:
//   - resolving an alert, submitting a threat, or adding an org was lost the
//     moment you navigated away and back (component remounts on route change)
//   - the header's unread badge never reflected what you actually did on the
//     Alerts page
//   - stat cards / charts on the Dashboard and Analytics pages showed numbers
//     that were hand-typed and disconnected from the underlying records
//
// This provider holds the shared state once, exposes typed mutators, and
// computes every stat/chart series the UI needs directly from the live
// records via useMemo — so the numbers you see are always internally
// consistent with the tables you can scroll through.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  organizations as seedOrganizations,
  threats as seedThreats,
  indicators as seedIndicators,
  campaigns as seedCampaigns,
  alerts as seedAlerts,
  threatActivitySeries,
} from "./mock-data";
import {
  Organization,
  Threat,
  Indicator,
  Campaign,
  AlertItem,
  Severity,
  ThreatType,
  Sector,
} from "./types";
import { generateBlindId, detectIndicatorType } from "./utils";

// The dataset is written as a Feb 2026 snapshot. Rather than diffing against
// the real wall-clock date (which would make every "X days ago" nonsensical),
// "now" for relative calculations is pinned to just after the most recent
// timestamp actually present in the seed data, so weekly deltas stay honest.
const REFERENCE_NOW = seedAlerts.reduce(
  (latest, a) => Math.max(latest, new Date(a.timestamp).getTime()),
  0
);

function daysAgo(iso: string) {
  return (REFERENCE_NOW - new Date(iso).getTime()) / 86_400_000;
}

interface AppDataContextValue {
  organizations: Organization[];
  threats: Threat[];
  indicators: Indicator[];
  campaigns: Campaign[];
  alerts: AlertItem[];

  addOrganization: (input: { name: string; sector: Sector; location: string }) => void;
  removeOrganization: (id: string) => void;

  submitThreat: (input: { rawIndicator: string; threatType: ThreatType; severity: Severity }) => Threat;
  deleteThreat: (id: string) => void;

  markAlertRead: (id: string) => void;
  resolveAlert: (id: string) => void;

  stats: {
    totalThreats: number;
    corroboratedThreats: number;
    corroborationRate: number;
    newThreatsThisWeek: number;
    activeCampaigns: number;
    newCampaignsThisWeek: number;
    activeAlerts: number;
    criticalActiveAlerts: number;
    unreadAlerts: number;
    totalOrganizations: number;
    activeOrganizations: number;
    pendingOrganizations: number;
  };

  severityDistribution: { label: Severity; value: number }[];
  threatTypeDistribution: { label: string; value: number }[];
  sectorDistribution: { label: string; value: number }[];
  activitySeries: { label: string; total: number; corroborated: number }[];

  search: (query: string) => {
    threats: Threat[];
    indicators: Indicator[];
    campaigns: Campaign[];
    organizations: Organization[];
  };
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [organizations, setOrganizations] = useState<Organization[]>(seedOrganizations);
  const [threats, setThreats] = useState<Threat[]>(seedThreats);
  const [indicators, setIndicators] = useState<Indicator[]>(seedIndicators);
  const [campaigns, setCampaigns] = useState<Campaign[]>(seedCampaigns);
  const [alerts, setAlerts] = useState<AlertItem[]>(seedAlerts);

  // Sync data with MongoDB on initial mount
  useEffect(() => {
    let isMounted = true;

    async function initializeDatabase() {
      try {
        // Trigger auto-seed if needed
        await fetch("/api/seed");

        // Fetch collections in parallel
        const [orgsRes, threatsRes, alertsRes, indicatorsRes, campaignsRes] = await Promise.all([
          fetch("/api/organizations"),
          fetch("/api/threats"),
          fetch("/api/alerts"),
          fetch("/api/indicators"),
          fetch("/api/campaigns"),
        ]);

        if (orgsRes.ok && isMounted) {
          const data = await orgsRes.json();
          if (Array.isArray(data) && data.length > 0) setOrganizations(data);
        }
        if (threatsRes.ok && isMounted) {
          const data = await threatsRes.json();
          if (Array.isArray(data) && data.length > 0) setThreats(data);
        }
        if (alertsRes.ok && isMounted) {
          const data = await alertsRes.json();
          if (Array.isArray(data) && data.length > 0) setAlerts(data);
        }
        if (indicatorsRes.ok && isMounted) {
          const data = await indicatorsRes.json();
          if (Array.isArray(data) && data.length > 0) setIndicators(data);
        }
        if (campaignsRes.ok && isMounted) {
          const data = await campaignsRes.json();
          if (Array.isArray(data) && data.length > 0) setCampaigns(data);
        }
      } catch (err) {
        console.warn("MongoDB connection fallback to seeds:", err);
      }
    }

    initializeDatabase();

    return () => {
      isMounted = false;
    };
  }, []);

  const addOrganization = useCallback(
    (input: { name: string; sector: Sector; location: string }) => {
      const newOrg: Organization = {
        id: `org_${Math.random().toString(16).slice(2, 8)}`,
        name: input.name,
        sector: input.sector,
        location: input.location,
        status: "Pending",
        joined: new Date().toISOString().slice(0, 10),
        contributions: 0,
      };

      setOrganizations((prev) => [newOrg, ...prev]);

      // Persist to MongoDB
      fetch("/api/organizations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newOrg),
      }).catch((err) => console.error("Failed to persist organization:", err));
    },
    []
  );

  const removeOrganization = useCallback((id: string) => {
    setOrganizations((prev) => prev.filter((o) => o.id !== id));

    // Persist to MongoDB
    fetch(`/api/organizations/${id}`, {
      method: "DELETE",
    }).catch((err) => console.error("Failed to delete organization:", err));
  }, []);

  const submitThreat = useCallback(
    (input: { rawIndicator: string; threatType: ThreatType; severity: Severity }) => {
      const blindId = generateBlindId(input.rawIndicator.trim());
      const detectedType = detectIndicatorType(input.rawIndicator.trim());
      const today = new Date().toISOString().slice(0, 10);

      // 1. Create Threat Record
      const newThreat: Threat = {
        id: `thr_${Math.random().toString(16).slice(2, 8)}`,
        blindId,
        indicatorType: detectedType,
        threatType: input.threatType,
        severity: input.severity,
        status: "Under Review",
        firstSeen: today,
        lastSeen: today,
        corroboration: 1,
      };
      setThreats((prev) => [newThreat, ...prev]);

      // Persist threat to MongoDB
      fetch("/api/threats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newThreat),
      }).catch((err) => console.error("Failed to persist threat:", err));

      // 2. Create matching Technical Indicator Record (IoC)
      const newIndicator: Indicator = {
        id: `ind_${Math.random().toString(16).slice(2, 8)}`,
        blindId,
        indicatorType: detectedType,
        threatCategory: input.threatType,
        confidence: input.severity === "Critical" ? 95 : input.severity === "High" ? 85 : 70,
        firstSeen: today,
        lastSeen: today,
        status: "Under Review",
        privacy: "Protected",
      };
      setIndicators((prev) => [newIndicator, ...prev]);

      // Persist indicator to MongoDB
      fetch("/api/indicators", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newIndicator),
      }).catch((err) => console.error("Failed to persist indicator:", err));

      // 3. Create and persist Alert notification
      const newAlert: AlertItem = {
        id: `alr_${Math.random().toString(16).slice(2, 8)}`,
        title: "New Threat Indicator Submitted",
        description: `A ${input.severity.toLowerCase()}-severity ${input.threatType.toLowerCase()} indicator (${detectedType}) was submitted and is awaiting network corroboration.`,
        severity: input.severity === "Critical" || input.severity === "High" ? "High" : "Medium",
        status: "Unread",
        timestamp: new Date().toISOString(),
      };
      setAlerts((prev) => [newAlert, ...prev]);

      fetch("/api/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAlert),
      }).catch((err) => console.error("Failed to persist alert:", err));

      return newThreat;
    },
    []
  );

  const deleteThreat = useCallback((id: string) => {
    setThreats((prev) => prev.filter((t) => t.id !== id));

    fetch(`/api/threats/${id}`, {
      method: "DELETE",
    }).catch((err) => console.error("Failed to delete threat:", err));
  }, []);

  const markAlertRead = useCallback((id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id && a.status === "Unread" ? { ...a, status: "Read" } : a))
    );

    fetch(`/api/alerts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Read" }),
    }).catch((err) => console.error("Failed to update alert:", err));
  }, []);

  const resolveAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status: "Resolved" } : a)));

    fetch(`/api/alerts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Resolved" }),
    }).catch((err) => console.error("Failed to resolve alert:", err));
  }, []);

  const stats = useMemo(() => {
    const corroboratedThreats = threats.filter((t) => t.status === "Corroborated").length;
    const activeAlertsList = alerts.filter((a) => a.status !== "Resolved");
    return {
      totalThreats: threats.length,
      corroboratedThreats,
      corroborationRate: threats.length ? Math.round((corroboratedThreats / threats.length) * 100) : 0,
      newThreatsThisWeek: threats.filter((t) => daysAgo(t.firstSeen) <= 7).length,
      activeCampaigns: campaigns.filter((c) => c.status === "Active").length,
      newCampaignsThisWeek: campaigns.filter((c) => daysAgo(c.firstObserved) <= 7).length,
      activeAlerts: activeAlertsList.length,
      criticalActiveAlerts: activeAlertsList.filter((a) => a.severity === "Critical").length,
      unreadAlerts: alerts.filter((a) => a.status === "Unread").length,
      totalOrganizations: organizations.length,
      activeOrganizations: organizations.filter((o) => o.status === "Active").length,
      pendingOrganizations: organizations.filter((o) => o.status === "Pending").length,
    };
  }, [threats, alerts, campaigns, organizations]);

  const severityDistribution = useMemo(() => {
    const order: Severity[] = ["Critical", "High", "Medium", "Low"];
    return order
      .map((label) => ({ label, value: threats.filter((t) => t.severity === label).length }))
      .filter((d) => d.value > 0);
  }, [threats]);

  const threatTypeDistribution = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of threats) counts.set(t.threatType, (counts.get(t.threatType) ?? 0) + 1);
    return Array.from(counts, ([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
  }, [threats]);

  const sectorDistribution = useMemo(() => {
    const counts = new Map<string, number>();
    for (const o of organizations) counts.set(o.sector, (counts.get(o.sector) ?? 0) + o.contributions);
    return Array.from(counts, ([label, value]) => ({ label, value }))
      .filter((d) => d.value > 0)
      .sort((a, b) => b.value - a.value);
  }, [organizations]);

  // Historical weeks stay as the authored trend line, but the most recent
  // point is replaced with the live totals so the chart always terminates on
  // a value that matches the stat cards and tables above it.
  const activitySeries = useMemo(() => {
    const base = threatActivitySeries.slice(0, -1);
    return [
      ...base,
      { label: "This week", total: threats.length, corroborated: stats.corroboratedThreats },
    ];
  }, [threats.length, stats.corroboratedThreats]);

  const search = useCallback(
    (query: string) => {
      const q = query.trim().toLowerCase();
      if (!q) return { threats: [], indicators: [], campaigns: [], organizations: [] };
      return {
        threats: threats
          .filter((t) => t.blindId.toLowerCase().includes(q) || t.threatType.toLowerCase().includes(q))
          .slice(0, 4),
        indicators: indicators
          .filter((i) => i.blindId.toLowerCase().includes(q) || i.threatCategory.toLowerCase().includes(q))
          .slice(0, 4),
        campaigns: campaigns.filter((c) => c.id.toLowerCase().includes(q)).slice(0, 4),
        organizations: organizations.filter((o) => o.name.toLowerCase().includes(q)).slice(0, 4),
      };
    },
    [threats, indicators, campaigns, organizations]
  );

  const value: AppDataContextValue = {
    organizations,
    threats,
    indicators,
    campaigns,
    alerts,
    addOrganization,
    removeOrganization,
    submitThreat,
    deleteThreat,
    markAlertRead,
    resolveAlert,
    stats,
    severityDistribution,
    threatTypeDistribution,
    sectorDistribution,
    activitySeries,
    search,
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be used within AppDataProvider");
  return ctx;
}
