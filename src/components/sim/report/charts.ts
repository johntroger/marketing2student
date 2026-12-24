import { fmtM } from '../budget/format';
import { esc } from './html';

/** Biểu đồ dạng chuỗi SVG: dùng chung cho bản xem trên trang, HTML, PDF và ảnh trong file Word. */
const INK = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const MINE = '#0284c7';
const REF = '#d97706';
const LOSS = '#e11d48';
const W = 720;

const svg = (h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" width="${W}" height="${h}" font-family="Arial, Helvetica, sans-serif">${`<rect width="${W}" height="${h}" fill="#ffffff"/>`}${body}</svg>`;
const text = (x: number, y: number, s: string, o: { size?: number; fill?: string; anchor?: string; bold?: boolean } = {}) =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${o.size ?? 12}" fill="${o.fill ?? INK}" text-anchor="${o.anchor ?? 'start'}"${o.bold ? ' font-weight="700"' : ''}>${esc(s)}</text>`;
const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

/** Cột có đầu dữ liệu bo tròn, chân vuông sát đường 0. */
function column(x: number, w: number, y0: number, y1: number, fill: string, tip: string) {
  const r = Math.min(4, Math.abs(y1 - y0), w / 2);
  const s = y1 <= y0 ? 1 : -1;
  return `<path d="M${x.toFixed(1)} ${y0.toFixed(1)}V${(y1 + s * r).toFixed(1)}Q${x.toFixed(1)} ${y1.toFixed(1)} ${(x + r).toFixed(1)} ${y1.toFixed(1)}H${(x + w - r).toFixed(1)}Q${(x + w).toFixed(1)} ${y1.toFixed(1)} ${(x + w).toFixed(1)} ${(y1 + s * r).toFixed(1)}V${y0.toFixed(1)}Z" fill="${fill}"><title>${esc(tip)}</title></path>`;
}
function bar(y: number, h: number, x0: number, x1: number, fill: string, tip: string) {
  const r = Math.min(4, Math.abs(x1 - x0), h / 2);
  const s = x1 >= x0 ? 1 : -1;
  return `<path d="M${x0.toFixed(1)} ${y.toFixed(1)}H${(x1 - s * r).toFixed(1)}Q${x1.toFixed(1)} ${y.toFixed(1)} ${x1.toFixed(1)} ${(y + r).toFixed(1)}V${(y + h - r).toFixed(1)}Q${x1.toFixed(1)} ${(y + h).toFixed(1)} ${(x1 - s * r).toFixed(1)} ${(y + h).toFixed(1)}H${x0.toFixed(1)}Z" fill="${fill}"><title>${esc(tip)}</title></path>`;
}

function niceStep(span: number): number {
  const raw = span / 4;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  return ([1, 2, 2.5, 5, 10].find((m) => m * p >= raw) ?? 10) * p;
}

export function periodChart(rows: { label: string; mineM: number; refM: number }[], names: { mine: string; ref: string }) {
  const h = 280;
  const top = 44;
  const bottom = 36;
  const left = 72;
  const vals = rows.flatMap((r) => [r.mineM, r.refM]);
  const step = niceStep(Math.max(1e-6, Math.max(0, ...vals) - Math.min(0, ...vals)));
  const lo = Math.floor(Math.min(0, ...vals) / step) * step;
  const hi = Math.ceil(Math.max(0, ...vals) / step) * step;
  const y = (v: number) => top + ((hi - v) / (hi - lo)) * (h - top - bottom);
  let b = `<rect x="${left}" y="12" width="12" height="12" rx="3" fill="${MINE}"/>${text(left + 18, 22, names.mine)}`;
  b += `<rect x="${left + 150}" y="12" width="12" height="12" rx="3" fill="${REF}"/>${text(left + 168, 22, names.ref)}`;
  for (let v = lo; v <= hi + step / 2; v += step) {
    b += `<line x1="${left}" x2="${W - 12}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" stroke="${Math.abs(v) < step / 1e3 ? '#94a3b8' : GRID}"/>`;
    b += text(left - 8, y(v) + 4, fmtM(Math.abs(v) < step / 1e3 ? 0 : v, 1), { size: 11, fill: MUTED, anchor: 'end' });
  }
  const band = (W - 12 - left) / rows.length;
  const bw = Math.min(24, band / 2 - 6);
  rows.forEach((r, i) => {
    const cx = left + band * (i + 0.5);
    b += column(cx - bw - 1, bw, y(0), y(r.mineM), MINE, `${r.label} · ${names.mine}: ${fmtM(r.mineM, 1)}`);
    b += column(cx + 1, bw, y(0), y(r.refM), REF, `${r.label} · ${names.ref}: ${fmtM(r.refM, 1)}`);
    b += text(cx, h - 12, clip(r.label, Math.floor(band / 6.5)), { size: 11, fill: MUTED, anchor: 'middle' });
  });
  return { svg: svg(h, b), w: W, h };
}

/** Thanh ngang quanh trục 0. `good`: hướng có lợi được tô xanh, hướng có hại tô đỏ. */
export function divergingBars(rows: { label: string; bars: { v: number; good: boolean; tip: string }[] }[]) {
  const rowH = 34;
  const h = rows.length * rowH + 16;
  const labelW = 210;
  const pad = 74;
  const all = rows.flatMap((r) => r.bars.map((x) => x.v));
  const lo = Math.min(0, ...all);
  const hi = Math.max(1e-9, 0, ...all);
  const x0 = labelW + (lo < 0 ? pad : 8);
  const x = (v: number) => x0 + ((v - lo) / (hi - lo)) * (W - pad - x0);
  let b = '';
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    b += text(labelW, y + 21, clip(r.label, 32), { anchor: 'end' });
    r.bars.forEach((q) => {
      b += bar(y + 7, 20, x(0), x(q.v), q.good ? MINE : LOSS, `${r.label}: ${q.tip}`);
      b += text(x(q.v) + (q.v >= 0 ? 6 : -6), y + 21, `${q.v > 0 ? '+' : ''}${fmtM(q.v, 1)}`, { size: 11, anchor: q.v >= 0 ? 'start' : 'end' });
    });
  });
  b += `<line x1="${x(0).toFixed(1)}" x2="${x(0).toFixed(1)}" y1="6" y2="${h - 6}" stroke="#94a3b8"/>`;
  return { svg: svg(h, b), w: W, h };
}
