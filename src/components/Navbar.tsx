import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { 
  Search, 
  BookOpen, 
  Menu, 
  X,
  ShieldCheck,
  LogIn,
  LogOut,
  User as UserIcon,
  Clock,
  ArrowRight,
  ExternalLink,
  Wrench,
  Bot,
  Coins,
  Swords,
  Sparkles,
  FlaskConical,
  ChevronDown,
  Layers,
  Award,
  BookMarked,
  Settings
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  useTranslation,
  localizeArticle,
  localizeTool,
  localizeCategory,
  localizeBook,
  localizePricingLabel,
} from '../i18n';
import { getPointsState, POINTS_UPDATED_EVENT } from '../services/vnePointsService';
import { getStaticMarketingBooks } from '../services/booksCatalogService';
import { SUPER_ADMIN_EMAILS } from '../services/adminAuthService';
import { articles } from '../data/articles';
import { categories } from '../data/categories';
import { marketingTools } from '../data/tools';
import { aiTools, allPlatformTools } from '../data/aiTools';
import { searchArticles, searchTools } from '../utils/search';
import { getPublishedArticles } from '../utils/blog';

interface NavbarProps {
  onOpenSearch?: () => void;
}

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/tungvneconomics',
    bg: '#3B5998',
    path: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z',
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@vneconomics',
    bg: '#000000',
    path: 'M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z',
  },
  {
    name: 'Twitter / X',
    href: 'https://twitter.com/vneconomics_com',
    bg: '#1DA1F2',
    path: 'M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/tranthanhtung37/',
    bg: '#0077B5',
    path: 'M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@vn-economics',
    bg: '#CD201F',
    path: 'M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15.1V8.9l5.2 3.1-5.2 3.1z',
  },
  {
    name: 'Telegram',
    href: 'https://t.me/VNEconomic',
    bg: '#2CA5E0',
    path: 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0h-.056zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z',
  },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch: _onOpenSearch }) => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signInWithGoogle, logout } = useAuth();
  const { lang, isEn, setLanguage, t } = useTranslation();

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [topSearchQuery, setTopSearchQuery] = useState('');
  const [topSearchOpen, setTopSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [openNavDropdown, setOpenNavDropdown] = useState<'books' | 'categories' | 'labs' | null>(null);
  const [pointsState, setPointsState] = useState(() => getPointsState());
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);
  const topSearchBoxRef = useRef<HTMLDivElement>(null);
  const navRibbonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenNavDropdown(null);
    setTopSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const syncPts = () => setPointsState(getPointsState());
    window.addEventListener(POINTS_UPDATED_EVENT, syncPts);
    return () => window.removeEventListener(POINTS_UPDATED_EVENT, syncPts);
  }, []);

  useEffect(() => {
    if (location.pathname === '/blog') {
      const q = searchParams.get('q') || '';
      setSearchQuery(q);
    }
  }, [location.pathname, searchParams]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node) &&
        mobileSearchRef.current &&
        !mobileSearchRef.current.contains(e.target as Node)
      ) {
        setIsSearchFocused(false);
      }
      if (topSearchBoxRef.current && !topSearchBoxRef.current.contains(e.target as Node)) {
        setTopSearchOpen(false);
      }
      if (navRibbonRef.current && !navRibbonRef.current.contains(e.target as Node)) {
        setOpenNavDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent, customQuery?: string) => {
    e.preventDefault();
    const q = (customQuery !== undefined ? customQuery : searchQuery).trim();
    setIsSearchFocused(false);
    if (q) {
      navigate(`/blog?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/blog');
    }
  };

  const handleSelectSuggestion = (slug: string) => {
    setIsSearchFocused(false);
    navigate(`/${slug}`);
  };

  const publishedArticles = getPublishedArticles(articles);
  const localizedArticlesPool = isEn ? publishedArticles.map((a) => localizeArticle(a, lang)) : publishedArticles;
  const localizedToolsPool = isEn ? allPlatformTools.map((tl) => localizeTool(tl, lang)) : allPlatformTools;
  const staticBooks = getStaticMarketingBooks();
  const localizedBooksPool = isEn ? staticBooks.map((b) => localizeBook(b, lang)) : staticBooks;
  const localizedCategories = isEn ? categories.map((c) => localizeCategory(c, lang)) : categories;

  const searchResults = searchQuery.trim() ? searchArticles(localizedArticlesPool, searchQuery, 4) : [];
  const toolResults = searchQuery.trim() ? searchTools(localizedToolsPool, searchQuery, 4) : [];
  const bookResults = searchQuery.trim()
    ? localizedBooksPool
        .filter((b) => {
          const q = searchQuery.trim().toLowerCase();
          return b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
        })
        .slice(0, 3)
    : [];

  const topSearchArticles = topSearchQuery.trim().length >= 2 ? searchArticles(localizedArticlesPool, topSearchQuery, 4) : [];
  const topSearchTools = topSearchQuery.trim().length >= 2 ? searchTools(localizedToolsPool, topSearchQuery, 4) : [];
  const topSearchBooks =
    topSearchQuery.trim().length >= 2
      ? localizedBooksPool
          .filter((b) => {
            const q = topSearchQuery.trim().toLowerCase();
            return b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
          })
          .slice(0, 2)
      : [];

  const pathname = location.pathname;
  const isHomeActive = pathname === '/';
  const isToolsActive = pathname === '/cong-cu' || pathname.startsWith('/cong-cu/') || pathname === '/tai-nguyen';
  const isAiToolsActive = pathname === '/ai-tools' || pathname.startsWith('/ai-tools/');
  const isBooksActive =
    pathname === '/thu-vien-sach' ||
    pathname.startsWith('/sach/') ||
    pathname.startsWith('/product/') ||
    pathname === '/tu-sach-cong-cong' ||
    pathname === '/tu-sach-cua-toi' ||
    pathname.startsWith('/tu-sach-cua-toi/') ||
    pathname === '/admin';
  const isCategoryRoute = pathname.startsWith('/category/') || pathname.startsWith('/danh-muc/');
  const isAboutActive = pathname === '/gioi-thieu' || pathname === '/tieu-chi';
  const isPracticeActive = pathname === '/luyen-tap';
  const isAiLabActive = pathname === '/ai-lab';
  const isSimActive = pathname === '/mo-phong-marketing';
  const isWeb3Active = pathname === '/web3' || pathname === '/vne-points' || pathname.startsWith('/verify/');
  const isBlogActive =
    pathname === '/blog' ||
    pathname.startsWith('/bai-viet/') ||
    isCategoryRoute ||
    (!isHomeActive &&
      !isToolsActive &&
      !isAiToolsActive &&
      !isBooksActive &&
      !isAboutActive &&
      !isPracticeActive &&
      !isAiLabActive &&
      !isSimActive &&
      !isWeb3Active);

  const activePillClass = 'font-extrabold text-brand-700 bg-brand-100/80 hover:bg-brand-200/80 px-2.5 py-0.5 rounded-md border border-brand-200 transition-colors';

  const trendingTags = [
    { label: 'Google Analytics 4', q: 'GA4' },
    { label: 'ChatGPT & Claude', q: 'ChatGPT' },
    { label: 'Meta Ad Library', q: 'Meta Ad' },
    { label: 'AI Marketing', q: 'AI Marketing' },
    { label: 'Semrush & SEO', q: 'SEO' },
    { label: 'Canva & CapCut', q: 'Canva' },
    { label: 'HubSpot CRM', q: 'HubSpot' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200/90 shadow-xs">
      {/* Signature Blue Top Bar (matching VNEconomics style) */}
      <div className="w-full bg-[#146EBE] text-white relative z-50">
        <div className="w-full px-3 sm:px-6 lg:px-10 py-2 grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-center gap-2 sm:gap-3">
          {/* Social Icons */}
          <div className="hidden lg:flex items-center justify-start gap-1.5 shrink-0">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.name}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.name}
                title={soc.name}
                style={{ backgroundColor: soc.bg }}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-sm"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true">
                  <path d={soc.path} />
                </svg>
              </a>
            ))}
          </div>

          {/* Centered Official Tagline */}
          <div className="hidden sm:block text-center text-xs sm:text-sm font-bold tracking-tight truncate px-2">
            {t('topBar.tagline')}
          </div>

          {/* Right: VI | EN Switcher + Compact Search Pill */}
          <div className="flex items-center justify-end gap-2 w-full lg:w-auto shrink-0">
            <div
              role="group"
              aria-label="Chuyển đổi ngôn ngữ Việt / Anh"
              className="flex items-center rounded-full bg-white/15 border border-white/25 p-0.5 text-[11px] font-bold shrink-0"
            >
              <button
                type="button"
                onClick={() => setLanguage('vi')}
                className={`px-2 py-1 rounded-full transition-colors cursor-pointer ${
                  lang === 'vi' ? 'bg-white text-[#146EBE] shadow-xs' : 'text-white/85 hover:text-white'
                }`}
              >
                🇻🇳 VI
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-full transition-colors cursor-pointer ${
                  lang === 'en' ? 'bg-white text-[#146EBE] shadow-xs' : 'text-white/85 hover:text-white'
                }`}
              >
                🌐 EN
              </button>
            </div>

            <div ref={topSearchBoxRef} className="relative flex-1 lg:w-64 lg:flex-none shrink-0">
              <form
                onSubmit={(e) => {
                  setTopSearchOpen(false);
                  handleSearchSubmit(e, topSearchQuery);
                }}
                className="flex items-center rounded-full bg-white text-ink-900 border border-ink-950/20 px-3.5 py-1.5 shadow-sm"
              >
                <input
                  type="search"
                  value={topSearchQuery}
                  onFocus={() => setTopSearchOpen(true)}
                  onChange={(e) => {
                    setTopSearchQuery(e.target.value);
                    setTopSearchOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setTopSearchOpen(false);
                  }}
                  placeholder={t('topBar.compactSearchPlaceholder')}
                  aria-label={t('common.searchBtn')}
                  className="w-full bg-transparent text-xs sm:text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label={t('common.searchBtn')}
                  className="text-ink-700 hover:text-[#146EBE] pl-1.5 shrink-0 cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              {topSearchOpen && topSearchQuery.trim().length >= 2 && (
                <div className="absolute right-0 mt-1.5 w-full sm:w-96 rounded-xl border border-slate-200 bg-white text-ink-900 shadow-xl overflow-hidden z-50">
                  {topSearchTools.length === 0 && topSearchArticles.length === 0 && topSearchBooks.length === 0 ? (
                    <div className="p-3 text-xs text-ink-500">
                      {isEn
                        ? `No results found for "${topSearchQuery}".`
                        : `Không tìm thấy kết quả phù hợp cho “${topSearchQuery}”.`}
                    </div>
                  ) : (
                    <ul className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                      {topSearchBooks.map((b) => (
                        <li key={`top-book-${b.slug}`}>
                          <button
                            type="button"
                            onClick={() => {
                              navigate(`/sach/${b.slug}`);
                              setTopSearchOpen(false);
                              setTopSearchQuery('');
                            }}
                            className="w-full text-left px-3.5 py-2.5 hover:bg-brand-50/60 transition-colors cursor-pointer"
                          >
                            <div className="text-[10px] font-bold uppercase text-amber-700">
                              {isEn ? 'Book' : 'Sách Marketing'}
                            </div>
                            <div className="text-xs font-semibold line-clamp-1">{b.title}</div>
                          </button>
                        </li>
                      ))}
                      {topSearchTools.map((tool) => (
                        <li key={`top-tool-${tool.id}`}>
                          <button
                            type="button"
                            onClick={() => {
                              navigate(tool.isAiTool ? `/ai-tools/${tool.slug}` : `/cong-cu/${tool.slug}`);
                              setTopSearchOpen(false);
                              setTopSearchQuery('');
                            }}
                            className="w-full text-left px-3.5 py-2.5 hover:bg-brand-50/60 transition-colors cursor-pointer"
                          >
                            <div className="text-[10px] font-bold uppercase text-brand-600">
                              {tool.isAiTool ? 'AI Tool' : 'Martech Tool'}
                            </div>
                            <div className="text-xs font-semibold line-clamp-1">{tool.name}</div>
                          </button>
                        </li>
                      ))}
                      {topSearchArticles.map((art) => (
                        <li key={`top-art-${art.id}`}>
                          <button
                            type="button"
                            onClick={() => {
                              navigate(`/${art.slug}`);
                              setTopSearchOpen(false);
                              setTopSearchQuery('');
                            }}
                            className="w-full text-left px-3.5 py-2.5 hover:bg-brand-50/60 transition-colors cursor-pointer"
                          >
                            <div className="text-[10px] font-bold uppercase text-emerald-700">
                              {isEn ? 'Article' : 'Bài viết'}
                            </div>
                            <div className="text-xs font-semibold line-clamp-1">{art.title}</div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Search & Brand Bar - Full Width */}
      <div className="w-full px-3 sm:px-6 lg:px-10 pt-2.5 pb-2">
        <div className="flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink sm:shrink-0 group">
            <div className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-white border-2 border-brand-200 flex items-center justify-center p-0.5 shadow-2xs group-hover:scale-105 group-hover:border-brand-600 transition-all overflow-hidden">
              <img src="/logo.jpg" alt="Marketing2Student - Tung Tran MBA" className="w-full h-full object-cover rounded-lg" />
            </div>
            <div className="leading-none min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-base sm:text-xl font-black tracking-tight text-ink-900 group-hover:text-brand-600 transition-colors truncate">
                  Marketing2Student
                </span>
                <span className="hidden sm:inline-block bg-brand-600 text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded tracking-wide shrink-0">
                  ACADEMY
                </span>
              </div>
              <p className="text-[10px] text-ink-600 font-medium tracking-wide mt-1 hidden sm:block whitespace-nowrap">
                {t('nav.brandSubtitle')}
              </p>
            </div>
          </Link>

          {/* Desktop Search Box with Instant Autocomplete */}
          <div ref={searchContainerRef} className="flex-1 min-w-0 max-w-3xl hidden sm:block relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <div className="flex items-center bg-white border-2 border-brand-600 rounded-xl overflow-hidden shadow-2xs focus-within:border-brand-700 transition-colors">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchFocused(true);
                  }}
                  onFocus={() => setIsSearchFocused(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setIsSearchFocused(false);
                  }}
                  placeholder={t('common.searchPlaceholder')}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none"
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setIsSearchFocused(true);
                    }}
                    className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full mr-1 transition-colors"
                    title={t('common.clearSearch')}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="submit"
                  className="bg-brand-600 hover:bg-brand-700 text-white px-5 sm:px-6 py-2.5 font-semibold text-xs sm:text-sm flex items-center justify-center transition-colors shrink-0"
                >
                  <Search className="w-4 h-4 mr-1.5" />
                  <span>{t('common.searchBtn')}</span>
                </button>
              </div>
            </form>

            {/* Live Autocomplete Suggestions Dropdown */}
            {isSearchFocused && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl shadow-2xl border border-slate-200/90 py-2.5 z-50 text-xs max-h-96 overflow-y-auto">
                {searchQuery.trim() ? (
                  (bookResults.length > 0 || toolResults.length > 0 || searchResults.length > 0) ? (
                    <div>
                      {bookResults.length > 0 && (
                        <div className="mb-1.5 border-b border-slate-200 pb-1.5">
                          <div className="px-3.5 pb-1.5 pt-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-700 border-b border-slate-100 flex items-center justify-between">
                            <span>{isEn ? `Marketing Books (${bookResults.length})` : `Sách Marketing (${bookResults.length})`}</span>
                            <span className="text-[10px] lowercase font-normal text-slate-400">{isEn ? 'free unlock & 1/1 NFT' : 'mở khóa 0đ & NFT 1/1'}</span>
                          </div>
                          <div className="divide-y divide-slate-100">
                            {bookResults.map((b) => (
                              <div
                                key={b.slug}
                                onClick={() => {
                                  setIsSearchFocused(false);
                                  navigate(`/sach/${b.slug}`);
                                }}
                                className="px-3.5 py-2 hover:bg-brand-50/50 cursor-pointer flex items-center justify-between gap-3 transition-colors group"
                              >
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-2">
                                    <BookOpen className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                    <span className="font-bold text-ink-900 group-hover:text-brand-600 truncate">{b.title}</span>
                                  </div>
                                  <p className="text-[11px] text-ink-500 truncate mt-0.5">{b.author} • {b.category_name}</p>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-brand-600 shrink-0" />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {toolResults.length > 0 && (
                        <div>
                          <div className="px-3.5 pb-1.5 pt-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-600 border-b border-slate-100 flex items-center justify-between">
                            <span>{isEn ? `Martech & AI Tools (${toolResults.length})` : `Công cụ Martech & AI (${toolResults.length})`}</span>
                            <span className="text-[10px] lowercase font-normal text-slate-400">{isEn ? 'click to view details' : 'bấm xem chi tiết'}</span>
                          </div>
                          <div className="divide-y divide-slate-100">
                            {toolResults.map((tool) => (
                              <div
                                key={tool.id}
                                onClick={() => {
                                  setIsSearchFocused(false);
                                  navigate(tool.isAiTool ? `/ai-tools/${tool.slug}` : `/cong-cu/${tool.slug}`);
                                }}
                                className="px-3.5 py-2 hover:bg-brand-50/50 cursor-pointer flex items-center justify-between gap-3 transition-colors group"
                              >
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-2">
                                    {tool.isAiTool ? (
                                      <Bot className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                                    ) : (
                                      <Wrench className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                                    )}
                                    <span className="font-bold text-ink-900 group-hover:text-brand-600 truncate">{tool.name}</span>
                                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 shrink-0">
                                      {localizePricingLabel(tool.pricing, lang)}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-ink-500 truncate mt-0.5">{tool.tagline}</p>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-brand-600 shrink-0" />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {searchResults.length > 0 && (
                        <div className={toolResults.length > 0 ? 'mt-1.5 border-t border-slate-200 pt-1.5' : ''}>
                          <div className="px-3.5 pb-1.5 pt-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 flex items-center justify-between">
                            <span>{isEn ? `Articles (${searchResults.length})` : `Bài viết kiến thức (${searchResults.length})`}</span>
                            <span className="text-[10px] lowercase font-normal text-slate-400">{isEn ? 'click to read' : 'bấm để đọc ngay'}</span>
                          </div>
                          <div className="divide-y divide-slate-100">
                            {searchResults.map((item) => (
                              <div
                                key={item.id}
                                onClick={() => handleSelectSuggestion(item.slug)}
                                className="px-3.5 py-2.5 hover:bg-brand-50/50 cursor-pointer flex items-center justify-between gap-3 transition-colors group"
                              >
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-2">
                                    <span className="font-bold text-ink-900 group-hover:text-brand-600 transition-colors truncate">
                                      {item.title}
                                    </span>
                                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 shrink-0">
                                      {item.category.split('&')[0].trim()}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-ink-500 truncate mt-0.5">
                                    {item.excerpt}
                                  </p>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0 text-ink-500 font-semibold text-[11px]">
                                  <Clock className="w-3.5 h-3.5 text-brand-600" />
                                  <span>{item.readTime}</span>
                                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-brand-600 transition-colors ml-1" />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="pt-2 px-3 border-t border-slate-100 mt-1 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setIsSearchFocused(false);
                            navigate(`/ai-tools?q=${encodeURIComponent(searchQuery.trim())}`);
                          }}
                          className="flex-1 py-2 px-2.5 bg-ink-900 hover:bg-ink-800 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Bot className="w-3.5 h-3.5 text-amber-300" />
                          <span>{isEn ? 'AI Tools Hub' : 'Sàn AI Tools'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIsSearchFocused(false);
                            navigate(`/cong-cu?q=${encodeURIComponent(searchQuery.trim())}`);
                          }}
                          className="flex-1 py-2 px-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Wrench className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Martech Hub' : 'Sàn Công Cụ'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleSearchSubmit(e)}
                          className="flex-1 py-2 px-2.5 bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{isEn ? `Articles (${articles.length})` : `Bài viết (${articles.length})`}</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 text-center">
                      <p className="text-ink-600 font-medium">
                        {isEn ? `No matches found for "${searchQuery}"` : `Không tìm thấy bài viết khớp với "${searchQuery}"`}
                      </p>
                      <p className="text-[11px] text-ink-400 mt-1">
                        {isEn ? 'Try another keyword or browse the full library' : 'Thử từ khóa khác hoặc tìm trong toàn bộ kho bài viết'}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => handleSearchSubmit(e)}
                        className="mt-2.5 px-4 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-semibold"
                      >
                        {isEn ? `Browse all ${articles.length} articles` : `Xem toàn bộ ${articles.length} bài viết`}
                      </button>
                    </div>
                  )
                ) : (
                  <div className="px-3.5 py-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      {isEn ? 'Trending Marketing Topics' : 'Chủ đề Marketing được quan tâm'}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {trendingTags.map((tg) => (
                        <button
                          key={tg.q}
                          type="button"
                          onClick={(e) => {
                            setSearchQuery(tg.q);
                            handleSearchSubmit(e, tg.q);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-brand-50 hover:text-brand-700 text-ink-700 text-xs font-medium transition-colors"
                        >
                          {tg.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Trending Suggestions Ribbon - Clean, no horizontal scrollbar */}
            <div className="hidden lg:flex items-center gap-2.5 mt-1.5 text-[11px] text-ink-500 overflow-hidden">
              <span className="text-ink-400 font-medium shrink-0">{t('nav.trendingLabel')}</span>
              <div className="flex items-center gap-2.5 flex-wrap max-h-4 overflow-hidden">
                {trendingTags.map((tg) => (
                  <Link
                    key={tg.q}
                    to={`/blog?q=${encodeURIComponent(tg.q)}`}
                    className="hover:text-brand-600 transition-colors whitespace-nowrap"
                  >
                    {tg.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Actions: VNE Points + Auth + Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <Link
              to="/web3"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 font-extrabold text-xs shadow-2xs transition-colors shrink-0"
              title={
                isEn
                  ? `VNE Points Wallet (${pointsState.tierTitle}) • Unlock Prompt Packs & Testnet NFTs`
                  : `Ví VNE Points (${pointsState.tierTitle}) • Đổi Prompt Pack & Chứng chỉ NFT`
              }
            >
              <Coins className="w-3.5 h-3.5 text-amber-500" />
              <span>{pointsState.totalPoints} VNE</span>
            </Link>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  {user.photoURL ? (
                    <img 
                      src={user.photoURL} 
                      alt={user.displayName || 'Avatar'} 
                      className="w-7 h-7 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-brand-100 text-brand-700 font-bold flex items-center justify-center text-xs">
                      {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
                    </div>
                  )}
                  <span className="hidden xl:inline text-xs font-semibold text-ink-800 max-w-[110px] truncate">
                    {user.displayName || user.email}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 text-xs"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="font-bold text-ink-900 truncate">{user.displayName || t('nav.studentAccount')}</p>
                      <p className="text-[11px] text-ink-500 truncate mt-0.5">{user.email}</p>
                    </div>
                    <Link
                      to="/tu-sach-cua-toi"
                      className="w-full text-left px-4 py-2 text-ink-800 hover:bg-brand-50 font-semibold flex items-center gap-2 transition-colors"
                    >
                      <BookMarked className="w-3.5 h-3.5 text-brand-600" />
                      <span>{isEn ? 'My Personal Bookshelf' : 'Tủ sách Cá nhân của tôi'}</span>
                    </Link>
                    {user.email && SUPER_ADMIN_EMAILS.includes(user.email.toLowerCase()) && (
                      <Link
                        to="/admin"
                        className="w-full text-left px-4 py-2 text-brand-700 hover:bg-brand-50 font-bold flex items-center gap-2 transition-colors"
                      >
                        <Settings className="w-3.5 h-3.5 text-brand-600" />
                        <span>{isEn ? 'Admin CMS' : 'Quản trị Admin CMS'}</span>
                      </Link>
                    )}
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 text-rose-600 hover:bg-rose-50 font-semibold flex items-center gap-2 transition-colors mt-1"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{t('nav.signOut')}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={signInWithGoogle}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-ink-900 font-semibold text-xs shadow-2xs transition-colors"
                title={t('nav.signInGoogle')}
              >
                <LogIn className="w-3.5 h-3.5 text-brand-600" />
                <span className="hidden sm:inline">{t('nav.signIn')}</span>
              </button>
            )}

            {/* AI Tools Counter Button (visible on small screens where nav ribbon is hidden) */}
            <Link
              to="/ai-tools"
              className="relative p-2.5 hover:bg-brand-50 rounded-xl transition-colors border border-slate-200/80 bg-white hidden sm:inline-flex md:hidden"
              title={`Sàn ${aiTools.length}+ Công cụ AI`}
            >
              <Bot className="w-5 h-5 text-brand-600" />
              <span className="absolute -top-1.5 -right-1.5 bg-ink-900 text-white text-[9px] font-black px-1 min-w-[20px] h-5 rounded-full flex items-center justify-center border-2 border-white shadow-2xs">
                {aiTools.length}
              </span>
            </Link>

            {/* Tools Directory Counter Button (visible on small screens where nav ribbon is hidden) */}
            <Link 
              to="/cong-cu" 
              className="relative p-2.5 hover:bg-brand-50 rounded-xl transition-colors border border-slate-200/80 bg-white md:hidden"
              title={`Sàn ${marketingTools.length}+ Công cụ Marketing & Martech`}
            >
              <Wrench className="w-5 h-5 text-ink-900" />
              <span className="absolute -top-1.5 -right-1.5 bg-brand-600 text-white text-[9px] font-black px-1 min-w-[20px] h-5 rounded-full flex items-center justify-center border-2 border-white shadow-2xs">
                {marketingTools.length}
              </span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 text-ink-900 border border-slate-200"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div ref={mobileSearchRef} className="sm:hidden mt-2.5 relative">
          <form onSubmit={handleSearchSubmit} className="relative">
            <div className="flex items-center bg-white border border-brand-600 rounded-xl overflow-hidden shadow-2xs">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchFocused(true);
                }}
                onFocus={() => setIsSearchFocused(true)}
                placeholder={isEn ? 'Search AI Marketing, SEO, GA4...' : 'Tìm bài viết AI Marketing, SEO, GA4...'}
                className="w-full px-3 py-2 text-xs text-ink-900 placeholder:text-ink-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-slate-400 mr-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="submit"
                className="bg-brand-600 text-white px-3.5 py-2 font-semibold text-xs flex items-center justify-center"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Category & Lab Navigation Ribbon - Full Width */}
      <div ref={navRibbonRef} className="w-full bg-slate-50/80 border-t border-slate-200/80 text-xs hidden md:block">
        <div className="w-full px-4 sm:px-6 lg:px-10 py-2 flex items-center justify-between gap-4 whitespace-nowrap text-ink-700">
          <div className="flex items-center gap-4 lg:gap-6">
            <Link
              to="/"
              className={
                isHomeActive
                  ? activePillClass
                  : 'font-bold text-ink-900 hover:text-brand-600 transition-colors'
              }
            >
              {t('nav.home')}
            </Link>
            <Link
              to="/cong-cu"
              className={`flex items-center gap-1 ${
                isToolsActive
                  ? activePillClass
                  : 'font-extrabold text-brand-600 hover:underline transition-colors'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>{t('nav.toolsHub', { count: marketingTools.length })}</span>
            </Link>
            <Link
              to="/ai-tools"
              className={`flex items-center gap-1 ${
                isAiToolsActive
                  ? activePillClass
                  : 'font-extrabold text-ink-800 hover:text-brand-600 transition-colors'
              }`}
            >
              <Bot className={`w-3.5 h-3.5 ${isAiToolsActive ? 'text-brand-700' : 'text-brand-600'}`} />
              <span>{t('nav.aiToolsHub', { count: aiTools.length })}</span>
            </Link>

            {/* Dropdown: Sách Marketing (Thư viện / Tủ sách Công cộng NFT / Tủ sách Cá nhân) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenNavDropdown(openNavDropdown === 'books' ? null : 'books')}
                className={`flex items-center gap-1 cursor-pointer ${
                  isBooksActive
                    ? activePillClass
                    : 'font-extrabold text-ink-900 hover:text-brand-600 transition-colors'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-600" />
                <span>{isEn ? `BOOKS (${staticBooks.length}+)` : `SÁCH MARKETING (${staticBooks.length}+)`}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openNavDropdown === 'books' ? 'rotate-180' : ''}`} />
              </button>

              {openNavDropdown === 'books' && (
                <div className="absolute left-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 whitespace-normal space-y-1">
                  <Link
                    to="/thu-vien-sach"
                    onClick={() => setOpenNavDropdown(null)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${
                      pathname === '/thu-vien-sach' || pathname.startsWith('/sach/')
                        ? 'bg-brand-50 text-brand-700'
                        : 'hover:bg-slate-50 text-ink-800'
                    }`}
                  >
                    <BookOpen className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">
                        {isEn ? `Marketing Book Library (${staticBooks.length}+)` : `Thư viện Sách Marketing (${staticBooks.length}+)`}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {isEn ? '6 Pillars • Free unlock via VNE Points' : '6 chuyên đề • Mở khóa 0đ bằng VNE Points'}
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/tu-sach-cong-cong"
                    onClick={() => setOpenNavDropdown(null)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${
                      pathname === '/tu-sach-cong-cong' ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-50 text-ink-800'
                    }`}
                  >
                    <Award className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">
                        {isEn ? 'Public 1/1 NFT Bookshelf' : 'Tủ sách Công cộng NFT 1/1'}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {isEn ? 'On-Chain 1-of-1 Book Edition Registry' : 'Sổ cái Sách NFT Độc bản On-Chain'}
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/tu-sach-cua-toi"
                    onClick={() => setOpenNavDropdown(null)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${
                      pathname.startsWith('/tu-sach-cua-toi') ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-50 text-ink-800'
                    }`}
                  >
                    <BookMarked className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">
                        {isEn ? 'My Personal Bookshelf' : 'Tủ sách Cá nhân của tôi'}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {isEn ? 'Reading notes & Daily Quests (+25 VNE)' : 'Ghi chú cảm nhận & Nhiệm vụ đọc +25 VNE'}
                      </div>
                    </div>
                  </Link>
                </div>
              )}
            </div>
            <Link
              to="/blog"
              className={
                isBlogActive && !isCategoryRoute
                  ? activePillClass
                  : 'font-bold text-ink-800 hover:text-brand-600 transition-colors'
              }
            >
              {t('nav.articles', { count: publishedArticles.length })}
            </Link>

            {/* Dropdown: Chuyên mục (10) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenNavDropdown(openNavDropdown === 'categories' ? null : 'categories')}
                className={`flex items-center gap-1 ${
                  isCategoryRoute
                    ? activePillClass
                    : 'font-semibold text-ink-700 hover:text-brand-600 transition-colors'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-brand-600" />
                <span>{t('nav.categories', { count: localizedCategories.length })}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openNavDropdown === 'categories' ? 'rotate-180' : ''}`} />
              </button>

              {openNavDropdown === 'categories' && (
                <div className="absolute left-0 top-full mt-2 w-[420px] bg-white rounded-xl shadow-xl border border-slate-200 p-3 z-50 whitespace-normal">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                      {t('nav.allCategoriesHeading', { count: localizedCategories.length })}
                    </span>
                    <Link
                      to="/blog"
                      onClick={() => setOpenNavDropdown(null)}
                      className="text-[11px] font-bold text-brand-600 hover:underline"
                    >
                      {t('nav.viewAllArticles', { count: publishedArticles.length })}
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {localizedCategories.map((cat) => {
                      const isCatActive = pathname === `/category/${cat.slug}` || pathname === `/danh-muc/${cat.slug}`;
                      return (
                        <Link
                          key={cat.id}
                          to={`/category/${cat.slug}`}
                          onClick={() => setOpenNavDropdown(null)}
                          className={`px-2.5 py-2 rounded-lg text-xs transition-colors flex items-center justify-between ${
                            isCatActive
                              ? 'bg-brand-50 text-brand-700 font-bold border border-brand-200'
                              : 'text-ink-700 hover:bg-slate-50 hover:text-brand-600 font-medium'
                          }`}
                        >
                          <span className="truncate">{cat.shortName}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Dropdown: Thực hành & Lab (3) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenNavDropdown(openNavDropdown === 'labs' ? null : 'labs')}
                className={`flex items-center gap-1 ${
                  isPracticeActive || isAiLabActive || isSimActive
                    ? activePillClass
                    : 'font-bold text-ink-800 hover:text-brand-600 transition-colors'
                }`}
              >
                <FlaskConical className="w-3.5 h-3.5 text-brand-600" />
                <span>{t('nav.practiceAndLab')}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openNavDropdown === 'labs' ? 'rotate-180' : ''}`} />
              </button>

              {openNavDropdown === 'labs' && (
                <div className="absolute left-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 whitespace-normal space-y-1">
                  <Link
                    to="/luyen-tap"
                    onClick={() => setOpenNavDropdown(null)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${
                      isPracticeActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-50 text-ink-800'
                    }`}
                  >
                    <Swords className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">{t('nav.practiceArenaTitle')}</div>
                      <div className="text-[11px] text-ink-500">{t('nav.practiceArenaSub')}</div>
                    </div>
                  </Link>
                  <Link
                    to="/ai-lab"
                    onClick={() => setOpenNavDropdown(null)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${
                      isAiLabActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-50 text-ink-800'
                    }`}
                  >
                    <Sparkles className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">{t('nav.aiLabTitle')}</div>
                      <div className="text-[11px] text-ink-500">{t('nav.aiLabSub')}</div>
                    </div>
                  </Link>
                  <Link
                    to="/mo-phong-marketing"
                    onClick={() => setOpenNavDropdown(null)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${
                      isSimActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-50 text-ink-800'
                    }`}
                  >
                    <FlaskConical className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">{t('nav.budgetSimTitle')}</div>
                      <div className="text-[11px] text-ink-500">{t('nav.budgetSimSub')}</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/gioi-thieu"
              title={t('nav.aboutFull')}
              className={`flex items-center gap-1 ${
                isAboutActive
                  ? activePillClass
                  : 'hover:text-brand-600 transition-colors text-ink-700 font-medium'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t('nav.about')}</span>
            </Link>
          </div>
          <div className="text-[11px] text-ink-500 hidden xl:block shrink-0">
            <span>{t('nav.taglineRight')}</span>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2.5 text-sm">
          {!user ? (
            <button
              onClick={() => {
                signInWithGoogle();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-brand-50 border border-brand-200 text-brand-700 font-bold rounded-xl"
            >
              <LogIn className="w-4 h-4" />
              <span>{t('nav.signInGoogle')}</span>
            </button>
          ) : (
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <UserIcon className="w-4 h-4 text-brand-600" />
                <span className="font-bold text-ink-900 text-xs truncate max-w-[200px]">
                  {user.displayName || user.email}
                </span>
              </div>
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="text-xs text-rose-600 font-bold"
              >
                {t('nav.signOut')}
              </button>
            </div>
          )}

          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-1.5 font-bold ${isHomeActive ? 'bg-brand-50 text-brand-700 px-2.5 rounded-lg border border-brand-200' : 'text-ink-900'}`}
          >
            {isEn ? 'Home' : 'Trang chủ'}
          </Link>
          <Link
            to="/cong-cu"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-1.5 font-extrabold ${isToolsActive ? 'bg-brand-50 text-brand-700 px-2.5 rounded-lg border border-brand-200' : 'text-brand-600'}`}
          >
            {isEn ? `Marketing Tools Hub (${marketingTools.length}+)` : `Sàn Công Cụ Marketing (${marketingTools.length}+)`}
          </Link>
          <Link
            to="/ai-tools"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center gap-1.5 py-1.5 font-extrabold ${isAiToolsActive ? 'bg-brand-50 text-brand-700 px-2.5 rounded-lg border border-brand-200' : 'text-ink-900'}`}
          >
            <Bot className="w-4 h-4 text-brand-600" />
            <span>{isEn ? `AI Tools Hub (${aiTools.length}+)` : `Sàn AI Tools (${aiTools.length}+)`}</span>
          </Link>
          <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-1.5">
            <Link
              to="/thu-vien-sach"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-1.5 font-extrabold text-ink-900"
            >
              <BookOpen className="w-4 h-4 text-brand-600" />
              <span>{isEn ? `Marketing Book Library (${staticBooks.length}+)` : `Thư viện Sách Marketing (${staticBooks.length}+)`}</span>
            </Link>
            <div className="pl-5 space-y-1 text-xs">
              <Link
                to="/tu-sach-cong-cong"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-1.5 py-0.5 font-semibold text-amber-800"
              >
                <Award className="w-3.5 h-3.5 text-amber-600" />
                <span>{isEn ? 'Public 1/1 NFT Bookshelf' : 'Tủ sách Công cộng NFT 1/1'}</span>
              </Link>
              <Link
                to="/tu-sach-cua-toi"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-1.5 py-0.5 font-semibold text-brand-700"
              >
                <BookMarked className="w-3.5 h-3.5 text-brand-600" />
                <span>{isEn ? 'My Personal Bookshelf' : 'Tủ sách Cá nhân của tôi'}</span>
              </Link>
            </div>
          </div>
          <Link
            to="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-1.5 font-bold ${isBlogActive ? 'bg-brand-50 text-brand-700 px-2.5 rounded-lg border border-brand-200' : 'text-ink-900'}`}
          >
            {isEn ? `Articles Library (${publishedArticles.length})` : `Thư viện Bài viết (${publishedArticles.length})`}
          </Link>
          <div className="pl-2 space-y-1 border-l-2 border-slate-100">
            {localizedCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1 text-ink-700 hover:text-brand-600"
              >
                • {cat.name}
              </Link>
            ))}
          </div>
          <Link to="/luyen-tap" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-1.5 py-1.5 font-bold text-brand-700">
            <Swords className="w-4 h-4" />
            <span>{isEn ? 'Practice Arena & Flashcards' : 'Đấu trường Luyện tập & Flashcard'}</span>
          </Link>
          <Link to="/ai-lab" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-1.5 py-1.5 font-bold text-ink-900">
            <Sparkles className="w-4 h-4 text-brand-600" />
            <span>{isEn ? 'AI Lab (Copilot & Project Review)' : 'AI Lab (Hỏi đáp & Chấm đồ án)'}</span>
          </Link>
          <Link to="/mo-phong-marketing" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-1.5 py-1.5 font-bold text-ink-900">
            <FlaskConical className="w-4 h-4 text-brand-600" />
            <span>{isEn ? 'Budget Simulator (MMM)' : 'Lab Mô phỏng Ngân sách (MMM)'}</span>
          </Link>
          <Link to="/web3" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-1.5 py-1.5 font-bold text-amber-700">
            <Coins className="w-4 h-4 text-amber-500" />
            <span>{isEn ? `VNE Points & NFT (${pointsState.totalPoints} VNE)` : `Ví VNE Points & NFT (${pointsState.totalPoints} VNE)`}</span>
          </Link>
          <Link to="/gioi-thieu" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-ink-700">
            {t('nav.aboutFull')}
          </Link>

          <div className="pt-2 border-t border-slate-100 space-y-2 text-xs">
            <a
              href="https://www.youtube.com/watch?v=-FFQdJ3918M&list=PLKmW2URrf3HjXe1Xv5nUlyBtuPmyE8lSt"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-2 px-3 rounded-lg bg-rose-50 text-rose-700 font-semibold border border-rose-200"
            >
              <span>{isEn ? 'Digital Marketing Course (YouTube)' : 'Khóa học Digital Marketing (YouTube)'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://vneconomics.com/kiem-tra-kien-thuc-digital-marketing/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-2 px-3 rounded-lg bg-brand-50 text-brand-700 font-semibold border border-brand-200"
            >
              <span>{isEn ? 'Digital Marketing Competency Quiz' : 'Kiểm tra kiến thức Digital Marketing'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
