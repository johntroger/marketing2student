import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, FileText } from 'lucide-react';
import { ArticleCard } from '../ArticleCard';
import { categories } from '../../data/categories';
import { useTranslation, localizeCategory } from '../../i18n';
import type { ArticleListItem } from '../../types';

const PAGE = 12;

/** Bài mới nhất, lọc nhanh theo chuyên mục ngay trên trang chủ. */
export const HomeLatestArticles: React.FC<{ articles: ArticleListItem[] }> = ({ articles }) => {
  const { lang, isEn, tx } = useTranslation();
  const [activeCat, setActiveCat] = useState<string>('');
  const [limit, setLimit] = useState(PAGE);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const a of articles) map.set(a.categorySlug, (map.get(a.categorySlug) ?? 0) + 1);
    return map;
  }, [articles]);

  const cats = useMemo(
    () =>
      (isEn ? categories.map((c) => localizeCategory(c, lang)) : categories).filter(
        (c) => (counts.get(c.slug) ?? 0) > 0,
      ),
    [isEn, lang, counts],
  );

  const filtered = useMemo(
    () => (activeCat ? articles.filter((a) => a.categorySlug === activeCat) : articles),
    [articles, activeCat],
  );
  const visible = filtered.slice(0, limit);
  const remaining = filtered.length - visible.length;

  const selectCat = (slug: string) => {
    setActiveCat(slug);
    setLimit(PAGE);
  };

  const chip = (active: boolean) =>
    `shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
      active ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-ink-700 border-slate-200 hover:border-brand-400'
    }`;

  return (
    <section aria-labelledby="home-latest" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-sky-50 text-sky-800 border border-sky-200 px-2 py-0.5 rounded">
            <FileText className="w-3 h-3" />
            <span>{tx({ vi: 'Thư viện kiến thức', en: 'Knowledge library', zh: '知识文章库' })}</span>
          </span>
          <h2 id="home-latest" className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight mt-1.5">
            {tx({
              vi: `Bài viết mới nhất (${articles.length} bài)`,
              en: `Latest articles (${articles.length} in total)`,
              zh: `最新文章（共 ${articles.length} 篇）`,
            })}
          </h2>
        </div>
        <Link to="/blog" className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline">
          <span>{tx({ vi: 'Mở thư viện có bộ lọc', en: 'Open the filtered library', zh: '打开筛选文章库' })}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:thin]">
        <button type="button" onClick={() => selectCat('')} className={chip(activeCat === '')} aria-pressed={activeCat === ''}>
          {tx({ vi: 'Tất cả', en: 'All', zh: '全部' })}
        </button>
        {cats.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => selectCat(c.slug)}
            className={chip(activeCat === c.slug)}
            aria-pressed={activeCat === c.slug}
          >
            {c.shortName || c.name} <span className="opacity-70 tabular-nums">({counts.get(c.slug)})</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
        {visible.map((article, i) => (
          <div key={article.id} className={`[&>*]:h-full ${limit === PAGE && i >= 6 ? 'hidden sm:block' : ''}`}>
            <ArticleCard article={article} />
          </div>
        ))}
      </div>

      <div className="text-center pt-2 flex flex-wrap items-center justify-center gap-3">
        {remaining > 0 && (
          <button
            type="button"
            onClick={() => setLimit((prev) => prev + PAGE)}
            className="px-6 py-2.5 bg-white border border-slate-300 text-ink-900 text-xs font-bold rounded-lg hover:border-brand-500 transition-colors uppercase tracking-wider"
          >
            {tx({
              vi: `Xem thêm (${remaining} bài)`,
              en: `Load more (${remaining} left)`,
              zh: `加载更多（剩余 ${remaining} 篇）`,
            })}
          </button>
        )}
        {activeCat && (
          <Link
            to={`/category/${activeCat}`}
            className="px-6 py-2.5 bg-brand-600 text-white text-xs font-bold rounded-lg hover:bg-brand-700 transition-colors uppercase tracking-wider"
          >
            {tx({ vi: 'Vào chuyên mục này', en: 'Open this category', zh: '进入此专栏' })}
          </Link>
        )}
      </div>
    </section>
  );
};
