"use client";

import { useEffect, useRef, useState } from "react";

export default function Sparkline({
  data,
  color = "#a1a1aa",
  width = 96,
  height = 32,
}: {
  data: number[];
  color?: string;
  width?: number;
  height?: number;
}) {
  const pathRef = useRef<SVGPolylineElement | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(id);
  }, []);

  if (data.length < 2) return null;

  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const stepX = width / (data.length - 1);
  const pad = 3;

  const points = data.map((v, i) => {
    const x = i * stepX;
    const y = pad + (height - pad * 2) * (1 - (v - min) / range);
    return `${x},${y}`;
  });

  const areaPath = `M0,${height} L${points.join(" L")} L${width},${height} Z`;
  const id = `spark-${color.replace("#", "")}`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.35} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path
        d={areaPath}
        fill={`url(#${id})`}
        style={{
          opacity: drawn ? 1 : 0,
          transition: "opacity 700ms ease-out 200ms",
        }}
      />
      <polyline
        ref={pathRef}
        points={points.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={100}
        style={{
          strokeDasharray: 100,
          strokeDashoffset: drawn ? 0 : 100,
          transition: "stroke-dashoffset 900ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
      <circle
        cx={width}
        cy={pad + (height - pad * 2) * (1 - (data[data.length - 1] - min) / range)}
        r={2.2}
        fill={color}
        style={{
          opacity: drawn ? 1 : 0,
          transition: "opacity 300ms ease-out 900ms",
        }}
      />
    </svg>
  );
}
