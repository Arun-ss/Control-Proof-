// lib/types.ts
// Central domain types. These map 1:1 to the eventual MongoDB collections
// (organizations, threats, indicators, campaigns, alerts) so the mock data
// layer can be swapped for real DB queries without touching the UI.

export type Sector =
  | "Financial Services"
  | "Healthcare"
  | "Education & Research"
  | "Logistics & Transportation"
  | "Technology"
  | "Government"
  | "Retail & E-commerce"
  | "Energy & Utilities";

export type OrgStatus = "Active" | "Pending" | "Suspended";

export interface Organization {
  id: string;
  name: string;
  sector: Sector;
  location: string;
  status: OrgStatus;
  joined: string; // ISO date
  contributions: number;
}

export type IndicatorType = "IP Address" | "Domain" | "URL" | "File Hash";

export type ThreatType =
  | "Phishing"
  | "Malware"
  | "Ransomware"
  | "Command & Control"
  | "Credential Theft"
  | "Suspicious Domain";

export type Severity = "Critical" | "High" | "Medium" | "Low";

export type ThreatStatus = "Corroborated" | "Under Review" | "Insufficient";

export interface Threat {
  id: string;
  blindId: string; // e.g. BLIND-8F72A9C1
  indicatorType: IndicatorType;
  threatType: ThreatType;
  severity: Severity;
  status: ThreatStatus;
  firstSeen: string; // ISO date
  lastSeen: string;
  corroboration: number; // independent sighting count
  campaignId?: string;
}

export type PrivacyStatus = "Protected" | "Anonymous" | "Corroborated";

export interface Indicator {
  id: string;
  blindId: string;
  indicatorType: IndicatorType;
  threatCategory: ThreatType;
  confidence: number; // 0-100
  firstSeen: string;
  lastSeen: string;
  status: ThreatStatus;
  privacy: PrivacyStatus;
  campaignId?: string;
}

export type CampaignStatus = "Active" | "Monitoring" | "Contained" | "Closed";

export interface Campaign {
  id: string; // e.g. PHISH-2026-01
  threatType: ThreatType;
  firstObserved: string;
  lastObserved: string;
  corroboration: number;
  indicatorCount: number;
  status: CampaignStatus;
  sectors: Sector[];
}

export type AlertSeverity = "Critical" | "High" | "Medium" | "Informational";
export type AlertStatus = "Unread" | "Read" | "Resolved";

export interface AlertItem {
  id: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  status: AlertStatus;
  timestamp: string; // ISO datetime
  campaignId?: string;
}

// Result of a matching lookup on the Anonymous Matching page
export type MatchOutcome = "corroborated" | "insufficient" | "none";

export interface MatchResult {
  outcome: MatchOutcome;
  blindId: string;
  sightings: number;
  threatType?: ThreatType;
  campaignId?: string;
  severity?: Severity;
}
