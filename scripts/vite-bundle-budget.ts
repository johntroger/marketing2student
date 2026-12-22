import path from 'node:path';
import { gzipSync } from 'node:zlib';
import type { Plugin } from 'vite';
import { ENTRY_BUDGET_KB, PAGE_BUDGET_KB, PAGE_BUDGET_OVERRIDES_KB } from './bundle-budget.config';

type Chunk = { fileName: string; code: string; imports: string[]; isEntry: boolean; facadeModuleId: string | null };

/** Dung lượng JS (gzip, KB) phải tải ngay: phần khung và từng trang, gồm mọi tệp chúng cần. */
export function measureBundle(chunks: Chunk[]) {
  const byFile = new Map(chunks.map((c) => [c.fileName, c]));
  const sizes = new Map(chunks.map((c) => [c.fileName, gzipSync(c.code).length]));
  const collect = (file: string, seen: Set<string>) => {
    const chunk = byFile.get(file);
    if (!chunk || seen.has(file)) return seen;
    seen.add(file);
    chunk.imports.forEach((f) => collect(f, seen));
    return seen;
  };
  const kb = (files: Iterable<string>) =>
    Math.round([...files].reduce((sum, f) => sum + (sizes.get(f) || 0), 0) / 1024);

  const entryFiles = new Set<string>();
  chunks.filter((c) => c.isEntry).forEach((c) => collect(c.fileName, entryFiles));

  const pages: { name: string; kb: number; largest: string[] }[] = [];
  for (const chunk of chunks) {
    const id = chunk.facadeModuleId?.replace(/\\/g, '/');
    if (!id || !/\/src\/pages\/[^?]+\.tsx$/.test(id)) continue;
    const files = collect(chunk.fileName, new Set(entryFiles));
    pages.push({
      name: path.posix.basename(id, '.tsx'),
      kb: kb(files),
      largest: [...files]
        .filter((f) => !entryFiles.has(f))
        .sort((a, b) => (sizes.get(b) || 0) - (sizes.get(a) || 0))
        .slice(0, 3)
        .map((f) => `${f} ${kb([f])} KB`),
    });
  }
  return { entryKb: kb(entryFiles), pages: pages.sort((a, b) => b.kb - a.kb) };
}

export function findOverBudget({ entryKb, pages }: ReturnType<typeof measureBundle>): string[] {
  const errors: string[] = [];
  if (entryKb > ENTRY_BUDGET_KB) {
    errors.push(`Phần khung tải trên mọi trang: ${entryKb} KB, ngưỡng ${ENTRY_BUDGET_KB} KB.`);
  }
  for (const page of pages) {
    const limit = PAGE_BUDGET_OVERRIDES_KB[page.name] ?? PAGE_BUDGET_KB;
    if (page.kb > limit) {
      errors.push(`${page.name}: ${page.kb} KB, ngưỡng ${limit} KB. Tệp lớn nhất: ${page.largest.join(', ')}.`);
    }
  }
  return errors;
}

/** Build báo lỗi khi một trang phải tải quá nhiều JS, thường do lỡ import nguyên một kho dữ liệu. */
export function bundleBudget(): Plugin {
  return {
    name: 'm2s-bundle-budget',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const chunks = Object.values(bundle).filter((item) => item.type === 'chunk');
      const result = measureBundle(chunks);
      const top = result.pages.slice(0, 3).map((p) => `${p.name} ${p.kb}`).join(', ');
      this.info(`JS gzip: khung ${result.entryKb} KB; trang nặng nhất: ${top} KB.`);
      const errors = findOverBudget(result);
      if (errors.length > 0) {
        this.error(
          `Vượt ngưỡng dung lượng JS (gzip):\n- ${errors.join('\n- ')}\n` +
            'Kiểm tra xem trang có import nguyên kho dữ liệu không (xem mục tách dữ liệu trong AGENTS.md). ' +
            'Nếu việc tăng là hợp lý, nâng ngưỡng trong scripts/bundle-budget.config.ts và ghi lý do vào commit.',
        );
      }
    },
  };
}
