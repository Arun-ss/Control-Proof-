// lib/mock-data.ts
//
// All demo data lives here in isolation. When MongoDB is wired up, each of
// these exported arrays is replaced by an async query in a corresponding
// lib/data/*.ts module (e.g. getOrganizations(), getThreats()) — the UI
// components already consume plain arrays/objects, so no component changes
// will be required at that point.

import {
  Organization,
  Threat,
  Indicator,
  Campaign,
  AlertItem,
} from "./types";

export const organizations: Organization[] = [
  { id: "org_001", name: "Apex Financial", sector: "Financial Services", location: "New York, US", status: "Active", joined: "2024-11-03", contributions: 214 },
  { id: "org_002", name: "Healthcare Network", sector: "Healthcare", location: "Chicago, US", status: "Active", joined: "2025-01-18", contributions: 132 },
  { id: "org_003", name: "University Research Group", sector: "Education & Research", location: "Boston, US", status: "Active", joined: "2025-02-27", contributions: 58 },
  { id: "org_004", name: "Metro Logistics", sector: "Logistics & Transportation", location: "Rotterdam, NL", status: "Pending", joined: "2025-08-14", contributions: 9 },
  { id: "org_005", name: "SecureTech Industries", sector: "Technology", location: "Austin, US", status: "Active", joined: "2024-09-05", contributions: 301 },
  { id: "org_006", name: "Northbridge Energy", sector: "Energy & Utilities", location: "Calgary, CA", status: "Active", joined: "2025-03-11", contributions: 87 },
  { id: "org_007", name: "Coastal Retail Group", sector: "Retail & E-commerce", location: "Miami, US", status: "Suspended", joined: "2024-12-22", contributions: 41 },
  { id: "org_008", name: "Federal Systems Bureau", sector: "Government", location: "Washington, US", status: "Active", joined: "2024-07-30", contributions: 176 },
];

export const campaigns: Campaign[] = [
  { id: "PHISH-2026-01", threatType: "Phishing", firstObserved: "2026-01-04", lastObserved: "2026-02-19", corroboration: 6, indicatorCount: 14, status: "Active", sectors: ["Financial Services", "Retail & E-commerce"] },
  { id: "RANSOM-2026-03", threatType: "Ransomware", firstObserved: "2026-01-22", lastObserved: "2026-02-10", corroboration: 4, indicatorCount: 9, status: "Monitoring", sectors: ["Healthcare", "Logistics & Transportation"] },
  { id: "MALWARE-2026-07", threatType: "Malware", firstObserved: "2025-12-30", lastObserved: "2026-01-15", corroboration: 5, indicatorCount: 21, status: "Contained", sectors: ["Technology", "Education & Research"] },
  { id: "C2-2026-02", threatType: "Command & Control", firstObserved: "2026-02-01", lastObserved: "2026-02-20", corroboration: 3, indicatorCount: 6, status: "Active", sectors: ["Government", "Energy & Utilities"] },
  { id: "CRED-2026-05", threatType: "Credential Theft", firstObserved: "2026-01-11", lastObserved: "2026-01-30", corroboration: 7, indicatorCount: 18, status: "Closed", sectors: ["Financial Services", "Technology"] },
];

export const threats: Threat[] = [
  { id: "thr_001", blindId: "BLIND-8F72A9C1", indicatorType: "Domain", threatType: "Phishing", severity: "High", status: "Corroborated", firstSeen: "2026-02-19", lastSeen: "2026-02-20", corroboration: 6, campaignId: "PHISH-2026-01" },
  { id: "thr_002", blindId: "BLIND-21A94D72", indicatorType: "File Hash", threatType: "Ransomware", severity: "Critical", status: "Corroborated", firstSeen: "2026-02-10", lastSeen: "2026-02-18", corroboration: 4, campaignId: "RANSOM-2026-03" },
  { id: "thr_003", blindId: "BLIND-5C11E830", indicatorType: "IP Address", threatType: "Command & Control", severity: "High", status: "Corroborated", firstSeen: "2026-02-20", lastSeen: "2026-02-21", corroboration: 3, campaignId: "C2-2026-02" },
  { id: "thr_004", blindId: "BLIND-A93F0C42", indicatorType: "URL", threatType: "Credential Theft", severity: "Medium", status: "Corroborated", firstSeen: "2026-01-30", lastSeen: "2026-02-02", corroboration: 7, campaignId: "CRED-2026-05" },
  { id: "thr_005", blindId: "BLIND-77D218B6", indicatorType: "Domain", threatType: "Suspicious Domain", severity: "Low", status: "Insufficient", firstSeen: "2026-02-21", lastSeen: "2026-02-21", corroboration: 1 },
  { id: "thr_006", blindId: "BLIND-3E8A4F91", indicatorType: "File Hash", threatType: "Malware", severity: "High", status: "Corroborated", firstSeen: "2026-01-15", lastSeen: "2026-01-29", corroboration: 5, campaignId: "MALWARE-2026-07" },
  { id: "thr_007", blindId: "BLIND-C40B7D25", indicatorType: "IP Address", threatType: "Phishing", severity: "Medium", status: "Under Review", firstSeen: "2026-02-17", lastSeen: "2026-02-18", corroboration: 2 },
  { id: "thr_008", blindId: "BLIND-99F52A0D", indicatorType: "URL", threatType: "Malware", severity: "Critical", status: "Corroborated", firstSeen: "2026-01-05", lastSeen: "2026-01-14", corroboration: 5, campaignId: "MALWARE-2026-07" },
  { id: "thr_009", blindId: "BLIND-6B2E9C17", indicatorType: "Domain", threatType: "Command & Control", severity: "Medium", status: "Insufficient", firstSeen: "2026-02-14", lastSeen: "2026-02-15", corroboration: 1 },
  { id: "thr_010", blindId: "BLIND-D815F3A4", indicatorType: "File Hash", threatType: "Ransomware", severity: "Critical", status: "Under Review", firstSeen: "2026-02-08", lastSeen: "2026-02-09", corroboration: 2 },
];

export const indicators: Indicator[] = [
  { id: "ind_001", blindId: "BLIND-8F72A9C1", indicatorType: "Domain", threatCategory: "Phishing", confidence: 92, firstSeen: "2026-02-19", lastSeen: "2026-02-20", status: "Corroborated", privacy: "Corroborated", campaignId: "PHISH-2026-01" },
  { id: "ind_002", blindId: "BLIND-21A94D72", indicatorType: "File Hash", threatCategory: "Ransomware", confidence: 97, firstSeen: "2026-02-10", lastSeen: "2026-02-18", status: "Corroborated", privacy: "Corroborated", campaignId: "RANSOM-2026-03" },
  { id: "ind_003", blindId: "BLIND-5C11E830", indicatorType: "IP Address", threatCategory: "Command & Control", confidence: 88, firstSeen: "2026-02-20", lastSeen: "2026-02-21", status: "Corroborated", privacy: "Protected", campaignId: "C2-2026-02" },
  { id: "ind_004", blindId: "BLIND-A93F0C42", indicatorType: "URL", threatCategory: "Credential Theft", confidence: 95, firstSeen: "2026-01-30", lastSeen: "2026-02-02", status: "Corroborated", privacy: "Corroborated", campaignId: "CRED-2026-05" },
  { id: "ind_005", blindId: "BLIND-77D218B6", indicatorType: "Domain", threatCategory: "Suspicious Domain", confidence: 41, firstSeen: "2026-02-21", lastSeen: "2026-02-21", status: "Insufficient", privacy: "Anonymous" },
  { id: "ind_006", blindId: "BLIND-3E8A4F91", indicatorType: "File Hash", threatCategory: "Malware", confidence: 90, firstSeen: "2026-01-15", lastSeen: "2026-01-29", status: "Corroborated", privacy: "Corroborated", campaignId: "MALWARE-2026-07" },
  { id: "ind_007", blindId: "BLIND-C40B7D25", indicatorType: "IP Address", threatCategory: "Phishing", confidence: 63, firstSeen: "2026-02-17", lastSeen: "2026-02-18", status: "Under Review", privacy: "Protected" },
  { id: "ind_008", blindId: "BLIND-99F52A0D", indicatorType: "URL", threatCategory: "Malware", confidence: 94, firstSeen: "2026-01-05", lastSeen: "2026-01-14", status: "Corroborated", privacy: "Corroborated", campaignId: "MALWARE-2026-07" },
  { id: "ind_009", blindId: "BLIND-6B2E9C17", indicatorType: "Domain", threatCategory: "Command & Control", confidence: 38, firstSeen: "2026-02-14", lastSeen: "2026-02-15", status: "Insufficient", privacy: "Anonymous" },
  { id: "ind_010", blindId: "BLIND-D815F3A4", indicatorType: "File Hash", threatCategory: "Ransomware", confidence: 55, firstSeen: "2026-02-08", lastSeen: "2026-02-09", status: "Under Review", privacy: "Protected" },
];

export const alerts: AlertItem[] = [
  { id: "alr_001", title: "New Collaborative Threat Detected", description: "A suspicious domain has reached the corroboration threshold across 3 independent organizations.", severity: "Critical", status: "Unread", timestamp: "2026-02-21T09:14:00", campaignId: "PHISH-2026-01" },
  { id: "alr_002", title: "Threat Intelligence Update", description: "Campaign RANSOM-2026-03 has been linked to 3 additional indicators.", severity: "High", status: "Unread", timestamp: "2026-02-21T07:42:00", campaignId: "RANSOM-2026-03" },
  { id: "alr_003", title: "Corroboration Threshold Reached", description: "A file hash indicator has been independently observed by 5 organizations.", severity: "High", status: "Read", timestamp: "2026-02-20T22:03:00", campaignId: "MALWARE-2026-07" },
  { id: "alr_004", title: "New Organization Joined Network", description: "Metro Logistics has joined the collaborative intelligence network (pending verification).", severity: "Informational", status: "Read", timestamp: "2026-02-20T16:51:00" },
  { id: "alr_005", title: "Command & Control Infrastructure Flagged", description: "A newly submitted IP address matches an active C2 campaign signature.", severity: "Critical", status: "Unread", timestamp: "2026-02-20T11:27:00", campaignId: "C2-2026-02" },
  { id: "alr_006", title: "Campaign Status Changed", description: "MALWARE-2026-07 has moved from Active to Contained.", severity: "Medium", status: "Resolved", timestamp: "2026-02-18T13:09:00", campaignId: "MALWARE-2026-07" },
  { id: "alr_007", title: "Low-Confidence Submission Reviewed", description: "An analyst review found insufficient evidence to escalate a suspicious domain report.", severity: "Informational", status: "Resolved", timestamp: "2026-02-17T08:22:00" },
];

// --- Derived series for charts (dashboard / analytics) ---

export const threatActivitySeries = [
  { label: "Jan 25", total: 18, corroborated: 9 },
  { label: "Feb 01", total: 24, corroborated: 12 },
  { label: "Feb 08", total: 21, corroborated: 14 },
  { label: "Feb 15", total: 31, corroborated: 19 },
  { label: "Feb 22", total: 27, corroborated: 21 },
  { label: "Mar 01", total: 35, corroborated: 24 },
  { label: "Mar 08", total: 30, corroborated: 22 },
];

export const threatTypeDistribution = [
  { label: "Phishing", value: 32 },
  { label: "Malware", value: 24 },
  { label: "Ransomware", value: 14 },
  { label: "Command & Control", value: 11 },
  { label: "Credential Theft", value: 13 },
  { label: "Suspicious Domain", value: 6 },
];

export const severityDistribution = [
  { label: "Critical", value: 18 },
  { label: "High", value: 34 },
  { label: "Medium", value: 29 },
  { label: "Low", value: 19 },
];

export const sectorDistribution = [
  { label: "Financial Services", value: 27 },
  { label: "Healthcare", value: 19 },
  { label: "Technology", value: 23 },
  { label: "Education & Research", value: 11 },
  { label: "Government", value: 14 },
  { label: "Energy & Utilities", value: 9 },
];
