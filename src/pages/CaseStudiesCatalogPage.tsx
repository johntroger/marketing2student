import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpDown,
  BookOpenCheck,
  Briefcase,
  CalendarRange,
  ChevronLeft,
  ChevronRight,
  Filter,
  Globe2,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CASE_STUDY_CATEGORIES,
  CASE_STUDY_ERAS,
  caseStudies,
  getCaseStudyEraId,
  getCaseStudyIndustries,
  getCaseStudyMilestoneYear,
} from '../data/caseStudies';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { matchCaseStudy } from '../utils/search';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import type {
  CaseStudyAcademicCategoryId,
  CaseStudyEraId,
  CaseStudyOutcome,
  CaseStudyScope,
} from '../types';

type ScopeFilter = 'all' | CaseStudyScope;
type OutcomeFilter = 'all' | CaseStudyOutcome;
type EraFilter = 'all' | CaseStudyEraId;
type CaseSortOption = 'curated' | 'newest' | 'oldest';

export const CaseStudiesCatalogPage: React.FC = () => {
  const { tx } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialScope = (searchParams.get('scope') as ScopeFilter) || 'all';
  const initialOutcome =
    searchParams.get('outcome') === 'failure'
      ? 'classic_failure'
      : ((searchParams.get('outcome') as OutcomeFilter) || 'all');
  const initialCat = (searchParams.get('cat') as 'all' | CaseStudyAcademicCategoryId) || 'all';
  const initialEra = (searchParams.get('era') as EraFilter) || 'all';

  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>(
    initialScope === 'vietnam-asia' || initialScope === 'global' ? initialScope : 'all',
  );
  const [outcomeFilter, setOutcomeFilter] = useState<OutcomeFilter>(
    initialOutcome === 'iconic_success' ||
      initialOutcome === 'turnaround' ||
      initialOutcome === 'classic_failure'
      ? initialOutcome
      : 'all',
  );
  const [eraFilter, setEraFilter] = useState<EraFilter>(
    CASE_STUDY_ERAS.some((e) => e.id === initialEra) ? initialEra : 'all',
  );
  const [categoryFilter, setCategoryFilter] = useState<'all' | CaseStudyAcademicCategoryId>(
    CASE_STUDY_CATEGORIES.some((c) => c.id === initialCat) ? initialCat : 'all',
  );
  const [industryFilter, setIndustryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<CaseSortOption>('curated');
  const [query, setQuery] = useState<string>(searchParams.get('q') || '');

  useEffect(() => {
    const pScope = searchParams.get('scope');
    const pOutcome = searchParams.get('outcome');
    const pCat = searchParams.get('cat');
    const pEra = searchParams.get('era');

    if (pScope === 'vietnam-asia' || pScope === 'global') setScopeFilter(pScope);
    else if (pScope === null && !pOutcome && !pCat && !pEra) setScopeFilter('all');

    if (pOutcome === 'failure' || pOutcome === 'classic_failure') {
      setOutcomeFilter('classic_failure');
    } else if (pOutcome === 'iconic_success' || pOutcome === 'turnaround') {
      setOutcomeFilter(pOutcome);
    } else if (pOutcome === null && !pScope && !pCat && !pEra) {
      setOutcomeFilter('all');
    }

    if (pCat && CASE_STUDY_CATEGORIES.some((c) => c.id === pCat)) {
      setCategoryFilter(pCat as CaseStudyAcademicCategoryId);
    }

    if (pEra && CASE_STUDY_ERAS.some((e) => e.id === pEra)) {
      setEraFilter(pEra as CaseStudyEraId);
    } else if (pEra === null && !pScope && !pOutcome && !pCat) {
      setEraFilter('all');
    }
  }, [searchParams]);

  const industries = useMemo(() => getCaseStudyIndustries(), []);

  const eraCounts = useMemo(() => {
    const counts: Record<CaseStudyEraId, number> = {
      '2020-present': 0,
      '2011-2019': 0,
      '2000-2010': 0,
      'pre-2000': 0,
    };
    for (const c of caseStudies) {
      counts[getCaseStudyEraId(c)] += 1;
    }
    return counts;
  }, []);

  const filteredCases = useMemo(() => {
    const matched = caseStudies.filter((item) => {
      if (scopeFilter !== 'all' && item.scope !== scopeFilter) return false;
      if (outcomeFilter !== 'all' && item.outcome !== outcomeFilter) return false;
      if (eraFilter !== 'all' && getCaseStudyEraId(item) !== eraFilter) return false;
      if (categoryFilter !== 'all' && item.academicCategorySlug !== categoryFilter) return false;
      if (industryFilter !== 'all' && item.industry !== industryFilter) return false;
      if (query.trim() && !matchCaseStudy(item, query)) return false;
      return true;
    });

    if (sortBy === 'newest') {
      return [...matched].sort(
        (a, b) => getCaseStudyMilestoneYear(b) - getCaseStudyMilestoneYear(a),
      );
    }
    if (sortBy === 'oldest') {
      return [...matched].sort(
        (a, b) => getCaseStudyMilestoneYear(a) - getCaseStudyMilestoneYear(b),
      );
    }
    return matched;
  }, [scopeFilter, outcomeFilter, eraFilter, categoryFilter, industryFilter, query, sortBy]);

  const [currentPage, setCurrentPage] = useState(1);

  const casesPerPage = 12;
  const totalCasePages = Math.max(1, Math.ceil(filteredCases.length / casesPerPage));
  const safeCasePage = Math.min(currentPage, totalCasePages);
  const paginatedCases = useMemo(() => {
    const start = (safeCasePage - 1) * casesPerPage;
    return filteredCases.slice(start, start + casesPerPage);
  }, [filteredCases, safeCasePage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [scopeFilter, outcomeFilter, eraFilter, categoryFilter, industryFilter, query, sortBy]);

  const vnAsiaCount = useMemo(
    () => caseStudies.filter((c) => c.scope === 'vietnam-asia').length,
    [],
  );
  const globalCount = useMemo(
    () => caseStudies.filter((c) => c.scope === 'global').length,
    [],
  );

  const resetAll = () => {
    setScopeFilter('all');
    setOutcomeFilter('all');
    setEraFilter('all');
    setCategoryFilter('all');
    setIndustryFilter('all');
    setSortBy('curated');
    setQuery('');
    setSearchParams({});
  };

  useSEO({
    title: tx({
      vi: 'Thư viện Case Study Marketing Kinh điển — Việt Nam & Thế giới',
      en: 'Marketing Case Study Library — Classic Global & Vietnam Campaigns',
      zh: '经典市场营销案例库 — 越南与全球标杆战役',
    }),
    description: tx({
      vi: 'Phòng giải phẫu Case Study Marketing kinh điển dành cho sinh viên: lọc theo giai đoạn lịch sử, STP, 4Ps, Insight 3 lớp, IMC, Ghế nóng CMO và bài học thất bại có nguồn kiểm chứng.',
      en: 'Interactive Harvard-style Marketing Case Studies for students: STP, 4Ps, Consumer Insight, IMC, timeline filters, and classic failures with verified sources.',
      zh: '面向学生的互动式哈佛风格营销案例库：按年代、STP、4Ps、消费者洞察、IMC 及经典失败案例筛选，附经核实来源。',
    }),
    keywords: [
      'case study marketing',
      'case study viet nam',
      'phan tich chien dich marketing',
      'marketing case study cho sinh vien',
      'bitis hunter di de tro ve',
      'g7 trung nguyen thu mu',
      'viettel nong thon bao vay thanh thi',
    ],
    canonicalUrl: 'https://marketing2student.com/case-study',
    jsonLdSchemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: tx({
          vi: 'Thư viện Case Study Marketing Kinh điển — Marketing2Student',
          en: 'Classic Marketing Case Studies Library — Marketing2Student',
          zh: '经典市场营销案例库 — Marketing2Student',
        }),
        url: 'https://marketing2student.com/case-study',
        numberOfItems: caseStudies.length,
      },
    ],
  });

  const hasActiveFilters =
    scopeFilter !== 'all' ||
    outcomeFilter !== 'all' ||
    eraFilter !== 'all' ||
    categoryFilter !== 'all' ||
    industryFilter !== 'all' ||
    sortBy !== 'curated' ||
    query.trim() !== '';

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const FilterSidebar = (
    <div className="space-y-5 text-xs">
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
        <span className="inline-flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-ink-900">
          <Filter className="w-3.5 h-3.5 text-brand-600" />
          <span>{tx({ vi: 'Bộ lọc Case Study', en: 'Case Filters', zh: '案例筛选' })}</span>
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{tx({ vi: 'Đặt lại', en: 'Reset', zh: '重置' })}</span>
          </button>
        )}
      </div>

      {/* 1. Market Scope */}
      <div>
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-ink-500 mb-2">
          {tx({ vi: 'Thị trường', en: 'Market Scope', zh: '市场范围' })}
        </h4>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setScopeFilter('all')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              scopeFilter === 'all'
                ? 'bg-ink-900 text-white'
                : 'text-ink-700 hover:bg-slate-100'
            }`}
          >
            <span>{tx({ vi: 'Tất cả thị trường', en: 'All Markets', zh: '全部市场' })}</span>
            <span className="opacity-75">({caseStudies.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setScopeFilter('vietnam-asia')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              scopeFilter === 'vietnam-asia'
                ? 'bg-rose-600 text-white'
                : 'text-rose-700 bg-rose-50/70 hover:bg-rose-100/80'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{tx({ vi: 'Việt Nam & Châu Á', en: 'Vietnam & Asia', zh: '越南与亚洲' })}</span>
            </span>
            <span className="opacity-80">({vnAsiaCount})</span>
          </button>
          <button
            type="button"
            onClick={() => setScopeFilter('global')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              scopeFilter === 'global'
                ? 'bg-brand-600 text-white'
                : 'text-brand-700 bg-brand-50/70 hover:bg-brand-100/80'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5 shrink-0" />
              <span>{tx({ vi: 'Kinh điển Thế giới', en: 'Global Classics', zh: '全球经典' })}</span>
            </span>
            <span className="opacity-80">({globalCount})</span>
          </button>
        </div>
      </div>

      {/* 2. Timeline / Era */}
      <div className="pt-4 border-t border-slate-200">
        <h4 className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-500 mb-2">
          <CalendarRange className="w-3.5 h-3.5 text-amber-600" />
          <span>{tx({ vi: 'Thời gian', en: 'Timeline', zh: '年代' })}</span>
        </h4>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setEraFilter('all')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              eraFilter === 'all'
                ? 'bg-ink-900 text-white'
                : 'text-ink-700 hover:bg-slate-100'
            }`}
          >
            <span>{tx({ vi: 'Mọi giai đoạn', en: 'All Eras', zh: '全部年代' })}</span>
            <span className="opacity-75">({caseStudies.length})</span>
          </button>
          {CASE_STUDY_ERAS.map((era) => (
            <button
              key={era.id}
              type="button"
              onClick={() => setEraFilter(era.id)}
              title={tx({ vi: era.subLabel, en: era.subLabelEn, zh: era.subLabelZh || era.subLabelEn })}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                eraFilter === era.id
                  ? 'bg-amber-600 text-white'
                  : 'text-amber-900 bg-amber-50/60 hover:bg-amber-100/80'
              }`}
            >
              <span>{tx({ vi: era.label, en: era.labelEn, zh: era.labelZh || era.labelEn })}</span>
              <span className="opacity-80">({eraCounts[era.id]})</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Academic Course / Framework */}
      <div className="pt-4 border-t border-slate-200">
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-ink-500 mb-2">
          {tx({ vi: 'Học phần', en: 'Academic Course', zh: '课程框架' })}
        </h4>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-pointer ${
              categoryFilter === 'all'
                ? 'bg-brand-50 text-brand-700 font-bold'
                : 'text-ink-700 hover:bg-slate-100'
            }`}
          >
            <span>• {tx({ vi: 'Tất cả học phần', en: 'All Topics', zh: '全部课程' })}</span>
            {categoryFilter === 'all' && <ChevronRight className="w-3.5 h-3.5 text-brand-600 shrink-0" />}
          </button>
          {CASE_STUDY_CATEGORIES.map((cat) => {
            const active = categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-brand-50 text-brand-700 font-bold'
                    : 'text-ink-700 hover:bg-slate-100'
                }`}
              >
                <span className="truncate pr-1">• {tx({ vi: cat.shortName, en: cat.shortNameEn, zh: cat.shortNameZh || cat.shortNameEn })}</span>
                {active && <ChevronRight className="w-3.5 h-3.5 text-brand-600 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Outcome & Industry */}
      <div className="pt-4 border-t border-slate-200 space-y-3">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-ink-500 mb-1.5">
            {tx({ vi: 'Kết cục chiến dịch', en: 'Outcome', zh: '战役结果' })}
          </label>
          <select
            value={outcomeFilter}
            onChange={(e) => setOutcomeFilter(e.target.value as OutcomeFilter)}
            aria-label={tx({ vi: 'Lọc theo kết cục', en: 'Filter by outcome', zh: '按结果筛选' })}
            className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-ink-800 focus:outline-none focus:border-brand-500"
          >
            <option value="all">{tx({ vi: 'Mọi kết cục', en: 'All Outcomes', zh: '全部结果' })}</option>
            <option value="iconic_success">
              {tx({ vi: 'Thành công biểu tượng', en: 'Iconic Success', zh: '标杆成功' })}
            </option>
            <option value="turnaround">
              {tx({ vi: 'Lội ngược dòng', en: 'Turnaround', zh: '逆转翻盘' })}
            </option>
            <option value="classic_failure">
              {tx({ vi: 'Thất bại & Tái cấu trúc', en: 'Failures & Restructuring', zh: '失败与重组' })}
            </option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-ink-500 mb-1.5">
            {tx({ vi: 'Ngành hàng', en: 'Industry', zh: '行业' })}
          </label>
          <select
            value={industryFilter}
            onChange={(e) => setIndustryFilter(e.target.value)}
            aria-label={tx({ vi: 'Lọc theo ngành hàng', en: 'Filter by industry', zh: '按行业筛选' })}
            className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-ink-800 focus:outline-none focus:border-brand-500"
          >
            <option value="all">{tx({ vi: 'Mọi ngành hàng', en: 'All Industries', zh: '全部行业' })}</option>
            {industries.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50/70 pb-16">
      {/* Academic Hero Banner - Full Width */}
      <section className="bg-gradient-to-br from-[#0F2942] via-[#144272] to-[#146EBE] text-white border-b border-slate-200">
        <div className="w-full px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold tracking-wide">
              <Briefcase className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {tx({
                  vi: 'PHƯƠNG PHÁP CASE STUDY • GHẾ NÓNG CMO',
                  en: 'HARVARD CASE METHOD • INTERACTIVE CMO LAB',
                  zh: '哈佛案例教学法 • 互动 CMO 决策室',
                })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              {tx({
                vi: 'Thư viện Case Study Marketing Kinh điển',
                en: 'Classic Marketing Case Study Library',
                zh: '经典市场营销案例库 (Case Study)',
              })}
            </h1>

            <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
              {tx({
                vi: 'Giải phẫu các chiến dịch kinh điển tại Việt Nam, Châu Á và giáo trình quốc tế qua từng thập niên. Thử sức tại Ghế nóng CMO (+10 VNE Points), bóc tách Insight 3 lớp và trích dẫn nguồn báo chí kiểm chứng cho tiểu luận & thi giải Case.',
                en: 'Dissect real-world campaigns across Vietnam, Asia, and global textbooks from 1985 to present. Practice CMO decision-making (+10 VNE Points), inspect 3-layer consumer insights, and cite verified sources.',
                zh: '深度解析越南、亚洲及全球经典教材营销战役，练习 CMO 决策（+10 VNE Points），拆解三层消费者洞察并引用经核实的来源。',
              })}
            </p>

            {/* Search Input */}
            <div className="pt-2">
              <div className="relative max-w-2xl">
                <Search className="w-4 h-4 text-ink-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={tx({
                    vi: 'Tìm thương hiệu (G7, Viettel, Biti’s, Vinamilk, Phê La...), mô hình (STP, 4Ps)...',
                    en: 'Search brand (G7, Viettel, Biti’s, Dove), framework (STP, 4Ps), or year...',
                    zh: '搜索品牌（G7、Viettel、Biti’s、Dove）、模型（STP、4Ps）或年份...',
                  })}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white text-ink-900 text-sm placeholder:text-ink-400 shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold text-white/90">
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
                <BookOpenCheck className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {caseStudies.length} {tx({ vi: 'Hồ sơ Case Study kiểm chứng', en: 'Verified Case Studies', zh: '份经核实案例' })}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
                <MapPin className="w-3.5 h-3.5 text-rose-300" />
                <span>
                  {vnAsiaCount} {tx({ vi: 'Việt Nam & Châu Á', en: 'Vietnam & Asia', zh: '越南与亚洲' })}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
                <Globe2 className="w-3.5 h-3.5 text-sky-300" />
                <span>
                  {globalCount} {tx({ vi: 'Kinh điển Thế giới', en: 'Global Classics', zh: '全球经典' })}
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Layout with Left Filter Sidebar */}
      <main className="w-full px-4 sm:px-6 lg:px-10 pt-6">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0 bg-white border border-slate-200/90 p-4 rounded-xl shadow-xs sticky top-[120px]">
            {FilterSidebar}
          </aside>

          {/* Mobile Filter Bar + Drawer */}
          <div className="lg:hidden w-full flex items-center justify-between bg-white border border-slate-200/90 p-3 rounded-xl shadow-xs">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-600 text-white font-bold text-xs rounded-lg cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>
                {tx({
                  vi: `BỘ LỌC CASE STUDY ${hasActiveFilters ? '(Đang lọc)' : ''}`,
                  en: `FILTERS ${hasActiveFilters ? '(Active)' : ''}`,
                  zh: `案例筛选${hasActiveFilters ? '（已启用）' : ''}`,
                })}
              </span>
            </button>
            <span className="text-xs text-ink-600 font-semibold">
              {tx({
                vi: `${filteredCases.length} hồ sơ`,
                en: `${filteredCases.length} cases`,
                zh: `${filteredCases.length} 个案例`,
              })}
            </span>
          </div>

          {mobileFilterOpen && (
            <div className="fixed inset-0 z-50 bg-black/60 flex justify-end lg:hidden">
              <div className="w-full max-w-xs bg-white h-full p-5 overflow-y-auto shadow-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
                    <span className="font-bold text-sm text-brand-600">
                      {tx({ vi: 'BỘ LỌC CASE STUDY', en: 'CASE STUDY FILTERS', zh: '案例筛选' })}
                    </span>
                    <button type="button" onClick={() => setMobileFilterOpen(false)} className="p-1 cursor-pointer">
                      <X className="w-5 h-5 text-slate-500" />
                    </button>
                  </div>
                  {FilterSidebar}
                </div>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="mt-6 w-full py-2.5 bg-brand-600 text-white rounded-xl font-bold text-xs cursor-pointer"
                >
                  {tx({
                    vi: `Xem ${filteredCases.length} kết quả`,
                    en: `Show ${filteredCases.length} Results`,
                    zh: `查看 ${filteredCases.length} 个结果`,
                  })}
                </button>
              </div>
            </div>
          )}

          {/* Right Results Grid */}
          <div className="flex-1 min-w-0 w-full">
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5 bg-white border border-slate-200/90 rounded-xl px-4 py-3 shadow-2xs">
              <p className="text-xs sm:text-sm font-semibold text-ink-600">
                {tx({
                  vi: `Đang hiển thị ${filteredCases.length} / ${caseStudies.length} hồ sơ Case Study`,
                  en: `Showing ${filteredCases.length} of ${caseStudies.length} case studies`,
                  zh: `正在显示 ${filteredCases.length} / ${caseStudies.length} 个案例`,
                })}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setScopeFilter('all');
                    setOutcomeFilter('classic_failure');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>{tx({ vi: 'Xem nhóm Bài học Thất bại', en: 'Explore Classic Failures', zh: '浏览经典失败案例' })}</span>
                </button>

                <div className="inline-flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5">
                  <ArrowUpDown className="w-3.5 h-3.5 text-ink-400 shrink-0" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as CaseSortOption)}
                    aria-label={tx({ vi: 'Sắp xếp theo thời gian', en: 'Sort by time', zh: '按时间排序' })}
                    className="text-xs font-semibold bg-transparent text-ink-800 focus:outline-none"
                  >
                    <option value="curated">
                      {tx({ vi: 'Sắp xếp: Đề xuất', en: 'Sort: Curated', zh: '排序：精选推荐' })}
                    </option>
                    <option value="newest">
                      {tx({ vi: 'Thời gian: Mới nhất trước', en: 'Time: Newest → Oldest', zh: '时间：最新优先' })}
                    </option>
                    <option value="oldest">
                      {tx({ vi: 'Thời gian: Cổ điển trước', en: 'Time: Classic → Newest', zh: '时间：经典优先' })}
                    </option>
                  </select>
                </div>

                {totalCasePages > 1 && (
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-brand-600 font-bold">{safeCasePage}</span>
                    <span className="text-ink-400">/{totalCasePages}</span>
                    <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
                      <button
                        type="button"
                        disabled={safeCasePage <= 1}
                        onClick={() => setCurrentPage(Math.max(1, safeCasePage - 1))}
                        aria-label={tx({ vi: 'Trang trước', en: 'Previous page', zh: '上一页' })}
                        className="p-1.5 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <div className="w-[1px] h-4 bg-slate-200" />
                      <button
                        type="button"
                        disabled={safeCasePage >= totalCasePages}
                        onClick={() => setCurrentPage(Math.min(totalCasePages, safeCasePage + 1))}
                        aria-label={tx({ vi: 'Trang sau', en: 'Next page', zh: '下一页' })}
                        className="p-1.5 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {paginatedCases.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
                  {paginatedCases.map((item) => (
                    <CaseStudyCard key={item.id} item={item} />
                  ))}
                </div>

                {totalCasePages > 1 && (
                  <div className="py-8 flex items-center justify-center gap-2 flex-wrap">
                    <button
                      type="button"
                      disabled={safeCasePage <= 1}
                      onClick={() => {
                        setCurrentPage(Math.max(1, safeCasePage - 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      aria-label={tx({ vi: 'Trang trước', en: 'Previous page', zh: '上一页' })}
                      className="p-2 border border-slate-300 bg-white text-ink-600 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {Array.from({ length: totalCasePages }).map((_, i) => {
                      const pNum = i + 1;
                      return (
                        <button
                          key={pNum}
                          type="button"
                          onClick={() => {
                            setCurrentPage(pNum);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`w-9 h-9 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                            safeCasePage === pNum
                              ? 'bg-brand-600 text-white shadow-xs'
                              : 'bg-white border border-slate-300 text-ink-700 hover:bg-slate-50'
                          }`}
                        >
                          {pNum}
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      disabled={safeCasePage >= totalCasePages}
                      onClick={() => {
                        setCurrentPage(Math.min(totalCasePages, safeCasePage + 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      aria-label={tx({ vi: 'Trang sau', en: 'Next page', zh: '下一页' })}
                      className="p-2 border border-slate-300 bg-white text-ink-600 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
                <Sparkles className="w-8 h-8 text-brand-500 mx-auto" />
                <h3 className="text-base font-bold text-ink-900">
                  {tx({ vi: 'Không tìm thấy Case Study phù hợp', en: 'No matching case studies found', zh: '未找到匹配案例' })}
                </h3>
                <p className="text-xs text-ink-500 max-w-md mx-auto">
                  {tx({
                    vi: 'Hãy thử đặt lại bộ lọc thời gian/học phần hoặc tìm bằng tên thương hiệu khác (VD: G7, Viettel, Vinamilk, Dove).',
                    en: 'Try clearing your active filters or searching by another brand, era, or Marketing framework.',
                    zh: '请尝试清除筛选条件，或更换品牌名称、年代或营销模型关键词搜索。',
                  })}
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold hover:bg-brand-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{tx({ vi: 'Xem tất cả Case Study', en: 'Show All Cases', zh: '查看全部案例' })}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
