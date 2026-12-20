import React from 'react';

export interface XYSeries {
  name: string;
  color: string;
  points: { x: number; y: number }[];
  dashed?: boolean;
  width?: number;
}

export interface XYMarker {
  x: number;
  y: number;
  color: string;
  label: string;
  hollow?: boolean;
}

export interface XYVerticalLine {
  x: number;
  color: string;
  label: string;
}

const niceTicks = (min: number, max: number, count = 4): number[] => {
  const span = max - min || 1;
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= count) ?? raw;
  const start = Math.ceil(min / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= max + 1e-9; v += step) ticks.push(Number(v.toFixed(6)));
  return ticks;
};

import { simLocale } from '../simText';

const tickLabel = (v: number) =>
  Math.abs(v) >= 1000 ? `${(v / 1000).toLocaleString(simLocale(), { maximumFractionDigits: 1 })}k` : v.toLocaleString(simLocale(), { maximumFractionDigits: 1 });

/** Small dependency-free line chart with axes, markers and reference lines. */
export const XYChart: React.FC<{
  title: string;
  subtitle?: string;
  series: XYSeries[];
  markers?: XYMarker[];
  vLines?: XYVerticalLine[];
  xLabel: string;
  yLabel: string;
  zeroLine?: boolean;
  height?: number;
  ariaLabel?: string;
}> = ({ title, subtitle, series, markers = [], vLines = [], xLabel, yLabel, zeroLine, height = 230, ariaLabel }) => {
  const width = 560;
  const pad = { l: 48, r: 14, t: 18, b: 26 };
  const xs = series.flatMap((s) => s.points.map((p) => p.x)).concat(markers.map((m) => m.x));
  const ys = series.flatMap((s) => s.points.map((p) => p.y)).concat(markers.map((m) => m.y));
  if (zeroLine) ys.push(0);
  if (xs.length === 0) return null;
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  let yMin = Math.min(...ys);
  let yMax = Math.max(...ys);
  const ySpan = yMax - yMin || 1;
  yMin -= ySpan * 0.06;
  yMax += ySpan * 0.08;
  const toX = (x: number) => pad.l + ((x - xMin) / (xMax - xMin || 1)) * (width - pad.l - pad.r);
  const toY = (y: number) => height - pad.b - ((y - yMin) / (yMax - yMin || 1)) * (height - pad.t - pad.b);
  const path = (pts: { x: number; y: number }[]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`).join(' ');

  return (
    <figure className="space-y-2">
      <figcaption className="space-y-0.5">
        <div className="text-xs font-bold text-ink-900">{title}</div>
        {subtitle && <div className="text-[11px] text-ink-500">{subtitle}</div>}
      </figcaption>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto max-h-[280px] bg-slate-50/70 rounded-xl border border-slate-200"
        role="img"
        aria-label={ariaLabel ?? title}
      >
        {niceTicks(yMin, yMax).map((t) => (
          <g key={`y${t}`}>
            <line x1={pad.l} x2={width - pad.r} y1={toY(t)} y2={toY(t)} stroke="#e2e8f0" strokeWidth="1" />
            <text x={pad.l - 6} y={toY(t) + 3} fontSize="10" fill="#64748b" textAnchor="end">
              {tickLabel(t)}
            </text>
          </g>
        ))}
        {niceTicks(xMin, xMax, 5).map((t) => (
          <text key={`x${t}`} x={toX(t)} y={height - pad.b + 14} fontSize="10" fill="#64748b" textAnchor="middle">
            {tickLabel(t)}
          </text>
        ))}
        <text x={width - pad.r - 2} y={height - pad.b - 6} fontSize="10" fill="#475569" textAnchor="end">
          {xLabel}
        </text>
        <text x={pad.l} y={pad.t - 3} fontSize="10" fill="#475569">
          {yLabel}
        </text>
        {zeroLine && yMin < 0 && yMax > 0 && (
          <line x1={pad.l} x2={width - pad.r} y1={toY(0)} y2={toY(0)} stroke="#94a3b8" strokeDasharray="4 4" />
        )}
        {vLines.map((v) => (
          <g key={v.label}>
            <line x1={toX(v.x)} x2={toX(v.x)} y1={pad.t} y2={height - pad.b} stroke={v.color} strokeDasharray="3 3" />
            <text x={toX(v.x) + 3} y={pad.t + 10} fontSize="9.5" fill={v.color}>
              {v.label}
            </text>
          </g>
        ))}
        {series.map((s) => (
          <path
            key={s.name}
            d={path(s.points)}
            fill="none"
            stroke={s.color}
            strokeWidth={s.width ?? 2.4}
            strokeDasharray={s.dashed ? '6 4' : undefined}
            strokeLinejoin="round"
          />
        ))}
        {markers.map((m) => (
          <g key={m.label}>
            <circle
              cx={toX(m.x)}
              cy={toY(m.y)}
              r="5.5"
              fill={m.hollow ? '#fff' : m.color}
              stroke={m.color}
              strokeWidth="2.2"
            />
          </g>
        ))}
      </svg>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-ink-600">
        {series.map((s) => (
          <span key={s.name} className="inline-flex items-center gap-1.5">
            <svg width="18" height="6" aria-hidden="true">
              <line x1="0" x2="18" y1="3" y2="3" stroke={s.color} strokeWidth="2.5" strokeDasharray={s.dashed ? '5 3' : undefined} />
            </svg>
            {s.name}
          </span>
        ))}
        {markers.map((m) => (
          <span key={m.label} className="inline-flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ borderColor: m.color, background: m.hollow ? '#fff' : m.color }}
            />
            {m.label}
          </span>
        ))}
      </div>
    </figure>
  );
};

export interface StackSegment {
  key: string;
  label: string;
  value: number;
  color: string;
}

/** Horizontal 100% stacked bar with a legend underneath. */
export const StackedBar: React.FC<{ segments: StackSegment[]; format: (v: number) => string }> = ({
  segments,
  format,
}) => {
  const total = segments.reduce((s, x) => s + Math.max(0, x.value), 0) || 1;
  return (
    <div className="space-y-2">
      <div className="flex h-7 w-full overflow-hidden rounded-lg border border-slate-200">
        {segments
          .filter((s) => s.value > 0)
          .map((s) => (
            <div
              key={s.key}
              title={`${s.label}: ${format(s.value)} (${((s.value / total) * 100).toFixed(0)}%)`}
              style={{ width: `${(s.value / total) * 100}%`, background: s.color }}
              className="h-full"
            />
          ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-1 text-[11px]">
        {segments.map((s) => (
          <div key={s.key} className="flex items-center gap-1.5 min-w-0">
            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: s.color }} />
            <span className="truncate text-ink-600">{s.label}</span>
            <span className="ml-auto font-bold text-ink-900 tabular-nums">{((s.value / total) * 100).toFixed(0)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/** Paired horizontal bars, e.g. last-click share vs Shapley share per channel. */
export const PairedBars: React.FC<{
  rows: { key: string; label: string; a: number; b: number; color: string }[];
  aLabel: string;
  bLabel: string;
  format: (v: number) => string;
}> = ({ rows, aLabel, bLabel, format }) => {
  const max = Math.max(1, ...rows.flatMap((r) => [r.a, r.b]));
  return (
    <div className="space-y-2.5">
      <div className="flex gap-4 text-[11px] font-semibold text-ink-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-2 rounded-sm bg-slate-400" /> {aLabel}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-2 rounded-sm bg-brand-600" /> {bLabel}
        </span>
      </div>
      {rows.map((r) => (
        <div key={r.key} className="grid grid-cols-[110px_1fr] items-center gap-2 text-[11px]">
          <span className="font-semibold text-ink-700 truncate">{r.label}</span>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="h-2.5 rounded-sm bg-slate-400" style={{ width: `${(r.a / max) * 100}%` }} />
              <span className="tabular-nums text-ink-500">{format(r.a)}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2.5 rounded-sm" style={{ width: `${(r.b / max) * 100}%`, background: r.color }} />
              <span className="tabular-nums font-bold text-ink-900">{format(r.b)}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
