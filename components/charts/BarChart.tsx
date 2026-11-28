"use client";

import { useEffect, useState } from "react";
import AnimatedNumber from "../AnimatedNumber";

interface BarItem {
  label: string;
  value: number;
}

export default function BarChart({
  data,
  color = "#a1a1aa",
}: {
  data: BarItem[];
  color?: string;
}) {
  const [drawn, setDrawn] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="space-y-3">
      {data.map((d, i) => (
        <div
          key={d.label}
          onMouseEnter={() => setHovered(d.label)}
          onMouseLeave={() => setHovered(null)}
        >
          <div className="mb-1 flex items-center justify-between text-[11.5px]">
            <span className={hovered === d.label ? "text-zinc-200" : "text-zinc-400"}>{d.label}</span>
            <span className="font-medium text-zinc-300">
              <AnimatedNumber value={d.value} />
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/[0.05]">
            <div
              className="h-1.5 rounded-full"
              style={{
                width: drawn ? `${(d.value / max) * 100}%` : "0%",
                backgroundColor: color,
                opacity: hovered === null || hovered === d.label ? 0.9 : 0.4,
                boxShadow: hovered === d.label ? `0 0 10px ${color}80` : "none",
                transition: `width 700ms cubic-bezier(0.16, 1, 0.3, 1) ${i * 90}ms, opacity 200ms ease-out, box-shadow 200ms ease-out`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
