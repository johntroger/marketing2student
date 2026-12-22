import { collection, deleteDoc, doc, getDocs, setDoc } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, storage } from './firebase';
import { sanitizeHtml } from '../utils/sanitizeHtml';
import { getCachedBookOverrides, saveCachedBookOverrides, slugifyVi, type MarketingBook } from './booksCatalogCore';

export * from './booksCatalogCore';

const COLLECTION_BOOKS = 'm2s_books';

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
