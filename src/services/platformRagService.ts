import articles from 'virtual:m2s/article-list';
import toolDetails from 'virtual:m2s/tool-rag';
import caseStudies from 'virtual:m2s/case-list';
import { martechToolList } from './martechToolList';
import { aiToolList } from './aiToolList';
import { getStaticMarketingBooks } from './booksCatalogCore';
import { getPublishedArticles } from '../utils/blog';
import { normalizeVietnamese } from '../utils/search';

export interface RagContextItem {
  kind: 'Bài viết' | 'Công cụ AI' | 'Công cụ MarTech' | 'Case Study' | 'Sách Marketing';
  title: string;
  url: string;
  snippet: string;
  score: number;
}

// Từ phổ biến (đã bỏ dấu) không mang nghĩa tìm kiếm, tránh kéo theo kết quả lạc đề.
const STOPWORDS = new Set(
  (
    'va voi cho cua la thi ma nhu nao nhung cac mot hay hoac de duoc khong co toi minh ban em anh chi ' +
    'nen dung lam gi sao the nay kia do khi neu vi tai tu trong ngoai len xuong ra vao rat qua da dang se ' +
    'can muon biet hoi giup ve theo nhieu it moi tung cung con chua bao gio the nao o nhat hon ' +
    'what which how why who the a an and or for to of in on with is are do does i my me you your should can about'
  ).split(' '),
);

const padded = (s: string) => ` ${s.replace(/[^\p{L}\p{N}]+/gu, ' ')} `;

interface IndexedItem {
  item: Omit<RagContextItem, 'score'>;
  title: string;
  hay: string;
}

let corpusCache: IndexedItem[] | null = null;

/** Gom bài viết, công cụ, case study và sách thành một chỉ mục (tạo một lần). */
function getCorpus(): IndexedItem[] {
  if (corpusCache) return corpusCache;
  const rows: IndexedItem[] = [];
  const add = (item: Omit<RagContextItem, 'score'>, titleRaw: string, hayRaw: string) =>
    rows.push({ item, title: padded(normalizeVietnamese(titleRaw)), hay: padded(normalizeVietnamese(hayRaw)) });

  for (const art of getPublishedArticles(articles)) {
    add(
      { kind: 'Bài viết', title: art.title, url: `/${art.slug}`, snippet: art.excerpt },
      art.title,
      `${art.title} ${art.excerpt} ${art.category} ${art.topic} ${art.tags.join(' ')}`,
    );
  }
  // `tool-rag` được tạo theo đúng thứ tự: công cụ Martech trước, công cụ AI sau.
  [...martechToolList, ...aiToolList].forEach((tool, i) => {
    const { studentTip, whatIsIt } = toolDetails[i];
    add(
      {
        kind: tool.isAiTool ? 'Công cụ AI' : 'Công cụ MarTech',
        title: `${tool.name} (${tool.pricing})`,
        url: tool.isAiTool ? `/ai-tools/${tool.slug}` : `/cong-cu/${tool.slug}`,
        snippet: `${tool.tagline}. ${studentTip}`,
      },
      tool.name,
      `${tool.name} ${tool.tagline} ${tool.excerpt} ${tool.category} ${tool.tags.join(' ')} ${whatIsIt || ''}`,
    );
  });
  for (const cs of caseStudies) {
    add(
      { kind: 'Case Study', title: `${cs.brand} — ${cs.title}`, url: `/case-study/${cs.slug}`, snippet: cs.executiveSummary },
      `${cs.brand} ${cs.title}`,
      `${cs.brand} ${cs.title} ${cs.industry} ${cs.executiveSummary} ${cs.frameworksUsed.join(' ')}`,
    );
  }
  for (const book of getStaticMarketingBooks()) {
    add(
      { kind: 'Sách Marketing', title: `${book.title} (${book.author})`, url: `/sach/${book.slug}`, snippet: book.short_description },
      `${book.title} ${book.author}`,
      `${book.title} ${book.author} ${book.category_name} ${book.short_description}`,
    );
  }
  corpusCache = rows;
  return rows;
}

/**
 * Tìm các mục liên quan nhất trong kho Marketing2Student cho câu hỏi.
 * Bỏ từ dừng, ưu tiên cụm 2 âm tiết và cho từ hiếm trọng số cao hơn (IDF),
 * để các từ quá phổ biến như "công cụ", "chiến dịch" không lấn át từ khóa chính.
 */
export function searchPlatformContext(query: string, limit = 8): RagContextItem[] {
  const words = normalizeVietnamese(query)
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);
  const unigrams = Array.from(new Set(words.filter((t) => t.length >= 2 && !STOPWORDS.has(t))));
  if (unigrams.length === 0) return [];
  const bigrams = Array.from(
    new Set(
      words
        .slice(0, -1)
        .map((w, i) => [w, words[i + 1]])
        .filter(([a, b]) => !STOPWORDS.has(a) && !STOPWORDS.has(b))
        .map(([a, b]) => `${a} ${b}`),
    ),
  );

  const corpus = getCorpus();
  const n = corpus.length;
  const terms = [
    ...bigrams.map((t) => ({ t, boost: 1.6 })),
    ...unigrams.map((t) => ({ t, boost: 1 })),
  ]
    .map(({ t, boost }) => {
      const needle = ` ${t} `;
      const df = corpus.reduce((c, row) => (row.hay.includes(needle) ? c + 1 : c), 0);
      return { needle, weight: df === 0 ? 0 : boost * Math.log(1 + n / df) };
    })
    .filter((x) => x.weight > 0);
  if (terms.length === 0) return [];

  const scored: RagContextItem[] = [];
  for (const row of corpus) {
    let score = 0;
    for (const { needle, weight } of terms) {
      if (row.title.includes(needle)) score += weight * 2;
      else if (row.hay.includes(needle)) score += weight;
    }
    if (score > 0) scored.push({ ...row.item, score });
  }
  scored.sort((a, b) => b.score - a.score);
  const top = scored[0]?.score ?? 0;
  return scored.filter((r) => r.score >= top * 0.35).slice(0, limit);
}
