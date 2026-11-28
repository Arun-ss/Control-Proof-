"use client";

import { useState } from "react";
import { ScanEye, Search, Loader2 } from "lucide-react";
import PrivacyFlow from "@/components/PrivacyFlow";
import MatchingResult from "@/components/MatchingResult";
import { generateBlindId } from "@/lib/utils";
import { MatchResult, ThreatType } from "@/lib/types";
import { useAppData } from "@/lib/data-context";

// Known real-world indicators mapped to initial seed dataset
const knownIndicators: Record<string, { blindId: string; threatType: ThreatType; campaignId?: string }> = {
  "malicious-update-portal.net": {
    blindId: "BLIND-8F72A9C1",
    threatType: "Phishing",
    campaignId: "PHISH-2026-01",
  },
  "185.220.101.47": {
    blindId: "BLIND-21A94D72",
    threatType: "Ransomware",
    campaignId: "RANSOM-2026-03",
  },
  "auth-verify-secure-login.com": {
    blindId: "BLIND-77D218B6",
    threatType: "Suspicious Domain",
  },
};

const examples = [
  { label: "malicious-update-portal.net", hint: "Corroborated" },
  { label: "185.220.101.47", hint: "Corroborated" },
  { label: "auth-verify-secure-login.com", hint: "Insufficient" },
];

export default function MatchingPage() {
  const { threats, indicators } = useAppData();
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(-1);
  const [result, setResult] = useState<MatchResult | null>(null);

  async function runCheck(input: string) {
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    setResult(null);
    setLoading(true);

    // Animate the 5 steps of the Privacy-Preserving Matching Pipeline
    for (let i = 0; i < 5; i++) {
      setStep(i);
      await new Promise((r) => setTimeout(r, 260));
    }

    const lower = trimmed.toLowerCase();
    const generatedBlindId = generateBlindId(trimmed);

    // 1. Check known indicator mappings or direct blind ID match
    const known = knownIndicators[lower];
    const targetBlindId = known ? known.blindId : generatedBlindId;

    // 2. Query against real live threats loaded from MongoDB
    const matchedThreat = threats.find(
      (t) => t.blindId.toLowerCase() === targetBlindId.toLowerCase() || t.blindId.toLowerCase() === lower
    );

    // 3. Also check indicators collection
    const matchedIndicator = indicators.find(
      (i) => i.blindId.toLowerCase() === targetBlindId.toLowerCase() || i.blindId.toLowerCase() === lower
    );

    let finalOutcome: MatchResult;

    if (matchedThreat) {
      const sightings = matchedThreat.corroboration || 1;
      finalOutcome = {
        outcome: sightings >= 3 ? "corroborated" : "insufficient",
        blindId: matchedThreat.blindId,
        sightings,
        threatType: matchedThreat.threatType,
        campaignId: matchedThreat.campaignId,
        severity: matchedThreat.severity,
      };
    } else if (matchedIndicator) {
      finalOutcome = {
        outcome: matchedIndicator.status === "Corroborated" ? "corroborated" : "insufficient",
        blindId: matchedIndicator.blindId,
        sightings: matchedIndicator.status === "Corroborated" ? 4 : 1,
        threatType: matchedIndicator.threatCategory,
        campaignId: matchedIndicator.campaignId,
      };
    } else {
      // Clean logical result: If it does not exist in MongoDB, NO MATCH FOUND!
      finalOutcome = {
        outcome: "none",
        blindId: targetBlindId,
        sightings: 0,
      };
    }

    setResult(finalOutcome);
    setLoading(false);
    setStep(-1);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Hero */}
      <div className="text-center pt-4">
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
          <ScanEye className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <h2 className="text-[22px] font-semibold tracking-tight text-zinc-50">
          Anonymous Threat Matching
        </h2>
        <p className="mt-2 max-w-xl mx-auto text-[13px] leading-relaxed text-zinc-500">
          Check whether a threat has been independently observed across the collaborative
          network — without revealing organizational identities.
        </p>
      </div>

      {/* Search box */}
      <div className="rounded-xl border border-white/[0.08] bg-[#0E0F12] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="flex items-center gap-2.5 flex-1 rounded-md border border-white/[0.08] bg-white/[0.02] px-3.5 h-11 focus-within:border-white/[0.2] transition-colors">
            <Search className="h-4 w-4 text-zinc-500 shrink-0" />
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && runCheck(value)}
              placeholder="Enter an IP address, domain, URL or file hash…"
              className="w-full bg-transparent font-mono text-[13px] text-zinc-200 placeholder:font-sans placeholder:text-zinc-600 outline-none"
            />
          </div>
          <button
            onClick={() => runCheck(value)}
            disabled={loading || !value.trim()}
            className="flex items-center justify-center gap-2 rounded-md bg-zinc-100 px-5 h-11 text-[13px] font-medium text-zinc-900 transition-colors hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ScanEye className="h-4 w-4" />}
            Check Threat
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <span className="text-[10.5px] uppercase tracking-wider text-zinc-600">Try:</span>
          {examples.map((ex) => (
            <button
              key={ex.label}
              onClick={() => {
                setValue(ex.label);
                runCheck(ex.label);
              }}
              disabled={loading}
              className="rounded-md border border-white/[0.06] px-2 py-1 font-mono text-[10.5px] text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.04] transition-colors disabled:opacity-40"
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      {/* Privacy pipeline */}
      <div className="rounded-xl border border-white/[0.08] bg-[#0E0F12] p-5 sm:p-6">
        <p className="mb-5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
          Privacy-Preserving Matching Pipeline
        </p>
        <PrivacyFlow activeStep={step} />
      </div>

      {/* Result */}
      {result && <MatchingResult result={result} />}

      {!result && !loading && (
        <div className="rounded-xl border border-dashed border-white/[0.08] p-6 text-center">
          <p className="text-[12.5px] text-zinc-500">
            Results appear here. Nothing is checked against the network until you run a query —
            and even then, only a blind fingerprint ever leaves your organization.
          </p>
        </div>
      )}
    </div>
  );
}
