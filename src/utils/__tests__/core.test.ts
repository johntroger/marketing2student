import { describe, expect, it } from 'vitest';
import catalogStats from '../../data/catalogStats.json';
import { en } from '../../i18n/locales/en';
import { zh } from '../../i18n/locales/zh';
import { sanitizeHtml } from '../sanitizeHtml';
import { searchArticles } from '../search';
import type { Article } from '../../types';

const VI_DIACRITIC_RE = /[ăâđêôơưĂÂĐÊÔƠƯáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/;
const CJK_RE = /[\u4e00-\u9fff]/;

function collectStrings(obj: unknown, prefix = ''): Array<[string, string]> {
  const out: Array<[string, string]> = [];
  if (typeof obj === 'string') {
    out.push([prefix, obj]);
  } else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      out.push(...collectStrings(v, prefix ? `${prefix}.${k}` : k));
    }
  }
  return out;
}

describe('trilingual i18n integrity', () => {
  it('en locale contains no Vietnamese diacritics or CJK leaks', () => {
    const leaks = collectStrings(en).filter(([, val]) => VI_DIACRITIC_RE.test(val) || CJK_RE.test(val));
    expect(leaks).toEqual([]);
  });

  it('zh locale contains no Vietnamese diacritics leaks', () => {
    const leaks = collectStrings(zh).filter(([, val]) => VI_DIACRITIC_RE.test(val));
    expect(leaks).toEqual([]);
  });
});

describe('catalogStats.json', () => {
  it('contains positive numeric counts for all major content hubs', () => {
    expect(catalogStats.publishedArticles).toBeGreaterThan(0);
    expect(catalogStats.categories).toBeGreaterThan(0);
    expect(catalogStats.marketingTools).toBeGreaterThan(0);
    expect(catalogStats.aiTools).toBeGreaterThan(0);
    expect(catalogStats.caseStudies).toBeGreaterThan(0);
    expect(catalogStats.agencies).toBeGreaterThan(0);
    expect(catalogStats.books).toBeGreaterThan(0);
  });
});

describe('sanitizeHtml', () => {
  it('returns empty string for empty input', () => {
    expect(sanitizeHtml('')).toBe('');
  });

  it('returns a string in non-DOM environments without throwing', () => {
    const sample = '<p class="lead">Marketing <strong>2</strong> Student</p>';
    expect(sanitizeHtml(sample)).toContain('Marketing');
  });
});

describe('searchArticles', () => {
  const sampleArticles: Article[] = [
    {
      id: 1,
      wpId: 1,
      slug: 'digital-marketing-basics',
      title: 'Cẩm nang Digital Marketing cho sinh viên',
      excerpt: 'Tổng quan về SEO, Ads và phân tích GA4.',
      category: 'Digital Marketing',
      categorySlug: 'digital-marketing',
      topic: 'SEO & Ads',
      tags: ['ga4', 'seo'],
      featuredImage: '',
      publishedAt: '2026-01-01',
      modifiedAt: '2026-01-01',
      readTime: '5 phút đọc',
      author: 'Tung Tran',
      authorRole: 'Lecturer',
      hasPracticalExercise: true,
      hasAcademicCitation: true,
      content: '<p>Nội dung bài viết</p>',
    },
    {
      id: 2,
      wpId: 2,
      slug: 'brand-positioning-guide',
      title: 'Chiến lược định vị thương hiệu',
      excerpt: 'Mô hình STP và 4P thực chiến.',
      category: 'Branding',
      categorySlug: 'branding',
      topic: 'Brand Strategy',
      tags: ['stp', '4p'],
      featuredImage: '',
      publishedAt: '2026-01-02',
      modifiedAt: '2026-01-02',
      readTime: '6 phút đọc',
      author: 'Tung Tran',
      authorRole: 'Lecturer',
      hasPracticalExercise: false,
      hasAcademicCitation: true,
      content: '<p>Nội dung bài viết</p>',
    },
  ];

  it('matches Vietnamese and English keywords case-insensitively', () => {
    const found = searchArticles(sampleArticles, 'ga4', 5);
    expect(found).toHaveLength(1);
    expect(found[0].slug).toBe('digital-marketing-basics');
  });

  it('returns empty array for unmatched query', () => {
    expect(searchArticles(sampleArticles, 'nonexistent-xyz-999', 5)).toHaveLength(0);
  });
});
