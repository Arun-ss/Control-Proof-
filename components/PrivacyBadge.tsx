import { ShieldCheck, EyeOff, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { PrivacyStatus } from "@/lib/types";

const config: Record<PrivacyStatus, { icon: typeof ShieldCheck; className: string }> = {
  Protected: { icon: ShieldCheck, className: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
  Anonymous: { icon: EyeOff, className: "text-zinc-400 bg-zinc-400/10 border-zinc-400/20" },
  Corroborated: { icon: Users, className: "text-sky-400 bg-sky-400/10 border-sky-400/20" },
};

export default function PrivacyBadge({ status }: { status: PrivacyStatus }) {
  const { icon: Icon, className } = config[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium",
        className
      )}
    >
      <Icon className="h-3 w-3" strokeWidth={2} />
      {status}
    </span>
  );
}
