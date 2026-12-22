import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Clock, Wrench, BookMarked, Newspaper, Building2 } from 'lucide-react';
import {
  useTranslation,
  localizeArticle,
  localizeToolListItem,
  localizeBook,
} from '../i18n';
import articles from 'virtual:m2s/article-list';
import { preloadCaseStudyTranslations, useCaseStudyList } from '../services/caseStudyList';
import { preloadMartechToolExtras, useMartechToolList } from '../services/martechToolList';
import { preloadAiToolExtras, useAiToolList } from '../services/aiToolList';
import { preloadAgencyExtras, useAgencyList } from '../services/agencyList';
import { getStaticMarketingBooks } from '../services/booksCatalogCore';
import {
  getMarketingNewsList,
  searchMarketingNews,
  getCadenceLabel,
} from '../services/marketingNewsService';
import {
  searchAgencies,
  searchArticles,
  searchCaseStudies,
  searchTools,
} from '../utils/search';
import { getPublishedArticles } from '../utils/blog';

export function QuickSearchDialog({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { lang, tx } = useTranslation();
  const isLocalized = lang !== 'vi';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (isLocalized) {
    // Tải song song; nếu không, từng danh sách bên dưới lần lượt chờ nhau trong Suspense.
    preloadCaseStudyTranslations();
    preloadAgencyExtras();
    preloadMartechToolExtras();
    preloadAiToolExtras();
  }
  const caseStudies = useCaseStudyList(true);
  const agencies = useAgencyList(true);
  // Tìm công cụ bằng tiếng Việt chỉ cần tên, mô tả ngắn, nhóm và thẻ, đã có sẵn trong danh sách nhẹ.
  const martechTools = useMartechToolList(false);
  const aiTools = useAiToolList(false);
  const publishedArticles = useMemo(() => getPublishedArticles(articles), []);
  const localizedPool = useMemo(
    () => (isLocalized ? publishedArticles.map((a) => localizeArticle(a, lang)) : publishedArticles),
    [isLocalized, lang, publishedArticles],
  );
  const localizedToolsPool = useMemo(
    () => [...martechTools, ...aiTools].map((tl) => localizeToolListItem(tl, lang)),
    [lang, martechTools, aiTools],
  );
  const staticBooks = useMemo(() => getStaticMarketingBooks(), []);
  const localizedBooksPool = useMemo(
    () => (isLocalized ? staticBooks.map((b) => localizeBook(b, lang)) : staticBooks),
    [isLocalized, lang, staticBooks],
  );
  const localizedNewsPool = useMemo(() => getMarketingNewsList(lang), [lang]);

  if (!isOpen) return null;

  const trimmed = query.trim();
  const filteredNews = trimmed ? searchMarketingNews(localizedNewsPool, trimmed, 3) : [];
  const filteredTools = trimmed ? searchTools(localizedToolsPool, trimmed, 4) : [];
  const filteredAgencies = trimmed ? searchAgencies(agencies, trimmed, 4) : [];
  const filteredCases = trimmed ? searchCaseStudies(caseStudies, trimmed, 3) : [];
  const filteredBooks = trimmed
    ? localizedBooksPool
        .filter((b) => {
          const q = trimmed.toLowerCase();
          return (
            b.title.toLowerCase().includes(q) ||
            b.author.toLowerCase().includes(q)
          );
        })
        .slice(0, 3)
    : [];
  const filteredArticles = trimmed ? searchArticles(localizedPool, trimmed, 5) : [];
  const hasResults =
    filteredNews.length > 0 ||
    filteredTools.length > 0 ||
    filteredAgencies.length > 0 ||
    filteredCases.length > 0 ||
    filteredBooks.length > 0 ||
    filteredArticles.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink-900/50 backdrop-blur-sm pt-20 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-hover border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 border-b border-slate-100">
          <Search className="w-5 h-5 text-ink-400 mr-3 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tx({
              vi: 'Tìm Công cụ, Agency, Case Study, Tin tức, Sách hoặc Bài viết...',
              en: 'Search Tools, Agencies, Case Studies, News, Books, or Articles...',
              zh: '搜索工具、Agency、案例、资讯、图书或文章...',
            })}
            className="w-full py-4 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 text-ink-400 hover:text-ink-700 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {hasResults ? (
          <div className="max-h-96 overflow-y-auto divide-y divide-slate-100">
            {filteredNews.map((nw) => (
              <button
                key={`qs-news-${nw.slug}`}
                onClick={() => {
                  navigate(`/tin-tuc-marketing/${nw.slug}`);
                  onClose();
                }}
                className="w-full text-left p-3.5 hover:bg-brand-50/40 cursor-pointer flex items-center justify-between transition-colors"
              >
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-ink-900 line-clamp-1 flex items-center gap-1.5">
                    <Newspaper className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span className="truncate">{nw.title}</span>
                  </h4>
                  <p className="text-[11px] text-ink-500 line-clamp-1 mt-0.5">{nw.tldr || nw.excerpt}</p>
                </div>
                <span className="text-[10px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded shrink-0 ml-3">
                  {getCadenceLabel(nw.cadence, lang, true)} • {nw.period_key}
                </span>
              </button>
            ))}

            {filteredTools.map((tl) => (
              <button
                key={`qs-tool-${tl.id}-${tl.slug}`}
                onClick={() => {
                  navigate(tl.isAiTool ? `/ai-tools/${tl.slug}` : `/cong-cu/${tl.slug}`);
                  onClose();
                }}
                className="w-full text-left p-3.5 hover:bg-brand-50/40 cursor-pointer flex items-center justify-between transition-colors"
              >
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-ink-900 line-clamp-1 flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                    <span className="truncate">{tl.name}</span>
                  </h4>
                  <p className="text-[11px] text-ink-500 line-clamp-1 mt-0.5">{tl.tagline}</p>
                </div>
                <span className="text-[10px] font-semibold text-brand-700 bg-brand-50 px-2 py-0.5 rounded shrink-0 ml-3">
                  {tl.isAiTool ? 'AI Tool' : 'MarTech'}
                </span>
              </button>
            ))}

            {filteredAgencies.map((ag) => (
              <button
                key={`qs-agency-${ag.slug}`}
                onClick={() => {
                  navigate(`/san-agency/${ag.slug}`);
                  onClose();
                }}
                className="w-full text-left p-3.5 hover:bg-brand-50/40 cursor-pointer flex items-center justify-between transition-colors"
              >
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-ink-900 line-clamp-1 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span className="truncate">{ag.name}</span>
                  </h4>
                  <p className="text-[11px] text-ink-500 line-clamp-1 mt-0.5">
                    {isLocalized ? ag.taglineEn : ag.tagline}
                  </p>
                </div>
                <span className="text-[10px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded shrink-0 ml-3">
                  Agency
                </span>
              </button>
            ))}

            {filteredCases.map((cs) => (
              <button
                key={`qs-case-${cs.id}`}
                onClick={() => {
                  navigate(`/case-study/${cs.slug}`);
                  onClose();
                }}
                className="w-full text-left p-3.5 hover:bg-brand-50/40 cursor-pointer flex items-center justify-between transition-colors"
              >
                <div>
                  <h4 className="text-xs font-bold text-ink-900 line-clamp-1">
                    {isLocalized && cs.titleEn ? cs.titleEn : cs.title}
                  </h4>
                  <p className="text-[11px] text-ink-500 line-clamp-1 mt-0.5">
                    {isLocalized && cs.executiveSummaryEn ? cs.executiveSummaryEn : cs.executiveSummary}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded">
                      Case Study • {cs.brand}
                    </span>
                    <span className="text-[10px] text-ink-400">• {cs.countryOrRegion}</span>
                  </div>
                </div>
              </button>
            ))}

            {filteredBooks.map((bk) => (
              <button
                key={`qs-book-${bk.slug}`}
                onClick={() => {
                  navigate(`/sach/${bk.slug}`);
                  onClose();
                }}
                className="w-full text-left p-3.5 hover:bg-brand-50/40 cursor-pointer flex items-center justify-between transition-colors"
              >
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-ink-900 line-clamp-1 flex items-center gap-1.5">
                    <BookMarked className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{bk.title}</span>
                  </h4>
                  <p className="text-[11px] text-ink-500 line-clamp-1 mt-0.5">{bk.author}</p>
                </div>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded shrink-0 ml-3">
                  {tx({ vi: 'Sách', en: 'Book', zh: '图书' })}
                </span>
              </button>
            ))}

            {filteredArticles.map((a) => (
              <button
                key={a.id}
                onClick={() => {
                  navigate(`/${a.slug}`);
                  onClose();
                }}
                className="w-full text-left p-3.5 hover:bg-brand-50/40 cursor-pointer flex items-center justify-between transition-colors"
              >
                <div>
                  <h4 className="text-xs font-bold text-ink-900 line-clamp-1">{a.title}</h4>
                  <p className="text-[11px] text-ink-500 line-clamp-1 mt-0.5">{a.excerpt}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-semibold text-brand-700 bg-brand-50 px-1.5 py-0.5 rounded">
                      {a.category}
                    </span>
                    <span className="text-[10px] text-ink-400">• {a.topic}</span>
                  </div>
                </div>
                <div className="flex items-center text-ink-500 text-xs font-medium shrink-0 ml-3">
                  <Clock className="w-3.5 h-3.5 text-brand-600 mr-1" />
                  <span>{a.readTime}</span>
                </div>
              </button>
            ))}
          </div>
        ) : trimmed ? (
          <div className="p-8 text-center text-xs text-ink-500">
            {tx({
              vi: `Không tìm thấy kết quả nào cho "${query}"`,
              en: `No results found for "${query}"`,
              zh: `未找到与 “${query}” 相关的结果`,
            })}
          </div>
        ) : (
          <div className="p-4 bg-slate-50 text-[11px] text-ink-400 flex items-center justify-between">
            <span>
              {tx({
                vi: `Tìm nhanh trong ${localizedToolsPool.length}+ Công cụ, ${caseStudies.length} Case Study, ${staticBooks.length} Sách & ${publishedArticles.length} Bài viết`,
                en: `Search across ${localizedToolsPool.length}+ Tools, ${caseStudies.length} Case Studies, ${staticBooks.length} Books & ${publishedArticles.length} Articles`,
                zh: `快速搜索 ${localizedToolsPool.length}+ 款工具、${caseStudies.length} 个案例、${staticBooks.length} 本图书与 ${publishedArticles.length} 篇文章`,
              })}
            </span>
            <span className="font-mono">{tx({ vi: 'ESC để đóng', en: 'ESC to close', zh: '按 ESC 关闭' })}</span>
          </div>
        )}
      </div>
    </div>
  );
}
