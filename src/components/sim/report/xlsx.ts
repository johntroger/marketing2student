import type { Cell, SimReportDoc } from './types';
import { esc } from './html';
import { simL } from '../simText';
import { zip } from './zip';

// eslint-disable-next-line no-control-regex
const x = (s: string) => esc(s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, ''));
const colName = (i: number): string => (i >= 26 ? colName(Math.floor(i / 26) - 1) : '') + String.fromCharCode(65 + (i % 26));

/** Kiểu ô: 0 thường, 1 đậm, 2 số. */
function cellXml(c: Cell, r: number, i: number, bold = false): string {
  const ref = `${colName(i)}${r}`;
  if (typeof c !== 'string' && Number.isFinite(c.n)) return `<c r="${ref}" s="2"><v>${c.n}</v></c>`;
  return `<c r="${ref}" t="inlineStr" s="${bold ? 1 : 0}"><is><t xml:space="preserve">${x(typeof c === 'string' ? c : c.s)}</t></is></c>`;
}

interface Sheet {
  name: string;
  rows: { cells: Cell[]; bold?: boolean }[];
}

function sheetXml(s: Sheet): string {
  const cols = Math.max(...s.rows.map((r) => r.cells.length));
  const len = (c: Cell | undefined) => (c === undefined ? 0 : (typeof c === 'string' ? c : c.s).length + 2);
  const widths = Array.from({ length: cols }, (_, j) => Math.min(46, Math.max(14, ...s.rows.filter((r) => r.cells.length > 1).map((r) => len(r.cells[j])))));
  const total = widths.reduce((a, w) => a + w, 0);
  // Dòng chỉ có một ô là đoạn văn: gộp ngang bảng và tự tính chiều cao, vì Excel không tự giãn ô đã gộp.
  const lines = (r: Sheet['rows'][number]) => (r.cells.length === 1 ? Math.ceil(len(r.cells[0]) / total) : Math.max(...r.cells.map((c, j) => Math.ceil(len(c) / widths[j]))));
  const merged = cols > 1 ? s.rows.flatMap((r, i) => (r.cells.length === 1 ? [`A${i + 1}:${colName(cols - 1)}${i + 1}`] : [])) : [];
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${s.rows
    .map((r, i) => `<row r="${i + 1}" ht="${Math.max(1, lines(r)) * 15}" customHeight="1">${r.cells.map((c, j) => cellXml(c, i + 1, j, r.bold)).join('')}</row>`)
    .join('')}</sheetData>${merged.length ? `<mergeCells count="${merged.length}">${merged.map((m) => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>` : ''}<pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>`;
}

export function buildXlsx(doc: SimReportDoc): Uint8Array<ArrayBuffer> {
  const overview: Sheet = { name: simL('Tổng quan', 'Overview', '概览'), rows: [{ cells: [doc.title], bold: true }, { cells: [doc.subtitle] }, ...doc.meta.map(([k, v]) => ({ cells: [k, v] }))] };
  const sheets: Sheet[] = [overview];
  let section = '';
  doc.blocks.forEach((b) => {
    if (b.t === 'h') {
      section = b.text;
      overview.rows.push({ cells: [''] }, { cells: [section], bold: true });
    } else if (b.t === 'p') overview.rows.push({ cells: [b.text] });
    else if (b.t === 'list') b.items.forEach((i) => overview.rows.push({ cells: [i] }));
    else if (b.t === 'kpis') b.items.forEach((k) => overview.rows.push({ cells: [k.label, k.value, k.note ?? ''] }));
    else if (b.t === 'finding') overview.rows.push({ cells: [b.finding.title, b.finding.evidence, b.finding.action ?? ''] });
    else if (b.t === 'table') {
      const t = b.table;
      sheets.push({
        name: t.title,
        rows: [{ cells: [t.title], bold: true }, { cells: [doc.sheetNote ?? simL('Ô tiền tệ tính bằng triệu đồng, trừ khi cột ghi khác.', 'Money cells are in million VND unless the column says otherwise.', '金额单元格以百万越南盾计，另有标注除外。')] }, { cells: t.cols.map((c) => c.label), bold: true }, ...t.rows.map((cells) => ({ cells })), ...(t.note ? [{ cells: [t.note] }] : [])],
      });
    }
  });
  // Excel giới hạn tên sheet 31 ký tự, cấm vài ký tự và không cho trùng.
  const used = new Set<string>();
  const names = sheets.map((s, i) => {
    let n = s.name.replace(/[\\/?*[\]:']/g, ' ').trim() || `Sheet ${i + 1}`;
    if (n.length > 27) n = n.slice(0, 27).replace(/\s+\S*$/, '');
    if (used.has(n.toLowerCase())) n = `${n} ${i}`;
    used.add(n.toLowerCase());
    return n;
  });
  const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const main = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  const type = 'application/vnd.openxmlformats-officedocument.spreadsheetml';
  return zip([
    { name: '[Content_Types].xml', data: `${xml}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${type}.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${type}.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="${type}.worksheet+xml"/>`).join('')}</Types>` },
    { name: '_rels/.rels', data: `${xml}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>` },
    { name: 'xl/workbook.xml', data: `${xml}<workbook xmlns="${main}" xmlns:r="${rel}"><sheets>${names.map((n, i) => `<sheet name="${x(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>` },
    { name: 'xl/_rels/workbook.xml.rels', data: `${xml}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${rel}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rStyles" Type="${rel}/styles" Target="styles.xml"/></Relationships>` },
    { name: 'xl/styles.xml', data: `${xml}<styleSheet xmlns="${main}"><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><name val="Arial"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="4" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="top"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>` },
    ...sheets.map((s, i) => ({ name: `xl/worksheets/sheet${i + 1}.xml`, data: sheetXml(s) })),
  ]);
}
