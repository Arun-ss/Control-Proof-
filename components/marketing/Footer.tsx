import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto max-w-6xl px-5 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white/[0.06] border border-white/[0.08]">
            <ShieldCheck className="h-3.5 w-3.5 text-zinc-300" strokeWidth={1.75} />
          </div>
          <span className="text-[12.5px] text-zinc-500">
            PACT — Privacy-Aware Collaborative Threat Intelligence
          </span>
        </div>

        <div className="flex items-center gap-6 text-[12.5px] text-zinc-500">
          <a href="#how-it-works" className="hover:text-zinc-300 transition-colors">How it works</a>
          <a href="#security" className="hover:text-zinc-300 transition-colors">Security</a>
          <Link href="/dashboard" className="hover:text-zinc-300 transition-colors">Dashboard</Link>
        </div>
      </div>
    </footer>
  );
}
