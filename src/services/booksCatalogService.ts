import React from 'react';
import { collection, deleteDoc, doc, getDocs, setDoc } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import rawCatalog from '../data/booksCatalog.json';
import { db, storage } from './firebase';
import { sanitizeHtml } from '../utils/sanitizeHtml';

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
const COLLECTION_BOOKS = 'm2s_books';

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

function saveCachedBookOverrides(map: Record<string, Partial<MarketingBook> & { slug: string }>): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(KEY_BOOKS_OVERRIDES, JSON.stringify(map));
    window.dispatchEvent(new CustomEvent(BOOKS_CATALOG_UPDATED_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export async function syncBooksOverridesFromFirestore(): Promise<void> {
  try {
    const snap = await getDocs(collection(db, COLLECTION_BOOKS));
    const nextMap: Record<string, Partial<MarketingBook> & { slug: string }> = {};
    snap.forEach((d) => {
      const data = d.data() as Partial<MarketingBook>;
      const slug = (data.slug || d.id || '').trim();
      if (slug) {
        nextMap[slug] = { ...data, slug, inFirestore: true };
      }
    });
    saveCachedBookOverrides(nextMap);
  } catch {
    // Offline fallback keeps cached overrides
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

export async function fetchBookDescriptionHtml(
  book: MarketingBook,
  lang: 'vi' | 'en' | 'zh' = 'vi',
): Promise<string> {
  if (lang === 'vi' && book.description_html && book.description_html.trim().length > 0) {
    return sanitizeBookHtml(book.description_html);
  }
  try {
    const res = await fetch(`/books-content/${encodeURIComponent(book.slug)}.json`);
    if (res.ok) {
      const json = (await res.json()) as {
        description_html?: string;
        description_html_en?: string;
        description_html_zh?: string;
      };
      const localized =
        lang === 'zh'
          ? json?.description_html_zh || json?.description_html_en || json?.description_html
          : lang === 'en'
            ? json?.description_html_en || json?.description_html
            : json?.description_html;
      if (localized) {
        return sanitizeBookHtml(localized);
      }
    }
  } catch {
    // Ignore network / missing file errors
  }
  if (book.description_html && book.description_html.trim().length > 0) {
    return sanitizeBookHtml(book.description_html);
  }
  return `<p>${book.short_description}</p>`;
}

export function sanitizeBookHtml(html: string): string {
  return sanitizeHtml(html);
}

async function compressImageFileToDataUri(file: File, maxHeight = 840, quality = 0.84): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không đọc được tệp ảnh từ thiết bị.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Định dạng ảnh không hợp lệ.'));
      img.onload = () => {
        const scale = img.height > maxHeight ? maxHeight / img.height : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result || ''));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const webp = canvas.toDataURL('image/webp', quality);
        resolve(webp.startsWith('data:image/webp') ? webp : canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadBookCoverAsset(slug: string, file: File): Promise<string> {
  if (file.size > 6 * 1024 * 1024) {
    throw new Error('Ảnh bìa phải nhỏ hơn 6MB.');
  }
  const cleanSlug = slugifyVi(slug || 'marketing-book') || 'marketing-book';

  // Try Firebase Storage first, fallback to compressed WebP Data URI stored in Firestore
  try {
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    const storagePath = `m2s/book-covers/${cleanSlug}-${Date.now()}.${ext}`;
    const storageRef = ref(storage, storagePath);
    const uploadPromise = uploadBytes(storageRef, file, { contentType: file.type || 'image/jpeg' });
    const timeoutPromise = new Promise<never>((_, rej) =>
      setTimeout(() => rej(new Error('Storage upload timeout')), 8000),
    );
    await Promise.race([uploadPromise, timeoutPromise]);
    const downloadUrl = await getDownloadURL(storageRef);
    if (downloadUrl) return downloadUrl;
  } catch {
    // Fallback cleanly to optimized WebP Data URI (<150KB) for Firestore compatibility
  }

  return compressImageFileToDataUri(file);
}

export async function upsertMarketingBookInFirestore(params: {
  slug: string;
  title: string;
  author: string;
  publisher?: string;
  year?: string;
  isbn?: string;
  category_slug: string;
  category_name: string;
  points_cost: number;
  cover_image: string;
  clear_cover?: boolean;
  external_url: string;
  short_description: string;
  description_html: string;
  status: 'published' | 'draft';
}): Promise<void> {
  const cleanSlug = slugifyVi(params.slug || params.title);
  if (!cleanSlug || !params.title.trim()) {
    throw new Error('Vui lòng nhập đầy đủ Tiêu đề sách và Đường dẫn (Slug).');
  }

  const nowIso = new Date().toISOString();
  const cost = Math.max(0, Math.min(500, Number(params.points_cost) || 0));
  const payload = {
    slug: cleanSlug,
    title: params.title.trim(),
    author: params.author.trim() || 'Nhiều tác giả',
    publisher: (params.publisher || '').trim(),
    year: (params.year || '').trim(),
    isbn: (params.isbn || '').trim(),
    category_slug: params.category_slug.trim() || 'marketing-can-ban-chien-luoc',
    category_name: params.category_name.trim() || 'Marketing Căn bản & Chiến lược',
    unlock_type: cost > 0 ? ('points' as const) : ('free' as const),
    points_cost: cost,
    cover_image: params.clear_cover ? '' : params.cover_image.trim(),
    external_url: params.external_url.trim(),
    short_description: params.short_description.trim(),
    description_html: params.description_html,
    status: params.status,
    updated_at: nowIso,
  };

  try {
    await setDoc(doc(db, COLLECTION_BOOKS, cleanSlug), payload, { merge: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      throw new Error(
        'Firestore chưa cấp quyền ghi cho collection "m2s_books" (Missing or insufficient permissions). Hãy cập nhật Firestore Rules trong Firebase Console (project vibelab-store).',
      );
    }
    throw err;
  }

  const current = getCachedBookOverrides();
  current[cleanSlug] = { ...payload, inFirestore: true };
  saveCachedBookOverrides(current);
}

export async function resetBookOverrideInFirestore(slug: string): Promise<void> {
  const cleanSlug = slug.trim();
  if (!cleanSlug) return;
  await deleteDoc(doc(db, COLLECTION_BOOKS, cleanSlug));
  const current = getCachedBookOverrides();
  delete current[cleanSlug];
  saveCachedBookOverrides(current);
}
