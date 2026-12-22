import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import articleList from 'virtual:m2s/article-list';
import caseList from 'virtual:m2s/case-list';
import martechList from 'virtual:m2s/martech-list';
import aiToolList from 'virtual:m2s/ai-tool-list';
import agencyList from 'virtual:m2s/agency-list';
import catalogStats from '../../data/catalogStats.json';

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === '__tests__' ? [] : sourceFiles(full);
    return /\.tsx?$/.test(entry.name) ? [full] : [];
  });
}

describe('dữ liệu Blog, Case Study, công cụ và agency đã tách', () => {
  it('danh sách đủ mục và không kèm nội dung đầy đủ', () => {
    expect(articleList).toHaveLength(catalogStats.publishedArticles);
    expect(caseList).toHaveLength(catalogStats.caseStudies);
    expect(martechList).toHaveLength(catalogStats.marketingTools);
    expect(aiToolList).toHaveLength(catalogStats.aiTools);
    expect(agencyList).toHaveLength(catalogStats.agencies);
    expect([...martechList, ...aiToolList].some((t) => 'useCases' in t)).toBe(false);
    expect(agencyList.some((a) => 'description' in a)).toBe(false);
    expect(articleList.some((a) => 'content' in a)).toBe(false);
    expect(caseList.some((c) => 'contextHtml' in c)).toBe(false);
  });

  it('trang web không import cả kho', () => {
    const offenders = sourceFiles('src')
      .filter((f) => !f.replace(/\\/g, '/').startsWith('src/data/'))
      .filter((f) => /data\/(articles|caseStudies|tools|aiTools|agencies)['"]/.test(fs.readFileSync(f, 'utf8')));
    expect(offenders).toEqual([]);
  });
});
