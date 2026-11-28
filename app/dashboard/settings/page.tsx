"use client";

import { useState } from "react";
import { User, ShieldCheck, KeyRound, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

function Toggle({ defaultOn = false }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      onClick={() => setOn((v) => !v)}
      aria-pressed={on}
      className={cn(
        "relative h-5 w-9 rounded-full transition-colors shrink-0",
        on ? "bg-emerald-400/80" : "bg-white/[0.12]"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-zinc-950 transition-transform",
          on ? "translate-x-[18px]" : "translate-x-0"
        )}
      />
    </button>
  );
}

function SettingsRow({
  title,
  description,
  control,
}: {
  title: string;
  description: string;
  control: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div>
        <p className="text-[12.5px] font-medium text-zinc-200">{title}</p>
        <p className="text-[11.5px] text-zinc-500">{description}</p>
      </div>
      {control}
    </div>
  );
}

function SettingsSection({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: typeof User;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-white/[0.07] bg-[#0E0F12] p-5">
      <div className="flex items-center gap-3 mb-1">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/[0.06] border border-white/[0.08] text-zinc-400">
          <Icon className="h-4 w-4" strokeWidth={1.75} />
        </div>
        <div>
          <h3 className="text-[13px] font-semibold text-zinc-100">{title}</h3>
          <p className="text-[11.5px] text-zinc-500">{description}</p>
        </div>
      </div>
      <div className="divide-y divide-white/[0.05] mt-2">{children}</div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <div className="max-w-3xl space-y-5">
      <SettingsSection icon={User} title="Account" description="Manage your analyst profile and organization identity">
        <SettingsRow
          title="Display Name"
          description="Shown to your team, never shared across the network"
          control={
            <input
              defaultValue="Senior Analyst"
              className="w-48 rounded-md border border-white/[0.08] bg-white/[0.02] px-3 h-8 text-[12px] text-zinc-200 outline-none focus:border-white/[0.2] transition-colors"
            />
          }
        />
        <SettingsRow
          title="Organization"
          description="Your organization's identity remains internal"
          control={
            <input
              defaultValue="SecureTech Industries"
              disabled
              className="w-48 rounded-md border border-white/[0.06] bg-white/[0.01] px-3 h-8 text-[12px] text-zinc-500 outline-none cursor-not-allowed"
            />
          }
        />
        <SettingsRow
          title="Email Notifications"
          description="Receive a daily digest of network activity"
          control={<Toggle defaultOn />}
        />
      </SettingsSection>

      <SettingsSection icon={ShieldCheck} title="Privacy" description="Control how your submissions are protected">
        <SettingsRow
          title="Blind Fingerprinting"
          description="Always hash indicators with HMAC-SHA256 before submission"
          control={<Toggle defaultOn />}
        />
        <SettingsRow
          title="Anonymous Corroboration Count"
          description="Hide exact sighting counts below the threshold"
          control={<Toggle />}
        />
        <SettingsRow
          title="Cross-Sector Sharing"
          description="Allow matches to be corroborated across industry sectors"
          control={<Toggle defaultOn />}
        />
      </SettingsSection>

      <SettingsSection icon={KeyRound} title="Security" description="Authentication and access controls">
        <SettingsRow
          title="Two-Factor Authentication"
          description="Require a second factor for all sign-ins"
          control={<Toggle defaultOn />}
        />
        <SettingsRow
          title="API Key Rotation"
          description="Automatically rotate submission keys every 90 days"
          control={<Toggle defaultOn />}
        />
        <SettingsRow
          title="Session Timeout"
          description="Automatically sign out after 30 minutes of inactivity"
          control={<Toggle />}
        />
      </SettingsSection>

      <SettingsSection icon={SlidersHorizontal} title="System Preferences" description="General platform behavior">
        <SettingsRow
          title="Compact Table Density"
          description="Show more rows per page across the platform"
          control={<Toggle />}
        />
        <SettingsRow
          title="Real-Time Alerts"
          description="Push new corroboration events immediately"
          control={<Toggle defaultOn />}
        />
      </SettingsSection>
    </div>
  );
}
