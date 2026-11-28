// lib/utils.ts
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function formatDateTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function detectIndicatorType(input: string): "IP Address" | "Domain" | "URL" | "File Hash" {
  const trimmed = input.trim();
  // IP address detection (IPv4)
  if (/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(trimmed)) {
    return "IP Address";
  }
  // URL detection
  if (/^https?:\/\//i.test(trimmed) || trimmed.includes("/")) {
    return "URL";
  }
  // File hash detection (MD5 32, SHA1 40, SHA256 64 hex chars)
  if (/^[a-fA-F0-9]{32,64}$/.test(trimmed)) {
    return "File Hash";
  }
  // Default to Domain
  return "Domain";
}

// Deterministic pseudo-HMAC style fingerprint generator, purely for the UI
// demo of the "Raw Indicator -> Blind ID" flow. Not cryptographically real.
export function generateBlindId(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const hex = Math.abs(hash).toString(16).toUpperCase().padStart(8, "0").slice(0, 8);
  return `BLIND-${hex}`;
}


