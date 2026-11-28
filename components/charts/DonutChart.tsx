"use client";

import { useEffect, useState } from "react";
import AnimatedNumber from "../AnimatedNumber";

interface DonutItem {
  label: string;
  value: number;
  color: string;
}

export default function DonutChart({
  data,
  size = 148,
  centerLabel,
}: {
  data: DonutItem[];
  size?: number;
  centerLabel?: string;
}) {
  const [drawn, setDrawn] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const total = data.reduce((sum, d) => sum + d.value, 0);
  const radius = size / 2;
  const baseStroke = size * 0.16;
  const r = radius - baseStroke / 2;
  const circumference = 2 * Math.PI * r;

  let offsetAcc = 0;

  return (
    <div className="flex items-center gap-5">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle cx={radius} cy={radius} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={baseStroke} />
          {data.map((d, idx) => {
            const fraction = total ? d.value / total : 0;
            const dash = fraction * circumference;
            const gap = circumference - dash;
            const isHovered = hovered === d.label;
            const isDimmed = hovered !== null && !isHovered;
            const circle = (
              <circle
                key={d.label}
                cx={radius}
                cy={radius}
                r={r}
                fill="none"
                stroke={d.color}
                strokeWidth={isHovered ? baseStroke * 1.18 : baseStroke}
                strokeDasharray={`${dash} ${gap}`}
                strokeDashoffset={drawn ? -offsetAcc : circumference}
                strokeLinecap="butt"
                onMouseEnter={() => setHovered(d.label)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  opacity: isDimmed ? 0.35 : 1,
                  cursor: "pointer",
                  transition: `stroke-dashoffset 900ms cubic-bezier(0.16,1,0.3,1) ${idx * 90}ms, opacity 200ms ease-out, stroke-width 200ms ease-out`,
                }}
              />
            );
            offsetAcc += dash;
            return circle;
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[17px] font-semibold text-zinc-100">
            <AnimatedNumber value={hovered ? data.find((d) => d.label === hovered)?.value ?? 0 : total} />
          </span>
          <span className="text-[9.5px] uppercase tracking-wider text-zinc-600">
            {hovered ?? centerLabel ?? "Total"}
          </span>
        </div>
      </div>
      <ul className="space-y-1.5">
        {data.map((d) => (
          <li
            key={d.label}
            onMouseEnter={() => setHovered(d.label)}
            onMouseLeave={() => setHovered(null)}
            className="flex cursor-pointer items-center gap-2 rounded px-1 py-0.5 text-[11.5px] transition-colors hover:bg-white/[0.04]"
          >
            <span
              className="h-2 w-2 rounded-sm transition-transform duration-200"
              style={{ backgroundColor: d.color, transform: hovered === d.label ? "scale(1.3)" : "scale(1)" }}
            />
            <span className={hovered === d.label ? "text-zinc-200" : "text-zinc-400"}>{d.label}</span>
            <span className="ml-auto pl-3 font-medium text-zinc-300">
              {total ? Math.round((d.value / total) * 100) : 0}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
