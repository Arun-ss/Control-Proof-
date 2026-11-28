import { Lock, Database, Users2, KeySquare } from "lucide-react";
import Reveal from "./Reveal";

const points = [
  {
    icon: Lock,
    title: "Local hashing only",
    body: "Indicators are fingerprinted inside your own environment. The raw domain, hash, IP or URL never leaves your perimeter.",
  },
  {
    icon: Database,
    title: "No shared indicator database",
    body: "The network stores irreversible fingerprints, never the underlying data — there's nothing to leak because there's nothing raw kept.",
  },
  {
    icon: Users2,
    title: "Two-way anonymity",
    body: "A match confirms that a threat was independently seen elsewhere. It never reveals which organization saw it.",
  },
  {
    icon: KeySquare,
    title: "Disclosure stays your call",
    body: "Choosing to identify yourself to another member is always a separate, explicit step you take — never automatic.",
  },
];

export default function Security() {
  return (
    <section id="security" className="relative py-24 lg:py-32 border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-[12px] font-medium text-emerald-400">Security &amp; privacy</p>
              <h2 className="mt-3 text-[30px] sm:text-[34px] font-semibold tracking-tight text-zinc-50">
                Built so there's nothing sensitive to steal.
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-zinc-400 max-w-md">
                PACT's architecture treats privacy as a design constraint, not a policy promise.
                What can't be stored can't be breached.
              </p>
            </Reveal>

            <div className="mt-9 space-y-6">
              {points.map((p, i) => {
                const Icon = p.icon;
                return (
                  <Reveal key={p.title} delay={i * 90} className="flex gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.04] text-zinc-300">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="text-[13.5px] font-semibold text-zinc-100">{p.title}</h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">{p.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={120}>
              <div className="rounded-xl border border-white/[0.08] bg-[#0E0F12] overflow-hidden">
                <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 h-10">
                  <span className="h-2 w-2 rounded-full bg-white/[0.12]" />
                  <span className="h-2 w-2 rounded-full bg-white/[0.12]" />
                  <span className="h-2 w-2 rounded-full bg-white/[0.12]" />
                  <span className="ml-2 text-[10.5px] text-zinc-600 font-mono">local-fingerprint.sh</span>
                </div>
                <div className="p-5 font-mono text-[12.5px] leading-7">
                  <p className="text-zinc-600"># runs on your infrastructure, never PACT's</p>
                  <p>
                    <span className="text-zinc-500">$</span>{" "}
                    <span className="text-zinc-300">indicator</span>
                    <span className="text-zinc-600"> = </span>
                    <span className="text-sky-400">&quot;185.220.101.47&quot;</span>
                  </p>
                  <p>
                    <span className="text-zinc-500">$</span>{" "}
                    <span className="text-zinc-300">fingerprint</span>
                    <span className="text-zinc-600"> = blind_hash(indicator)</span>
                  </p>
                  <p className="mt-2 text-zinc-600"># sent to the network —</p>
                  <p className="text-zinc-600"># the line above never is</p>
                  <p className="mt-3 rounded-md border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-2 text-emerald-400 w-fit">
                    BLIND-8F72A9C1
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
