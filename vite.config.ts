import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { contentSplit } from './scripts/vite-content-split';
import { bundleBudget } from './scripts/vite-bundle-budget';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), contentSplit(), bundleBudget()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    open: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, '/');
          if (norm.includes('node_modules')) {
            if (norm.includes('react-router') || norm.includes('react-dom') || norm.includes('/react/')) {
              return 'vendor-react';
            }
            if (norm.includes('lucide-react')) {
              return 'vendor-icons';
            }
            if (norm.includes('firebase')) {
              return 'vendor-firebase';
            }
            if (norm.includes('viem')) {
              return 'vendor-viem';
            }
          }
          if (norm.includes('virtual:m2s/article-list')) return 'data-article-list';
          if (norm.includes('virtual:m2s/case-list')) return 'data-case-list';
          if (norm.includes('virtual:m2s/martech-list')) return 'data-martech-list';
          if (norm.includes('virtual:m2s/ai-tool-list')) return 'data-ai-tool-list';
          if (norm.includes('virtual:m2s/agency-list')) return 'data-agency-list';
          if (norm.includes('src/data/')) {
            if (norm.endsWith('/catalogStats.json')) return 'data-stats';
            if (norm.endsWith('/homeHighlights.json')) return 'data-home';
            if (norm.endsWith('/toolFacets.ts')) return 'data-tool-facets';
            // Chỉ trang danh sách tương ứng dùng: để đi cùng trang đó.
            if (/\/(toolCategories|aiToolCategories|aiToolFacets)\.ts$|\/agencies\/categories\.ts$/.test(norm)) return undefined;
            if (norm.includes('catalog.en.json')) return 'data-i18n-en';
            if (norm.includes('booksCatalog.zh.json')) return 'data-books-zh';
            if (norm.includes('booksCatalog.json')) return 'data-books';
            if (norm.endsWith('/caseStudyMeta.ts')) return 'data-case-meta';
            if (norm.includes('/case-studies/') || norm.endsWith('/caseStudies.ts')) return 'data-case-studies';
            if (norm.includes('/blog/') || norm.endsWith('/articles.ts')) return 'data-blog';
            return 'data-core';
          }
        },
      },
    },
  },
});
