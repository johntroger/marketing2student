import type React from 'react';
import rawCatalog from '../data/booksCatalog.json';

// Phần đọc danh mục sách, không phụ thuộc Firebase, dùng cho trang chủ và ô tìm kiếm.
export type BookCategorySlug =
  | 'marketing-can-ban-chien-luoc'
  | 'digital-performance'
  | 'content-social-thuong-hieu'
  | 'hanh-vi-nghien-cuu'
  | 'martech-data-ai'
  | 'ecommerce-ban-le';

export interface BookCategoryInfo {
  slug: string;
  name: string;
  shortName: string;
  description: string;
}

export interface MarketingBook {
  id: number;
  slug: string;
  title: string;
  author: string;
  publisher?: string;
  year?: string;
  pages?: string;
  isbn?: string;
  ddc?: string;
  call_numbers?: string[];
  category_slug: string;
  category_name: string;
  unlock_type: 'free' | 'points';
  points_cost: number;
  cover_image: string | null;
  external_url: string | null;
  is_open_access?: boolean;
  short_description: string;
  description_html?: string;
  status?: 'published' | 'draft';
  inFirestore?: boolean;
  updated_at?: string;
}

interface RawBooksCatalog {
  generated_at: string;
  stats: {
    total_books: number;
    open_access_books: number;
    categories: number;
  };
  categories: BookCategoryInfo[];
  books: MarketingBook[];
}

const typedCatalog = rawCatalog as unknown as RawBooksCatalog;

export const BOOKS_CATALOG_UPDATED_EVENT = 'm2s:books-catalog-updated';
const KEY_BOOKS_OVERRIDES = 'm2s_books_overrides_v1';

export function slugifyVi(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 110);
}

export function getBookCategories(): BookCategoryInfo[] {
  return typedCatalog.categories || [];
}

export function getStaticMarketingBooks(): MarketingBook[] {
  return typedCatalog.books || [];
}

export function getCachedBookOverrides(): Record<string, Partial<MarketingBook> & { slug: string }> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(KEY_BOOKS_OVERRIDES);
    return raw ? (JSON.parse(raw) as Record<string, Partial<MarketingBook> & { slug: string }>) : {};
  } catch {
    return {};
  }
}

export function saveCachedBookOverrides(map: Record<string, Partial<MarketingBook> & { slug: string }>): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(KEY_BOOKS_OVERRIDES, JSON.stringify(map));
    window.dispatchEvent(new CustomEvent(BOOKS_CATALOG_UPDATED_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export function getMarketingBooks(options?: { includeDrafts?: boolean }): MarketingBook[] {
  const includeDrafts = Boolean(options?.includeDrafts);
  const staticBooks = getStaticMarketingBooks();
  const overrides = getCachedBookOverrides();

  const mergedStatic = staticBooks.map((base) => {
    const ov = overrides[base.slug];
    if (!ov) {
      return { ...base, status: base.status || ('published' as const), inFirestore: false };
    }
    const cost = typeof ov.points_cost === 'number' ? ov.points_cost : base.points_cost;
    const clearCover = ov.cover_image === '';
    return {
      ...base,
      title: ov.title || base.title,
      author: ov.author || base.author,
      publisher: ov.publisher ?? base.publisher,
      year: ov.year ?? base.year,
      pages: ov.pages ?? base.pages,
      isbn: ov.isbn ?? base.isbn,
      category_slug: ov.category_slug || base.category_slug,
      category_name: ov.category_name || base.category_name,
      unlock_type: cost > 0 ? ('points' as const) : ('free' as const),
      points_cost: cost,
      cover_image: clearCover ? null : ov.cover_image || base.cover_image,
      external_url: ov.external_url !== undefined ? ov.external_url || null : base.external_url,
      is_open_access: ov.is_open_access ?? base.is_open_access,
      short_description: ov.short_description || base.short_description,
      description_html: ov.description_html ?? base.description_html,
      status: ov.status || ('published' as const),
      inFirestore: true,
      updated_at: ov.updated_at,
    };
  });

  const staticSlugs = new Set(staticBooks.map((b) => b.slug));
  const customExtras: MarketingBook[] = Object.values(overrides)
    .filter((ov) => ov.slug && !staticSlugs.has(ov.slug) && ov.title)
    .map((ov, idx) => {
      const cost = typeof ov.points_cost === 'number' ? ov.points_cost : 10;
      return {
        id: ov.id || 9000 + idx,
        slug: ov.slug,
        title: ov.title || ov.slug,
        author: ov.author || 'Nhiều tác giả',
        publisher: ov.publisher || '',
        year: ov.year || '',
        pages: ov.pages || '',
        isbn: ov.isbn || '',
        category_slug: ov.category_slug || 'marketing-can-ban-chien-luoc',
        category_name: ov.category_name || 'Marketing Căn bản & Chiến lược',
        unlock_type: cost > 0 ? 'points' : 'free',
        points_cost: cost,
        cover_image: ov.cover_image || null,
        external_url: ov.external_url || null,
        is_open_access: Boolean(ov.is_open_access),
        short_description: ov.short_description || '',
        description_html: ov.description_html || '',
        status: ov.status || 'published',
        inFirestore: true,
        updated_at: ov.updated_at,
      };
    });

  const all = [...customExtras, ...mergedStatic];
  return includeDrafts ? all : all.filter((b) => b.status !== 'draft');
}

export function getMarketingBookBySlug(slug: string): MarketingBook | undefined {
  const clean = slug.trim().toLowerCase();
  return getMarketingBooks({ includeDrafts: false }).find((b) => b.slug.toLowerCase() === clean);
}

export function resolveBookCover(coverImage?: string | null): {
  src: string;
  isFallbackLogo: boolean;
} {
  const clean = (coverImage || '').trim();
  if (!clean) {
    return { src: '/logo-vneconomics.png', isFallbackLogo: true };
  }
  return { src: clean, isFallbackLogo: false };
}

export function handleBookCoverError(e: React.SyntheticEvent<HTMLImageElement>): void {
  const img = e.currentTarget;
  if (!img.src.endsWith('/logo-vneconomics.png')) {
    img.src = '/logo-vneconomics.png';
    img.classList.add('p-5', 'object-contain');
  }
}
