import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import articleList from 'virtual:m2s/article-list';
import caseList from 'virtual:m2s/case-list';
import catalogStats from '../../data/catalogStats.json';

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === '__tests__' ? [] : sourceFiles(full);
    return /\.tsx?$/.test(entry.name) ? [full] : [];
  });
}

describe('dữ liệu Case Study và Blog đã tách', () => {
  it('danh sách đủ mục và không kèm nội dung đầy đủ', () => {
    expect(articleList).toHaveLength(catalogStats.publishedArticles);
    expect(caseList).toHaveLength(catalogStats.caseStudies);
    expect(articleList.some((a) => 'content' in a)).toBe(false);
    expect(caseList.some((c) => 'contextHtml' in c)).toBe(false);
  });

  it('trang web không import cả kho', () => {
    const offenders = sourceFiles('src')
      .filter((f) => !f.replace(/\\/g, '/').startsWith('src/data/'))
      .filter((f) => /data\/(articles|caseStudies)['"]/.test(fs.readFileSync(f, 'utf8')));
    expect(offenders).toEqual([]);
  });
});
