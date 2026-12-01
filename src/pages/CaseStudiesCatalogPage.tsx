import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpenCheck,
  Briefcase,
  Filter,
  Globe2,
  MapPin,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  CASE_STUDY_CATEGORIES,
  caseStudies,
  getCaseStudyIndustries,
} from '../data/caseStudies';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { matchCaseStudy } from '../utils/search';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import type { CaseStudyAcademicCategoryId, CaseStudyOutcome, CaseStudyScope } from '../types';

type ScopeFilter = 'all' | CaseStudyScope;
type OutcomeFilter = 'all' | CaseStudyOutcome;

export const CaseStudiesCatalogPage: React.FC = () => {
  const { isEn } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialScope = (searchParams.get('scope') as ScopeFilter) || 'all';
  const initialOutcome =
    searchParams.get('outcome') === 'failure'
      ? 'classic_failure'
      : ((searchParams.get('outcome') as OutcomeFilter) || 'all');
  const initialCat = (searchParams.get('cat') as 'all' | CaseStudyAcademicCategoryId) || 'all';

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
  const [categoryFilter, setCategoryFilter] = useState<'all' | CaseStudyAcademicCategoryId>(
    CASE_STUDY_CATEGORIES.some((c) => c.id === initialCat) ? initialCat : 'all',
  );
  const [industryFilter, setIndustryFilter] = useState<string>('all');
  const [query, setQuery] = useState<string>(searchParams.get('q') || '');

  useEffect(() => {
    const pScope = searchParams.get('scope');
    const pOutcome = searchParams.get('outcome');
    const pCat = searchParams.get('cat');
    if (pScope === 'vietnam-asia' || pScope === 'global') setScopeFilter(pScope);
    else if (pScope === null && !pOutcome && !pCat) setScopeFilter('all');

    if (pOutcome === 'failure' || pOutcome === 'classic_failure') {
      setOutcomeFilter('classic_failure');
    } else if (pOutcome === 'iconic_success' || pOutcome === 'turnaround') {
      setOutcomeFilter(pOutcome);
    } else if (pOutcome === null && !pScope && !pCat) {
      setOutcomeFilter('all');
    }

    if (pCat && CASE_STUDY_CATEGORIES.some((c) => c.id === pCat)) {
      setCategoryFilter(pCat as CaseStudyAcademicCategoryId);
    }
  }, [searchParams]);

  const industries = useMemo(() => getCaseStudyIndustries(), []);

  const filteredCases = useMemo(() => {
    return caseStudies.filter((item) => {
      if (scopeFilter !== 'all' && item.scope !== scopeFilter) return false;
      if (outcomeFilter !== 'all' && item.outcome !== outcomeFilter) return false;
      if (categoryFilter !== 'all' && item.academicCategorySlug !== categoryFilter) return false;
      if (industryFilter !== 'all' && item.industry !== industryFilter) return false;
      if (query.trim() && !matchCaseStudy(item, query)) return false;
      return true;
    });
  }, [scopeFilter, outcomeFilter, categoryFilter, industryFilter, query]);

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
    setCategoryFilter('all');
    setIndustryFilter('all');
    setQuery('');
    setSearchParams({});
  };

  useSEO({
    title: isEn
      ? 'Marketing Case Study Library — Classic Global & Vietnam Campaigns'
      : 'Thư viện Case Study Marketing Kinh điển — Việt Nam & Thế giới',
    description: isEn
      ? 'Interactive Harvard-style Marketing Case Studies for students: STP, 4Ps, Consumer Insight, IMC, and classic failures with verified sources.'
      : 'Phòng giải phẫu Case Study Marketing kinh điển dành cho sinh viên: STP, 4Ps, Insight 3 lớp, IMC, Ghế nóng CMO và bài học thất bại có nguồn kiểm chứng.',
    keywords: [
      'case study marketing',
      'case study viet nam',
      'phan tich chien dich marketing',
      'marketing case study cho sinh vien',
      'bitis hunter di de tro ve',
      'new coke failure',
    ],
    canonicalUrl: 'https://marketing2student.com/case-study',
    jsonLdSchemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Thư viện Case Study Marketing Kinh điển — Marketing2Student',
        url: 'https://marketing2student.com/case-study',
        numberOfItems: caseStudies.length,
      },
    ],
  });

  const hasActiveFilters =
    scopeFilter !== 'all' ||
    outcomeFilter !== 'all' ||
    categoryFilter !== 'all' ||
    industryFilter !== 'all' ||
    query.trim() !== '';

  return (
    <div className="min-h-screen bg-slate-50/70 pb-16">
      {/* Academic Hero Banner */}
      <section className="bg-gradient-to-br from-[#0F2942] via-[#144272] to-[#146EBE] text-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold tracking-wide">
              <Briefcase className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {isEn
                  ? 'HARVARD CASE METHOD • INTERACTIVE CMO LAB'
                  : 'PHƯƠNG PHÁP CASE STUDY • GHẾ NÓNG CMO'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              {isEn
                ? 'Classic Marketing Case Study Library'
                : 'Thư viện Case Study Marketing Kinh điển'}
            </h1>

            <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
              {isEn
                ? 'Dissect real-world campaigns across Vietnam, Asia, and global textbooks. Practice CMO decision-making (+10 VNE Points), inspect 3-layer consumer insights, and cite verified sources in your assignments.'
                : 'Giải phẫu các chiến dịch kinh điển tại Việt Nam, Châu Á và giáo trình quốc tế. Thử sức tại Ghế nóng CMO (+10 VNE Points), bóc tách Insight 3 lớp và trích dẫn nguồn báo chí kiểm chứng cho tiểu luận & thi giải Case.'}
            </p>

            {/* Search Input */}
            <div className="pt-2">
              <div className="relative max-w-2xl">
                <Search className="w-4 h-4 text-ink-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    isEn
                      ? 'Search brand, framework (STP, 4Ps, Mental Availability), or campaign...'
                      : 'Tìm thương hiệu (Biti’s, Vinamilk, Dove...), mô hình (STP, 4Ps, Byron Sharp)...'
                  }
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white text-ink-900 text-sm placeholder:text-ink-400 shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold text-white/90">
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
                <BookOpenCheck className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {caseStudies.length} {isEn ? 'Verified Case Studies' : 'Hồ sơ Case Study kiểm chứng'}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
                <MapPin className="w-3.5 h-3.5 text-rose-300" />
                <span>
                  {vnAsiaCount} {isEn ? 'Vietnam & Asia' : 'Việt Nam & Châu Á'}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
                <Globe2 className="w-3.5 h-3.5 text-sky-300" />
                <span>
                  {globalCount} {isEn ? 'Global Classics' : 'Kinh điển Thế giới'}
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[104px] md:top-[108px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 space-y-3">
          {/* Row 1: Scope + Outcome + Industry */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setScopeFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  scopeFilter === 'all'
                    ? 'bg-ink-900 text-white'
                    : 'bg-slate-100 text-ink-700 hover:bg-slate-200'
                }`}
              >
                {isEn ? 'All Markets' : 'Tất cả thị trường'}
              </button>
              <button
                type="button"
                onClick={() => setScopeFilter('vietnam-asia')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  scopeFilter === 'vietnam-asia'
                    ? 'bg-rose-600 text-white'
                    : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{isEn ? 'Vietnam & Asia' : 'Việt Nam & Châu Á'}</span>
              </button>
              <button
                type="button"
                onClick={() => setScopeFilter('global')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  scopeFilter === 'global'
                    ? 'bg-brand-600 text-white'
                    : 'bg-brand-50 text-brand-700 border border-brand-200 hover:bg-brand-100'
                }`}
              >
                <Globe2 className="w-3.5 h-3.5" />
                <span>{isEn ? 'Global Classics' : 'Kinh điển Thế giới'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={outcomeFilter}
                onChange={(e) => setOutcomeFilter(e.target.value as OutcomeFilter)}
                aria-label={isEn ? 'Filter by outcome' : 'Lọc theo kết cục'}
                className="text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-ink-800 focus:outline-none focus:border-brand-500"
              >
                <option value="all">{isEn ? 'All Outcomes' : 'Mọi kết cục'}</option>
                <option value="iconic_success">
                  {isEn ? 'Iconic Success' : 'Thành công biểu tượng'}
                </option>
                <option value="turnaround">
                  {isEn ? 'Turnaround' : 'Lội ngược dòng'}
                </option>
                <option value="classic_failure">
                  {isEn ? 'Failures & Restructuring' : 'Thất bại & Tái cấu trúc'}
                </option>
              </select>

              <select
                value={industryFilter}
                onChange={(e) => setIndustryFilter(e.target.value)}
                aria-label={isEn ? 'Filter by industry' : 'Lọc theo ngành hàng'}
                className="text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-ink-800 focus:outline-none focus:border-brand-500"
              >
                <option value="all">{isEn ? 'All Industries' : 'Mọi ngành hàng'}</option>
                {industries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:underline px-2 py-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Reset' : 'Đặt lại'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Row 2: Academic Course / Framework Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-ink-500 shrink-0 mr-1">
              <Filter className="w-3 h-3" />
              <span>{isEn ? 'Course:' : 'Học phần:'}</span>
            </span>
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                categoryFilter === 'all'
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-ink-700 hover:bg-slate-200'
              }`}
            >
              {isEn ? 'All Topics' : 'Tất cả'}
            </button>
            {CASE_STUDY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  categoryFilter === cat.id
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-ink-700 hover:bg-slate-200'
                }`}
              >
                {isEn ? cat.shortNameEn : cat.shortName}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex items-center justify-between mb-5">
          <p className="text-xs sm:text-sm font-semibold text-ink-600">
            {isEn
              ? `Showing ${filteredCases.length} of ${caseStudies.length} case studies`
              : `Đang hiển thị ${filteredCases.length} / ${caseStudies.length} hồ sơ Case Study`}
          </p>
          <button
            type="button"
            onClick={() => {
              setScopeFilter('all');
              setOutcomeFilter('classic_failure');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            <span>{isEn ? 'Explore Classic Failures' : 'Xem nhóm Bài học Thất bại'}</span>
          </button>
        </div>

        {filteredCases.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCases.map((item) => (
              <CaseStudyCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
            <Sparkles className="w-8 h-8 text-brand-500 mx-auto" />
            <h3 className="text-base font-bold text-ink-900">
              {isEn ? 'No matching case studies found' : 'Không tìm thấy Case Study phù hợp'}
            </h3>
            <p className="text-xs text-ink-500 max-w-md mx-auto">
              {isEn
                ? 'Try clearing your active filters or searching by another brand or Marketing framework.'
                : 'Hãy thử đặt lại bộ lọc hoặc tìm bằng tên thương hiệu, mô hình khác (VD: STP, 4Ps, Vinamilk, Dove).'}
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold hover:bg-brand-700 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isEn ? 'Show All Cases' : 'Xem tất cả Case Study'}</span>
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
