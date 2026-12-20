import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import {
  LanguageProvider,
  useTranslation,
  localizeArticle,
  localizeTool,
  localizeBook,
  isEnPathname,
  isZhPathname,
} from './i18n';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Search, X, Clock, Wrench, BookMarked, Newspaper, Building2 } from 'lucide-react';
import { articles } from './data/articles';
import { caseStudies } from './data/caseStudies';
import { allPlatformTools } from './data/aiTools';
import { agencies } from './data/agencies';
import { getStaticMarketingBooks } from './services/booksCatalogService';
import { getMarketingNewsList, searchMarketingNews, getCadenceLabel } from './services/marketingNewsService';
import { searchAgencies, searchArticles, searchCaseStudies, searchTools } from './utils/search';
import { getPublishedArticles } from './utils/blog';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const BlogCatalogPage = lazy(() => import('./pages/BlogCatalogPage').then((m) => ({ default: m.BlogCatalogPage })));
const CategoryPage = lazy(() => import('./pages/CategoryPage').then((m) => ({ default: m.CategoryPage })));
const ArticleDetailPage = lazy(() => import('./pages/ArticleDetailPage').then((m) => ({ default: m.ArticleDetailPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ToolsCatalogPage = lazy(() => import('./pages/ToolsCatalogPage').then((m) => ({ default: m.ToolsCatalogPage })));
const AiToolsCatalogPage = lazy(() => import('./pages/AiToolsCatalogPage').then((m) => ({ default: m.AiToolsCatalogPage })));
const ToolDetailPage = lazy(() => import('./pages/ToolDetailPage').then((m) => ({ default: m.ToolDetailPage })));
const PracticeArenaPage = lazy(() => import('./pages/PracticeArenaPage').then((m) => ({ default: m.PracticeArenaPage })));
const AILabPage = lazy(() => import('./pages/AILabPage').then((m) => ({ default: m.AILabPage })));
const Web3HubPage = lazy(() => import('./pages/Web3HubPage').then((m) => ({ default: m.Web3HubPage })));
const VerifyNftPage = lazy(() => import('./pages/VerifyNftPage').then((m) => ({ default: m.VerifyNftPage })));
const MarketingSimPage = lazy(() => import('./pages/MarketingSimPage').then((m) => ({ default: m.MarketingSimPage })));
const MarketingSimLabPage = lazy(() => import('./pages/MarketingSimLabPage').then((m) => ({ default: m.MarketingSimLabPage })));
const LibraryPage = lazy(() => import('./pages/LibraryPage').then((m) => ({ default: m.LibraryPage })));
const PublicNftBookshelfPage = lazy(() => import('./pages/PublicNftBookshelfPage').then((m) => ({ default: m.PublicNftBookshelfPage })));
const MyBookshelfPage = lazy(() => import('./pages/MyBookshelfPage').then((m) => ({ default: m.MyBookshelfPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const CaseStudiesCatalogPage = lazy(() => import('./pages/CaseStudiesCatalogPage').then((m) => ({ default: m.CaseStudiesCatalogPage })));
const CaseStudyDetailPage = lazy(() => import('./pages/CaseStudyDetailPage').then((m) => ({ default: m.CaseStudyDetailPage })));
const MarketingNewsPage = lazy(() => import('./pages/MarketingNewsPage').then((m) => ({ default: m.MarketingNewsPage })));
const MarketingNewsDetailPage = lazy(() => import('./pages/MarketingNewsDetailPage').then((m) => ({ default: m.MarketingNewsDetailPage })));
const AgencyCatalogPage = lazy(() => import('./pages/AgencyCatalogPage').then((m) => ({ default: m.AgencyCatalogPage })));
const AgencyDetailPage = lazy(() => import('./pages/AgencyDetailPage').then((m) => ({ default: m.AgencyDetailPage })));

function PageLoader() {
  const { tx } = useTranslation();
  return (
    <div className="min-h-[55vh] flex items-center justify-center px-4">
      <div className="flex items-center gap-3 text-xs font-semibold text-ink-500">
        <div className="w-5 h-5 rounded-full border-2 border-brand-600 border-t-transparent animate-spin" />
        <span>{tx({ vi: 'Đang tải nội dung...', en: 'Loading content...', zh: '正在加载内容...' })}</span>
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  return null;
}

function QuickSearchDialog({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { isEn, lang, tx } = useTranslation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const publishedArticles = useMemo(() => getPublishedArticles(articles), []);
  const localizedPool = useMemo(
    () => (isEn ? publishedArticles.map((a) => localizeArticle(a, lang)) : publishedArticles),
    [isEn, lang, publishedArticles],
  );
  const localizedToolsPool = useMemo(
    () => (isEn ? allPlatformTools.map((tl) => localizeTool(tl, lang)) : allPlatformTools),
    [isEn, lang],
  );
  const staticBooks = useMemo(() => getStaticMarketingBooks(), []);
  const localizedBooksPool = useMemo(
    () => (isEn ? staticBooks.map((b) => localizeBook(b, lang)) : staticBooks),
    [isEn, lang, staticBooks],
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
        .filter((b) => b.title.toLowerCase().includes(trimmed.toLowerCase()) || b.author.toLowerCase().includes(trimmed.toLowerCase()))
        .slice(0, 2)
    : [];
  const filtered = trimmed ? searchArticles(localizedPool, trimmed, 5) : [];

  const hasAny =
    filteredNews.length > 0 ||
    filtered.length > 0 ||
    filteredCases.length > 0 ||
    filteredTools.length > 0 ||
    filteredAgencies.length > 0 ||
    filteredBooks.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-ink-900/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 border-b border-slate-100">
          <Search className="w-5 h-5 text-ink-400 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tx({
              vi: 'Tìm kiếm Công cụ AI, MarTech, Case Study, Sách & Bài viết...',
              en: 'Search AI Tools, MarTech, Case Studies, Books & Articles...',
              zh: '搜索 AI Tools、MarTech、案例库、图书与文章...',
            })}
            className="w-full py-4 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-ink-400 hover:text-ink-600 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {hasAny ? (
          <div className="max-h-96 overflow-y-auto divide-y divide-slate-100">
            {filteredNews.map((nw) => (
              <div
                key={`qs-news-${nw.slug}`}
                onClick={() => {
                  navigate(`/tin-tuc-marketing/${nw.slug}`);
                  onClose();
                }}
                className="p-3.5 hover:bg-brand-50/40 cursor-pointer flex items-center justify-between transition-colors"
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
              </div>
            ))}
            {filteredTools.map((tl) => (
              <div
                key={`qs-tool-${tl.id}-${tl.slug}`}
                onClick={() => {
                  navigate(tl.isAiTool ? `/ai-tools/${tl.slug}` : `/cong-cu/${tl.slug}`);
                  onClose();
                }}
                className="p-3.5 hover:bg-brand-50/40 cursor-pointer flex items-center justify-between transition-colors"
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
              </div>
            ))}
            {filteredAgencies.map((ag) => (
              <div
                key={`qs-agency-${ag.slug}`}
                onClick={() => {
                  navigate(`/san-agency/${ag.slug}`);
                  onClose();
                }}
                className="p-3.5 hover:bg-brand-50/40 cursor-pointer flex items-center justify-between transition-colors"
              >
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-ink-900 line-clamp-1 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span className="truncate">{ag.name}</span>
                  </h4>
                  <p className="text-[11px] text-ink-500 line-clamp-1 mt-0.5">
                    {isEn ? ag.taglineEn : ag.tagline}
                  </p>
                </div>
                <span className="text-[10px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded shrink-0 ml-3">
                  Agency
                </span>
              </div>
            ))}
            {filteredCases.map((cs) => (
              <div
                key={`qs-case-${cs.id}`}
                onClick={() => {
                  navigate(`/case-study/${cs.slug}`);
                  onClose();
                }}
                className="p-3.5 hover:bg-brand-50/40 cursor-pointer flex items-center justify-between transition-colors"
              >
                <div>
                  <h4 className="text-xs font-bold text-ink-900 line-clamp-1">
                    {isEn && cs.titleEn ? cs.titleEn : cs.title}
                  </h4>
                  <p className="text-[11px] text-ink-500 line-clamp-1 mt-0.5">
                    {isEn && cs.executiveSummaryEn ? cs.executiveSummaryEn : cs.executiveSummary}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded">
                      Case Study • {cs.brand}
                    </span>
                    <span className="text-[10px] text-ink-400">• {cs.countryOrRegion}</span>
                  </div>
                </div>
              </div>
            ))}
            {filteredBooks.map((bk) => (
              <div
                key={`qs-book-${bk.slug}`}
                onClick={() => {
                  navigate(`/sach/${bk.slug}`);
                  onClose();
                }}
                className="p-3.5 hover:bg-brand-50/40 cursor-pointer flex items-center justify-between transition-colors"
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
              </div>
            ))}
            {filtered.map((a) => (
              <div
                key={a.id}
                onClick={() => {
                  navigate(`/${a.slug}`);
                  onClose();
                }}
                className="p-3.5 hover:bg-brand-50/40 cursor-pointer flex items-center justify-between transition-colors"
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
              </div>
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
                vi: `Tìm nhanh trong ${allPlatformTools.length}+ Công cụ, ${caseStudies.length} Case Study, ${staticBooks.length} Sách & ${publishedArticles.length} Bài viết`,
                en: `Search across ${allPlatformTools.length}+ Tools, ${caseStudies.length} Case Studies, ${staticBooks.length} Books & ${publishedArticles.length} Articles`,
                zh: `快速搜索 ${allPlatformTools.length}+ 款工具、${caseStudies.length} 个案例、${staticBooks.length} 本图书与 ${publishedArticles.length} 篇文章`,
              })}
            </span>
            <span className="font-mono">{tx({ vi: 'ESC để đóng', en: 'ESC to close', zh: '按 ESC 关闭' })}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const routerBasename = isZhPathname() ? '/zh' : isEnPathname() ? '/en' : '/';

  return (
    <BrowserRouter basename={routerBasename}>
      <LanguageProvider>
      <AuthProvider>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Navbar onOpenSearch={() => setSearchOpen(true)} />
          <main className="flex-grow">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/cong-cu" element={<ToolsCatalogPage />} />
                <Route path="/cong-cu/:slug" element={<ToolDetailPage />} />
                <Route path="/ai-tools" element={<AiToolsCatalogPage />} />
                <Route path="/ai-tools/:slug" element={<ToolDetailPage />} />
                <Route path="/san-agency" element={<AgencyCatalogPage />} />
                <Route path="/san-agency/:slug" element={<AgencyDetailPage />} />
                <Route path="/case-study" element={<CaseStudiesCatalogPage />} />
                <Route path="/case-study/:slug" element={<CaseStudyDetailPage />} />
                <Route path="/tin-tuc-marketing" element={<MarketingNewsPage />} />
                <Route path="/tin-tuc-marketing/theo-ngay" element={<MarketingNewsPage cadenceFilter="daily" />} />
                <Route path="/tin-tuc-marketing/theo-tuan" element={<MarketingNewsPage cadenceFilter="weekly" />} />
                <Route path="/tin-tuc-marketing/theo-thang" element={<MarketingNewsPage cadenceFilter="monthly" />} />
                <Route path="/tin-tuc-marketing/theo-nam" element={<MarketingNewsPage cadenceFilter="yearly" />} />
                <Route path="/tin-tuc-marketing/:slug" element={<MarketingNewsDetailPage />} />
                <Route path="/blog" element={<BlogCatalogPage />} />
                <Route path="/tai-nguyen" element={<ToolsCatalogPage />} />

                {/* Category routes (both modern & WordPress legacy /category/:slug) */}
                <Route path="/category/:slug" element={<CategoryPage />} />
                <Route path="/danh-muc/:slug" element={<CategoryPage />} />

                {/* Lecturer Profile & EEAT Editorial Methodology */}
                <Route path="/gioi-thieu" element={<AboutPage />} />
                <Route path="/tieu-chi" element={<AboutPage />} />

                {/* Marketing Book Library, 1-of-1 NFT Registry, Personal Bookshelf & Admin CMS */}
                <Route path="/thu-vien-sach" element={<LibraryPage />} />
                <Route path="/sach/:slug" element={<LibraryPage />} />
                <Route path="/product/:slug" element={<LibraryPage />} />
                <Route path="/tu-sach-cong-cong" element={<PublicNftBookshelfPage />} />
                <Route path="/tu-sach-cua-toi" element={<MyBookshelfPage />} />
                <Route path="/tu-sach-cua-toi/:handle" element={<MyBookshelfPage />} />
                <Route path="/admin" element={<AdminPage />} />

                {/* VNE Points, Practice Arena, AI Lab, Web3 Testnet & Marketing Sim */}
                <Route path="/luyen-tap" element={<PracticeArenaPage />} />
                <Route path="/ai-lab" element={<AILabPage />} />
                <Route path="/web3" element={<Web3HubPage />} />
                <Route path="/vne-points" element={<Web3HubPage />} />
                <Route path="/mo-phong-marketing" element={<MarketingSimPage />} />
                <Route path="/mo-phong-marketing/:labSlug" element={<MarketingSimLabPage />} />
                <Route path="/verify/:code" element={<VerifyNftPage />} />

                {/* Article Detail routes (both /bai-viet/:slug and original WordPress root /:slug) */}
                <Route path="/bai-viet/:slug" element={<ArticleDetailPage />} />
                <Route path="/:slug" element={<ArticleDetailPage />} />

                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <QuickSearchDialog
            isOpen={searchOpen}
            onClose={() => setSearchOpen(false)}
          />
        </div>
      </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
