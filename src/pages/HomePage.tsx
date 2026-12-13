import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { ToolCard } from '../components/ToolCard';
import { articles } from '../data/articles';
import { categories } from '../data/categories';
import { marketingTools, toolCategories } from '../data/tools';
import { aiTools, aiToolCategories } from '../data/aiTools';
import { useSEO } from '../utils/useSEO';
import { getPublishedArticles, sortArticles } from '../utils/blog';
import {
  getMarketingBooks,
  handleBookCoverError,
  resolveBookCover,
} from '../services/booksCatalogService';
import {
  useTranslation,
  localizeCategory,
  localizeToolCategory,
  localizeBook,
} from '../i18n';
import { 
  ShieldCheck, 
  ChevronRight, 
  Sparkles, 
  Bot, 
  BarChart3,
  FileSearch,
  Video,
  TrendingUp,
  Layers,
  BookOpen,
  Youtube,
  ExternalLink,
  Award,
  Wrench,
  Search,
  Palette,
  Megaphone,
  Mail,
  ShoppingBag,
  Compass,
  Target,
  Flag,
  Users,
  Briefcase,
  GraduationCap,
  FileText,
  Mic,
  Presentation,
  Cpu,
  Globe,
  Store,
  ClipboardCheck,
  BookMarked,
  Languages,
  Sprout,
  Newspaper,
  TrendingDown,
  Clock
} from 'lucide-react';
import {
  CADENCE_META,
  getCadenceLabel,
  getMarketingNewsList,
} from '../services/marketingNewsService';
import type { NewsCadence } from '../types/news';

export const HomePage: React.FC = () => {
  const { lang, isEn } = useTranslation();
  const publishedArticles = useMemo(
    () => sortArticles(getPublishedArticles(articles), 'latest'),
    [],
  );
  const featuredTools = useMemo(() => marketingTools.filter((t) => t.featured).slice(0, 8), []);
  const featuredAiTools = useMemo(() => aiTools.filter((t) => t.featured).slice(0, 8), []);
  const aiMarketingArticles = useMemo(
    () => publishedArticles.filter((a) => a.categorySlug === 'ai-marketing').slice(0, 6),
    [publishedArticles],
  );
  const practicalLabArticles = useMemo(
    () => publishedArticles.filter((a) => a.hasPracticalExercise).slice(0, 6),
    [publishedArticles],
  );
  const [discoverLimit, setDiscoverLimit] = useState(18);
  const discoverArticles = useMemo(
    () => publishedArticles.slice(0, discoverLimit),
    [publishedArticles, discoverLimit],
  );
  const allMarketingBooks = useMemo(() => getMarketingBooks(), []);
  const latestMarketingNews = useMemo(() => getMarketingNewsList(lang).slice(0, 4), [lang]);
  const featuredMarketingBooks = useMemo(
    () =>
      allMarketingBooks
        .filter((b) => b.cover_image)
        .slice(0, 6)
        .map((b) => localizeBook(b, lang)),
    [allMarketingBooks, lang],
  );

  const localizedToolCategories = useMemo(
    () => (isEn ? toolCategories.map((tc) => localizeToolCategory(tc, lang)) : toolCategories),
    [isEn, lang],
  );
  const localizedAiToolCategories = useMemo(
    () => (isEn ? aiToolCategories.map((ac) => localizeToolCategory(ac, lang)) : aiToolCategories),
    [isEn, lang],
  );
  const localizedBlogCategories = useMemo(
    () => (isEn ? categories.map((c) => localizeCategory(c, lang)) : categories),
    [isEn, lang],
  );

  useSEO({
    title: isEn
      ? 'Marketing2Student — Marketing Tools Hub & Applied Research Library'
      : 'Marketing2Student — Sàn Công Cụ Marketing & Thư Viện Thực Chiến',
    description: isEn
      ? `Curated directory of ${marketingTools.length}+ Digital Marketing tools, ${aiTools.length}+ AI tools, and ${articles.length} EEAT-verified marketing articles edited by Tung Tran, MBA.`
      : `Tổng hợp ${marketingTools.length}+ công cụ Digital Marketing, AI cho Marketing và ${articles.length} bài phân tích chuyên sâu chuẩn học thuật EEAT do ThS. Trần Thanh Tùng biên tập.`,
    canonicalUrl: 'https://marketing2student.com/',
    ogImage: 'https://marketing2student.com/og-cover.png',
    keywords: ['marketing2student', 'marketing tools', 'AI marketing', 'Tung Tran MBA', 'digital marketing', 'marketing analytics', 'vneconomics'],
    jsonLdSchemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'name': 'Marketing2Student',
        'url': 'https://marketing2student.com/',
        'description': isEn
          ? 'Applied Marketing Knowledge Library & Student Martech/AI Sandbox'
          : 'Thư viện kiến thức Marketing thực chiến và Phòng Lab dự án sinh viên',
        'potentialAction': {
          '@type': 'SearchAction',
          'target': 'https://marketing2student.com/blog?q={search_term_string}',
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        'name': isEn ? 'Tung Tran, MBA' : 'ThS. Trần Thanh Tùng',
        'jobTitle': isEn ? 'Marketing Lecturer' : 'Giảng viên Marketing',
        'affiliation': {
          '@type': 'CollegeOrUniversity',
          'name': 'Nguyen Tat Thanh University (NTTU)'
        },
        'url': 'https://marketing2student.com/gioi-thieu',
        'sameAs': [
          'https://www.linkedin.com/in/tranthanhtung37/',
          'https://www.facebook.com/tungvneconomics',
          'https://www.youtube.com/@vn-economics',
          'https://vneconomics.com/'
        ]
      }
    ]
  });

  const quickShortcuts = [
    { label: isEn ? 'Book Library' : 'Sách Marketing', icon: <BookOpen className="w-5 h-5 text-amber-600" />, link: '/thu-vien-sach', external: false },
    { label: isEn ? '1/1 NFT Shelf' : 'Tủ Sách NFT 1/1', icon: <Award className="w-5 h-5 text-brand-600" />, link: '/tu-sach-cong-cong', external: false },
    { label: isEn ? 'My Bookshelf' : 'Tủ Sách Của Tôi', icon: <BookMarked className="w-5 h-5 text-emerald-600" />, link: '/tu-sach-cua-toi', external: false },
    { label: isEn ? 'Martech Hub' : 'Sàn Công Cụ', icon: <Wrench className="w-5 h-5 text-brand-600" />, link: '/cong-cu', external: false },
    { label: isEn ? 'AI Tools Hub' : 'Sàn AI Tools', icon: <Bot className="w-5 h-5 text-indigo-600" />, link: '/ai-tools', external: false },
    { label: isEn ? 'Analytics & GA4' : 'Đo Lường & GA4', icon: <BarChart3 className="w-5 h-5 text-teal-700" />, link: '/category/do-luong-marketing', external: false },
    { label: isEn ? 'YouTube Course' : 'Khóa Học YouTube', icon: <Youtube className="w-5 h-5 text-rose-600" />, link: 'https://www.youtube.com/watch?v=-FFQdJ3918M&list=PLKmW2URrf3HjXe1Xv5nUlyBtuPmyE8lSt', external: true },
    { label: isEn ? 'About Lecturer' : 'Về Giảng Viên', icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />, link: '/gioi-thieu', external: false },
  ];

  const ecosystemSites = [
    {
      name: 'VNEconomics',
      domain: 'vneconomics.com',
      url: 'https://vneconomics.com/',
      tag: isEn ? 'Digital Economy & AI' : 'Kinh tế số & AI',
      description: isEn
        ? 'Research portal covering the Digital Economy, Digital Assets, Artificial Intelligence, Digital Marketing, and Academic Methodology.'
        : 'Chuyên trang Kinh tế số, Tài sản số, Trí tuệ nhân tạo, Digital Marketing và nghiên cứu học thuật.',
      icon: <Globe className="w-4 h-4 text-brand-600" />,
      badgeClass: 'bg-brand-50 text-brand-700 border-brand-200',
    },
    {
      name: 'VNEconomics Store',
      domain: 'store.vneconomics.com',
      url: 'https://store.vneconomics.com/',
      tag: isEn ? 'Digital Resource Hub' : 'Kho tài nguyên số',
      description: isEn
        ? 'Curated marketplace of digital workflows, AI agent skills, open-source software, and applied templates.'
        : 'Thư viện công cụ số, AI tools, phần mềm mã nguồn mở tuyển chọn và giải pháp thực chiến.',
      icon: <Store className="w-4 h-4 text-indigo-600" />,
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
    {
      name: 'VNEconomics Testing',
      domain: 'staging-store.vneconomics.com',
      url: 'https://staging-store.vneconomics.com/',
      tag: isEn ? 'Online Assessment' : 'Khảo thí trực tuyến',
      description: isEn
        ? 'Mobile-first online examination and course competency assessment portal featuring 8-layer integrity protection.'
        : 'Hệ thống kiểm tra và đánh giá học phần trực tuyến tối ưu trên di động với 8 lớp bảo vệ.',
      icon: <ClipboardCheck className="w-4 h-4 text-emerald-600" />,
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      name: 'VNResearch Dictionary',
      domain: 'vnresearch-dictionary.vercel.app',
      url: 'https://vnresearch-dictionary.vercel.app/',
      tag: isEn ? 'Research Lexicon' : 'Từ điển NCKH',
      description: isEn
        ? 'Bilingual English–Vietnamese dictionary of Research Methodology terms, APA citations, empirical metrics, and common pitfalls.'
        : 'Từ điển thuật ngữ Phương pháp Nghiên cứu Khoa học song ngữ Anh - Việt, trích dẫn APA & chỉ số thực nghiệm.',
      icon: <BookMarked className="w-4 h-4 text-amber-600" />,
      badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      name: 'IELTS Practice Vietnamese',
      domain: 'ielts-practice-vietnamese.vercel.app',
      url: 'https://ielts-practice-vietnamese.vercel.app/',
      tag: isEn ? 'IELTS & AI Engine' : 'Luyện thi IELTS & AI',
      description: isEn
        ? 'Interactive IELTS preparation platform tailored for Vietnamese learners powered by a Multi-Model AI Engine.'
        : 'Nền tảng luyện tập IELTS chuyên sâu cho người Việt tích hợp Multi-Model AI Engine.',
      icon: <Languages className="w-4 h-4 text-rose-600" />,
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    },
    {
      name: 'Yêu Trồng Cây',
      domain: 'yeutrongcay.com',
      url: 'https://yeutrongcay.com/',
      tag: isEn ? 'Green Community' : 'Cộng đồng xanh',
      description: isEn
        ? 'Native Vietnamese flora encyclopedia, urban balcony gardening guides, seasonal calendars, and circular sustainability.'
        : 'Nền tảng thực vật bản địa, cẩm nang làm vườn đô thị, lịch nông vụ và nông nghiệp tuần hoàn.',
      icon: <Sprout className="w-4 h-4 text-teal-600" />,
      badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
    },
  ];

  const categoryIconMap: Record<string, React.ReactNode> = {
    Bot: <Bot className="w-4 h-4" />,
    BarChart3: <BarChart3 className="w-4 h-4" />,
    FileSearch: <FileSearch className="w-4 h-4" />,
    Video: <Video className="w-4 h-4" />,
    TrendingUp: <TrendingUp className="w-4 h-4" />,
    Sparkles: <Sparkles className="w-4 h-4" />,
    Search: <Search className="w-4 h-4" />,
    Palette: <Palette className="w-4 h-4" />,
    Megaphone: <Megaphone className="w-4 h-4" />,
    Mail: <Mail className="w-4 h-4" />,
    ShoppingBag: <ShoppingBag className="w-4 h-4" />,
    Compass: <Compass className="w-4 h-4" />,
    Target: <Target className="w-4 h-4" />,
    Flag: <Flag className="w-4 h-4" />,
    Users: <Users className="w-4 h-4" />,
    Briefcase: <Briefcase className="w-4 h-4" />,
    GraduationCap: <GraduationCap className="w-4 h-4" />,
    FileText: <FileText className="w-4 h-4" />,
    Mic: <Mic className="w-4 h-4" />,
    Presentation: <Presentation className="w-4 h-4" />,
    Cpu: <Cpu className="w-4 h-4" />,
  };

  return (
    <div className="bg-surface-100 min-h-screen pb-16 text-ink-900">
      {/* 1. Hero & Lecturer Bio Section */}
      <section className="bg-white pb-6 shadow-xs border-b border-slate-200/80">
        <div className="w-full px-4 sm:px-6 lg:px-10 pt-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Big Main Banner (2 cols) */}
            <div className="lg:col-span-2 relative rounded-xl overflow-hidden bg-gradient-to-br from-[#1c244b] via-[#172859] to-[#046bd2] text-white p-7 sm:p-10 flex flex-col justify-between min-h-[265px] border border-brand-900 shadow-soft">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-brand-100 text-xs font-semibold backdrop-blur-xs">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>
                    {isEn ? 'Marketing Tools Hub & Applied Research Library' : 'Sàn Công Cụ Marketing & Thư Viện Thực Chiến'}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-snug tracking-tight text-white">
                  {isEn ? (
                    <>
                      Choose the Right Stack. <br />
                      <span className="text-brand-100">Master AI & Evidence-Based Marketing.</span>
                    </>
                  ) : (
                    <>
                      Chọn Đúng Công Cụ. <br />
                      <span className="text-brand-100">Làm Chủ AI & Marketing Thực Chiến.</span>
                    </>
                  )}
                </h1>
                <p className="text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed">
                  {isEn
                    ? `Explore ${marketingTools.length}+ Martech tools & ${aiTools.length}+ AI tools (documenting free tiers, .edu.vn student perks & limits) alongside ${articles.length} EEAT-verified articles.`
                    : `Hệ sinh thái ${marketingTools.length}+ công cụ Martech & ${aiTools.length}+ công cụ AI (ghi rõ bản miễn phí, ưu đãi .edu.vn & giới hạn) cùng ${articles.length} bài phân tích chuẩn EEAT.`}
                </p>
              </div>

              <div className="pt-6 flex flex-wrap items-center gap-2.5">
                <Link
                  to="/cong-cu"
                  className="px-4 py-2.5 rounded-lg bg-white text-ink-900 text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-brand-50 transition-colors flex items-center gap-1.5"
                >
                  <Wrench className="w-4 h-4 text-brand-600" />
                  <span>{isEn ? `Martech Hub (${marketingTools.length}+)` : `Sàn Công Cụ (${marketingTools.length}+)`}</span>
                </Link>
                <Link
                  to="/ai-tools"
                  className="px-4 py-2.5 rounded-lg bg-amber-300 hover:bg-amber-200 text-ink-900 text-xs font-extrabold uppercase tracking-wider shadow-sm transition-colors flex items-center gap-1.5"
                >
                  <Bot className="w-4 h-4 text-ink-900" />
                  <span>{isEn ? `AI Tools (${aiTools.length}+)` : `Sàn AI Tools (${aiTools.length}+)`}</span>
                </Link>
                <Link
                  to="/thu-vien-sach"
                  className="px-4 py-2.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-ink-900 text-xs font-extrabold uppercase tracking-wider shadow-sm transition-colors flex items-center gap-1.5"
                >
                  <BookOpen className="w-4 h-4 text-ink-900" />
                  <span>{isEn ? `Books (${allMarketingBooks.length}+)` : `Sách Marketing (${allMarketingBooks.length}+)`}</span>
                </Link>
                <Link
                  to="/blog"
                  className="px-4 py-2.5 rounded-lg bg-brand-900/60 text-white text-xs font-semibold border border-white/25 hover:bg-brand-900/80 transition-colors flex items-center gap-1.5"
                >
                  <FileText className="w-4 h-4 text-brand-100" />
                  <span>{isEn ? `${articles.length} Articles` : `${articles.length} Bài Viết`}</span>
                </Link>
              </div>
            </div>

            {/* 2 Mini Side Cards (1 col) */}
            <div className="grid grid-rows-2 gap-3">
              {/* Card 1: Lecturer */}
              <div className="bg-brand-50/70 border border-brand-200 rounded-xl p-5 text-ink-900 flex flex-col justify-between shadow-2xs hover:border-brand-400 transition-colors">
                <div className="flex items-start gap-3.5">
                  <img
                    src="/logo.jpg"
                    alt="Tung Tran, MBA"
                    className="w-12 h-12 rounded-xl object-cover border-2 border-white shadow-xs shrink-0"
                  />
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider bg-brand-600 text-white px-2 py-0.5 rounded">
                      {isEn ? 'FACULTY ADVISOR' : 'GIẢNG VIÊN HƯỚNG DẪN'}
                    </span>
                    <h3 className="text-sm sm:text-base font-extrabold text-ink-900 mt-1.5">
                      {isEn ? 'Tung Tran, MBA' : 'ThS. Trần Thanh Tùng (MBA)'}
                    </h3>
                    <p className="text-xs text-ink-700 mt-0.5 leading-snug">
                      {isEn
                        ? 'Marketing Lecturer at Nguyen Tat Thanh University (NTTU) • Founder of the VNEconomics Ecosystem.'
                        : 'Giảng viên Marketing tại Đại học Nguyễn Tất Thành (NTTU) • Sáng lập hệ sinh thái VNEconomics.'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-brand-200/60 mt-2">
                  <Link to="/gioi-thieu" className="text-xs font-bold flex items-center gap-1 text-brand-600 hover:underline">
                    <span>{isEn ? 'Lecturer profile & EEAT methodology' : 'Hồ sơ giảng viên & phương pháp'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href="https://www.linkedin.com/in/tranthanhtung37/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-ink-700 hover:text-brand-600 flex items-center gap-1"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Card 2: Assessments & Research */}
              <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-5 text-ink-900 flex flex-col justify-between shadow-2xs hover:border-brand-300 transition-colors">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded">
                    {isEn ? 'ASSESSMENTS & RESEARCH' : 'TRẮC NGHIỆM & NGHIÊN CỨU'}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-ink-900 mt-2">
                    {isEn ? 'Digital Marketing Competency Check' : 'Đánh Giá Năng Lực Digital Marketing'}
                  </h3>
                  <p className="text-xs text-ink-600 mt-0.5">
                    {isEn
                      ? 'Diagnostic exams on Digital Marketing, E-Marcomme, and research monographs hosted on VNEconomics.com.'
                      : 'Hệ thống bài thi trắc nghiệm Digital Marketing, E-Marcomme và chuyên khảo trên VNEconomics.com.'}
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-2">
                  <a
                    href="https://vneconomics.com/kiem-tra-kien-thuc-digital-marketing/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold flex items-center gap-1 text-brand-600 hover:underline"
                  >
                    <span>{isEn ? 'Take assessment' : 'Làm bài kiểm tra ngay'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://vneconomics.com/kinh-te-ky-thuat-so/digital-marketing/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold flex items-center gap-1 text-ink-700 hover:text-brand-600"
                  >
                    <span>{isEn ? 'Read research' : 'Đọc bài nghiên cứu'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick 8-Shortcuts Row */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 pt-6 text-center">
            {quickShortcuts.map((sc, idx) =>
              sc.external ? (
                <a
                  key={idx}
                  href={sc.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center group cursor-pointer p-2 rounded-lg hover:bg-brand-50/50 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-slate-100/90 border border-slate-200 flex items-center justify-center group-hover:scale-105 group-hover:border-brand-300 transition-all shadow-2xs">
                    {sc.icon}
                  </div>
                  <span className="text-xs font-medium text-ink-700 mt-2 line-clamp-2 leading-tight group-hover:text-brand-600 transition-colors">
                    {sc.label}
                  </span>
                </a>
              ) : (
                <Link
                  key={idx}
                  to={sc.link}
                  className="flex flex-col items-center group cursor-pointer p-2 rounded-lg hover:bg-brand-50/50 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-slate-100/90 border border-slate-200 flex items-center justify-center group-hover:scale-105 group-hover:border-brand-300 transition-all shadow-2xs">
                    {sc.icon}
                  </div>
                  <span className="text-xs font-medium text-ink-700 mt-2 line-clamp-2 leading-tight group-hover:text-brand-600 transition-colors">
                    {sc.label}
                  </span>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      <div className="w-full px-4 sm:px-6 lg:px-10 space-y-6 pt-6">
        {/* 1A. Tin tức Marketing (4 Cadences Spotlight) */}
        <section className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 border-b border-slate-100 mb-5 gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#146EBE] px-2.5 py-0.5 rounded inline-flex items-center gap-1">
                  <Newspaper className="w-3 h-3" />
                  {isEn ? 'MARKETING NEWS' : 'TIN TỨC MARKETING'}
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight">
                  {isEn
                    ? 'Marketing Briefings — Daily, Weekly, Monthly & Annual'
                    : 'Bản Tin Thị Trường Marketing — Ngày, Tuần, Tháng, Năm'}
                </h2>
              </div>
              <p className="text-xs text-ink-500 mt-1">
                {isEn
                  ? 'Standardized data synthesis with interactive SVG charts across Paid Media, Social Commerce, Consumer Trends, and AI MarTech.'
                  : 'Tổng hợp dữ liệu chuẩn hóa kèm biểu đồ tương tác về Paid Media, Social Commerce, Hành vi tiêu dùng và AI MarTech.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {(['daily', 'weekly', 'monthly', 'yearly'] as NewsCadence[]).map((cad) => (
                <Link
                  key={cad}
                  to={CADENCE_META[cad].path}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-[#146EBE] hover:text-[#146EBE] text-[11px] font-bold text-ink-700 transition-colors"
                >
                  {getCadenceLabel(cad, lang)}
                </Link>
              ))}
              <Link
                to="/tin-tuc-marketing"
                className="inline-flex items-center gap-1 text-xs font-bold text-white bg-[#146EBE] hover:bg-[#0f5ba0] px-3 py-1.5 rounded-lg transition-colors"
              >
                <span>{isEn ? 'View Hub' : 'Xem tất cả'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {latestMarketingNews.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {(() => {
                const lead = latestMarketingNews[0];
                const rest = latestMarketingNews.slice(1);
                return (
                  <>
                    <Link
                      to={`/tin-tuc-marketing/${lead.slug}`}
                      className={`${rest.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'} group rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-[#146EBE] p-5 flex flex-col justify-between gap-4 transition-all`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${CADENCE_META[lead.cadence].badgeClass}`}>
                            {getCadenceLabel(lead.cadence, lang, true)} • {lead.period_key}
                          </span>
                          <span className="text-ink-500 tabular-nums text-[11px]">{lead.published_at.slice(0, 10)}</span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-ink-500">
                            <Clock className="w-3 h-3" /> {lead.reading_minutes} {isEn ? 'min' : 'phút'}
                          </span>
                          {lead.chart_count > 0 && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-support-700 bg-support-50 px-2 py-0.5 rounded-full">
                              <BarChart3 className="w-3 h-3" />
                              {lead.chart_count} {isEn ? 'charts' : 'biểu đồ'}
                            </span>
                          )}
                        </div>
                        <h3 className="text-base sm:text-lg font-extrabold text-ink-900 group-hover:text-[#146EBE] leading-snug">
                          {lead.title}
                        </h3>
                        <p className="text-xs text-ink-600 leading-relaxed line-clamp-2">
                          {lead.tldr || lead.excerpt}
                        </p>
                      </div>

                      {lead.kpi_strip.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-200/70">
                          {lead.kpi_strip.slice(0, 4).map((kpi) => (
                            <div key={kpi.label} className="p-2 rounded-lg bg-white border border-slate-100">
                              <div className="text-[10px] text-ink-500 truncate">{kpi.label}</div>
                              <div className="font-mono text-xs sm:text-sm font-bold text-ink-900 tabular-nums">
                                {kpi.value}
                              </div>
                              {kpi.change && (
                                <div
                                  className={`text-[10px] font-semibold inline-flex items-center gap-0.5 ${
                                    kpi.trend === 'down'
                                      ? 'text-rose-600'
                                      : kpi.trend === 'up'
                                        ? 'text-emerald-600'
                                        : 'text-ink-500'
                                  }`}
                                >
                                  {kpi.trend === 'up' && <TrendingUp className="w-2.5 h-2.5 shrink-0" />}
                                  {kpi.trend === 'down' && <TrendingDown className="w-2.5 h-2.5 shrink-0" />}
                                  <span className="truncate">{kpi.change}</span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </Link>

                    {rest.length > 0 && (
                      <div className="lg:col-span-5 flex flex-col gap-2.5">
                        {rest.map((item) => (
                          <Link
                            key={item.slug}
                            to={`/tin-tuc-marketing/${item.slug}`}
                            className="flex-1 rounded-xl border border-slate-200 bg-white hover:border-[#146EBE] p-3.5 flex flex-col justify-between gap-1.5 transition-colors"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${CADENCE_META[item.cadence].badgeClass}`}>
                                {getCadenceLabel(item.cadence, lang, true)} • {item.period_key}
                              </span>
                              <span className="text-[11px] text-ink-500 tabular-nums">{item.published_at.slice(0, 10)}</span>
                            </div>
                            <h3 className="text-xs sm:text-sm font-bold text-ink-900 hover:text-[#146EBE] line-clamp-2 leading-snug">
                              {item.title}
                            </h3>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-ink-500">
              {isEn
                ? 'Marketing News hub is live — scheduled Daily, Weekly, Monthly, and Annual editions will appear here.'
                : 'Chuyên mục Tin tức Marketing đã sẵn sàng — các bản tin định kỳ Ngày, Tuần, Tháng, Năm sẽ xuất hiện tại đây.'}
            </div>
          )}
        </section>

        {/* 1B. Book Library Showcase */}
        <section className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 mb-5 gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-ink-900 bg-amber-300 px-2.5 py-0.5 rounded">
                  {isEn ? 'BOOK LIBRARY & 1/1 NFT' : 'THƯ VIỆN SÁCH & NFT 1/1'}
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight">
                  {isEn
                    ? `Essential Marketing Book Library (${allMarketingBooks.length}+ Zero-Cost Titles)`
                    : `Thư Viện Sách Marketing Thực Chiến (${allMarketingBooks.length}+ Đầu Sách 0đ)`}
                </h2>
              </div>
              <p className="text-xs text-ink-500 mt-1">
                {isEn
                  ? 'Unlock book dossiers with VNE Points, log reading notes on your Personal Shelf, and mint 1-of-1 Testnet NFT Editions.'
                  : 'Mở khóa hồ sơ sách bằng VNE Points, lưu Tủ sách Cá nhân ghi chú đọc sâu và đúc Chứng nhận NFT Độc bản 1-of-1 trên Testnet.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                to="/tu-sach-cong-cong"
                className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg border border-amber-200 transition-colors"
              >
                <Award className="w-3.5 h-3.5 text-amber-600" />
                <span>{isEn ? 'Public NFT Shelf' : 'Tủ sách Công cộng NFT'}</span>
              </Link>
              <Link
                to="/tu-sach-cua-toi"
                className="inline-flex items-center gap-1 text-xs font-bold text-ink-800 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
              >
                <BookMarked className="w-3.5 h-3.5 text-brand-600" />
                <span>{isEn ? 'My Bookshelf' : 'Tủ sách của tôi'}</span>
              </Link>
              <Link
                to="/thu-vien-sach"
                className="inline-flex items-center gap-1 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 px-3.5 py-1.5 rounded-lg transition-colors"
              >
                <span>{isEn ? `Browse all ${allMarketingBooks.length} books` : `Xem cả ${allMarketingBooks.length} cuốn`}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredMarketingBooks.map((book) => {
              const { src, isFallbackLogo } = resolveBookCover(book.cover_image);
              return (
                <Link
                  key={book.slug}
                  to={`/sach/${book.slug}`}
                  className="group rounded-xl border border-slate-200 hover:border-brand-600 bg-slate-50/40 p-3 flex flex-col justify-between transition-all hover:shadow-card-hover"
                >
                  <div>
                    <div className="aspect-[3/4] rounded-lg bg-white border border-slate-100 overflow-hidden mb-2.5 flex items-center justify-center p-2 relative">
                      <img
                        src={src}
                        alt={book.title}
                        loading="lazy"
                        onError={handleBookCoverError}
                        className={
                          isFallbackLogo
                            ? 'w-full h-full object-contain p-4'
                            : 'w-full h-full object-contain group-hover:scale-105 transition-transform'
                        }
                      />
                      <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-brand-600 text-white text-[9px] font-extrabold">
                        {book.points_cost === 0 ? (isEn ? 'Free' : '0đ Mở') : `${book.points_cost} VNE`}
                      </span>
                    </div>
                    <h3 className="text-xs font-extrabold text-ink-900 group-hover:text-brand-600 line-clamp-2 leading-snug">
                      {book.title}
                    </h3>
                  </div>
                  <p className="text-[10px] text-ink-500 mt-1.5 line-clamp-1">{book.author}</p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 2. Martech Hub Section */}
        <section className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 mb-5 gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-white bg-brand-600 px-2.5 py-0.5 rounded">
                  {isEn ? 'MARTECH DIRECTORY' : 'SÀN CÔNG CỤ MARKETING'}
                </span>
                <span className="text-xs text-ink-500 font-medium">
                  {isEn
                    ? '• Curated & verified specifically for Marketing students & practitioners'
                    : '• Tuyển chọn & thẩm định riêng cho Sinh viên Marketing'}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-ink-900 mt-1">
                {isEn
                  ? `Recommended Digital Marketing & Analytics Stack (${marketingTools.length}+ Tools)`
                  : `Công Cụ Digital Marketing & AI Khuyên Dùng (${marketingTools.length}+ Tools)`}
              </h2>
            </div>

            <Link
              to="/cong-cu"
              className="text-xs text-brand-600 font-bold hover:underline flex items-center self-start sm:self-auto"
            >
              <span>{isEn ? 'Explore Full Martech Hub' : 'Xem Toàn Bộ Sàn Công Cụ'}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 mb-5">
            {localizedToolCategories.map((tc) => (
              <Link
                key={tc.id}
                to={`/cong-cu?cat=${tc.slug}`}
                className="p-2.5 rounded-lg border border-slate-200/80 hover:border-brand-600 bg-slate-50/60 hover:bg-brand-50/40 transition-all flex items-center gap-2 group"
              >
                <div className="w-7 h-7 rounded-md bg-white border border-slate-200 flex items-center justify-center text-brand-600 shrink-0">
                  {categoryIconMap[tc.iconName] || <Wrench className="w-3.5 h-3.5" />}
                </div>
                <span className="text-[11px] font-bold text-ink-800 group-hover:text-brand-600 line-clamp-1">
                  {tc.name}
                </span>
              </Link>
            ))}
            <Link
              to="/ai-tools"
              className="p-2.5 rounded-lg border border-brand-600 bg-gradient-to-r from-[#1c244b] to-[#046bd2] text-white transition-all flex items-center justify-between gap-2 group shadow-2xs hover:opacity-95"
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-md bg-white/15 border border-white/20 flex items-center justify-center text-amber-300 shrink-0">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <span className="text-[11px] font-extrabold text-white truncate">
                  {isEn ? `AI Tools Hub (${aiTools.length}+)` : `Sàn AI Tools (${aiTools.length}+)`}
                </span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* 2B. AI Tools Hub Section */}
        <section className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 mb-5 gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-white bg-ink-900 px-2.5 py-0.5 rounded flex items-center gap-1">
                  <Bot className="w-3 h-3 text-amber-300" />
                  <span>{isEn ? 'AI TOOLS HUB' : 'SÀN AI TOOLS'}</span>
                </span>
                <span className="text-xs text-ink-500 font-medium">
                  {isEn
                    ? '• AI Stack for Study, Academic Research, Design, Video & Vibe Coding'
                    : '• Hệ sinh thái AI cho Học tập, NCKH, Thiết kế, Video & Vibe Coding'}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-ink-900 mt-1">
                {isEn
                  ? `Curated Artificial Intelligence Directory (${aiTools.length}+ AI Tools)`
                  : `Công Cụ Trí Tuệ Nhân Tạo Tuyển Chọn (${aiTools.length}+ AI Tools)`}
              </h2>
            </div>

            <Link
              to="/ai-tools"
              className="text-xs text-brand-600 font-bold hover:underline flex items-center self-start sm:self-auto"
            >
              <span>{isEn ? 'Open Full AI Tools Hub' : 'Mở Toàn Bộ Sàn AI Tools'}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-5">
            {localizedAiToolCategories.map((ac) => (
              <Link
                key={ac.id}
                to={`/ai-tools?cat=${ac.slug}`}
                className="p-2.5 rounded-lg border border-slate-200/80 hover:border-brand-600 bg-brand-50/30 hover:bg-brand-50/80 transition-all flex items-center gap-2 group"
              >
                <div className="w-7 h-7 rounded-md bg-white border border-brand-200/80 flex items-center justify-center text-brand-600 shrink-0">
                  {categoryIconMap[ac.iconName] || <Bot className="w-3.5 h-3.5" />}
                </div>
                <span className="text-[11px] font-bold text-ink-800 group-hover:text-brand-600 line-clamp-1">
                  {ac.name}
                </span>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {featuredAiTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* 3. Knowledge Categories Grid */}
        <section className="bg-white rounded-xl shadow-soft border border-slate-200 p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-ink-900">
              {isEn
                ? `MARKETING KNOWLEDGE PILLARS (${localizedBlogCategories.length})`
                : `CHUYÊN MỤC KIẾN THỨC MARKETING (${localizedBlogCategories.length})`}
            </h2>
            <Link to="/blog" className="text-xs text-brand-600 font-bold hover:underline flex items-center">
              <span>
                {isEn
                  ? `View All ${publishedArticles.length} Articles`
                  : `Xem Toàn Bộ ${publishedArticles.length} Bài Viết`}
              </span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {localizedBlogCategories.map((c) => {
              const count = publishedArticles.filter((a) => a.categorySlug === c.slug).length;
              return (
                <Link
                  key={c.id}
                  to={`/category/${c.slug}`}
                  className="p-3.5 rounded-xl border border-slate-200/80 hover:border-brand-600 hover:shadow-card transition-all flex flex-col justify-between group bg-slate-50/40 hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="w-8 h-8 rounded-lg bg-brand-50 border border-brand-200/80 flex items-center justify-center text-brand-600 group-hover:scale-105 transition-transform">
                        {categoryIconMap[c.iconName] || <Layers className="w-4 h-4" />}
                      </div>
                      <span className="text-[11px] font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">
                        {isEn ? `${count} posts` : `${count} bài`}
                      </span>
                    </div>
                    <h3 className="text-xs font-bold text-ink-900 group-hover:text-brand-600 transition-colors line-clamp-1">
                      {c.name}
                    </h3>
                    <p className="text-[11px] text-ink-500 line-clamp-2 mt-1 leading-snug">
                      {c.description}
                    </p>
                  </div>
                  <span className="text-[10px] text-brand-600 mt-3 font-semibold flex items-center gap-1">
                    <span>{isEn ? 'Explore topic' : 'Khám phá chuyên mục'}</span>
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 4. AI Marketing Spotlight */}
        <section className="bg-white rounded-xl shadow-soft border border-slate-200 p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4 flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-50 border border-brand-200 px-2.5 py-0.5 rounded">
                {isEn ? 'NEW IN 2026' : 'MỚI NHẤT 2026'}
              </span>
              <h2 className="text-sm sm:text-base font-extrabold text-ink-900 tracking-tight">
                {isEn
                  ? 'Applied AI Marketing & Paid Media Diagnostics with Hands-On Labs'
                  : 'Ứng dụng AI Marketing & Phân tích Quảng cáo có Bài tập Thực hành'}
              </h2>
            </div>

            <Link to="/category/ai-marketing" className="text-xs text-brand-600 font-bold hover:underline flex items-center">
              <span>{isEn ? 'Browse AI Marketing >' : 'Xem Chuyên Mục AI Marketing >'}</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {aiMarketingArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        {/* 5. EEAT Lab */}
        <section className="bg-white rounded-xl shadow-soft border border-slate-200 p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4 flex-wrap gap-2">
            <div className="flex items-center gap-4">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-ink-900 flex items-center gap-1.5">
                <span className="bg-ink-900 text-white px-2 py-0.5 rounded text-[10px] font-bold">EEAT LAB</span>
                <span>{isEn ? 'CASE LABS & ACADEMIC CITATIONS' : 'TÌNH HUỐNG & TRÍCH DẪN HỌC THUẬT'}</span>
              </span>
              <div className="hidden md:flex items-center gap-4 text-xs text-ink-500">
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-brand-600" /> {isEn ? 'Hands-on Exercises' : 'Có Bài Tập Thực Hành'}
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> {isEn ? 'DOI Research Citations' : 'Trích Dẫn Nghiên Cứu DOI'}
                </span>
              </div>
            </div>

            <Link to="/blog?exercise=1" className="text-xs text-brand-600 font-bold hover:underline">
              {isEn ? 'View All >' : 'Xem Tất Cả >'}
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {practicalLabArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        {/* 5B. VNEconomics Ecosystem */}
        <section className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 mb-5 gap-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-wider text-white bg-brand-600 px-2.5 py-0.5 rounded flex items-center gap-1">
                  <Globe className="w-3 h-3" />
                  <span>{isEn ? 'VNECONOMICS ECOSYSTEM' : 'HỆ SINH THÁI VNECONOMICS'}</span>
                </span>
                <span className="text-xs text-ink-500 font-medium">
                  {isEn
                    ? '• Connected academic, digital tool, assessment & green community platforms'
                    : '• Các nền tảng học thuật, công cụ số, khảo thí & cộng đồng cùng hệ sinh thái'}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-ink-900 mt-1">
                {isEn
                  ? `Explore the VNEconomics Platform Ecosystem (${ecosystemSites.length} Websites)`
                  : `Khám Phá Hệ Sinh Thái Nền Tảng VNEconomics (${ecosystemSites.length} Website)`}
              </h2>
            </div>

            <a
              href="https://vneconomics.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-brand-600 font-bold hover:underline flex items-center gap-1 self-start sm:self-auto"
            >
              <span>{isEn ? 'VNEconomics Home' : 'Trang chủ VNEconomics'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {ecosystemSites.map((site) => (
              <a
                key={site.url}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl border border-slate-200/90 hover:border-brand-600 hover:shadow-card bg-slate-50/50 hover:bg-white transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-brand-300 transition-all shadow-2xs">
                        {site.icon}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-extrabold text-ink-900 group-hover:text-brand-600 transition-colors truncate">
                          {site.name}
                        </h3>
                        <p className="text-[11px] font-medium text-ink-400 truncate">
                          {site.domain}
                        </p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${site.badgeClass}`}>
                      {site.tag}
                    </span>
                  </div>
                  <p className="text-xs text-ink-600 leading-relaxed line-clamp-2">
                    {site.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-200/60 text-[11px] font-bold text-brand-600">
                  <span>{isEn ? 'Visit platform' : 'Truy cập nền tảng'}</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 6. Full Knowledge Feed */}
        <section className="space-y-4">
          <div className="sticky top-14 z-10 bg-surface-100 pt-2 pb-2">
            <div className="bg-white border-b-2 border-brand-600 py-2.5 text-center shadow-xs rounded-t-lg">
              <h2 className="text-xs sm:text-sm font-extrabold uppercase text-brand-700 tracking-wider">
                {isEn
                  ? `COMPREHENSIVE MARKETING KNOWLEDGE FEED (${articles.length} ARTICLES)`
                  : `KHO KIẾN THỨC HAY VỀ MARKETING (${articles.length} BÀI VIẾT)`}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3">
            {discoverArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          <div className="text-center pt-6 flex flex-wrap items-center justify-center gap-3">
            {discoverLimit < articles.length && (
              <button
                onClick={() => setDiscoverLimit((prev) => Math.min(prev + 18, articles.length))}
                className="px-8 py-2.5 bg-white border border-slate-300 text-ink-900 text-xs font-bold rounded-lg shadow-2xs hover:bg-slate-50 hover:border-brand-500 transition-colors uppercase tracking-wider"
              >
                {isEn
                  ? `Load More Articles (${articles.length - discoverLimit} remaining)`
                  : `Xem Thêm Bài Viết (${articles.length - discoverLimit} bài còn lại)`}
              </button>
            )}
            <Link
              to="/blog"
              className="px-8 py-2.5 bg-brand-600 text-white text-xs font-bold rounded-lg shadow-xs hover:bg-brand-700 transition-colors uppercase tracking-wider"
            >
              {isEn ? 'Open Full Filtered Library' : 'Mở Bộ Lọc Toàn Bộ Thư Viện'}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
