import { mkdirSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { setLanguage, type SupportedLanguage } from '../../../../i18n/i18nService';
import { analyze, DEFAULT_INPUT, INDUSTRIES, type AnalysisInput } from '../../../../services/market/analysis/model';
import { parseDraft } from '../../../../services/market/analysis/draft';
import { buildDocx } from '../../../sim/report/docx';
import { reportHtmlFile } from '../../../sim/report/html';
import { buildXlsx } from '../../../sim/report/xlsx';
import { AI_TASKS, aiSystemPrompt, docToMarkdown, markdownToBlocks, withAi } from '../aiReport';
import { buildMarketReport } from '../buildMarketReport';

const VI = /[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;
const HAN = /[\u4e00-\u9fff]/;
const full: AnalysisInput = {
  ...DEFAULT_INPUT,
  product: 'Serum',
  growth: 5,
  keywords: 'zzz',
  competitors: [
    { name: 'Alpha', price: 180_000, share: 30 },
    { name: '', price: 200_000, share: 50 },
  ],
};
const weak: AnalysisInput = { ...full, industry: 'menswear', price: 1000, budgetM: 5000, growth: 90, competitors: [{ name: 'B', price: 9000, share: null }] };
const OUT = globalThis.process?.env.MARKET_REPORT_OUT;

describe('báo cáo phân tích thị trường', () => {
  it.each(['vi', 'en', 'zh'] as SupportedLanguage[])('đủ nội dung, không lẫn ngôn ngữ, không số hỏng: %s', async (lang) => {
    setLanguage(lang);
    const inputs = [full, weak, ...INDUSTRIES.map((x) => ({ ...DEFAULT_INPUT, industry: x.id }))];
    for (const input of inputs) {
      const doc = buildMarketReport(analyze(input, null));
      const html = reportHtmlFile(doc);
      expect(html).not.toMatch(/undefined|NaN|Infinity|\[object/);
      if (lang !== 'vi') expect(docToMarkdown(doc).match(VI)?.input?.split('\n').filter((l) => VI.test(l)) ?? []).toEqual([]);
      if (lang !== 'zh') expect(docToMarkdown(doc)).not.toMatch(HAN);
      doc.blocks.forEach((b) => {
        if (b.t === 'table') b.table.rows.forEach((r) => expect(r).toHaveLength(b.table.cols.length));
      });
    }
    const doc = withAi(buildMarketReport(analyze(full, null)), '## A\n\n| x | y |\n|---|---|\n| 1 | 2 |', 'model-x');
    const xlsx = buildXlsx(doc);
    const docx = await buildDocx(doc, async () => new Uint8Array([1]));
    expect(xlsx.length).toBeGreaterThan(1000);
    expect(docx.length).toBeGreaterThan(1000);
    if (OUT) {
      mkdirSync(OUT, { recursive: true });
      const { Resvg } = await import('@resvg/resvg-js');
      writeFileSync(`${OUT}/${lang}.html`, reportHtmlFile(doc));
      writeFileSync(`${OUT}/${lang}.md`, docToMarkdown(doc));
      writeFileSync(`${OUT}/${lang}.xlsx`, xlsx);
      writeFileSync(`${OUT}/${lang}.docx`, await buildDocx(doc, async (svg, w) => new Uint8Array(new Resvg(svg, { fitTo: { mode: 'width', value: w * 2 } }).render().asPng())));
    }
    expect(aiSystemPrompt().length).toBeGreaterThan(100);
    expect(AI_TASKS.every((t) => t.task[lang])).toBe(true);
  }, 30_000);

  it('đổi Markdown của AI thành khối báo cáo và chặn mã HTML', () => {
    const blocks = markdownToBlocks('# T **x**\n\n- a\n- b\n\n1. c\n\n| p | q |\n| --- | :-: |\n| 1 | 2 | 3 |\n| 4 |\n\n<img src=x onerror=alert(1)>\n---\nend');
    expect(blocks.map((b) => b.t)).toEqual(['h', 'list', 'list', 'table', 'p', 'p']);
    const table = blocks[3];
    expect(table.t === 'table' && table.table.rows).toEqual([['1', '2 | 3'], ['4', '']]);
    setLanguage('vi');
    expect(reportHtmlFile(withAi(buildMarketReport(analyze(full, null)), '<img src=x onerror=alert(1)>', 'm'))).not.toContain('<img');
  });

  it('bản nháp hỏng không làm sập trang', () => {
    expect(parseDraft(null)).toBe(DEFAULT_INPUT);
    expect(parseDraft('{x')).toBe(DEFAULT_INPUT);
    expect(parseDraft('[]')).toBe(DEFAULT_INPUT);
    const d = parseDraft('{"industry":"hack","ages":["18-24","x"],"competitors":[null,{"price":"a"}],"assumptions":null}');
    expect(d.industry).toBe('beauty');
    expect(d.ages).toEqual(['18-24']);
    expect(d.competitors).toHaveLength(2);
    expect(parseDraft(JSON.stringify(full))).toEqual(full);
  });
});
