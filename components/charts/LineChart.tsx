"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface Series {
  label: string;
  data: number[];
  color: string;
}

interface LineChartProps {
  categories: string[];
  series: Series[];
  height?: number;
}

export default function LineChart({ categories, series, height = 220 }: LineChartProps) {
  const width = 700;
  const padding = { top: 12, right: 12, bottom: 24, left: 12 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;

  const [drawn, setDrawn] = useState(false);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const seriesKey = series.map((s) => s.data.join(",")).join("|");
  useEffect(() => {
    setDrawn(false);
    const id = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seriesKey]);

  const max = useMemo(() => Math.max(...series.flatMap((s) => s.data)) * 1.15 || 1, [series]);
  const stepX = innerW / Math.max(categories.length - 1, 1);

  const yOf = (v: number) => padding.top + innerH - (v / max) * innerH;
  const xOf = (i: number) => padding.left + i * stepX;

  const toPoints = (data: number[]) => data.map((v, i) => `${xOf(i)},${yOf(v)}`).join(" ");

  const toArea = (data: number[]) => {
    const points = data.map((v, i) => `${xOf(i)},${yOf(v)}`);
    const first = padding.left;
    const last = padding.left + (data.length - 1) * stepX;
    return `M${first},${padding.top + innerH} L${points.join(" L")} L${last},${padding.top + innerH} Z`;
  };

  const gridLines = 4;

  function handleMove(e: React.MouseEvent<SVGSVGElement>) {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * width;
    let nearest = 0;
    let best = Infinity;
    categories.forEach((_, i) => {
      const d = Math.abs(xOf(i) - relX);
      if (d < best) {
        best = d;
        nearest = i;
      }
    });
    setHoverIndex(nearest);
  }

  return (
    <div className="w-full overflow-x-auto">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full min-w-[480px]"
        preserveAspectRatio="none"
        onMouseMove={handleMove}
        onMouseLeave={() => setHoverIndex(null)}
      >
        {/* grid */}
        {Array.from({ length: gridLines + 1 }).map((_, i) => {
          const y = padding.top + (innerH / gridLines) * i;
          return (
            <line
              key={i}
              x1={padding.left}
              x2={width - padding.right}
              y1={y}
              y2={y}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth={1}
              style={{
                opacity: drawn ? 1 : 0,
                transition: `opacity 400ms ease-out ${i * 60}ms`,
              }}
            />
          );
        })}

        {/* hover guide line */}
        {hoverIndex !== null && (
          <line
            x1={xOf(hoverIndex)}
            x2={xOf(hoverIndex)}
            y1={padding.top}
            y2={padding.top + innerH}
            stroke="rgba(255,255,255,0.16)"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
        )}

        {series.map((s) => (
          <defs key={`grad-${s.label}`}>
            <linearGradient id={`grad-${s.label.replace(/\s/g, "")}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity={0.28} />
              <stop offset="100%" stopColor={s.color} stopOpacity={0} />
            </linearGradient>
          </defs>
        ))}

        {series.map((s) => (
          <path
            key={`area-${s.label}`}
            d={toArea(s.data)}
            fill={`url(#grad-${s.label.replace(/\s/g, "")})`}
            style={{
              opacity: drawn ? 1 : 0,
              transition: "opacity 900ms ease-out 300ms",
            }}
          />
        ))}

        {series.map((s) => (
          <g key={`line-group-${s.label}`}>
            {/* Base Line */}
            <polyline
              points={toPoints(s.data)}
              fill="none"
              stroke={s.color}
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                opacity: drawn ? 0.6 : 0,
                transition: "opacity 800ms ease-out",
                filter: `drop-shadow(0 0 4px ${s.color}30)`,
              }}
            />
            {/* Smooth Translucent Wave that Flows Internally from Left to Right */}
            {drawn && (
              <polyline
                points={toPoints(s.data)}
                fill="none"
                stroke={s.color === "#34d399" ? "#6ee7b7" : "#e4e4e7"}
                strokeWidth={2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="180 620"
                className="animate-line-stream"
                style={{
                  opacity: 0.85,
                  filter: `drop-shadow(0 0 6px ${s.color}90)`,
                }}
              />
            )}
          </g>
        ))}

        {series.map((s) =>
          s.data.map((v, i) => (
            <circle
              key={`pt-${s.label}-${i}`}
              cx={xOf(i)}
              cy={yOf(v)}
              r={hoverIndex === i ? 4 : 2.5}
              fill="#0A0B0D"
              stroke={s.color}
              strokeWidth={hoverIndex === i ? 2 : 1.5}
              style={{
                opacity: drawn ? 1 : 0,
                transition: `opacity 300ms ease-out ${900 + i * 40}ms, r 150ms ease-out, stroke-width 150ms ease-out`,
              }}
            />
          ))
        )}

        {categories.map((c, i) => (
          <text
            key={c}
            x={xOf(i)}
            y={height - 4}
            fontSize={9.5}
            fill={hoverIndex === i ? "rgba(228,228,231,0.9)" : "rgba(161,161,170,0.7)"}
            textAnchor="middle"
            style={{ transition: "fill 150ms ease-out" }}
          >
            {c}
          </text>
        ))}
      </svg>

      {hoverIndex !== null && (
        <div className="pointer-events-none -mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 px-1 text-[11px]">
          <span className="text-zinc-500">{categories[hoverIndex]}</span>
          {series.map((s) => (
            <span key={s.label} className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.color }} />
              <span className="text-zinc-400">{s.label}</span>
              <span className="font-medium text-zinc-200">{s.data[hoverIndex]}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
