import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import {
  LanguageProvider,
  useTranslation,
  isEnPathname,
  isZhPathname,
} from './i18n';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';

const QuickSearchDialog = lazy(() =>
  import('./components/QuickSearchDialog').then((m) => ({ default: m.QuickSearchDialog })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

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

export function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const routerBasename = isZhPathname() ? '/zh' : isEnPathname() ? '/en' : '/';

  useEffect(() => {
    const handleGlobalSearchShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalSearchShortcut);
    return () => window.removeEventListener('keydown', handleGlobalSearchShortcut);
  }, []);

  return (
    <BrowserRouter basename={routerBasename}>
      <LanguageProvider>
        <AuthProvider>
          <ScrollToTop />
          <div className="flex flex-col min-h-screen">
            <Navbar onOpenSearch={() => setSearchOpen(true)} />
            <main className="flex-grow">
              <ErrorBoundary>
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

                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </ErrorBoundary>
            </main>
            <Footer />
            {searchOpen && (
              <Suspense fallback={null}>
                <QuickSearchDialog
                  isOpen={searchOpen}
                  onClose={() => setSearchOpen(false)}
                />
              </Suspense>
            )}
          </div>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
