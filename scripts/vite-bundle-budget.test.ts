import { randomBytes } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { findOverBudget, measureBundle } from './vite-bundle-budget';

const code = (kb: number) => randomBytes(kb * 1024).toString('base64'); // nén lại còn đúng khoảng kb KB
const chunk = (fileName: string, kb: number, imports: string[] = [], page?: string, isEntry = false) => ({
  fileName, code: code(kb), imports, isEntry, facadeModuleId: page ? `/repo/src/pages/${page}.tsx` : null,
});

describe('ngưỡng dung lượng', () => {
  const chunks = [
    chunk('entry.js', 40, ['react.js'], undefined, true),
    chunk('react.js', 60, ['entry.js']),
    chunk('data.js', 400),
    chunk('small.js', 10, ['react.js'], 'AboutPage'),
    chunk('big.js', 10, ['react.js', 'data.js'], 'NewPage'),
  ];
  it('cộng cả tệp dùng chung, mỗi tệp một lần', () => {
    const { entryKb, pages } = measureBundle(chunks);
    expect(entryKb).toBeGreaterThan(95);
    expect(entryKb).toBeLessThan(130);
    expect(pages.map((p) => p.name)).toEqual(['NewPage', 'AboutPage']);
    expect(pages[1].kb - entryKb).toBeLessThan(15);
  });
  it('chỉ báo trang vượt ngưỡng và nêu tệp gây ra', () => {
    const errors = findOverBudget(measureBundle(chunks));
    expect(errors).toHaveLength(1);
    expect(errors[0]).toMatch(/^NewPage: .*data\.js/);
  });
});
