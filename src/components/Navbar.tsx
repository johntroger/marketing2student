import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Search, 
  Coffee,
  BookOpen, 
  Menu, 
  X,
  ShieldCheck,
  LogIn,
  LogOut,
  User as UserIcon,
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
  Settings,
  Wallet,
  Briefcase,
  Globe2,
  MapPin,
  AlertTriangle,
  Newspaper,
  Building2,
  LineChart,
  GraduationCap,
  Database,
  Microscope
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  useTranslation,
  localizeArticle,
  localizeToolListItem,
  localizeCategory,
  localizeBook,
} from '../i18n';
import { getPointsState, POINTS_UPDATED_EVENT } from '../services/vnePointsService';
import { getUserAIConfig, AI_UPDATED_EVENT } from '../services/userAIService';
import { KNOWN_MAINNET_CHAIN_IDS } from '../services/web3Contracts';
import { SUPER_ADMIN_EMAILS } from '../services/adminEmails';
import { SIM_LAB_CATALOG } from '../services/simEconomyService';
import catalogStats from '../data/catalogStats.json';
import { categories } from '../data/categories';
import { searchAgencies, searchArticles, searchCaseStudies, searchTools } from '../utils/search';
import { getPublishedArticles } from '../utils/blog';
import type { AgencyListItem, ArticleListItem, CaseStudyListItem, ToolListItem } from '../types';
import type { MarketingBook } from '../services/booksCatalogCore';
import {
  CADENCE_META,
  getCadenceLabel,
  getMarketingNewsList,
  searchMarketingNews,
} from '../services/marketingNewsService';
import type { NewsCadence } from '../types/news';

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
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signInWithGoogle, logout } = useAuth();
  const { lang, isEn, setLanguage, t, tx } = useTranslation();

  const [topSearchQuery, setTopSearchQuery] = useState('');
  const [topSearchOpen, setTopSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [openNavDropdown, setOpenNavDropdown] = useState<'hubs' | 'news' | 'books' | 'caseStudies' | 'categories' | 'labs' | 'openResources' | null>(null);
  const [pointsState, setPointsState] = useState(() => getPointsState());
  const [hasAiKey, setHasAiKey] = useState(() => Boolean(getUserAIConfig().apiKey));
  const [walletAddress, setWalletAddress] = useState<string>('');
  const [walletMainnetDanger, setWalletMainnetDanger] = useState(false);
  const topSearchBoxRef = useRef<HTMLDivElement>(null);
  const navRibbonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenNavDropdown(null);
    setTopSearchOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const syncPts = () => setPointsState(getPointsState());
    const syncAi = () => setHasAiKey(Boolean(getUserAIConfig().apiKey));
    const syncWallet = async () => {
      if (typeof window === 'undefined' || !window.ethereum?.request) {
        setWalletAddress('');
        setWalletMainnetDanger(false);
        return;
      }
      try {
        const accounts = (await window.ethereum.request({ method: 'eth_accounts' })) as string[];
        if (accounts && accounts.length > 0) {
          setWalletAddress(accounts[0]);
          const chainId = (await window.ethereum.request({ method: 'eth_chainId' })) as string;
          setWalletMainnetDanger(KNOWN_MAINNET_CHAIN_IDS.includes(String(chainId || '').toLowerCase()));
        } else {
          setWalletAddress('');
          setWalletMainnetDanger(false);
        }
      } catch {
        setWalletAddress('');
        setWalletMainnetDanger(false);
      }
    };

    void syncWallet();
    const eth =
      typeof window !== 'undefined'
        ? (window.ethereum as
            | {
                on?: (event: string, cb: () => void) => void;
                removeListener?: (event: string, cb: () => void) => void;
              }
            | undefined)
        : undefined;
    const onWalletChange = () => {
      void syncWallet();
    };
    eth?.on?.('accountsChanged', onWalletChange);
    eth?.on?.('chainChanged', onWalletChange);
    window.addEventListener(POINTS_UPDATED_EVENT, syncPts);
    window.addEventListener(AI_UPDATED_EVENT, syncAi);
    window.addEventListener('storage', syncAi);
    return () => {
      eth?.removeListener?.('accountsChanged', onWalletChange);
      eth?.removeListener?.('chainChanged', onWalletChange);
      window.removeEventListener(POINTS_UPDATED_EVENT, syncPts);
      window.removeEventListener(AI_UPDATED_EVENT, syncAi);
      window.removeEventListener('storage', syncAi);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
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
    const q = (customQuery !== undefined ? customQuery : topSearchQuery).trim();
    setTopSearchOpen(false);
    if (q) {
      navigate(`/blog?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/blog');
    }
    window.scrollTo(0, 0);
  };

  const isLocalized = lang !== 'vi';
  const [searchPools, setSearchPools] = useState<{
    articles: ArticleListItem[];
    tools: ToolListItem[];
    books: MarketingBook[];
    caseStudies: CaseStudyListItem[];
    agencies: AgencyListItem[];
    translated: boolean;
  } | null>(null);

  const shouldLoadSearch = topSearchQuery.trim().length >= 2;
  useEffect(() => {
    if (!shouldLoadSearch || (searchPools && (searchPools.translated || !isLocalized))) return;
    let cancelled = false;
    Promise.all([
      import('virtual:m2s/article-list'),
      import('../services/martechToolList').then((m) => (isLocalized ? m.loadMartechToolExtras() : m.martechToolList)),
      import('../services/aiToolList').then((m) => (isLocalized ? m.loadAiToolExtras() : m.aiToolList)),
      import('../services/booksCatalogCore'),
      import('../services/caseStudyList').then((m) => m.loadCaseStudyTranslations()),
      import('../services/agencyList').then((m) => m.loadAgencyExtras()),
    ]).then(([artMod, martechTools, aiTools, booksMod, caseStudies, agencies]) => {
      if (cancelled) return;
      setSearchPools({
        articles: getPublishedArticles(artMod.default),
        tools: [...martechTools, ...aiTools],
        books: booksMod.getStaticMarketingBooks(),
        caseStudies,
        agencies,
        translated: isLocalized,
      });
    });
    return () => {
      cancelled = true;
    };
  }, [shouldLoadSearch, searchPools, isLocalized]);

  const localizedArticlesPool = React.useMemo(
    () =>
      !searchPools
        ? []
        : isLocalized
          ? searchPools.articles.map((a) => localizeArticle(a, lang))
          : searchPools.articles,
    [isLocalized, lang, searchPools],
  );
  const localizedToolsPool = React.useMemo(
    () =>
      !searchPools
        ? []
        : isLocalized
          ? searchPools.tools.map((tl) => localizeToolListItem(tl, lang))
          : searchPools.tools,
    [isLocalized, lang, searchPools],
  );
  const localizedBooksPool = React.useMemo(
    () =>
      !searchPools
        ? []
        : isLocalized
          ? searchPools.books.map((b) => localizeBook(b, lang))
          : searchPools.books,
    [isLocalized, lang, searchPools],
  );
  const localizedCategories = React.useMemo(
    () => (isLocalized ? categories.map((c) => localizeCategory(c, lang)) : categories),
    [isLocalized, lang],
  );
  const localizedNewsPool = React.useMemo(
    () => (shouldLoadSearch ? getMarketingNewsList(lang) : []),
    [lang, shouldLoadSearch],
  );

  const topSearchNews = shouldLoadSearch ? searchMarketingNews(localizedNewsPool, topSearchQuery, 3) : [];
  const topSearchArticles = shouldLoadSearch ? searchArticles(localizedArticlesPool, topSearchQuery, 4) : [];
  const topSearchTools = shouldLoadSearch ? searchTools(localizedToolsPool, topSearchQuery, 4) : [];
  const topSearchAgencies = shouldLoadSearch && searchPools ? searchAgencies(searchPools.agencies, topSearchQuery, 3) : [];
  const topSearchCaseStudies = shouldLoadSearch && searchPools ? searchCaseStudies(searchPools.caseStudies, topSearchQuery, 3) : [];
  const topSearchBooks =
    shouldLoadSearch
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
  const isAgenciesActive = pathname === '/san-agency' || pathname.startsWith('/san-agency/');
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
  const isSimActive = pathname === '/mo-phong-marketing' || pathname.startsWith('/mo-phong-marketing/');
  const isWeb3Active = pathname === '/web3' || pathname === '/vne-points' || pathname.startsWith('/verify/');
  const isCaseStudyActive = pathname === '/case-study' || pathname.startsWith('/case-study/');
  const isNewsActive = pathname === '/tin-tuc-marketing' || pathname.startsWith('/tin-tuc-marketing/');
  const isMarketActive = pathname === '/thi-truong' || pathname.startsWith('/thi-truong/');
  const isBlogActive =
    pathname === '/blog' ||
    pathname.startsWith('/bai-viet/') ||
    isCategoryRoute ||
    (!isHomeActive &&
      !isToolsActive &&
      !isAiToolsActive &&
      !isBooksActive &&
      !isCaseStudyActive &&
      !isNewsActive &&
      !isMarketActive &&
      !isAboutActive &&
      !isPracticeActive &&
      !isAiLabActive &&
      !isSimActive &&
      !isWeb3Active);

  const activePillClass = 'font-extrabold text-brand-700 bg-brand-100/80 hover:bg-brand-200/80 px-2.5 py-0.5 rounded-md border border-brand-200 transition-colors';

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
            <a
              href="https://ko-fi.com/N0X82CP8UB"
              target="_blank"
              rel="noopener noreferrer"
              title={t('topBar.kofiTitle')}
              aria-label={t('topBar.kofiTitle')}
              className="inline-flex items-center gap-1.5 h-7 pl-1 pr-2.5 rounded-full bg-[#72A4F2] hover:bg-[#5f93e6] border border-white/40 text-white text-[11px] font-bold shadow-xs transition-colors shrink-0 whitespace-nowrap"
            >
              <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
                <Coffee className="w-3 h-3 text-[#FF5E5B]" aria-hidden="true" />
              </span>
              <span>{t('topBar.kofi')}</span>
            </a>
            <div
              role="group"
              aria-label={tx({
                vi: 'Chuyển đổi ngôn ngữ Việt / Anh / Trung',
                en: 'Switch language: Vietnamese / English / Chinese',
                zh: '切换语言：越南语 / 英语 / 简体中文',
              })}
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
              <button
                type="button"
                onClick={() => setLanguage('zh')}
                className={`px-2 py-1 rounded-full transition-colors cursor-pointer ${
                  lang === 'zh' ? 'bg-white text-[#146EBE] shadow-xs' : 'text-white/85 hover:text-white'
                }`}
              >
                🇨🇳 中文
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
                  {topSearchNews.length === 0 &&
                  topSearchTools.length === 0 &&
                  topSearchAgencies.length === 0 &&
                  topSearchArticles.length === 0 &&
                  topSearchBooks.length === 0 &&
                  topSearchCaseStudies.length === 0 ? (
                    <div className="p-3 text-xs text-ink-500">
                      {tx({
                        vi: `Không tìm thấy kết quả phù hợp cho “${topSearchQuery}”.`,
                        en: `No results found for "${topSearchQuery}".`,
                        zh: `未找到与“${topSearchQuery}”匹配的结果。`,
                      })}
                    </div>
                  ) : (
                    <ul className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                      {topSearchNews.map((nw) => (
                        <li key={`top-news-${nw.slug}`}>
                          <button
                            type="button"
                            onClick={() => {
                              navigate(`/tin-tuc-marketing/${nw.slug}`);
                              setTopSearchOpen(false);
                              setTopSearchQuery('');
                            }}
                            className="w-full text-left px-3.5 py-2.5 hover:bg-brand-50/60 transition-colors cursor-pointer"
                          >
                            <div className="text-[10px] font-bold uppercase text-sky-700">
                              {tx({ vi: 'Tin tức Marketing', en: 'Marketing News', zh: '营销资讯' })} • {getCadenceLabel(nw.cadence, lang, true)} {nw.period_key}
                            </div>
                            <div className="text-xs font-semibold line-clamp-1">{nw.title}</div>
                          </button>
                        </li>
                      ))}
                      {topSearchCaseStudies.map((cs) => (
                        <li key={`top-case-${cs.slug}`}>
                          <button
                            type="button"
                            onClick={() => {
                              navigate(`/case-study/${cs.slug}`);
                              setTopSearchOpen(false);
                              setTopSearchQuery('');
                            }}
                            className="w-full text-left px-3.5 py-2.5 hover:bg-brand-50/60 transition-colors cursor-pointer"
                          >
                            <div className="text-[10px] font-bold uppercase text-rose-700">
                              Case Study • {cs.brand}
                            </div>
                            <div className="text-xs font-semibold line-clamp-1">
                              {isLocalized && cs.titleEn ? cs.titleEn : cs.title}
                            </div>
                          </button>
                        </li>
                      ))}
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
                              {tx({ vi: 'Sách Marketing', en: 'Book', zh: '营销图书' })}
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
                      {topSearchAgencies.map((ag) => (
                        <li key={`top-agency-${ag.slug}`}>
                          <button
                            type="button"
                            onClick={() => {
                              navigate(`/san-agency/${ag.slug}`);
                              setTopSearchOpen(false);
                              setTopSearchQuery('');
                            }}
                            className="w-full text-left px-3.5 py-2.5 hover:bg-brand-50/60 transition-colors cursor-pointer"
                          >
                            <div className="text-[10px] font-bold uppercase text-indigo-700">
                              Agency • {isLocalized ? ag.categoryEn : ag.category}
                            </div>
                            <div className="text-xs font-semibold line-clamp-1">{ag.name}</div>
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
                              {tx({ vi: 'Bài viết', en: 'Article', zh: '文章' })}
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
              <img src="/logo-vneconomics.png" alt="Marketing2Student - vneconomics" className="w-full h-full object-contain rounded-lg" />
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

          {/* Right Actions: AI Key + Testnet Wallet + VNE Points + Auth + Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              to="/ai-lab"
              title={
                hasAiKey
                  ? tx({
                      vi: 'Đã kết nối Trợ lý AI cá nhân',
                      en: 'Personal AI Assistant connected',
                      zh: '已连接个人 AI 助手',
                    })
                  : tx({
                      vi: 'Kết nối Trợ lý AI cá nhân miễn phí (Gemini / OpenAI)',
                      en: 'Connect your free personal AI Assistant (Gemini / OpenAI)',
                      zh: '连接免费个人 AI 助手（Gemini / OpenAI）',
                    })
              }
              className={`hidden sm:inline-flex items-center gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                hasAiKey
                  ? 'border-emerald-500/50 bg-emerald-50 text-emerald-800 hover:border-emerald-500'
                  : 'border-slate-200 bg-slate-50/80 text-ink-800 hover:border-emerald-500/60 hover:bg-emerald-50/40'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="hidden xl:inline">{tx({ vi: 'Trợ lý AI', en: 'AI Key', zh: 'AI 助手' })}</span>
              <span
                className={`w-2 h-2 rounded-full ${
                  hasAiKey ? 'bg-emerald-500 ring-2 ring-emerald-500/25' : 'bg-slate-300'
                }`}
              />
            </Link>

            <Link
              to="/web3"
              title={
                walletMainnetDanger
                  ? tx({
                      vi: 'Cảnh báo: Đang ở Mainnet — hãy chuyển sang Testnet 0đ',
                      en: 'Warning: Mainnet detected — switch to Base Sepolia or Cardano Preprod Testnet',
                      zh: '警告：检测到主网 — 请切换至 Base Sepolia 或 Cardano Preprod 测试网',
                    })
                  : walletAddress
                    ? tx({
                        vi: `Đã kết nối Ví Testnet: ${walletAddress}`,
                        en: `Connected Testnet Wallet: ${walletAddress}`,
                        zh: `已连接测试网钱包：${walletAddress}`,
                      })
                    : tx({
                        vi: 'Kết nối Ví Blockchain Testnet 0đ (EVM & Cardano)',
                        en: 'Connect 0-Cost Testnet Wallet (EVM & Cardano)',
                        zh: '连接零成本测试网钱包（EVM & Cardano）',
                      })
              }
              className={`hidden sm:inline-flex items-center gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                walletMainnetDanger
                  ? 'border-red-500/60 bg-red-50 text-red-700 hover:border-red-500'
                  : walletAddress
                    ? 'border-emerald-500/50 bg-emerald-50 text-emerald-800 hover:border-emerald-500'
                    : 'border-slate-200 bg-slate-50/80 text-ink-800 hover:border-brand-600/50 hover:bg-brand-50/40'
              }`}
            >
              <Wallet
                className={`w-3.5 h-3.5 shrink-0 ${
                  walletMainnetDanger
                    ? 'text-red-600'
                    : walletAddress
                      ? 'text-emerald-600'
                      : 'text-[#146EBE]'
                }`}
              />
              <span className={`hidden xl:inline ${walletAddress ? 'font-mono text-[11px]' : ''}`}>
                {walletMainnetDanger
                  ? 'Mainnet!'
                  : walletAddress
                    ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
                    : tx({ vi: 'Ví Testnet', en: 'Testnet Wallet', zh: '测试网钱包' })}
              </span>
              <span
                className={`w-2 h-2 rounded-full ${
                  walletMainnetDanger
                    ? 'bg-red-500 ring-2 ring-red-500/25'
                    : walletAddress
                      ? 'bg-emerald-500 ring-2 ring-emerald-500/25'
                      : 'bg-slate-300'
                }`}
              />
            </Link>

            <Link
              to="/web3"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#146EBE] hover:bg-[#0f5ba0] text-white font-bold text-xs shadow-xs transition-colors shrink-0"
              title={tx({
                vi: `Ví VNE Points (${pointsState.tierTitle}) • Đổi Prompt Pack & Chứng chỉ NFT`,
                en: `VNE Points Wallet (${pointsState.tierTitle}) • Unlock Prompt Packs & Testnet NFTs`,
                zh: `VNE 积分钱包（${pointsState.tierTitle}）• 兑换提示词包与测试网 NFT 证书`,
              })}
            >
              <Coins className="w-3.5 h-3.5 text-amber-300" />
              <span className="tabular-nums">{pointsState.totalPoints} VNE</span>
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
                      <span>{tx({ vi: 'Tủ sách Cá nhân của tôi', en: 'My Personal Bookshelf', zh: '我的个人书架' })}</span>
                    </Link>
                    {user.email && SUPER_ADMIN_EMAILS.includes(user.email.toLowerCase()) && (
                      <Link
                        to="/admin"
                        className="w-full text-left px-4 py-2 text-brand-700 hover:bg-brand-50 font-bold flex items-center gap-2 transition-colors"
                      >
                        <Settings className="w-3.5 h-3.5 text-brand-600" />
                        <span>{tx({ vi: 'Quản trị Admin CMS', en: 'Admin CMS', zh: '后台管理 CMS' })}</span>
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
              title={tx({
                vi: `Sàn ${catalogStats.aiTools}+ Công cụ AI`,
                en: `AI Tools Hub (${catalogStats.aiTools}+)`,
                zh: `AI 工具库（${catalogStats.aiTools}+）`,
              })}
            >
              <Bot className="w-5 h-5 text-brand-600" />
              <span className="absolute -top-1.5 -right-1.5 bg-ink-900 text-white text-[9px] font-black px-1 min-w-[20px] h-5 rounded-full flex items-center justify-center border-2 border-white shadow-2xs">
                {catalogStats.aiTools}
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
      </div>

      {/* Category & Lab Navigation Ribbon - Full Width */}
      <div ref={navRibbonRef} className="w-full bg-slate-50/80 border-t border-slate-200/80 text-xs hidden md:block">
        <div className="w-full px-4 sm:px-6 lg:px-10 py-2 flex items-center justify-between gap-3 whitespace-nowrap text-ink-700">
          <div className="flex items-center gap-2.5 lg:gap-4 min-w-0">
            <Link
              to="/"
              className={
                isHomeActive
                  ? activePillClass
                  : 'font-bold uppercase tracking-[0.01em] text-ink-900 hover:text-brand-600 transition-colors'
              }
            >
              {t('nav.home')}
            </Link>

            {/* Dropdown: Sàn & Công cụ (Martech / AI Tools / Agency) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenNavDropdown(openNavDropdown === 'hubs' ? null : 'hubs')}
                className={`flex items-center gap-1 cursor-pointer uppercase tracking-[0.01em] ${
                  isToolsActive || isAiToolsActive || isAgenciesActive
                    ? activePillClass
                    : 'font-bold text-ink-900 hover:text-brand-600 transition-colors'
                }`}
              >
                <Wrench className="w-3.5 h-3.5 text-brand-600" />
                <span>{tx({ vi: 'SÀN & CÔNG CỤ', en: 'HUBS & TOOLS', zh: '工具与平台' })}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openNavDropdown === 'hubs' ? 'rotate-180' : ''}`} />
              </button>

              {openNavDropdown === 'hubs' && (
                <div className="absolute left-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 whitespace-normal space-y-1">
                  <Link
                    to="/cong-cu"
                    onClick={() => setOpenNavDropdown(null)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${
                      isToolsActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-50 text-ink-800'
                    }`}
                  >
                    <Wrench className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">
                        {tx({
                          vi: `Sàn Công Cụ Marketing (${catalogStats.marketingTools}+)`,
                          en: `Marketing Tools Hub (${catalogStats.marketingTools}+)`,
                          zh: `营销工具库（${catalogStats.marketingTools}+）`,
                        })}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {tx({
                          vi: 'SEO, Analytics, CRM, Thiết kế & Martech VN',
                          en: 'SEO, Analytics, CRM, Design & VN Martech',
                          zh: 'SEO、数据分析、CRM、设计与本土营销工具',
                        })}
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/ai-tools"
                    onClick={() => setOpenNavDropdown(null)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${
                      isAiToolsActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-50 text-ink-800'
                    }`}
                  >
                    <Bot className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">
                        {tx({
                          vi: `Sàn AI Tools (${catalogStats.aiTools}+)`,
                          en: `AI Tools Hub (${catalogStats.aiTools}+)`,
                          zh: `AI 工具库（${catalogStats.aiTools}+）`,
                        })}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {tx({
                          vi: 'Chatbot, Nghiên cứu học thuật, Ảnh, Video & Agent',
                          en: 'Chatbots, Academic AI, Image, Video & Agents',
                          zh: '对话助手、学术研究、图像、视频与智能体',
                        })}
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/san-agency"
                    onClick={() => setOpenNavDropdown(null)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${
                      isAgenciesActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-50 text-ink-800'
                    }`}
                  >
                    <Building2 className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">
                        {tx({
                          vi: `Sàn Agency Việt Nam (${catalogStats.agencies}+)`,
                          en: `Vietnam Agency Hub (${catalogStats.agencies}+)`,
                          zh: `越南代理商名录（${catalogStats.agencies}+）`,
                        })}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {tx({
                          vi: 'Creative, Digital, PR, Media & Cơ hội thực tập',
                          en: 'Creative, Digital, PR, Media & Internships',
                          zh: '创意、数字、公关、媒介与实习机会',
                        })}
                      </div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Dropdown: Sách Marketing (Thư viện / Tủ sách Công cộng NFT / Tủ sách Cá nhân) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenNavDropdown(openNavDropdown === 'books' ? null : 'books')}
                className={`flex items-center gap-1 cursor-pointer uppercase tracking-[0.01em] ${
                  isBooksActive
                    ? activePillClass
                    : 'font-bold text-ink-900 hover:text-brand-600 transition-colors'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-600" />
                <span>{tx({ vi: 'SÁCH', en: 'BOOKS', zh: '图书' })}</span>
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
                        {tx({
                          vi: `Thư viện Sách Marketing (${catalogStats.books}+)`,
                          en: `Marketing Book Library (${catalogStats.books}+)`,
                          zh: `营销图书库（${catalogStats.books}+）`,
                        })}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {tx({
                          vi: '6 chuyên đề • Mở khóa 0đ bằng VNE Points',
                          en: '6 Pillars • Free unlock via VNE Points',
                          zh: '6 大专栏 • 使用 VNE 积分免费解锁',
                        })}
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
                        {tx({
                          vi: 'Tủ sách Công cộng NFT 1/1',
                          en: 'Public 1/1 NFT Bookshelf',
                          zh: '公共 1/1 NFT 书架',
                        })}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {tx({
                          vi: 'Sổ cái Sách NFT Độc bản On-Chain',
                          en: 'On-Chain 1-of-1 Book Edition Registry',
                          zh: '链上独版 1/1 NFT 图书登记册',
                        })}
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
                        {tx({
                          vi: 'Tủ sách Cá nhân của tôi',
                          en: 'My Personal Bookshelf',
                          zh: '我的个人书架',
                        })}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {tx({
                          vi: 'Ghi chú cảm nhận & Nhiệm vụ đọc +25 VNE',
                          en: 'Reading notes & Daily Quests (+25 VNE)',
                          zh: '读书笔记与每日任务（+25 VNE）',
                        })}
                      </div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Dropdown: Tin tức & Số liệu Thị trường */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenNavDropdown(openNavDropdown === 'news' ? null : 'news')}
                className={`flex items-center gap-1 cursor-pointer uppercase tracking-[0.01em] ${
                  isNewsActive || isMarketActive
                    ? activePillClass
                    : 'font-bold text-ink-900 hover:text-brand-600 transition-colors'
                }`}
              >
                <Newspaper className="w-3.5 h-3.5 text-sky-600" />
                <span>{tx({ vi: 'TIN & THỊ TRƯỜNG', en: 'NEWS & MARKET', zh: '资讯与市场' })}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openNavDropdown === 'news' ? 'rotate-180' : ''}`} />
              </button>

              {openNavDropdown === 'news' && (
                <div className="absolute left-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 whitespace-normal space-y-1">
                  <Link
                    to="/tin-tuc-marketing"
                    onClick={() => setOpenNavDropdown(null)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${
                      pathname === '/tin-tuc-marketing' ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-50 text-ink-800'
                    }`}
                  >
                    <Newspaper className="w-4 h-4 text-[#146EBE] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">
                        {tx({
                          vi: 'Tất cả Tin tức Marketing',
                          en: 'All Marketing News',
                          zh: '全部营销资讯',
                        })}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {tx({
                          vi: 'Tổng hợp Ngày – Tuần – Tháng – Năm',
                          en: 'Daily, Weekly, Monthly & Annual Charts',
                          zh: '每日 / 每周 / 每月 / 年度数据综述',
                        })}
                      </div>
                    </div>
                  </Link>
                  <div className="grid grid-cols-2 gap-1 pt-1 border-t border-slate-100">
                    {(['daily', 'weekly', 'monthly', 'yearly'] as NewsCadence[]).map((cad) => (
                      <Link
                        key={cad}
                        to={CADENCE_META[cad].path}
                        onClick={() => setOpenNavDropdown(null)}
                        className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                          pathname === CADENCE_META[cad].path
                            ? 'bg-brand-50 text-brand-700 font-bold'
                            : 'text-ink-700 hover:bg-slate-50 hover:text-brand-600'
                        }`}
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: CADENCE_META[cad].accentColor }}
                        />
                        <span>{getCadenceLabel(cad, lang)}</span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    to="/thi-truong"
                    onClick={() => setOpenNavDropdown(null)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors border-t border-slate-100 mt-1 ${
                      isMarketActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-50 text-ink-800'
                    }`}
                  >
                    <LineChart className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">
                        {tx({ vi: 'Số liệu thị trường marketing', en: 'Marketing Market Data', zh: '营销市场数据' })}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {tx({
                          vi: 'Báo cáo, biểu đồ & xu hướng ngành',
                          en: 'Reports, charts & industry trends',
                          zh: '报告、图表与行业趋势',
                        })}
                      </div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Dropdown: Case Study Kinh điển */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenNavDropdown(openNavDropdown === 'caseStudies' ? null : 'caseStudies')}
                className={`flex items-center gap-1 cursor-pointer uppercase tracking-[0.01em] ${
                  isCaseStudyActive
                    ? activePillClass
                    : 'font-bold text-ink-900 hover:text-brand-600 transition-colors'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5 text-rose-600" />
                <span>{tx({ vi: 'CASE STUDY', en: 'CASE STUDY', zh: '案例库' })}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openNavDropdown === 'caseStudies' ? 'rotate-180' : ''}`} />
              </button>

              {openNavDropdown === 'caseStudies' && (
                <div className="absolute left-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 whitespace-normal space-y-1">
                  <Link
                    to="/case-study"
                    onClick={() => setOpenNavDropdown(null)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${
                      pathname === '/case-study' ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-50 text-ink-800'
                    }`}
                  >
                    <Briefcase className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">
                        {tx({
                          vi: `Tất cả Case Study Kinh điển (${catalogStats.caseStudies})`,
                          en: `All Marketing Case Studies (${catalogStats.caseStudies})`,
                          zh: `全部经典案例库（${catalogStats.caseStudies}）`,
                        })}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {tx({
                          vi: 'Giải phẫu Insight 3 lớp • Ghế nóng CMO (+10 VNE)',
                          en: '3-Layer Insight • CMO Hot Seat (+10 VNE)',
                          zh: '三层洞察解析 • CMO 决策室（+10 VNE）',
                        })}
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/case-study?scope=vietnam-asia"
                    onClick={() => setOpenNavDropdown(null)}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-slate-50 text-ink-800 transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">
                        {tx({
                          vi: 'Thương hiệu Việt Nam & Châu Á',
                          en: 'Vietnam & Asia Brands',
                          zh: '越南与亚洲品牌案例',
                        })}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {tx({
                          vi: "Biti's Hunter, Vinamilk, Điện Máy Xanh, MoMo, Grab",
                          en: "Biti's Hunter, Vinamilk, Dien May Xanh, MoMo, Grab",
                          zh: "Biti's Hunter, Vinamilk, Dien May Xanh, MoMo, Grab",
                        })}
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/case-study?scope=global"
                    onClick={() => setOpenNavDropdown(null)}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-slate-50 text-ink-800 transition-colors"
                  >
                    <Globe2 className="w-4 h-4 text-sky-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">
                        {tx({
                          vi: 'Kinh điển Thế giới & Giáo trình',
                          en: 'Global Textbook Classics',
                          zh: '全球经典教材案例',
                        })}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        Dove, Coca-Cola, Nike, Spotify Wrapped
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/case-study?outcome=failure"
                    onClick={() => setOpenNavDropdown(null)}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-amber-50/70 text-ink-800 transition-colors"
                  >
                    <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-amber-900">
                        {tx({
                          vi: 'Bài học Thất bại & Tái cấu trúc',
                          en: 'Classic Failures & Restructuring',
                          zh: '经典失败与重组教训',
                        })}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {isEn ? 'New Coke, Kodak, The Coffee House' : 'New Coke, Kodak, The Coffee House'}
                      </div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Dropdown: Bài viết & Chuyên mục (10) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenNavDropdown(openNavDropdown === 'categories' ? null : 'categories')}
                className={`flex items-center gap-1 cursor-pointer uppercase tracking-[0.01em] ${
                  isBlogActive
                    ? activePillClass
                    : 'font-bold text-ink-900 hover:text-brand-600 transition-colors'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-brand-600" />
                <span>{t('nav.articles', { count: catalogStats.publishedArticles })}</span>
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
                      {t('nav.viewAllArticles', { count: catalogStats.publishedArticles })}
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
                className={`flex items-center gap-1 cursor-pointer uppercase tracking-[0.01em] ${
                  isPracticeActive || isAiLabActive || isSimActive
                    ? activePillClass
                    : 'font-bold text-ink-900 hover:text-brand-600 transition-colors'
                }`}
              >
                <FlaskConical className="w-3.5 h-3.5 text-brand-600" />
                <span>{t('nav.practiceAndLab')}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openNavDropdown === 'labs' ? 'rotate-180' : ''}`} />
              </button>

              {openNavDropdown === 'labs' && (
                <div className="absolute left-0 top-full mt-2 w-[480px] bg-white rounded-xl shadow-xl border border-slate-200 p-2.5 z-50 whitespace-normal space-y-1.5">
                  <div className="grid grid-cols-1 gap-1">
                    <Link
                      to="/luyen-tap"
                      onClick={() => setOpenNavDropdown(null)}
                      className={`flex items-start gap-2.5 p-2 rounded-lg transition-colors ${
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
                      className={`flex items-start gap-2.5 p-2 rounded-lg transition-colors ${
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
                      className={`flex items-start gap-2.5 p-2 rounded-lg transition-colors ${
                        pathname === '/mo-phong-marketing' ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-50 text-ink-800'
                      }`}
                    >
                      <FlaskConical className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                      <div>
                        <div className="text-xs font-bold">
                          {tx({
                            vi: 'Trung tâm Mô phỏng Marketing (6 Phòng Lab)',
                            en: 'Marketing Simulation Hub (6 Labs)',
                            zh: '营销模拟中心（6 个实验室）',
                          })}
                        </div>
                        <div className="text-[11px] text-ink-500">
                          {tx({
                            vi: 'Thực hành nhập vai CMO bằng VNE Points & Xuất Phụ lục Đồ án',
                            en: 'CMO Simternship powered by VNE Points',
                            zh: '使用 VNE 积分进行 CMO 角色模拟与报告导出',
                          })}
                        </div>
                      </div>
                    </Link>
                  </div>

                  <div className="pt-2 mt-1 border-t border-slate-100">
                    <div className="px-2 pb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-ink-400">
                      {tx({
                        vi: 'Truy cập nhanh 6 Phòng Lab Mô phỏng',
                        en: 'Direct Simulation Labs',
                        zh: '直达 6 个模拟实验室',
                      })}
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {SIM_LAB_CATALOG.map((lab) => {
                        const labPath = `/mo-phong-marketing/${lab.slug}`;
                        const active = pathname === labPath;
                        return (
                          <Link
                            key={lab.slug}
                            to={labPath}
                            onClick={() => setOpenNavDropdown(null)}
                            className={`px-2.5 py-2 rounded-lg text-[11px] transition-colors block ${
                              active
                                ? 'bg-brand-50 text-brand-700 font-bold border border-brand-200'
                                : 'text-ink-700 hover:bg-slate-50 hover:text-brand-600'
                            }`}
                          >
                            <div className="font-bold truncate">{tx({ vi: lab.titleVi, en: lab.titleEn, zh: lab.titleZh })}</div>
                            <div className="text-[10px] text-ink-400 truncate">
                              {tx({ vi: lab.badgeVi, en: lab.badgeEn, zh: lab.badgeZh })} • {tx({ vi: lab.roundsLabelVi, en: lab.roundsLabelEn, zh: lab.roundsLabelZh })}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Dropdown: Tài nguyên mở (Khóa học mở, Kho dữ liệu mở & Nghiên cứu khoa học) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenNavDropdown(openNavDropdown === 'openResources' ? null : 'openResources')}
                className="flex items-center gap-1 cursor-pointer uppercase tracking-[0.01em] font-bold text-ink-900 hover:text-brand-600 transition-colors"
              >
                <GraduationCap className="w-3.5 h-3.5 text-brand-600" />
                <span>{tx({ vi: 'TÀI NGUYÊN MỞ', en: 'OPEN RESOURCES', zh: '开放资源' })}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openNavDropdown === 'openResources' ? 'rotate-180' : ''}`} />
              </button>

              {openNavDropdown === 'openResources' && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 whitespace-normal space-y-1">
                  <a
                    href="https://staging-store.vneconomics.com/lms"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpenNavDropdown(null)}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-slate-50 text-ink-800 transition-colors"
                  >
                    <GraduationCap className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold flex items-center gap-1">
                        <span>{tx({ vi: 'Khóa học mở', en: 'Open Courses', zh: '开放课程' })}</span>
                        <ExternalLink className="w-3 h-3 text-ink-400" />
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {tx({
                          vi: 'Hệ thống học tập trực tuyến VNEconomics LMS',
                          en: 'VNEconomics LMS online learning portal',
                          zh: 'VNEconomics LMS 在线学习平台',
                        })}
                      </div>
                    </div>
                  </a>
                  <a
                    href="https://vnresearch-dictionary.vercel.app/data"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpenNavDropdown(null)}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-slate-50 text-ink-800 transition-colors"
                  >
                    <Database className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold flex items-center gap-1">
                        <span>{tx({ vi: 'Kho dữ liệu mở', en: 'Open Data Hub', zh: '开放数据库' })}</span>
                        <ExternalLink className="w-3 h-3 text-ink-400" />
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {tx({
                          vi: 'Bộ dữ liệu phục vụ nghiên cứu & thực hành',
                          en: 'Datasets for research and practice',
                          zh: '用于研究与实战的数据集',
                        })}
                      </div>
                    </div>
                  </a>
                  <a
                    href="https://vnresearch-dictionary.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpenNavDropdown(null)}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-slate-50 text-ink-800 transition-colors"
                  >
                    <Microscope className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold flex items-center gap-1">
                        <span>{tx({ vi: 'Nghiên cứu khoa học', en: 'Scientific Research', zh: '科学研究' })}</span>
                        <ExternalLink className="w-3 h-3 text-ink-400" />
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {tx({
                          vi: 'Từ điển & tài nguyên nghiên cứu học thuật',
                          en: 'Academic research dictionary and resources',
                          zh: '学术研究词典与科研资源',
                        })}
                      </div>
                    </div>
                  </a>
                </div>
              )}
            </div>

            <Link
              to="/gioi-thieu"
              title={t('nav.aboutFull')}
              className={`flex items-center gap-1 uppercase tracking-[0.01em] ${
                isAboutActive
                  ? activePillClass
                  : 'hover:text-brand-600 transition-colors text-ink-700 font-bold'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t('nav.about')}</span>
            </Link>
          </div>
          <div className="text-[11px] text-ink-500 hidden min-[1600px]:block shrink-0">
            <span>{t('nav.taglineRight')}</span>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 pt-4 pb-8 space-y-2.5 text-sm max-h-[calc(100dvh-108px)] overflow-y-auto overscroll-contain shadow-xl">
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
              {tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}
            </Link>
            <Link
              to="/cong-cu"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-1.5 font-extrabold ${isToolsActive ? 'bg-brand-50 text-brand-700 px-2.5 rounded-lg border border-brand-200' : 'text-brand-600'}`}
            >
              {tx({ vi: 'Sàn Công Cụ Marketing', en: 'Marketing Tools Hub', zh: '营销工具库' })}
            </Link>
            <Link
              to="/ai-tools"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-1.5 py-1.5 font-extrabold ${isAiToolsActive ? 'bg-brand-50 text-brand-700 px-2.5 rounded-lg border border-brand-200' : 'text-ink-900'}`}
            >
              <Bot className="w-4 h-4 text-brand-600" />
              <span>{tx({ vi: 'Sàn AI Tools', en: 'AI Tools Hub', zh: 'AI 工具库' })}</span>
            </Link>
            <Link
              to="/san-agency"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-1.5 py-1.5 font-extrabold ${isAgenciesActive ? 'bg-brand-50 text-brand-700 px-2.5 rounded-lg border border-brand-200' : 'text-ink-900'}`}
            >
              <Building2 className="w-4 h-4 text-indigo-600" />
              <span>{tx({ vi: `Sàn Agency Việt Nam (${catalogStats.agencies}+)`, en: `Vietnam Agency Hub (${catalogStats.agencies}+)`, zh: `越南 Agency 名录（${catalogStats.agencies}+）` })}</span>
            </Link>
            <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-1.5">
              <Link
                to="/thu-vien-sach"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-1.5 font-extrabold text-ink-900"
              >
                <BookOpen className="w-4 h-4 text-brand-600" />
                <span>{tx({ vi: 'Thư viện Sách Marketing', en: 'Marketing Book Library', zh: '营销图书库' })}</span>
              </Link>
              <div className="pl-5 space-y-1 text-xs">
                <Link
                  to="/tu-sach-cong-cong"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-1.5 py-0.5 font-semibold text-amber-800"
                >
                  <Award className="w-3.5 h-3.5 text-amber-600" />
                  <span>{tx({ vi: 'Tủ sách Công cộng NFT 1/1', en: 'Public 1/1 NFT Bookshelf', zh: '公共 1/1 NFT 书架' })}</span>
                </Link>
                <Link
                  to="/tu-sach-cua-toi"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-1.5 py-0.5 font-semibold text-brand-700"
                >
                  <BookMarked className="w-3.5 h-3.5 text-brand-600" />
                  <span>{tx({ vi: 'Tủ sách Cá nhân của tôi', en: 'My Personal Bookshelf', zh: '我的个人书架' })}</span>
                </Link>
              </div>
            </div>
            <Link
              to="/tin-tuc-marketing"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-1.5 py-1.5 font-extrabold ${isNewsActive ? 'bg-brand-50 text-brand-700 px-2.5 rounded-lg border border-brand-200' : 'text-ink-900'}`}
            >
              <Newspaper className="w-4 h-4 text-sky-600" />
              <span>{tx({ vi: 'Tin tức Marketing (Ngày • Tuần • Tháng • Năm)', en: 'Marketing News (4 Cadences)', zh: '营销资讯（日 / 周 / 月 / 年）' })}</span>
            </Link>
            <Link
              to="/thi-truong"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-1.5 py-1.5 font-extrabold ${isMarketActive ? 'bg-brand-50 text-brand-700 px-2.5 rounded-lg border border-brand-200' : 'text-ink-900'}`}
            >
              <LineChart className="w-4 h-4 text-emerald-600" />
              <span>{tx({ vi: 'Số liệu thị trường marketing', en: 'Marketing Market Data', zh: '营销市场数据' })}</span>
            </Link>
            <Link
              to="/case-study"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-1.5 py-1.5 font-extrabold ${isCaseStudyActive ? 'bg-brand-50 text-brand-700 px-2.5 rounded-lg border border-brand-200' : 'text-ink-900'}`}
            >
              <Briefcase className="w-4 h-4 text-rose-600" />
              <span>{tx({ vi: 'Case Study Kinh điển', en: 'Case Studies', zh: '经典案例库' })}</span>
            </Link>
            <Link
              to="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-1.5 font-bold ${isBlogActive ? 'bg-brand-50 text-brand-700 px-2.5 rounded-lg border border-brand-200' : 'text-ink-900'}`}
            >
              {tx({ vi: 'Thư viện Bài viết', en: 'Articles Library', zh: '文章知识库' })}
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
            <span>{tx({ vi: 'Đấu trường Luyện tập & Flashcard', en: 'Practice Arena & Flashcards', zh: '实战竞技场与闪卡' })}</span>
          </Link>
          <Link to="/ai-lab" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-1.5 py-1.5 font-bold text-ink-900">
            <Sparkles className="w-4 h-4 text-brand-600" />
            <span>{tx({ vi: 'AI Lab (Hỏi đáp & Chấm đồ án)', en: 'AI Lab (Copilot & Project Review)', zh: 'AI 实验室（助手与项目评审）' })}</span>
          </Link>
          <Link to="/mo-phong-marketing" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-1.5 py-1.5 font-bold text-ink-900">
            <FlaskConical className="w-4 h-4 text-brand-600" />
            <span>{tx({ vi: 'Trung tâm Mô phỏng Marketing (6 Labs)', en: 'Marketing Simulation Hub (6 Labs)', zh: '营销模拟中心（6 个实验室）' })}</span>
          </Link>
          <div className="pl-5 space-y-1 text-xs border-l-2 border-slate-100">
            {SIM_LAB_CATALOG.map((lab) => (
              <Link
                key={lab.slug}
                to={`/mo-phong-marketing/${lab.slug}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-0.5 text-ink-700 hover:text-brand-600 font-medium"
              >
                • {tx({ vi: lab.titleVi, en: lab.titleEn, zh: lab.titleZh })}
              </Link>
            ))}
          </div>
          <Link to="/web3" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-1.5 py-1.5 font-bold text-amber-700">
            <Coins className="w-4 h-4 text-amber-500" />
            <span>{tx({ vi: `Ví VNE Points & NFT (${pointsState.totalPoints} VNE)`, en: `VNE Points & NFT (${pointsState.totalPoints} VNE)`, zh: `VNE 积分与 NFT 钱包（${pointsState.totalPoints} VNE）` })}</span>
          </Link>
          <a
            href="https://staging-store.vneconomics.com/lms"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-1.5 font-bold text-brand-700"
          >
            <span className="flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-brand-600" />
              <span>{tx({ vi: 'Khóa học mở', en: 'Open Courses', zh: '开放课程' })}</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-ink-400" />
          </a>
          <a
            href="https://vnresearch-dictionary.vercel.app/data"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-1.5 font-bold text-brand-700"
          >
            <span className="flex items-center gap-1.5">
              <Database className="w-4 h-4 text-brand-600" />
              <span>{tx({ vi: 'Kho dữ liệu mở', en: 'Open Data Hub', zh: '开放数据库' })}</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-ink-400" />
          </a>
          <a
            href="https://vnresearch-dictionary.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-1.5 font-bold text-brand-700"
          >
            <span className="flex items-center gap-1.5">
              <Microscope className="w-4 h-4 text-indigo-600" />
              <span>{tx({ vi: 'Nghiên cứu khoa học', en: 'Scientific Research', zh: '科学研究' })}</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-ink-400" />
          </a>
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
              <span>{tx({ vi: 'Khóa học Digital Marketing (YouTube)', en: 'Digital Marketing Course (YouTube)', zh: '数字营销课程（YouTube）' })}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://vneconomics.com/kiem-tra-kien-thuc-digital-marketing/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-2 px-3 rounded-lg bg-brand-50 text-brand-700 font-semibold border border-brand-200"
            >
              <span>{tx({ vi: 'Kiểm tra kiến thức Digital Marketing', en: 'Digital Marketing Competency Quiz', zh: '数字营销能力自测' })}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
