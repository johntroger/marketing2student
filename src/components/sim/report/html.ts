import type { Block, Cell, ReportAuthor, ReportTable, SimReportDoc } from './types';
import { simL } from '../simText';

export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const cellText = (c: Cell) => (typeof c === 'string' ? c : c.s);

/** Nền ô bảng nhiệt: đỏ = bỏ lỡ giá trị, xanh = làm tốt hơn tham chiếu. Trả về mã hex 6 ký tự. */
export function shadeHex(v: number | null | undefined): string | null {
  if (v === null || v === undefined || Math.abs(v) < 0.03) return null;
  const to = v > 0 ? [251, 113, 133] : [56, 189, 248];
  const k = Math.min(1, Math.abs(v)) * 0.75;
  return to.map((c) => Math.round(255 + (c - 255) * k).toString(16).padStart(2, '0')).join('');
}

/** Phần người làm tự viết, thêm vào cuối bản báo cáo khi xuất. */
export function withAuthor(doc: SimReportDoc, a: ReportAuthor): SimReportDoc {
  const extra: [string, string][] = [];
  if (a.name.trim()) extra.push([simL('Người làm', 'Prepared by', '作者'), a.name.trim()]);
  if (a.studentId.trim()) extra.push([simL('Mã số sinh viên', 'Student ID', '学号'), a.studentId.trim()]);
  if (a.className.trim()) extra.push([simL('Lớp / học phần', 'Class / course', '班级 / 课程'), a.className.trim()]);
  const note = a.reflection.trim();
  return {
    ...doc,
    meta: [...extra, ...doc.meta],
    blocks: note
      ? [
          ...doc.blocks,
          { t: 'h', text: simL('Nhận định của người làm', 'Author’s own reflection', '作者自评') },
          ...note.split(/\n+/).map((text): Block => ({ t: 'p', text })),
        ]
      : doc.blocks,
  };
}

function tableHtml(t: ReportTable): string {
  const head = t.cols.map((c) => `<th${c.num ? ' class="n"' : ''}>${esc(c.label)}</th>`).join('');
  const rows = t.rows
    .map(
      (r, i) =>
        `<tr>${r
          .map((c, j) => {
            const bg = shadeHex(t.shade?.[i]?.[j]);
            return `<td${t.cols[j]?.num ? ' class="n"' : ''}${bg ? ` style="background:#${bg}"` : ''}>${esc(cellText(c))}</td>`;
          })
          .join('')}</tr>`,
    )
    .join('');
  return `<h3>${esc(t.title)}</h3><div class="scroll"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>${t.note ? `<p class="muted">${esc(t.note)}</p>` : ''}`;
}

function blockHtml(b: Block): string {
  switch (b.t) {
    case 'h':
      return `<h2>${esc(b.text)}</h2>`;
    case 'p':
      return `<p${b.muted ? ' class="muted"' : ''}>${esc(b.text)}</p>`;
    case 'list': {
      const tag = b.ordered ? 'ol' : 'ul';
      return `<${tag}>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</${tag}>`;
    }
    case 'kpis':
      return `<div class="kpis">${b.items
        .map((k) => `<div class="kpi ${k.tone ?? 'plain'}"><span>${esc(k.label)}</span><b>${esc(k.value)}</b>${k.note ? `<small>${esc(k.note)}</small>` : ''}</div>`)
        .join('')}</div>`;
    case 'table':
      return tableHtml(b.table);
    case 'chart':
      return `<h3>${esc(b.title)}</h3><div class="scroll chart" role="img" aria-label="${esc(b.alt)}">${b.svg}</div>`;
    case 'finding': {
      const f = b.finding;
      const actionLabel = simL('Nên làm', 'Do this', '建议');
      return `<div class="finding ${f.tone}"><b>${esc(findingPrefix(f.tone))}${esc(f.title)}</b><p>${esc(f.evidence)}</p>${f.action ? `<p><strong>${esc(actionLabel)}:</strong> ${esc(f.action)}</p>` : ''}${f.theory ? `<p class="muted">${esc(simL('Khung lý thuyết', 'Framework', '理论框架'))}: ${esc(f.theory)}</p>` : ''}</div>`;
    }
  }
}

export const findingPrefix = (tone: string) =>
  tone === 'good'
    ? `✓ ${simL('Làm tốt', 'Strength', '做得好')}: `
    : tone === 'bad'
      ? `✕ ${simL('Cần sửa', 'Fix', '需改进')}: `
      : tone === 'warn'
        ? `! ${simL('Lưu ý', 'Watch', '注意')}: `
        : '';

export const reportBodyHtml = (doc: SimReportDoc): string =>
  `<header><h1>${esc(doc.title)}</h1><p class="sub">${esc(doc.subtitle)}</p><dl>${doc.meta
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
    .join('')}</dl></header>${doc.blocks.map(blockHtml).join('\n')}`;

/** Kiểu dáng gói trong .simrep nên dùng được cả khi nhúng vào trang lẫn khi đứng riêng thành file. */
export const REPORT_CSS = `
.simrep{font:14px/1.6 "Plus Jakarta Sans",Arial,Helvetica,sans-serif;color:#1e293b;overflow-wrap:anywhere}
.simrep h1{font-size:22px;line-height:1.3;font-weight:800;margin:0 0 4px;color:#0f172a}
.simrep h2{font-size:17px;font-weight:800;margin:28px 0 8px;padding-top:12px;border-top:1px solid #e2e8f0;color:#0f172a}
.simrep h3{font-size:14px;font-weight:700;margin:18px 0 6px;color:#0f172a}
.simrep p{margin:6px 0}.simrep .sub{color:#475569}
.simrep .muted{color:#64748b;font-size:12.5px}
.simrep ul,.simrep ol{margin:6px 0;padding-left:22px}.simrep ul{list-style:disc}.simrep ol{list-style:decimal}.simrep li{margin:4px 0}
.simrep dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:4px 20px;margin:12px 0 0}
.simrep dt{font-size:11.5px;color:#64748b}.simrep dd{margin:0;font-weight:600}
.simrep .scroll{overflow-x:auto}
.simrep table{border-collapse:collapse;width:100%;font-size:12.5px;overflow-wrap:normal}
.simrep th,.simrep td{border:1px solid #e2e8f0;padding:6px 8px;text-align:left;vertical-align:top}
.simrep th{background:#f1f5f9;font-weight:700}.simrep .n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.simrep .chart svg{display:block;width:100%;min-width:560px;max-width:860px;height:auto}
.simrep .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:10px 0}
.simrep .kpi{border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc}
.simrep .kpi span,.simrep .kpi small{display:block;font-size:11.5px;color:#64748b}
.simrep .kpi b{display:block;font-size:18px;color:#0f172a}
.simrep .kpi.good b{color:#047857}.simrep .kpi.bad b{color:#be123c}.simrep .kpi.warn b{color:#b45309}
.simrep .finding{border:1px solid #e2e8f0;border-radius:10px;padding:10px 14px;margin:8px 0;background:#f8fafc}
.simrep .finding.good{background:#ecfdf5;border-color:#a7f3d0}.simrep .finding.bad{background:#fff1f2;border-color:#fecdd3}.simrep .finding.warn{background:#fffbeb;border-color:#fde68a}
`;

export function reportHtmlFile(doc: SimReportDoc): string {
  return `<!DOCTYPE html>
<html lang="${doc.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(doc.title)}</title>
<style>body{margin:0;background:#fff}.simrep{max-width:860px;margin:0 auto;padding:28px 20px}${REPORT_CSS}
@page{size:A4;margin:14mm}
@media print{.simrep{padding:0;max-width:none;font-size:11.5px;-webkit-print-color-adjust:exact;print-color-adjust:exact}.simrep .scroll{overflow:visible}.simrep .chart svg{min-width:0}.simrep table{font-size:10px}.simrep .n{white-space:normal}.simrep h2,.simrep h3{break-after:avoid}.simrep tr,.simrep .finding,.simrep .kpi,.simrep .chart{break-inside:avoid}}</style></head>
<body><main class="simrep">${reportBodyHtml(doc)}</main></body></html>`;
}
