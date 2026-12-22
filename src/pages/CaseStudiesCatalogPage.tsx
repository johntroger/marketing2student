import React, { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpDown,
  Award,
  BookOpenCheck,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Filter,
  Globe2,
  LayoutGrid,
  Link2,
  List,
  MapPin,
  RefreshCw,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import {
  CASE_STUDY_CATEGORIES,
  CASE_STUDY_ERAS,
} from '../data/caseStudyMeta';
import { caseStudyList, useCaseStudyList } from '../services/caseStudyList';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import { normalizeVietnamese } from '../utils/search';
import {
  ALPHABET_LETTERS,
  CaseStudyFilters,
  FRAMEWORK_CLUSTERS,
  INDUSTRY_CLUSTERS,
  MatchMode,
  OUTCOME_OPTIONS,
  REGION_OPTIONS,
  RegionId,
  SCOPE_OPTIONS,
  SMART_PRESETS,
  SORT_OPTIONS,
  SortKey,
  ViewMode,
  buildCaseStudyIndex,
  buildPaginationRange,
  matchesCaseStudyFilters,
  scoreCaseStudyQuery,
  splitParam,
} from '../utils/caseStudyFilters';
import type {
  CaseStudyAcademicCategoryId,
  CaseStudyEraId,
  CaseStudyOutcome,
  CaseStudyScope,
} from '../types';

const PER_PAGE_OPTIONS = [12, 24, 48] as const;

type ListParamKey = 'scope' | 'region' | 'era' | 'cat' | 'outcome' | 'industry' | 'fw';
type SectionKey = 'scope' | 'outcome' | 'era' | 'cat' | 'industry' | 'region' | 'fw';

const VALID_SCOPES = new Set<string>(SCOPE_OPTIONS.map((o) => o.id));
const VALID_REGIONS = new Set<string>(REGION_OPTIONS.map((o) => o.id));
const VALID_ERAS = new Set<string>(CASE_STUDY_ERAS.map((e) => e.id));
const VALID_CATS = new Set<string>(CASE_STUDY_CATEGORIES.map((c) => c.id));
const VALID_OUTCOMES = new Set<string>(OUTCOME_OPTIONS.map((o) => o.id));
const VALID_INDUSTRIES = new Set<string>(INDUSTRY_CLUSTERS.map((c) => c.id));
const VALID_FRAMEWORKS = new Set<string>(FRAMEWORK_CLUSTERS.map((c) => c.id));

const CheckBox: React.FC<{ on: boolean }> = ({ on }) => (
  <span
    className={`w-3.5 h-3.5 border rounded flex items-center justify-center shrink-0 transition-colors ${
      on ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 bg-white'
    }`}
  >
    {on && <Check className="w-2.5 h-2.5 stroke-[3]" />}
  </span>
);

const OptionRow: React.FC<{
  on: boolean;
  label: React.ReactNode;
  count: number;
  onClick: () => void;
  title?: string;
}> = ({ on, label, count, onClick, title }) => {
  const disabled = !on && count === 0;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      disabled={disabled}
      title={title}
      onClick={onClick}
      className={`w-full flex items-center gap-2 py-1 px-1.5 rounded-md text-left transition-colors ${
        on
          ? 'text-brand-700 font-bold bg-brand-50 cursor-pointer'
          : disabled
            ? 'text-slate-400 cursor-not-allowed'
            : 'text-ink-700 hover:bg-slate-50 hover:text-brand-600 cursor-pointer'
      }`}
    >
      <CheckBox on={on} />
      <span className="flex-1 min-w-0 truncate">{label}</span>
      <span
        className={`text-[10px] tabular-nums px-1.5 py-0.5 rounded-full ${
          on ? 'bg-brand-100 text-brand-700 font-bold' : 'text-ink-400'
        }`}
      >
        {count}
      </span>
    </button>
  );
};

const CollapsibleGroup: React.FC<{
  vi: string;
  en: string;
  zh: string;
  open: boolean;
  onToggle: () => void;
  selected?: number;
  onClear?: () => void;
  tx: <T,>(v: { vi: T; en: T; zh?: T }) => T;
  children: React.ReactNode;
  topBorder?: boolean;
}> = ({ vi, en, zh, open, onToggle, selected, onClear, tx, children, topBorder = true }) => (
  <div className={topBorder ? 'pt-3 border-t border-slate-200/80' : ''}>
    <div className="flex items-center justify-between gap-1 mb-1.5">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex items-center gap-1.5 text-left group flex-1 min-w-0 cursor-pointer"
      >
        <ChevronDown
          className={`w-3.5 h-3.5 text-ink-400 group-hover:text-brand-600 transition-transform shrink-0 ${
            open ? '' : '-rotate-90'
          }`}
        />
        <h4 className="text-[11px] font-extrabold uppercase tracking-wide text-ink-900 group-hover:text-brand-600 truncate">
          {tx({ vi, en, zh })}
        </h4>
        {selected ? (
          <span className="px-1.5 py-0.5 rounded-full bg-brand-600 text-white text-[9px] font-bold tabular-nums shrink-0 leading-none">
            {selected}
          </span>
        ) : null}
      </button>
      {selected && onClear ? (
        <button
          type="button"
          onClick={onClear}
          className="text-[10px] font-semibold text-ink-500 hover:text-rose-600 shrink-0 cursor-pointer"
        >
          {tx({ vi: 'Bỏ chọn', en: 'Clear', zh: '清除' })}
        </button>
      ) : null}
    </div>
    {open && <div className="space-y-1 text-xs pt-0.5">{children}</div>}
  </div>
);

export const CaseStudiesCatalogPage: React.FC = () => {
  const { lang, tx } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [showAllIndustries, setShowAllIndustries] = useState(false);
  const [showAllFrameworks, setShowAllFrameworks] = useState(false);
  const [industrySearch, setIndustrySearch] = useState('');
  const [frameworkSearch, setFrameworkSearch] = useState('');
  const [showAlphaBar, setShowAlphaBar] = useState(false);
  const [copied, setCopied] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    scope: true,
    outcome: true,
    era: true,
    cat: true,
    industry: true,
    region: false,
    fw: false,
  });

  const toggleSection = (key: SectionKey) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  // Pre-build search & multi-facet index once for all 500 case studies
  const caseStudies = useCaseStudyList(Boolean(searchParams.get('q')?.trim()));
  const indexedCases = useMemo(() => buildCaseStudyIndex(caseStudies), [caseStudies]);

  const filters: CaseStudyFilters = useMemo(() => {
    const rawOutcomes = splitParam(searchParams.get('outcome')).map((v) =>
      v === 'failure' ? 'classic_failure' : v
    );
    return {
      q: searchParams.get('q') || '',
      scope: splitParam(searchParams.get('scope')).filter((v) =>
        VALID_SCOPES.has(v)
      ) as CaseStudyScope[],
      region: splitParam(searchParams.get('region')).filter((v) =>
        VALID_REGIONS.has(v)
      ) as RegionId[],
      era: splitParam(searchParams.get('era')).filter((v) =>
        VALID_ERAS.has(v)
      ) as CaseStudyEraId[],
      cat: splitParam(searchParams.get('cat')).filter((v) =>
        VALID_CATS.has(v)
      ) as CaseStudyAcademicCategoryId[],
      outcome: Array.from(new Set(rawOutcomes.filter((v) => VALID_OUTCOMES.has(v)))) as CaseStudyOutcome[],
      industry: splitParam(searchParams.get('industry')).filter((v) => VALID_INDUSTRIES.has(v)),
      fw: splitParam(searchParams.get('fw')).filter((v) => VALID_FRAMEWORKS.has(v)),
      letter: (searchParams.get('letter') || '').toUpperCase(),
      mode: searchParams.get('mode') === 'all' ? 'all' : 'any',
    };
  }, [searchParams]);

  // Auto-open collapsed sections if URL activates them
  useEffect(() => {
    setOpenSections((prev) => ({
      ...prev,
      region: prev.region || filters.region.length > 0,
      fw: prev.fw || filters.fw.length > 0,
    }));
    if (filters.letter) setShowAlphaBar(true);
  }, [filters.region.length, filters.fw.length, filters.letter]);

  const sortParam = searchParams.get('sort') as SortKey | null;
  const sortBy: SortKey =
    sortParam && SORT_OPTIONS.includes(sortParam)
      ? sortParam
      : filters.q.trim()
        ? 'relevance'
        : 'curated';

  const viewMode: ViewMode = searchParams.get('view') === 'list' ? 'list' : 'grid';

  const perParam = parseInt(searchParams.get('per') || '12', 10);
  const casesPerPage = PER_PAGE_OPTIONS.includes(perParam as (typeof PER_PAGE_OPTIONS)[number])
    ? perParam
    : 12;

  const pageParam = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);

  const [searchInput, setSearchInput] = useState(filters.q);
  useEffect(() => {
    setSearchInput(filters.q);
  }, [filters.q]);

  // Keyboard shortcuts: "/" focuses search, "Escape" closes dropdown/drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (e.key === '/' && !isInput) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setSearchFocused(false);
        setMobileFilterOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Close autocomplete on outside click
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const updateParams = useCallback(
    (mutate: (p: URLSearchParams) => void, resetPage = true) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          mutate(next);
          if (resetPage) next.delete('page');
          return next;
        },
        { replace: false }
      );
    },
    [setSearchParams]
  );

  // Sync search input to URL with 180ms debounce
  useEffect(() => {
    if (searchInput === filters.q) return;
    const id = window.setTimeout(() => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (searchInput.trim()) next.set('q', searchInput.trim());
          else next.delete('q');
          next.delete('page');
          return next;
        },
        { replace: true }
      );
    }, 180);
    return () => window.clearTimeout(id);
  }, [searchInput, filters.q, setSearchParams]);

  const toggleListParam = useCallback(
    (key: ListParamKey, val: string) => {
      updateParams((p) => {
        const current = splitParam(p.get(key)).map((v) =>
          key === 'outcome' && v === 'failure' ? 'classic_failure' : v
        );
        const set = new Set(current);
        if (set.has(val)) set.delete(val);
        else set.add(val);
        if (set.size > 0) p.set(key, Array.from(set).join(','));
        else p.delete(key);
      });
    },
    [updateParams]
  );

  const clearParam = useCallback(
    (key: string) => {
      updateParams((p) => {
        p.delete(key);
      });
    },
    [updateParams]
  );

  const resetAll = useCallback(() => {
    setSearchInput('');
    setIndustrySearch('');
    setFrameworkSearch('');
    setSearchParams({});
  }, [setSearchParams]);

  const applyPreset = useCallback(
    (preset: (typeof SMART_PRESETS)[number]) => {
      const isAlreadyActive = Object.entries(preset.params).every(([k, v]) => {
        const cur = searchParams.get(k);
        return cur === v;
      });
      if (isAlreadyActive) {
        resetAll();
        return;
      }
      const next = new URLSearchParams();
      if (viewMode === 'list') next.set('view', 'list');
      if (casesPerPage !== 12) next.set('per', String(casesPerPage));
      for (const [k, v] of Object.entries(preset.params)) {
        if (v) next.set(k, v);
      }
      setSearchInput('');
      setSearchParams(next);
    },
    [searchParams, resetAll, setSearchParams, viewMode, casesPerPage]
  );

  const copyFilterLink = useCallback(() => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }, []);

  // Filtered & sorted results
  const filteredCases = useMemo(() => {
    const matched = indexedCases.filter((idx) => matchesCaseStudyFilters(idx, filters));
    if (sortBy === 'relevance' && filters.q.trim()) {
      const normQ = normalizeVietnamese(filters.q);
      const tokens = normQ.split(/\s+/).filter(Boolean);
      return [...matched].sort(
        (a, b) => scoreCaseStudyQuery(b, normQ, tokens) - scoreCaseStudyQuery(a, normQ, tokens)
      );
    }
    if (sortBy === 'newest') {
      return [...matched].sort((a, b) => b.year - a.year || a.item.id - b.item.id);
    }
    if (sortBy === 'oldest') {
      return [...matched].sort((a, b) => a.year - b.year || a.item.id - b.item.id);
    }
    if (sortBy === 'brand-az') {
      return [...matched].sort((a, b) => a.normBrand.localeCompare(b.normBrand));
    }
    if (sortBy === 'brand-za') {
      return [...matched].sort((a, b) => b.normBrand.localeCompare(a.normBrand));
    }
    return matched;
  }, [indexedCases, filters, sortBy]);

  // Instant Autocomplete suggestions (top 6 matches)
  const autocompleteSuggestions = useMemo(() => {
    const q = searchInput.trim();
    if (!q) return [];
    const normQ = normalizeVietnamese(q);
    const tokens = normQ.split(/\s+/).filter(Boolean);
    const scored: { idx: (typeof indexedCases)[number]; score: number }[] = [];
    for (const idx of indexedCases) {
      const s = scoreCaseStudyQuery(idx, normQ, tokens);
      if (s > 0) scored.push({ idx, score: s });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 6).map((x) => x.idx);
  }, [indexedCases, searchInput]);

  // Dynamic cross-faceted counts
  const facetCounts = useMemo(() => {
    const scope: Record<string, number> = {};
    const region: Record<string, number> = {};
    const era: Record<string, number> = {};
    const cat: Record<string, number> = {};
    const outcome: Record<string, number> = {};
    const industry: Record<string, number> = {};
    const fw: Record<string, number> = {};
    const letter: Record<string, number> = {};

    for (const idx of indexedCases) {
      if (matchesCaseStudyFilters(idx, filters, 'scope')) {
        scope[idx.item.scope] = (scope[idx.item.scope] || 0) + 1;
      }
      if (matchesCaseStudyFilters(idx, filters, 'region')) {
        region[idx.region] = (region[idx.region] || 0) + 1;
      }
      if (matchesCaseStudyFilters(idx, filters, 'era')) {
        era[idx.era] = (era[idx.era] || 0) + 1;
      }
      if (matchesCaseStudyFilters(idx, filters, 'cat')) {
        cat[idx.item.academicCategorySlug] = (cat[idx.item.academicCategorySlug] || 0) + 1;
      }
      if (matchesCaseStudyFilters(idx, filters, 'outcome')) {
        outcome[idx.item.outcome] = (outcome[idx.item.outcome] || 0) + 1;
      }
      if (matchesCaseStudyFilters(idx, filters, 'industry')) {
        for (const id of idx.industries) {
          industry[id] = (industry[id] || 0) + 1;
        }
      }
      if (matchesCaseStudyFilters(idx, filters, 'fw')) {
        for (const id of idx.frameworks) {
          fw[id] = (fw[id] || 0) + 1;
        }
      }
      if (matchesCaseStudyFilters(idx, filters, 'letter')) {
        letter[idx.letter] = (letter[idx.letter] || 0) + 1;
      }
    }
    return { scope, region, era, cat, outcome, industry, fw, letter };
  }, [indexedCases, filters]);

  const totalCasePages = Math.max(1, Math.ceil(filteredCases.length / casesPerPage));
  const safeCasePage = Math.min(pageParam, totalCasePages);
  const paginatedCases = useMemo(() => {
    const start = (safeCasePage - 1) * casesPerPage;
    return filteredCases.slice(start, start + casesPerPage);
  }, [filteredCases, safeCasePage, casesPerPage]);

  const paginationRange = useMemo(
    () => buildPaginationRange(safeCasePage, totalCasePages),
    [safeCasePage, totalCasePages]
  );

  const goToPage = useCallback(
    (pNum: number, scrollTop = false) => {
      updateParams((p) => {
        if (pNum <= 1) p.delete('page');
        else p.set('page', String(pNum));
      }, false);
      if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateParams]
  );

  const vnAsiaCount = useMemo(
    () => caseStudyList.filter((c) => c.scope === 'vietnam-asia').length,
    []
  );
  const globalCount = useMemo(
    () => caseStudyList.filter((c) => c.scope === 'global').length,
    []
  );

  const activeFilterCount =
    filters.scope.length +
    filters.region.length +
    filters.era.length +
    filters.cat.length +
    filters.outcome.length +
    filters.industry.length +
    filters.fw.length +
    (filters.letter ? 1 : 0) +
    (filters.q.trim() ? 1 : 0);

  const visibleIndustries = useMemo(() => {
    const q = normalizeVietnamese(industrySearch);
    const list = q
      ? INDUSTRY_CLUSTERS.filter((c) =>
          normalizeVietnamese(`${c.label.vi} ${c.label.en} ${c.label.zh}`).includes(q)
        )
      : INDUSTRY_CLUSTERS;
    return showAllIndustries || q ? list : list.slice(0, 7);
  }, [industrySearch, showAllIndustries]);

  const visibleFrameworks = useMemo(() => {
    const q = normalizeVietnamese(frameworkSearch);
    const list = q
      ? FRAMEWORK_CLUSTERS.filter((c) =>
          normalizeVietnamese(`${c.label.vi} ${c.label.en} ${c.label.zh}`).includes(q)
        )
      : FRAMEWORK_CLUSTERS;
    return showAllFrameworks || q ? list : list.slice(0, 7);
  }, [frameworkSearch, showAllFrameworks]);

  // Active chips list
  const activeChips = useMemo(() => {
    const chips: { id: string; label: string; onRemove: () => void }[] = [];
    if (filters.q.trim()) {
      chips.push({
        id: 'q',
        label: `${tx({ vi: 'Từ khóa', en: 'Query', zh: '关键词' })}: "${filters.q}"`,
        onRemove: () => {
          setSearchInput('');
          clearParam('q');
        },
      });
    }
    for (const s of filters.scope) {
      const opt = SCOPE_OPTIONS.find((o) => o.id === s);
      if (opt) chips.push({ id: `scope-${s}`, label: tx(opt.label), onRemove: () => toggleListParam('scope', s) });
    }
    for (const o of filters.outcome) {
      const opt = OUTCOME_OPTIONS.find((x) => x.id === o);
      if (opt) chips.push({ id: `outcome-${o}`, label: tx(opt.label), onRemove: () => toggleListParam('outcome', o) });
    }
    for (const e of filters.era) {
      const opt = CASE_STUDY_ERAS.find((x) => x.id === e);
      if (opt) {
        chips.push({
          id: `era-${e}`,
          label: tx({ vi: opt.label, en: opt.labelEn, zh: opt.labelZh || opt.labelEn }),
          onRemove: () => toggleListParam('era', e),
        });
      }
    }
    for (const c of filters.cat) {
      const opt = CASE_STUDY_CATEGORIES.find((x) => x.id === c);
      if (opt) {
        chips.push({
          id: `cat-${c}`,
          label: tx({ vi: opt.shortName, en: opt.shortNameEn, zh: opt.shortNameZh || opt.shortNameEn }),
          onRemove: () => toggleListParam('cat', c),
        });
      }
    }
    for (const r of filters.region) {
      const opt = REGION_OPTIONS.find((x) => x.id === r);
      if (opt) chips.push({ id: `region-${r}`, label: tx(opt.label), onRemove: () => toggleListParam('region', r) });
    }
    for (const ind of filters.industry) {
      const opt = INDUSTRY_CLUSTERS.find((x) => x.id === ind);
      if (opt) chips.push({ id: `ind-${ind}`, label: tx(opt.label), onRemove: () => toggleListParam('industry', ind) });
    }
    for (const fw of filters.fw) {
      const opt = FRAMEWORK_CLUSTERS.find((x) => x.id === fw);
      if (opt) chips.push({ id: `fw-${fw}`, label: tx(opt.label), onRemove: () => toggleListParam('fw', fw) });
    }
    if (filters.letter) {
      chips.push({
        id: 'letter',
        label: `${tx({ vi: 'Thương hiệu', en: 'Brand', zh: '品牌' })}: ${filters.letter}`,
        onRemove: () => clearParam('letter'),
      });
    }
    return chips;
  }, [filters, tx, clearParam, toggleListParam]);

  useSEO({
    title: tx({
      vi: `Thư viện ${caseStudies.length} Case Study Marketing Kinh điển — Việt Nam & Thế giới`,
      en: `${caseStudies.length} Classic Marketing Case Studies — Vietnam, Asia & Global`,
      zh: `${caseStudies.length} 个经典市场营销案例库 — 越南、亚洲与全球`,
    }),
    description: tx({
      vi: `Phòng giải phẫu ${caseStudies.length} Case Study Marketing kinh điển: lọc đa tầng theo thị trường, khu vực, giai đoạn lịch sử, ngành hàng, mô hình Marketing, kết cục và Ghế nóng CMO có nguồn kiểm chứng.`,
      en: `Dissect ${caseStudies.length} real-world Marketing Case Studies with multi-facet filtering by market, region, era, industry, framework, and outcome with verified sources.`,
      zh: `深度解析 ${caseStudies.length} 个经典市场营销案例：支持按市场、区域、年代、行业、营销模型与结果多维筛选，附经核实来源。`,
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

  const FilterSidebar = (
    <div className="space-y-3 text-xs">
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
        <span className="inline-flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-ink-900">
          <Filter className="w-3.5 h-3.5 text-brand-600" />
          <span>{tx({ vi: 'Bộ lọc đa tầng', en: 'Multi-Facet Filters', zh: '多维筛选' })}</span>
          {activeFilterCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-brand-600 text-white text-[10px] font-bold tabular-nums leading-none">
              {activeFilterCount}
            </span>
          )}
        </span>
        {activeFilterCount > 0 && (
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
      <CollapsibleGroup
        vi="Thị trường"
        en="Market Scope"
        zh="市场范围"
        open={openSections.scope}
        onToggle={() => toggleSection('scope')}
        selected={filters.scope.length}
        onClear={() => clearParam('scope')}
        tx={tx}
        topBorder={false}
      >
        {SCOPE_OPTIONS.map((opt) => (
          <OptionRow
            key={opt.id}
            on={filters.scope.includes(opt.id)}
            label={tx(opt.label)}
            count={facetCounts.scope[opt.id] || 0}
            onClick={() => toggleListParam('scope', opt.id)}
          />
        ))}
      </CollapsibleGroup>

      {/* 2. Outcome */}
      <CollapsibleGroup
        vi="Kết cục chiến dịch"
        en="Campaign Outcome"
        zh="战役结果"
        open={openSections.outcome}
        onToggle={() => toggleSection('outcome')}
        selected={filters.outcome.length}
        onClear={() => clearParam('outcome')}
        tx={tx}
      >
        {OUTCOME_OPTIONS.map((opt) => (
          <OptionRow
            key={opt.id}
            on={filters.outcome.includes(opt.id)}
            label={tx(opt.label)}
            count={facetCounts.outcome[opt.id] || 0}
            onClick={() => toggleListParam('outcome', opt.id)}
          />
        ))}
      </CollapsibleGroup>

      {/* 3. Timeline / Era */}
      <CollapsibleGroup
        vi="Giai đoạn lịch sử"
        en="Timeline / Era"
        zh="历史年代"
        open={openSections.era}
        onToggle={() => toggleSection('era')}
        selected={filters.era.length}
        onClear={() => clearParam('era')}
        tx={tx}
      >
        {CASE_STUDY_ERAS.map((era) => (
          <OptionRow
            key={era.id}
            on={filters.era.includes(era.id)}
            label={tx({ vi: era.label, en: era.labelEn, zh: era.labelZh || era.labelEn })}
            title={tx({ vi: era.subLabel, en: era.subLabelEn, zh: era.subLabelZh || era.subLabelEn })}
            count={facetCounts.era[era.id] || 0}
            onClick={() => toggleListParam('era', era.id)}
          />
        ))}
      </CollapsibleGroup>

      {/* 4. Academic Course */}
      <CollapsibleGroup
        vi="Học phần Marketing"
        en="Academic Course"
        zh="营销课程模块"
        open={openSections.cat}
        onToggle={() => toggleSection('cat')}
        selected={filters.cat.length}
        onClear={() => clearParam('cat')}
        tx={tx}
      >
        {CASE_STUDY_CATEGORIES.map((cat) => (
          <OptionRow
            key={cat.id}
            on={filters.cat.includes(cat.id)}
            label={tx({ vi: cat.shortName, en: cat.shortNameEn, zh: cat.shortNameZh || cat.shortNameEn })}
            title={tx({ vi: cat.name, en: cat.nameEn, zh: cat.nameZh || cat.nameEn })}
            count={facetCounts.cat[cat.id] || 0}
            onClick={() => toggleListParam('cat', cat.id)}
          />
        ))}
      </CollapsibleGroup>

      {/* 5. Industry Cluster */}
      <CollapsibleGroup
        vi="Nhóm ngành hàng"
        en="Industry Cluster"
        zh="行业分类"
        open={openSections.industry}
        onToggle={() => toggleSection('industry')}
        selected={filters.industry.length}
        onClear={() => clearParam('industry')}
        tx={tx}
      >
        <input
          type="search"
          value={industrySearch}
          onChange={(e) => setIndustrySearch(e.target.value)}
          placeholder={tx({ vi: 'Lọc nhanh ngành...', en: 'Filter industries...', zh: '快速筛选行业...' })}
          className="w-full px-2 py-1 mb-1 text-[11px] bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-brand-500"
        />
        {visibleIndustries.map((ind) => (
          <OptionRow
            key={ind.id}
            on={filters.industry.includes(ind.id)}
            label={tx(ind.label)}
            count={facetCounts.industry[ind.id] || 0}
            onClick={() => toggleListParam('industry', ind.id)}
          />
        ))}
        {!industrySearch && INDUSTRY_CLUSTERS.length > 7 && (
          <button
            type="button"
            onClick={() => setShowAllIndustries((v) => !v)}
            className="text-[11px] font-bold text-brand-600 hover:underline pt-1 pl-1 cursor-pointer"
          >
            {showAllIndustries
              ? tx({ vi: 'Thu gọn', en: 'Show fewer', zh: '收起' })
              : tx({
                  vi: `Xem thêm (${INDUSTRY_CLUSTERS.length - 7} ngành)`,
                  en: `Show all (${INDUSTRY_CLUSTERS.length})`,
                  zh: `展开全部 (${INDUSTRY_CLUSTERS.length})`,
                })}
          </button>
        )}
      </CollapsibleGroup>

      {/* 6. Region / Country */}
      <CollapsibleGroup
        vi="Quốc gia / Khu vực"
        en="Country / Region"
        zh="国家 / 地区"
        open={openSections.region}
        onToggle={() => toggleSection('region')}
        selected={filters.region.length}
        onClear={() => clearParam('region')}
        tx={tx}
      >
        {REGION_OPTIONS.map((reg) => (
          <OptionRow
            key={reg.id}
            on={filters.region.includes(reg.id)}
            label={tx(reg.label)}
            count={facetCounts.region[reg.id] || 0}
            onClick={() => toggleListParam('region', reg.id)}
          />
        ))}
      </CollapsibleGroup>

      {/* 7. Marketing Frameworks */}
      <CollapsibleGroup
        vi="Mô hình & Lý thuyết"
        en="Marketing Frameworks"
        zh="营销模型与框架"
        open={openSections.fw}
        onToggle={() => toggleSection('fw')}
        selected={filters.fw.length}
        onClear={() => clearParam('fw')}
        tx={tx}
      >
        {filters.fw.length >= 2 && (
          <div className="flex items-center justify-between gap-1 bg-slate-50 border border-slate-200 rounded-md px-2 py-1 mb-1.5 text-[10px]">
            <span className="font-semibold text-ink-600">
              {tx({ vi: 'Khớp mô hình:', en: 'Match mode:', zh: '匹配方式：' })}
            </span>
            <div className="inline-flex rounded overflow-hidden border border-slate-200 bg-white">
              {(['any', 'all'] as MatchMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() =>
                    updateParams((p) => {
                      if (m === 'all') p.set('mode', 'all');
                      else p.delete('mode');
                    })
                  }
                  className={`px-1.5 py-0.5 font-bold cursor-pointer ${
                    filters.mode === m ? 'bg-brand-600 text-white' : 'text-ink-600 hover:bg-slate-100'
                  }`}
                >
                  {m === 'any'
                    ? tx({ vi: 'Hoặc', en: 'ANY', zh: '任一' })
                    : tx({ vi: 'Và', en: 'ALL', zh: '全部' })}
                </button>
              ))}
            </div>
          </div>
        )}
        <input
          type="search"
          value={frameworkSearch}
          onChange={(e) => setFrameworkSearch(e.target.value)}
          placeholder={tx({ vi: 'Lọc nhanh mô hình...', en: 'Filter frameworks...', zh: '快速筛选模型...' })}
          className="w-full px-2 py-1 mb-1 text-[11px] bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-brand-500"
        />
        {visibleFrameworks.map((fw) => (
          <OptionRow
            key={fw.id}
            on={filters.fw.includes(fw.id)}
            label={tx(fw.label)}
            count={facetCounts.fw[fw.id] || 0}
            onClick={() => toggleListParam('fw', fw.id)}
          />
        ))}
        {!frameworkSearch && FRAMEWORK_CLUSTERS.length > 7 && (
          <button
            type="button"
            onClick={() => setShowAllFrameworks((v) => !v)}
            className="text-[11px] font-bold text-brand-600 hover:underline pt-1 pl-1 cursor-pointer"
          >
            {showAllFrameworks
              ? tx({ vi: 'Thu gọn', en: 'Show fewer', zh: '收起' })
              : tx({
                  vi: `Xem thêm (${FRAMEWORK_CLUSTERS.length - 7} mô hình)`,
                  en: `Show all (${FRAMEWORK_CLUSTERS.length})`,
                  zh: `展开全部 (${FRAMEWORK_CLUSTERS.length})`,
                })}
          </button>
        )}
      </CollapsibleGroup>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50/70 pb-16">
      {/* Academic Hero Banner */}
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
                vi: `Giải phẫu ${caseStudies.length} chiến dịch kinh điển tại Việt Nam, Châu Á và giáo trình quốc tế qua từng thập niên. Lọc đa tầng theo ngành, khu vực, mô hình Marketing, thử sức Ghế nóng CMO và trích dẫn nguồn kiểm chứng.`,
                en: `Dissect ${caseStudies.length} landmark campaigns across Vietnam, Asia, and global textbooks. Filter by region, era, industry, framework, and outcome with interactive CMO dilemmas and verified citations.`,
                zh: `深度拆解 ${caseStudies.length} 个越南、亚洲与全球经典营销战役。支持按区域、年代、行业、营销框架与结果多维筛选，内置互动 CMO 决策与权威来源。`,
              })}
            </p>

            {/* Instant Search + Autocomplete Dropdown */}
            <div className="pt-2" ref={searchBoxRef}>
              <div className="relative max-w-2xl">
                <Search className="w-4 h-4 text-ink-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchInput}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder={tx({
                    vi: 'Tìm thương hiệu (Apple, Biti’s, VinFast, Dove...), mô hình (PLG, STP, 4Ps)...  [Nhấn /]',
                    en: 'Search brand (Apple, Nike, VinFast, Dove), framework (PLG, STP, 4Ps), or year...  [Press /]',
                    zh: '搜索品牌（Apple、Nike、VinFast、Dove）、模型（PLG、STP、4Ps）或年份...  [按 /]',
                  })}
                  className="w-full pl-11 pr-10 py-3 rounded-xl bg-white text-ink-900 text-sm placeholder:text-ink-400 shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput('');
                      clearParam('q');
                      searchInputRef.current?.focus();
                    }}
                    aria-label={tx({ vi: 'Xóa từ khóa', en: 'Clear search', zh: '清除搜索' })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-400 hover:text-ink-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                {searchFocused && searchInput.trim().length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-2 bg-white text-ink-900 rounded-xl border border-slate-200 shadow-2xl z-40 overflow-hidden">
                    {autocompleteSuggestions.length > 0 ? (
                      <>
                        <div className="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-[11px] font-bold text-ink-500">
                          <span>
                            {tx({ vi: 'Gợi ý Case Study nhanh', en: 'Instant Case Suggestions', zh: '快速匹配案例' })}
                          </span>
                          <span>
                            {tx({
                              vi: `${filteredCases.length} kết quả`,
                              en: `${filteredCases.length} matches`,
                              zh: `${filteredCases.length} 个结果`,
                            })}
                          </span>
                        </div>
                        <ul className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                          {autocompleteSuggestions.map(({ item }) => {
                            const t =
                              lang === 'zh'
                                ? item.titleZh || item.titleEn || item.title
                                : lang === 'en'
                                  ? item.titleEn || item.title
                                  : item.title;
                            const reg =
                              lang === 'zh'
                                ? item.countryOrRegionZh || item.countryOrRegionEn || item.countryOrRegion
                                : lang === 'en'
                                  ? item.countryOrRegionEn || item.countryOrRegion
                                  : item.countryOrRegion;
                            return (
                              <li key={item.id}>
                                <Link
                                  to={`/case-study/${item.slug}`}
                                  onClick={() => setSearchFocused(false)}
                                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-brand-50/70 transition-colors"
                                >
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-1.5 mb-0.5">
                                      <span className="px-1.5 py-0.5 rounded bg-ink-900 text-white text-[10px] font-extrabold shrink-0">
                                        {item.brand}
                                      </span>
                                      <span className="text-[11px] text-ink-500 truncate">
                                        {reg} • {item.eraOrYear}
                                      </span>
                                    </div>
                                    <div className="text-xs font-bold text-ink-900 truncate">{t}</div>
                                  </div>
                                  <ChevronRight className="w-4 h-4 text-ink-400 shrink-0" />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                        <button
                          type="button"
                          onClick={() => setSearchFocused(false)}
                          className="w-full px-3.5 py-2 bg-slate-50 hover:bg-slate-100 border-t border-slate-200 text-xs font-bold text-brand-600 text-center cursor-pointer"
                        >
                          {tx({
                            vi: `Xem toàn bộ ${filteredCases.length} kết quả bên dưới`,
                            en: `View all ${filteredCases.length} matching cases below`,
                            zh: `查看下方全部 ${filteredCases.length} 个匹配案例`,
                          })}
                        </button>
                      </>
                    ) : (
                      <div className="px-4 py-4 text-xs text-ink-500 text-center">
                        {tx({
                          vi: `Không tìm thấy Case Study khớp với "${searchInput}"`,
                          en: `No case studies found for "${searchInput}"`,
                          zh: `未找到与 "${searchInput}" 匹配的案例`,
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold text-white/90">
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
                <BookOpenCheck className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {caseStudies.length}{' '}
                  {tx({ vi: 'Hồ sơ Case Study kiểm chứng', en: 'Verified Case Studies', zh: '份经核实案例' })}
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

      {/* Main Content */}
      <main className="w-full px-4 sm:px-6 lg:px-10 pt-5 space-y-4">
        {/* Smart Presets Strip */}
        <div className="bg-white border border-slate-200/90 rounded-xl px-4 py-3 shadow-2xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-ink-500 mr-1">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>{tx({ vi: 'Bộ lọc nhanh:', en: 'Quick Presets:', zh: '快捷筛选：' })}</span>
            </span>
            {SMART_PRESETS.map((preset) => {
              const active = Object.entries(preset.params).every(
                ([k, v]) => searchParams.get(k) === v
              );
              return (
                <button
                  key={preset.id}
                  type="button"
                  title={tx(preset.description)}
                  onClick={() => applyPreset(preset)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-brand-600 text-white border-brand-600 shadow-2xs'
                      : 'bg-slate-50 text-ink-700 border-slate-200 hover:border-brand-400 hover:text-brand-700 hover:bg-brand-50/60'
                  }`}
                >
                  {tx(preset.label)}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setShowAlphaBar((v) => !v)}
              className={`ml-auto px-2.5 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                showAlphaBar || filters.letter
                  ? 'bg-ink-900 text-white border-ink-900'
                  : 'bg-white text-ink-600 border-slate-200 hover:border-ink-400'
              }`}
            >
              {tx({ vi: 'Chỉ mục A–Z', en: 'A–Z Brand Index', zh: 'A–Z 品牌索引' })}
            </button>
          </div>

          {/* Toggleable A-Z Brand Index */}
          {showAlphaBar && (
            <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => clearParam('letter')}
                className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer ${
                  !filters.letter ? 'bg-brand-600 text-white' : 'bg-slate-100 text-ink-700 hover:bg-slate-200'
                }`}
              >
                {tx({ vi: 'Tất cả', en: 'All', zh: '全部' })}
              </button>
              {ALPHABET_LETTERS.map((ch) => {
                const cnt = facetCounts.letter[ch] || 0;
                const active = filters.letter === ch;
                const disabled = !active && cnt === 0;
                return (
                  <button
                    key={ch}
                    type="button"
                    disabled={disabled}
                    onClick={() =>
                      updateParams((p) => {
                        if (active) p.delete('letter');
                        else p.set('letter', ch);
                      })
                    }
                    title={`${ch} (${cnt})`}
                    className={`min-w-[26px] px-1.5 py-1 rounded text-[11px] font-bold transition-colors ${
                      active
                        ? 'bg-brand-600 text-white cursor-pointer'
                        : disabled
                          ? 'bg-slate-50 text-slate-300 cursor-not-allowed'
                          : 'bg-slate-100 text-ink-700 hover:bg-brand-50 hover:text-brand-700 cursor-pointer'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block w-68 xl:w-72 shrink-0 bg-white border border-slate-200/90 p-4 rounded-xl shadow-xs sticky top-[108px] max-h-[calc(100vh-124px)] overflow-y-auto">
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
                  vi: `BỘ LỌC ${activeFilterCount > 0 ? `(${activeFilterCount})` : ''}`,
                  en: `FILTERS ${activeFilterCount > 0 ? `(${activeFilterCount})` : ''}`,
                  zh: `筛选${activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}`,
                })}
              </span>
            </button>
            <span className="text-xs text-ink-600 font-semibold">
              {tx({
                vi: `${filteredCases.length} / ${caseStudies.length} hồ sơ`,
                en: `${filteredCases.length} / ${caseStudies.length} cases`,
                zh: `${filteredCases.length} / ${caseStudies.length} 个案例`,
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

          {/* Right Results Area */}
          <div className="flex-1 min-w-0 w-full space-y-4">
            {/* Active Filter Chips Bar */}
            {activeChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 bg-brand-50/60 border border-brand-200/80 rounded-xl px-3.5 py-2.5">
                <span className="text-[11px] font-bold text-brand-800 mr-1">
                  {tx({ vi: 'Đang lọc:', en: 'Active:', zh: '当前筛选：' })}
                </span>
                {activeChips.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-brand-200 text-[11px] font-semibold text-brand-800 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 transition-colors cursor-pointer"
                  >
                    <span>{chip.label}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
                <div className="ml-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={copyFilterLink}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-700 hover:underline cursor-pointer"
                  >
                    <Link2 className="w-3 h-3" />
                    <span>
                      {copied
                        ? tx({ vi: 'Đã sao chép link!', en: 'Link copied!', zh: '已复制链接！' })
                        : tx({ vi: 'Chép link lọc', en: 'Copy link', zh: '复制筛选链接' })}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{tx({ vi: 'Xóa tất cả', en: 'Clear all', zh: '清空全部' })}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Top Results Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 bg-white border border-slate-200/90 rounded-xl px-4 py-3 shadow-2xs">
              <div className="flex items-center gap-3 flex-wrap">
                <p className="text-xs sm:text-sm font-semibold text-ink-700">
                  {tx({
                    vi: `Hiển thị ${filteredCases.length} / ${caseStudies.length} Case Study`,
                    en: `Showing ${filteredCases.length} of ${caseStudies.length} case studies`,
                    zh: `显示 ${filteredCases.length} / ${caseStudies.length} 个案例`,
                  })}
                </p>
                <div className="hidden xl:flex items-center gap-2 text-[11px] font-semibold text-ink-500">
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <Award className="w-3 h-3" />
                    {facetCounts.outcome.iconic_success || 0}
                  </span>
                  <span className="inline-flex items-center gap-1 text-violet-700">
                    <RefreshCw className="w-3 h-3" />
                    {facetCounts.outcome.turnaround || 0}
                  </span>
                  <span className="inline-flex items-center gap-1 text-amber-700">
                    <AlertTriangle className="w-3 h-3" />
                    {facetCounts.outcome.classic_failure || 0}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Sort Selector */}
                <div className="inline-flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5">
                  <ArrowUpDown className="w-3.5 h-3.5 text-ink-400 shrink-0" />
                  <select
                    value={sortBy}
                    onChange={(e) =>
                      updateParams((p) => {
                        const v = e.target.value as SortKey;
                        if (v === 'curated') p.delete('sort');
                        else p.set('sort', v);
                      })
                    }
                    aria-label={tx({ vi: 'Sắp xếp Case Study', en: 'Sort case studies', zh: '案例排序' })}
                    className="text-xs font-semibold bg-transparent text-ink-800 focus:outline-none cursor-pointer"
                  >
                    <option value="curated">
                      {tx({ vi: 'Sắp xếp: Đề xuất', en: 'Sort: Curated', zh: '排序：精选推荐' })}
                    </option>
                    {filters.q.trim() && (
                      <option value="relevance">
                        {tx({ vi: 'Độ liên quan từ khóa', en: 'Sort: Relevance', zh: '排序：相关度' })}
                      </option>
                    )}
                    <option value="newest">
                      {tx({ vi: 'Thời gian: Mới nhất', en: 'Time: Newest First', zh: '时间：最新优先' })}
                    </option>
                    <option value="oldest">
                      {tx({ vi: 'Thời gian: Cổ điển nhất', en: 'Time: Classic First', zh: '时间：经典优先' })}
                    </option>
                    <option value="brand-az">
                      {tx({ vi: 'Thương hiệu: A → Z', en: 'Brand: A → Z', zh: '品牌：A → Z' })}
                    </option>
                    <option value="brand-za">
                      {tx({ vi: 'Thương hiệu: Z → A', en: 'Brand: Z → A', zh: '品牌：Z → A' })}
                    </option>
                  </select>
                </div>

                {/* Per-page Selector */}
                <select
                  value={casesPerPage}
                  onChange={(e) =>
                    updateParams((p) => {
                      const val = Number(e.target.value);
                      if (val === 12) p.delete('per');
                      else p.set('per', String(val));
                    })
                  }
                  aria-label={tx({ vi: 'Số hồ sơ mỗi trang', en: 'Items per page', zh: '每页数量' })}
                  className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-ink-800 focus:outline-none cursor-pointer"
                >
                  {PER_PAGE_OPTIONS.map((n) => (
                    <option key={n} value={n}>
                      {tx({ vi: `${n} / trang`, en: `${n} / page`, zh: `${n} / 页` })}
                    </option>
                  ))}
                </select>

                {/* View Mode Toggle */}
                <div className="inline-flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => updateParams((p) => p.delete('view'), false)}
                    aria-label={tx({ vi: 'Dạng lưới', en: 'Grid view', zh: '网格视图' })}
                    title={tx({ vi: 'Dạng lưới', en: 'Grid view', zh: '网格视图' })}
                    className={`p-1.5 cursor-pointer ${
                      viewMode === 'grid' ? 'bg-brand-600 text-white' : 'text-ink-500 hover:bg-slate-100'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateParams((p) => p.set('view', 'list'), false)}
                    aria-label={tx({ vi: 'Dạng danh sách', en: 'List view', zh: '列表视图' })}
                    title={tx({ vi: 'Dạng danh sách', en: 'List view', zh: '列表视图' })}
                    className={`p-1.5 cursor-pointer ${
                      viewMode === 'list' ? 'bg-brand-600 text-white' : 'text-ink-500 hover:bg-slate-100'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Compact Top Page Switcher */}
                {totalCasePages > 1 && (
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-brand-600 font-bold tabular-nums">{safeCasePage}</span>
                    <span className="text-ink-400 tabular-nums">/{totalCasePages}</span>
                    <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
                      <button
                        type="button"
                        disabled={safeCasePage <= 1}
                        onClick={() => goToPage(Math.max(1, safeCasePage - 1))}
                        aria-label={tx({ vi: 'Trang trước', en: 'Previous page', zh: '上一页' })}
                        className="p-1.5 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <div className="w-[1px] h-4 bg-slate-200" />
                      <button
                        type="button"
                        disabled={safeCasePage >= totalCasePages}
                        onClick={() => goToPage(Math.min(totalCasePages, safeCasePage + 1))}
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

            {/* Results Grid / List */}
            {paginatedCases.length > 0 ? (
              <>
                {viewMode === 'list' ? (
                  <div className="space-y-3">
                    {paginatedCases.map(({ item }) => (
                      <CaseStudyCard key={item.id} item={item} variant="list" />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
                    {paginatedCases.map(({ item }) => (
                      <CaseStudyCard key={item.id} item={item} variant="grid" />
                    ))}
                  </div>
                )}

                {/* Smart Ellipsis Pagination */}
                {totalCasePages > 1 && (
                  <div className="py-6 flex items-center justify-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      disabled={safeCasePage <= 1}
                      onClick={() => goToPage(Math.max(1, safeCasePage - 1), true)}
                      aria-label={tx({ vi: 'Trang trước', en: 'Previous page', zh: '上一页' })}
                      className="p-2 border border-slate-300 bg-white text-ink-600 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {paginationRange.map((entry, idx) =>
                      entry === 'ellipsis' ? (
                        <span key={`e-${idx}`} className="px-2 text-xs font-bold text-ink-400">
                          …
                        </span>
                      ) : (
                        <button
                          key={entry}
                          type="button"
                          onClick={() => goToPage(entry, true)}
                          className={`min-w-[36px] h-9 px-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer tabular-nums ${
                            safeCasePage === entry
                              ? 'bg-brand-600 text-white shadow-xs'
                              : 'bg-white border border-slate-300 text-ink-700 hover:bg-slate-50'
                          }`}
                        >
                          {entry}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      disabled={safeCasePage >= totalCasePages}
                      onClick={() => goToPage(Math.min(totalCasePages, safeCasePage + 1), true)}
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
                  {tx({
                    vi: 'Không tìm thấy Case Study phù hợp',
                    en: 'No matching case studies found',
                    zh: '未找到匹配案例',
                  })}
                </h3>
                <p className="text-xs text-ink-500 max-w-md mx-auto">
                  {tx({
                    vi: 'Hãy thử bỏ bớt một vài tiêu chí lọc đang chọn hoặc tìm bằng tên thương hiệu khác (VD: Apple, VinFast, Biti’s, Dove).',
                    en: 'Try clearing some active filters or searching another brand, era, industry, or marketing framework.',
                    zh: '请尝试减少部分筛选条件，或更换品牌名称、年代、行业或营销模型关键词搜索。',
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
