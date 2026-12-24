import type { Block, ReportTable, SimReportDoc } from './types';
import { cellText, esc, findingPrefix, shadeHex } from './html';
import { simL } from '../simText';
import { zip, type ZipEntry } from './zip';

/** Ký tự điều khiển làm hỏng XML của Word, có thể lọt vào từ ô người dùng tự nhập. */
// eslint-disable-next-line no-control-regex
const x = (s: string) => esc(s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, ''));

const run = (s: string, o: { b?: boolean; color?: string; size?: number } = {}) =>
  `<w:r><w:rPr>${o.b ? '<w:b/>' : ''}${o.color ? `<w:color w:val="${o.color}"/>` : ''}${o.size ? `<w:sz w:val="${o.size}"/><w:szCs w:val="${o.size}"/>` : ''}</w:rPr><w:t xml:space="preserve">${x(s)}</w:t></w:r>`;
const para = (inner: string, props = '') => `<w:p>${props ? `<w:pPr>${props}</w:pPr>` : ''}${inner}</w:p>`;
const style = (id: string) => `<w:pStyle w:val="${id}"/>`;

const BODY_W = 9638; // A4 trừ lề 2 cm mỗi bên, đơn vị twip
const borders = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map((s) => `<w:${s} w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>`).join('');

function tableXml(t: ReportTable): string {
  // Chia độ rộng cột theo độ dài nội dung, có chặn trên dưới để cột số không bị bóp.
  const len = t.cols.map((c, j) => Math.min(38, Math.max(8, c.label.length * 0.7, ...t.rows.map((r) => cellText(r[j] ?? '').length))));
  const sum = len.reduce((a, b) => a + b, 0);
  const widths = len.map((l) => Math.floor((l / sum) * BODY_W));
  const size = t.cols.length > 7 ? 14 : 17;
  const cell = (s: string, j: number, o: { b?: boolean; fill?: string | null }) =>
    `<w:tc><w:tcPr><w:tcW w:w="${widths[j]}" w:type="dxa"/>${o.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${o.fill}"/>` : ''}</w:tcPr>${para(run(t.cols[j].num && !o.b ? s.replace(/ /g, '\u00a0') : s, { b: o.b, size }), `<w:spacing w:before="30" w:after="30"/>${t.cols[j].num ? '<w:jc w:val="right"/>' : ''}`)}</w:tc>`;
  return `${para(run(t.title), style('Heading2'))}<w:tbl><w:tblPr><w:tblW w:w="${BODY_W}" w:type="dxa"/><w:tblBorders>${borders}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="70" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${widths.map((w) => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid><w:tr><w:trPr><w:cantSplit/><w:tblHeader/></w:trPr>${t.cols.map((c, j) => cell(c.label, j, { b: true, fill: 'F1F5F9' })).join('')}</w:tr>${t.rows
    .map((r, i) => `<w:tr><w:trPr><w:cantSplit/></w:trPr>${t.cols.map((_, j) => cell(cellText(r[j] ?? ''), j, { fill: shadeHex(t.shade?.[i]?.[j]) })).join('')}</w:tr>`)
    .join('')}</w:tbl>${t.note ? para(run(t.note, { color: '64748B', size: 17 })) : para('')}`;
}

function drawing(id: number, w: number, h: number, alt: string): string {
  const cx = 6120000; // 17 cm
  const cy = Math.round((cx * h) / w);
  return para(
    `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${id}" name="Chart ${id}" descr="${x(alt)}"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${id}" name="chart${id}.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rImg${id}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`,
  );
}

const STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial" w:eastAsia="Microsoft YaHei"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="100" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>${[
  ['Title', 'Title', 36, '0F172A', '<w:spacing w:after="60"/>'],
  ['Heading1', 'heading 1', 28, '0369A1', '<w:keepNext/><w:spacing w:before="320" w:after="100"/><w:outlineLvl w:val="0"/>'],
  ['Heading2', 'heading 2', 22, '0F172A', '<w:keepNext/><w:spacing w:before="200" w:after="80"/><w:outlineLvl w:val="1"/>'],
]
  .map(([id, name, sz, color, p]) => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr>${p}</w:pPr><w:rPr><w:b/><w:color w:val="${color}"/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr></w:style>`)
  .join('')}</w:styles>`;

/** abstractNum 0 = gạch đầu dòng, 1 = đánh số; mỗi danh sách đánh số một num riêng để đếm lại từ 1. */
const numbering = (count: number) =>
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:numbering xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">${[
    ['bullet', '•'],
    ['decimal', '%1.'],
  ]
    .map(([fmt, txt], i) => `<w:abstractNum w:abstractNumId="${i}"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="${fmt}"/><w:lvlText w:val="${txt}"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="425" w:hanging="283"/></w:pPr></w:lvl></w:abstractNum>`)
    .join('')}<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>${Array.from({ length: count }, (_, i) => `<w:num w:numId="${i + 2}"><w:abstractNumId w:val="1"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="1"/></w:lvlOverride></w:num>`).join('')}</w:numbering>`;

export async function buildDocx(doc: SimReportDoc, toPng: (svg: string, w: number, h: number) => Promise<Uint8Array>): Promise<Uint8Array<ArrayBuffer>> {
  const images: ZipEntry[] = [];
  let ordered = 0;
  const toXml = async (b: Block): Promise<string> => {
    switch (b.t) {
      case 'h':
        return para(run(b.text), style('Heading1'));
      case 'p':
        return para(run(b.text, b.muted ? { color: '64748B', size: 19 } : {}));
      case 'list': {
        const num = b.ordered ? (ordered += 1) + 1 : 1;
        return b.items.map((i) => para(run(i), `<w:numPr><w:ilvl w:val="0"/><w:numId w:val="${num}"/></w:numPr>`)).join('');
      }
      case 'kpis':
        return tableXml({
          title: simL('Chỉ số chính', 'Key figures', '关键指标'),
          cols: [{ label: simL('Chỉ số', 'Metric', '指标') }, { label: simL('Giá trị', 'Value', '数值'), num: true }, { label: simL('Ghi chú', 'Note', '备注') }],
          rows: b.items.map((k) => [k.label, k.value, k.note ?? '']),
        });
      case 'table':
        return tableXml(b.table);
      case 'chart': {
        const id = images.length + 1;
        images.push({ name: `word/media/chart${id}.png`, data: await toPng(b.svg, b.w, b.h) });
        return para(run(b.title), style('Heading2')) + drawing(id, b.w, b.h, b.alt);
      }
      case 'finding': {
        const f = b.finding;
        const color = f.tone === 'good' ? '047857' : f.tone === 'bad' ? 'BE123C' : 'B45309';
        return [
          para(run(findingPrefix(f.tone) + f.title, { b: true, color }), '<w:keepNext/><w:spacing w:before="140" w:after="40"/>'),
          para(run(f.evidence)),
          f.action ? para(run(`${simL('Nên làm', 'Do this', '建议')}: `, { b: true }) + run(f.action)) : '',
          f.theory ? para(run(`${simL('Khung lý thuyết', 'Framework', '理论框架')}: ${f.theory}`, { color: '64748B', size: 19 })) : '',
        ].join('');
      }
    }
  };
  let body = para(run(doc.title), style('Title')) + para(run(doc.subtitle, { color: '475569' }));
  body += doc.meta.map(([k, v]) => para(run(`${k}: `, { color: '64748B' }) + run(v, { b: true }), '<w:spacing w:after="20"/>')).join('');
  for (const b of doc.blocks) body += await toXml(b);

  const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  return zip([
    {
      name: '[Content_Types].xml',
      data: `${xml}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/></Types>`,
    },
    { name: '_rels/.rels', data: `${xml}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="word/document.xml"/></Relationships>` },
    {
      name: 'word/document.xml',
      data: `${xml}<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="${rel}" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`,
    },
    {
      name: 'word/_rels/document.xml.rels',
      data: `${xml}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rStyles" Type="${rel}/styles" Target="styles.xml"/><Relationship Id="rNum" Type="${rel}/numbering" Target="numbering.xml"/>${images.map((_, i) => `<Relationship Id="rImg${i + 1}" Type="${rel}/image" Target="media/chart${i + 1}.png"/>`).join('')}</Relationships>`,
    },
    { name: 'word/styles.xml', data: STYLES },
    { name: 'word/numbering.xml', data: numbering(ordered) },
    ...images,
  ]);
}
