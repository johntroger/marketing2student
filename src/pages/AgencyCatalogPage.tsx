import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  Filter,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  RotateCcw,
  SlidersHorizontal,
  X,
  Check,
  Sparkles,
  Building2,
  GraduationCap,
  MapPin,
  Globe2,
  Users,
  Link2,
  Wrench,
  Bot,
  LayoutGrid,
  List,
  Layers,
  Network,
  Calendar,
  Compass,
  Briefcase,
  ArrowUpDown,
  Zap,
} from 'lucide-react';
import { AgencyCard, AgencyLogo } from '../components/AgencyCard';
import { agencyCategories } from '../data/agencies/categories';
import { agencyList, useAgencyList } from '../services/agencyList';
import catalogStats from '../data/catalogStats.json';
import { useSEO } from '../utils/useSEO';
import { AgencyCity, AgencySize, AgencyType } from '../types';
import { useTranslation } from '../i18n';
import {
  ALPHABET_LETTERS,
  AgencyFilters,
  CITY_OPTIONS,
  ERA_OPTIONS,
  EraId,
  FlagKey,
  GROUP_OPTIONS,
  HQ_OPTIONS,
  HoldingGroupId,
  HqId,
  MatchMode,
  SERVICE_CLUSTERS,
  SIZE_OPTIONS,
  SMART_PRESETS,
  SORT_OPTIONS,
  SortKey,
  TYPE_OPTIONS,
  ViewMode,
  buildAgencyIndex,
  buildPaginationRange,
  matchesAgencyFilters,
  scoreAgencyQuery,
  sizeRank,
  splitParam,
} from '../utils/agencyFilters';
import { normalizeVietnamese } from '../utils/search';

const PER_PAGE_OPTIONS = [24, 48, 96] as const;

type ListParamKey = 'cat' | 'service' | 'city' | 'hq' | 'type' | 'size' | 'group' | 'era';
type SectionKey = 'highlights' | 'cat' | 'service' | 'city' | 'hq' | 'type' | 'group' | 'size' | 'era';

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
          ? 'text-brand-700 font-bold bg-brand-50'
          : disabled
            ? 'text-slate-400 cursor-not-allowed'
            : 'text-ink-600 hover:bg-slate-50 hover:text-brand-600'
      }`}
    >
      <CheckBox on={on} />
      <span className="flex-1 min-w-0 truncate">{label}</span>
      <span
        className={`text-[10px] tabular-nums px-1.5 py-0.2 rounded-full ${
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
        className="flex items-center gap-1.5 text-left group flex-1 min-w-0"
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
          <span className="px-1.5 py-0.2 rounded-full bg-brand-600 text-white text-[9px] font-bold tabular-nums shrink-0">
            {selected}
          </span>
        ) : null}
      </button>
      {selected && onClear ? (
        <button
          type="button"
          onClick={onClear}
          className="text-[10px] font-semibold text-ink-500 hover:text-rose-600 shrink-0"
        >
          {tx({ vi: 'Bỏ chọn', en: 'Clear', zh: '清除' })}
        </button>
      ) : null}
    </div>
    {open && <div className="space-y-1 text-xs pt-0.5">{children}</div>}
  </div>
);

export const AgencyCatalogPage: React.FC = () => {
  const { tx, isEn } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [showAllCats, setShowAllCats] = useState(false);
  const [showAllServices, setShowAllServices] = useState(false);
  const [serviceSearch, setServiceSearch] = useState('');
  const [showAlphaBar, setShowAlphaBar] = useState(false);
  const [copied, setCopied] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    highlights: true,
    cat: true,
    service: true,
    city: true,
    hq: false,
    type: true,
    group: false,
    size: true,
    era: false,
  });

  const toggleSection = (key: SectionKey) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const filters: AgencyFilters = useMemo(
    () => ({
      q: searchParams.get('q') || '',
      cat: splitParam(searchParams.get('cat')),
      service: splitParam(searchParams.get('service')),
      city: splitParam(searchParams.get('city')),
      hq: splitParam(searchParams.get('hq')),
      type: splitParam(searchParams.get('type')),
      size: splitParam(searchParams.get('size')),
      group: splitParam(searchParams.get('group')),
      era: splitParam(searchParams.get('era')),
      letter: (searchParams.get('letter') || '').toUpperCase(),
      mode: searchParams.get('mode') === 'all' ? 'all' : 'any',
      featured: searchParams.get('featured') === '1',
      intern: searchParams.get('intern') === '1',
      multiCity: searchParams.get('multiCity') === '1',
      multiSpec: searchParams.get('multiSpec') === '1',
    }),
    [searchParams],
  );

  // Auto-open collapsed sections if URL contains filters for them
  useEffect(() => {
    setOpenSections((prev) => ({
      ...prev,
      hq: prev.hq || filters.hq.length > 0,
      group: prev.group || filters.group.length > 0,
      era: prev.era || filters.era.length > 0,
    }));
    if (filters.letter) setShowAlphaBar(true);
  }, [filters.hq.length, filters.group.length, filters.era.length, filters.letter]);

  const sortParam = searchParams.get('sort') as SortKey | null;
  const sortBy: SortKey =
    sortParam && SORT_OPTIONS.includes(sortParam)
      ? sortParam
      : filters.q.trim()
        ? 'relevance'
        : 'featured';

  const viewParam = searchParams.get('view');
  const viewMode: ViewMode = viewParam === 'list' ? 'list' : 'grid';

  const perParam = parseInt(searchParams.get('per') || '24', 10);
  const itemsPerPage = PER_PAGE_OPTIONS.includes(perParam as (typeof PER_PAGE_OPTIONS)[number]) ? perParam : 24;

  const pageParam = parseInt(searchParams.get('page') || '1', 10);

  const [searchInput, setSearchInput] = useState(filters.q);
  useEffect(() => {
    setSearchInput(filters.q);
  }, [filters.q]);

  const agencies = useAgencyList(Boolean(searchInput.trim()));
  const indexedAgencies = useMemo(() => buildAgencyIndex(agencies), [agencies]);

  // Keyboard shortcut: "/" to focus search, "Escape" to close autocomplete/drawer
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
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Close search autocomplete when clicking outside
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
    (mutate: (p: URLSearchParams) => void, keepPage = false) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          mutate(next);
          if (!keepPage) next.delete('page');
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  useEffect(() => {
    if (searchInput === filters.q) return;
    const id = window.setTimeout(() => {
      updateParams((p) => {
        if (searchInput.trim()) p.set('q', searchInput.trim());
        else p.delete('q');
      });
    }, 250);
    return () => window.clearTimeout(id);
  }, [searchInput, filters.q, updateParams]);

  const toggleListValue = (key: ListParamKey, value: string) =>
    updateParams((p) => {
      const cur = splitParam(p.get(key));
      const next = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value];
      if (next.length) p.set(key, next.join(','));
      else p.delete(key);
    });

  const toggleFlag = (key: FlagKey) =>
    updateParams((p) => {
      if (p.get(key) === '1') p.delete(key);
      else p.set(key, '1');
    });

  const setLetter = (letter: string) =>
    updateParams((p) => {
      if (!letter || p.get('letter')?.toUpperCase() === letter) p.delete('letter');
      else p.set('letter', letter);
    });

  const setMatchMode = (mode: MatchMode) =>
    updateParams((p) => {
      if (mode === 'any') p.delete('mode');
      else p.set('mode', 'all');
    });

  const setSort = (s: SortKey) =>
    updateParams((p) => {
      if (s === 'featured') p.delete('sort');
      else p.set('sort', s);
    });

  const setView = (v: ViewMode) =>
    updateParams((p) => {
      if (v === 'grid') p.delete('view');
      else p.set('view', 'list');
    }, true);

  const setPerPage = (n: number) =>
    updateParams((p) => {
      if (n === 24) p.delete('per');
      else p.set('per', String(n));
    });

  const setPage = (n: number) => {
    updateParams((p) => {
      if (n <= 1) p.delete('page');
      else p.set('page', String(n));
    }, true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearGroup = (key: ListParamKey) => updateParams((p) => p.delete(key));

  const handleClearFilters = () => {
    setSearchInput('');
    setServiceSearch('');
    const preserved: Record<string, string> = {};
    if (viewMode === 'list') preserved.view = 'list';
    if (itemsPerPage !== 24) preserved.per = String(itemsPerPage);
    if (sortParam && sortParam !== 'featured' && sortParam !== 'relevance') preserved.sort = sortParam;
    setSearchParams(preserved, { replace: true });
  };

  const isPresetActive = (params: Record<string, string>) =>
    Object.entries(params).every(([k, v]) => (searchParams.get(k) || '') === v);

  const applyPreset = (params: Record<string, string>) => {
    const alreadyActive = isPresetActive(params);
    setSearchInput('');
    const next: Record<string, string> = {};
    if (viewMode === 'list') next.view = 'list';
    if (itemsPerPage !== 24) next.per = String(itemsPerPage);
    if (!alreadyActive) {
      Object.assign(next, params);
    }
    setSearchParams(next, { replace: true });
  };

  // Search score map for current filters.q
  const scoreMap = useMemo(() => {
    const map = new Map<number, number>();
    for (const entry of indexedAgencies) {
      map.set(entry.agency.id, scoreAgencyQuery(entry, filters.q));
    }
    return map;
  }, [indexedAgencies, filters.q]);

  // Live autocomplete suggestions (uses searchInput directly for 0ms feel)
  const autocomplete = useMemo(() => {
    const q = searchInput.trim();
    if (q.length < 1) return { agencies: [], services: [] };
    const normQ = normalizeVietnamese(q);

    const matchedAgencies = indexedAgencies
      .map((entry) => ({ entry, score: scoreAgencyQuery(entry, q) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || (b.entry.agency.featured ? 1 : 0) - (a.entry.agency.featured ? 1 : 0))
      .slice(0, 6)
      .map((x) => x.entry.agency);

    const matchedServices = SERVICE_CLUSTERS.filter((sc) => {
      const hay = normalizeVietnamese(`${sc.label.vi} ${sc.label.en} ${sc.label.zh} ${sc.keywords.join(' ')}`);
      return hay.includes(normQ);
    }).slice(0, 3);

    return { agencies: matchedAgencies, services: matchedServices };
  }, [indexedAgencies, searchInput]);

  // Filtered & sorted agencies
  const filteredEntries = useMemo(() => {
    const list = indexedAgencies.filter((entry) =>
      matchesAgencyFilters(entry, filters, scoreMap.get(entry.agency.id) ?? 0),
    );
    const sorted = [...list];
    if (sortBy === 'relevance' && filters.q.trim()) {
      sorted.sort(
        (a, b) =>
          (scoreMap.get(b.agency.id) ?? 0) - (scoreMap.get(a.agency.id) ?? 0) ||
          (b.agency.featured ? 1 : 0) - (a.agency.featured ? 1 : 0),
      );
    } else if (sortBy === 'name') {
      sorted.sort((a, b) => a.agency.name.localeCompare(b.agency.name, 'vi'));
    } else if (sortBy === 'oldest') {
      sorted.sort(
        (a, b) =>
          (a.agency.foundedYear || 2099) - (b.agency.foundedYear || 2099) ||
          a.agency.name.localeCompare(b.agency.name, 'vi'),
      );
    } else if (sortBy === 'size') {
      sorted.sort(
        (a, b) =>
          sizeRank(a.agency.companySize) - sizeRank(b.agency.companySize) ||
          a.agency.name.localeCompare(b.agency.name, 'vi'),
      );
    } else if (sortBy === 'services') {
      sorted.sort(
        (a, b) =>
          b.serviceIds.size - a.serviceIds.size ||
          b.agency.services.length - a.agency.services.length ||
          a.agency.name.localeCompare(b.agency.name, 'vi'),
      );
    } else {
      sorted.sort((a, b) => (b.agency.featured ? 1 : 0) - (a.agency.featured ? 1 : 0) || a.agency.id - b.agency.id);
    }
    return sorted;
  }, [indexedAgencies, filters, scoreMap, sortBy]);

  // Dynamic faceted counts across all 10 dimensions
  const counts = useMemo(() => {
    const cat: Record<string, number> = {};
    const service: Record<string, number> = {};
    const city: Record<string, number> = {};
    const hq: Record<string, number> = {};
    const type: Record<string, number> = {};
    const size: Record<string, number> = {};
    const group: Record<string, number> = {};
    const era: Record<string, number> = {};
    const letter: Record<string, number> = {};
    let featured = 0;
    let intern = 0;
    let multiCity = 0;
    let multiSpec = 0;

    for (const entry of indexedAgencies) {
      const sScore = scoreMap.get(entry.agency.id) ?? 0;
      if (sScore <= 0) continue;

      if (matchesAgencyFilters(entry, filters, sScore, 'cat')) {
        for (const c of entry.allCats) cat[c] = (cat[c] || 0) + 1;
      }
      if (matchesAgencyFilters(entry, filters, sScore, 'service')) {
        for (const s of entry.serviceIds) service[s] = (service[s] || 0) + 1;
      }
      if (matchesAgencyFilters(entry, filters, sScore, 'city')) {
        for (const c of entry.agency.cities) city[c] = (city[c] || 0) + 1;
      }
      if (matchesAgencyFilters(entry, filters, sScore, 'hq')) {
        hq[entry.hqId] = (hq[entry.hqId] || 0) + 1;
      }
      if (matchesAgencyFilters(entry, filters, sScore, 'type')) {
        type[entry.agency.agencyType] = (type[entry.agency.agencyType] || 0) + 1;
      }
      if (matchesAgencyFilters(entry, filters, sScore, 'size')) {
        size[entry.agency.companySize] = (size[entry.agency.companySize] || 0) + 1;
      }
      if (matchesAgencyFilters(entry, filters, sScore, 'group')) {
        group[entry.groupId] = (group[entry.groupId] || 0) + 1;
      }
      if (matchesAgencyFilters(entry, filters, sScore, 'era') && entry.eraId) {
        era[entry.eraId] = (era[entry.eraId] || 0) + 1;
      }
      if (matchesAgencyFilters(entry, filters, sScore, 'letter')) {
        letter[entry.letter] = (letter[entry.letter] || 0) + 1;
      }
      if (matchesAgencyFilters(entry, filters, sScore, 'featured') && entry.agency.featured) featured += 1;
      if (matchesAgencyFilters(entry, filters, sScore, 'intern') && entry.agency.hiringInterns) intern += 1;
      if (matchesAgencyFilters(entry, filters, sScore, 'multiCity') && entry.multiCity) multiCity += 1;
      if (matchesAgencyFilters(entry, filters, sScore, 'multiSpec') && entry.multiSpec) multiSpec += 1;
    }

    return { cat, service, city, hq, type, size, group, era, letter, featured, intern, multiCity, multiSpec };
  }, [indexedAgencies, filters, scoreMap]);

  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / itemsPerPage));
  const currentPage = Math.min(Math.max(1, Number.isNaN(pageParam) ? 1 : pageParam), totalPages);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedAgencies = filteredEntries.slice(startIdx, startIdx + itemsPerPage).map((e) => e.agency);
  const paginationRange = useMemo(() => buildPaginationRange(currentPage, totalPages), [currentPage, totalPages]);

  // Trilingual label helpers
  const cityLabel = (c: AgencyCity) => {
    if (c === 'TP.HCM') return tx({ vi: 'TP.HCM', en: 'Ho Chi Minh City', zh: '胡志明市' });
    if (c === 'Hà Nội') return tx({ vi: 'Hà Nội', en: 'Hanoi', zh: '河内' });
    if (c === 'Đà Nẵng') return tx({ vi: 'Đà Nẵng', en: 'Da Nang', zh: '岘港' });
    return tx({ vi: 'Toàn quốc', en: 'Nationwide', zh: '全国' });
  };

  const typeLabel = (t: AgencyType) => {
    if (t === 'Global Network') return tx({ vi: 'Global Network (Đa quốc gia)', en: 'Global Network', zh: 'Global Network（跨国网络）' });
    if (t === 'Regional Network') return tx({ vi: 'Mạng lưới Khu vực (APAC/SEA)', en: 'Regional Network', zh: '区域网络（APAC/SEA）' });
    if (t === 'Holding Group') return tx({ vi: 'Tập đoàn Truyền thông VN', en: 'Holding Group', zh: '本土传媒集团' });
    return tx({ vi: 'Local Independent (Độc lập)', en: 'Local Independent', zh: '本土独立代理商' });
  };

  const sizeLabel = (s: AgencySize) => {
    if (s === 'Large (200+)') return tx({ vi: 'Quy mô lớn (200+ nhân sự)', en: 'Large (200+)', zh: '大型（200+ 人）' });
    if (s === 'Mid-size (50–200)') return tx({ vi: 'Quy mô vừa (50–200 nhân sự)', en: 'Mid-size (50–200)', zh: '中型（50–200 人）' });
    return tx({ vi: 'Boutique (< 50 nhân sự)', en: 'Boutique (< 50)', zh: '精品团队（< 50 人）' });
  };

  const hqLabel = (id: HqId) => {
    const found = HQ_OPTIONS.find((x) => x.id === id);
    return found ? tx(found.label) : id;
  };

  const groupLabel = (id: HoldingGroupId) => {
    const found = GROUP_OPTIONS.find((x) => x.id === id);
    return found ? tx(found.label) : id;
  };

  const eraLabel = (id: EraId) => {
    const found = ERA_OPTIONS.find((x) => x.id === id);
    return found ? tx(found.label) : id;
  };

  const serviceLabel = (id: string) => {
    const found = SERVICE_CLUSTERS.find((x) => x.id === id);
    return found ? tx(found.label) : id;
  };

  const catName = (slug: string) => {
    const found = agencyCategories.find((c) => c.slug === slug);
    return found ? tx({ vi: found.shortName, en: found.shortNameEn, zh: found.shortNameZh || found.shortNameEn }) : slug;
  };

  const flagMeta: Record<
    FlagKey,
    { vi: string; en: string; zh: string; hint: { vi: string; en: string; zh: string }; icon: React.ReactNode }
  > = {
    featured: {
      vi: 'Agency nổi bật',
      en: 'Featured agencies',
      zh: '精选代理商',
      hint: {
        vi: 'Các agency tiêu biểu hàng đầu thị trường Việt Nam',
        en: 'Flagship agencies in Vietnam',
        zh: '越南市场代表性标杆代理商',
      },
      icon: <Sparkles className="w-3 h-3 text-brand-600 shrink-0" />,
    },
    intern: {
      vi: 'Có tuyển Thực tập sinh',
      en: 'Hiring Interns',
      zh: '招收实习生',
      hint: {
        vi: 'Thường xuyên có vị trí thực tập / fresher cho sinh viên',
        en: 'Regularly recruits interns & freshers',
        zh: '常年开放面向学生的实习与应届生岗位',
      },
      icon: <GraduationCap className="w-3 h-3 text-teal-600 shrink-0" />,
    },
    multiCity: {
      vi: 'Đa chi nhánh / Toàn quốc',
      en: 'Multi-city / Nationwide',
      zh: '多城市 / 全国覆盖',
      hint: {
        vi: 'Hoạt động từ 2 thành phố trở lên hoặc phủ sóng toàn quốc',
        en: 'Operating across 2+ cities or nationwide',
        zh: '覆盖 2 个及以上城市或全国业务',
      },
      icon: <Compass className="w-3 h-3 text-indigo-600 shrink-0" />,
    },
    multiSpec: {
      vi: 'Đa chuyên môn (Full-service)',
      en: 'Multi-specialty (Full-service)',
      zh: '全案多专长机构',
      hint: {
        vi: 'Cung cấp từ 2 nhóm chuyên môn trở lên',
        en: 'Covers 2 or more core specialties',
        zh: '具备 2 个及以上核心专业领域',
      },
      icon: <Layers className="w-3 h-3 text-amber-600 shrink-0" />,
    },
  };

  const sortLabels: Record<SortKey, { vi: string; en: string; zh: string }> = {
    featured: { vi: 'Nổi bật trước', en: 'Featured first', zh: '精选优先' },
    relevance: { vi: 'Độ liên quan', en: 'Most relevant', zh: '相关度优先' },
    name: { vi: 'Tên A–Z', en: 'Name A–Z', zh: '名称 A–Z' },
    oldest: { vi: 'Lâu đời nhất', en: 'Oldest first', zh: '成立最早' },
    size: { vi: 'Quy mô lớn nhất', en: 'Largest first', zh: '规模最大' },
    services: { vi: 'Đa dịch vụ nhất', en: 'Most services', zh: '服务最全面' },
  };

  const activeChips = [
    ...(filters.q
      ? [
          {
            key: 'q',
            label: `"${filters.q}"`,
            onRemove: () => {
              setSearchInput('');
              updateParams((p) => p.delete('q'));
            },
          },
        ]
      : []),
    ...(filters.letter
      ? [
          {
            key: `letter-${filters.letter}`,
            label: `${tx({ vi: 'Chữ cái', en: 'Letter', zh: '首字母' })}: ${filters.letter}`,
            onRemove: () => setLetter(''),
          },
        ]
      : []),
    ...filters.cat.map((v) => ({ key: `cat-${v}`, label: catName(v), onRemove: () => toggleListValue('cat', v) })),
    ...filters.service.map((v) => ({
      key: `srv-${v}`,
      label: serviceLabel(v),
      onRemove: () => toggleListValue('service', v),
    })),
    ...filters.city.map((v) => ({
      key: `city-${v}`,
      label: cityLabel(v as AgencyCity),
      onRemove: () => toggleListValue('city', v),
    })),
    ...filters.hq.map((v) => ({
      key: `hq-${v}`,
      label: `${tx({ vi: 'Trụ sở', en: 'HQ', zh: '总部' })}: ${hqLabel(v as HqId)}`,
      onRemove: () => toggleListValue('hq', v),
    })),
    ...filters.type.map((v) => ({
      key: `type-${v}`,
      label: typeLabel(v as AgencyType),
      onRemove: () => toggleListValue('type', v),
    })),
    ...filters.group.map((v) => ({
      key: `group-${v}`,
      label: groupLabel(v as HoldingGroupId),
      onRemove: () => toggleListValue('group', v),
    })),
    ...filters.size.map((v) => ({
      key: `size-${v}`,
      label: sizeLabel(v as AgencySize),
      onRemove: () => toggleListValue('size', v),
    })),
    ...filters.era.map((v) => ({
      key: `era-${v}`,
      label: eraLabel(v as EraId),
      onRemove: () => toggleListValue('era', v),
    })),
    ...(['featured', 'intern', 'multiCity', 'multiSpec'] as FlagKey[])
      .filter((k) => filters[k])
      .map((k) => ({ key: k, label: tx(flagMeta[k]), onRemove: () => toggleFlag(k) })),
  ];
  const hasActiveFilters = activeChips.length > 0;
  const hasMultiSelectable =
    filters.cat.length > 1 || filters.service.length > 1 || filters.city.length > 1;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard error */
    }
  };

  const visibleCats = showAllCats
    ? agencyCategories
    : agencyCategories.filter((c, i) => i < 7 || filters.cat.includes(c.slug));

  const filteredServiceClusters = useMemo(() => {
    const q = normalizeVietnamese(serviceSearch);
    const list = q
      ? SERVICE_CLUSTERS.filter((sc) =>
          normalizeVietnamese(`${sc.label.vi} ${sc.label.en} ${sc.label.zh} ${sc.keywords.join(' ')}`).includes(q),
        )
      : SERVICE_CLUSTERS;
    if (showAllServices || q) return list;
    return list.filter((sc, i) => i < 8 || filters.service.includes(sc.id));
  }, [serviceSearch, showAllServices, filters.service]);

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: tx({
          vi: `Sàn Agency Truyền thông, Quảng cáo & Marketing Việt Nam (${agencyList.length}+)`,
          en: `Vietnam Marketing & Advertising Agency Directory (${agencyList.length}+)`,
          zh: `越南营销与广告 Agency 名录 (${agencyList.length}+)`,
        }),
        description: tx({
          vi: `Tổng hợp hơn ${agencyList.length} công ty Agency truyền thông, quảng cáo, sáng tạo, digital, PR, media, branding, SEO, sự kiện và sản xuất phim hàng đầu tại Việt Nam kèm bộ lọc chuyên sâu và link website chính thức.`,
          en: `Curated directory of ${agencyList.length}+ leading Creative, Digital, Performance, PR, Media, Branding, SEO, Social/KOL, Event, and Production agencies in Vietnam with advanced faceted search and official links.`,
          zh: `精选越南 ${agencyList.length}+ 家领先创意、数字、效果广告、PR、媒介、品牌、SEO、社媒/达人、活动与影视制作代理机构，支持多维筛选并附官网链接。`,
        }),
        url: 'https://marketing2student.com/san-agency',
        numberOfItems: agencyList.length,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }), item: 'https://marketing2student.com/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: tx({ vi: 'Sàn Agency Việt Nam', en: 'Vietnam Agency Directory', zh: '越南 Agency 名录' }),
            item: 'https://marketing2student.com/san-agency',
          },
        ],
      },
    ],
    [tx],
  );

  useSEO({
    title: tx({
      vi: `Sàn Agency Việt Nam (${agencyList.length}+ Công Ty Truyền Thông, Quảng Cáo & Marketing) | Marketing2Student`,
      en: `Vietnam Marketing & Advertising Agency Directory (${agencyList.length}+) | Marketing2Student`,
      zh: `越南营销与广告代理商目录（${agencyList.length}+） | Marketing2Student`,
    }),
    description: tx({
      vi: `Tra cứu ${agencyList.length}+ công ty Agency truyền thông, quảng cáo, digital marketing, PR, media, branding, SEO, sự kiện và production house uy tín tại Việt Nam với bộ lọc đa chiều và link website chính thức.`,
      en: `Explore ${agencyList.length}+ top advertising, PR, digital, media, branding, SEO, and event agencies in Vietnam with multi-faceted filters, internship tips, and official websites.`,
      zh: `浏览越南 ${agencyList.length}+ 家顶尖广告、公关、数字营销、媒介、品牌、SEO 与活动策划机构，支持多维筛选、实习指引与官网直达。`,
    }),
    canonicalUrl: 'https://marketing2student.com/san-agency',
    jsonLdSchemas: jsonLd,
  });

  const highlightsSelected =
    (filters.featured ? 1 : 0) +
    (filters.intern ? 1 : 0) +
    (filters.multiCity ? 1 : 0) +
    (filters.multiSpec ? 1 : 0);

  const FilterSidebar = (
    <div className="space-y-3.5 text-ink-800">
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
        <div className="flex items-center gap-2 font-extrabold text-xs uppercase tracking-wider text-ink-900">
          <Filter className="w-4 h-4 text-brand-600" />
          <span>{tx({ vi: 'BỘ LỌC CHUYÊN SÂU', en: 'ADVANCED FILTERS', zh: '多维筛选' })}</span>
        </div>
        {hasActiveFilters && (
          <button type="button" onClick={handleClearFilters} className="text-[10px] font-bold text-rose-600 hover:underline">
            {tx({ vi: 'Xóa tất cả', en: 'Reset all', zh: '重置全部' })}
          </button>
        )}
      </div>

      {/* Multi-select Match Mode (OR vs AND) */}
      {hasMultiSelectable && (
        <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1.5">
          <p className="text-[10px] font-bold text-ink-600">
            {tx({ vi: 'Logic khi chọn nhiều mục:', en: 'Multi-select logic:', zh: '多选匹配逻辑：' })}
          </p>
          <div className="grid grid-cols-2 gap-1 bg-slate-200/70 p-0.5 rounded-md text-[10px] font-bold">
            <button
              type="button"
              onClick={() => setMatchMode('any')}
              className={`py-1 rounded transition-colors ${
                filters.mode === 'any' ? 'bg-white text-brand-700 shadow-2xs' : 'text-ink-600 hover:text-ink-900'
              }`}
            >
              {tx({ vi: 'Bất kỳ (OR)', en: 'Match Any (OR)', zh: '任意匹配 (OR)' })}
            </button>
            <button
              type="button"
              onClick={() => setMatchMode('all')}
              className={`py-1 rounded transition-colors ${
                filters.mode === 'all' ? 'bg-white text-brand-700 shadow-2xs' : 'text-ink-600 hover:text-ink-900'
              }`}
            >
              {tx({ vi: 'Tất cả (AND)', en: 'Match All (AND)', zh: '全部满足 (AND)' })}
            </button>
          </div>
        </div>
      )}

      {/* 1. Quick Highlights */}
      <CollapsibleGroup
        tx={tx}
        vi="Ưu Tiên Chọn Lọc"
        en="Highlights"
        zh="精选维度"
        open={openSections.highlights}
        onToggle={() => toggleSection('highlights')}
        selected={highlightsSelected}
        topBorder={false}
        onClear={() =>
          updateParams((p) => {
            p.delete('featured');
            p.delete('intern');
            p.delete('multiCity');
            p.delete('multiSpec');
          })
        }
      >
        {(['featured', 'intern', 'multiCity', 'multiSpec'] as FlagKey[]).map((k) => (
          <OptionRow
            key={k}
            on={filters[k]}
            count={counts[k]}
            onClick={() => toggleFlag(k)}
            title={tx(flagMeta[k].hint)}
            label={
              <span className="inline-flex items-center gap-1.5">
                {flagMeta[k].icon}
                <span className="truncate">{tx(flagMeta[k])}</span>
              </span>
            }
          />
        ))}
      </CollapsibleGroup>

      {/* 2. Specialty Category */}
      <CollapsibleGroup
        tx={tx}
        vi="Chuyên Môn Chính"
        en="Core Specialty"
        zh="核心专长"
        open={openSections.cat}
        onToggle={() => toggleSection('cat')}
        selected={filters.cat.length}
        onClear={() => clearGroup('cat')}
      >
        {visibleCats.map((c) => (
          <OptionRow
            key={c.id}
            on={filters.cat.includes(c.slug)}
            count={counts.cat[c.slug] || 0}
            onClick={() => toggleListValue('cat', c.slug)}
            title={tx({ vi: c.name, en: c.nameEn, zh: c.nameZh || c.nameEn })}
            label={tx({ vi: c.name, en: c.nameEn, zh: c.nameZh || c.nameEn })}
          />
        ))}
        {agencyCategories.length > 7 && (
          <button
            type="button"
            onClick={() => setShowAllCats((v) => !v)}
            className="w-full flex items-center gap-1 px-1.5 py-1 text-[11px] font-semibold text-brand-600 hover:underline"
          >
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllCats ? 'rotate-180' : ''}`} />
            {showAllCats
              ? tx({ vi: 'Thu gọn', en: 'Show less', zh: '收起' })
              : tx({
                  vi: `Xem đủ ${agencyCategories.length} chuyên môn`,
                  en: `Show all ${agencyCategories.length} specialties`,
                  zh: `查看全部 ${agencyCategories.length} 项专长`,
                })}
          </button>
        )}
      </CollapsibleGroup>

      {/* 3. Service / Capability Clusters (NEW) */}
      <CollapsibleGroup
        tx={tx}
        vi="Dịch Vụ & Năng Lực"
        en="Services & Capabilities"
        zh="服务与能力"
        open={openSections.service}
        onToggle={() => toggleSection('service')}
        selected={filters.service.length}
        onClear={() => clearGroup('service')}
      >
        <div className="relative mb-1.5">
          <Search className="w-3 h-3 text-ink-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={serviceSearch}
            onChange={(e) => setServiceSearch(e.target.value)}
            placeholder={tx({ vi: 'Lọc nhanh dịch vụ...', en: 'Filter services...', zh: '筛选服务项...' })}
            className="w-full pl-7 pr-6 py-1 rounded-md border border-slate-200 bg-slate-50 focus:bg-white focus:border-brand-500 text-[11px] outline-none"
          />
          {serviceSearch && (
            <button
              type="button"
              onClick={() => setServiceSearch('')}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700"
              aria-label="Clear service search"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
        {filteredServiceClusters.map((sc) => (
          <OptionRow
            key={sc.id}
            on={filters.service.includes(sc.id)}
            count={counts.service[sc.id] || 0}
            onClick={() => toggleListValue('service', sc.id)}
            title={tx(sc.label)}
            label={
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="w-3 h-3 text-sky-600 shrink-0" />
                <span className="truncate">{tx(sc.label)}</span>
              </span>
            }
          />
        ))}
        {!serviceSearch && SERVICE_CLUSTERS.length > 8 && (
          <button
            type="button"
            onClick={() => setShowAllServices((v) => !v)}
            className="w-full flex items-center gap-1 px-1.5 py-1 text-[11px] font-semibold text-brand-600 hover:underline"
          >
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllServices ? 'rotate-180' : ''}`} />
            {showAllServices
              ? tx({ vi: 'Thu gọn', en: 'Show less', zh: '收起' })
              : tx({
                  vi: `Xem đủ ${SERVICE_CLUSTERS.length} nhóm dịch vụ`,
                  en: `Show all ${SERVICE_CLUSTERS.length} services`,
                  zh: `查看全部 ${SERVICE_CLUSTERS.length} 项服务`,
                })}
          </button>
        )}
      </CollapsibleGroup>

      {/* 4. City / Operating Region */}
      <CollapsibleGroup
        tx={tx}
        vi="Khu Vực Hoạt Động"
        en="Operating Regions"
        zh="业务覆盖区域"
        open={openSections.city}
        onToggle={() => toggleSection('city')}
        selected={filters.city.length}
        onClear={() => clearGroup('city')}
      >
        {CITY_OPTIONS.map((c) => (
          <OptionRow
            key={c}
            on={filters.city.includes(c)}
            count={counts.city[c] || 0}
            onClick={() => toggleListValue('city', c)}
            label={
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-rose-500 shrink-0" />
                {cityLabel(c)}
              </span>
            }
          />
        ))}
      </CollapsibleGroup>

      {/* 5. Headquarters City (NEW) */}
      <CollapsibleGroup
        tx={tx}
        vi="Trụ Sở Chính (HQ)"
        en="Headquarters (HQ)"
        zh="总部所在地"
        open={openSections.hq}
        onToggle={() => toggleSection('hq')}
        selected={filters.hq.length}
        onClear={() => clearGroup('hq')}
      >
        {HQ_OPTIONS.map((item) => (
          <OptionRow
            key={item.id}
            on={filters.hq.includes(item.id)}
            count={counts.hq[item.id] || 0}
            onClick={() => toggleListValue('hq', item.id)}
            label={tx(item.label)}
          />
        ))}
      </CollapsibleGroup>

      {/* 6. Agency Type */}
      <CollapsibleGroup
        tx={tx}
        vi="Loại Hình Agency"
        en="Agency Type"
        zh="机构类型"
        open={openSections.type}
        onToggle={() => toggleSection('type')}
        selected={filters.type.length}
        onClear={() => clearGroup('type')}
      >
        {TYPE_OPTIONS.map((t) => (
          <OptionRow
            key={t}
            on={filters.type.includes(t)}
            count={counts.type[t] || 0}
            onClick={() => toggleListValue('type', t)}
            label={typeLabel(t)}
          />
        ))}
      </CollapsibleGroup>

      {/* 7. Holding Group / Ecosystem (NEW) */}
      <CollapsibleGroup
        tx={tx}
        vi="Tập Đoàn / Hệ Sinh Thái"
        en="Holding Group / Network"
        zh="所属集团 / 生态"
        open={openSections.group}
        onToggle={() => toggleSection('group')}
        selected={filters.group.length}
        onClear={() => clearGroup('group')}
      >
        {GROUP_OPTIONS.map((g) => (
          <OptionRow
            key={g.id}
            on={filters.group.includes(g.id)}
            count={counts.group[g.id] || 0}
            onClick={() => toggleListValue('group', g.id)}
            title={tx(g.label)}
            label={
              <span className="inline-flex items-center gap-1.5">
                <Network className="w-3 h-3 text-violet-600 shrink-0" />
                <span className="truncate">{tx(g.label)}</span>
              </span>
            }
          />
        ))}
      </CollapsibleGroup>

      {/* 8. Company Size */}
      <CollapsibleGroup
        tx={tx}
        vi="Quy Mô Nhân Sự"
        en="Company Size"
        zh="公司规模"
        open={openSections.size}
        onToggle={() => toggleSection('size')}
        selected={filters.size.length}
        onClear={() => clearGroup('size')}
      >
        {SIZE_OPTIONS.map((s) => (
          <OptionRow
            key={s}
            on={filters.size.includes(s)}
            count={counts.size[s] || 0}
            onClick={() => toggleListValue('size', s)}
            label={
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3 h-3 text-ink-400 shrink-0" />
                {sizeLabel(s)}
              </span>
            }
          />
        ))}
      </CollapsibleGroup>

      {/* 9. Founded Era (NEW) */}
      <CollapsibleGroup
        tx={tx}
        vi="Thâm Niên Thành Lập"
        en="Founded Era"
        zh="成立年限"
        open={openSections.era}
        onToggle={() => toggleSection('era')}
        selected={filters.era.length}
        onClear={() => clearGroup('era')}
      >
        {ERA_OPTIONS.map((e) => (
          <OptionRow
            key={e.id}
            on={filters.era.includes(e.id)}
            count={counts.era[e.id] || 0}
            onClick={() => toggleListValue('era', e.id)}
            label={
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3 h-3 text-amber-600 shrink-0" />
                {tx(e.label)}
              </span>
            }
          />
        ))}
      </CollapsibleGroup>

      {/* Cross-links to sibling hubs */}
      <div className="pt-4 border-t border-slate-200 space-y-2.5">
        <Link
          to="/cong-cu"
          className="block p-3 rounded-xl bg-gradient-to-br from-[#0B2545] to-[#146EBE] text-white shadow-xs hover:opacity-95 transition-opacity space-y-1"
        >
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5 text-sky-300" />
              <span>{tx({ vi: `Sàn Công Cụ (${catalogStats.marketingTools}+)`, en: `MarTech Hub (${catalogStats.marketingTools}+)`, zh: `营销工具库（${catalogStats.marketingTools}+）` })}</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-white" />
          </div>
          <p className="text-[11px] text-slate-200 leading-snug">
            {tx({
              vi: 'Khám phá bộ công cụ SEO, Analytics, Social & CRM mà các Agency đang dùng.',
              en: 'Discover top SEO, Analytics, Social & CRM tools used by Vietnam agencies.',
              zh: '探索越南代理商常用的 SEO、数据分析、社媒与 CRM 工具。',
            })}
          </p>
        </Link>
        <Link
          to="/ai-tools"
          className="block p-3 rounded-xl bg-gradient-to-br from-[#1c244b] to-[#4f46e5] text-white shadow-xs hover:opacity-95 transition-opacity space-y-1"
        >
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="flex items-center gap-1.5">
              <Bot className="w-3.5 h-3.5 text-amber-300" />
              <span>{tx({ vi: `Sàn AI Tools (${catalogStats.aiTools}+)`, en: `AI Tools Hub (${catalogStats.aiTools}+)`, zh: `AI 工具库（${catalogStats.aiTools}+）` })}</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-white" />
          </div>
          <p className="text-[11px] text-slate-200 leading-snug">
            {tx({
              vi: 'Công cụ AI viết content, tạo ảnh/video, làm slide và nghiên cứu.',
              en: 'AI tools for copywriting, visuals, video, decks & research.',
              zh: '用于文案写作、视觉生成、视频、PPT 与调研的 AI 工具。',
            })}
          </p>
        </Link>
      </div>
    </div>
  );

  const rangeFrom = filteredEntries.length === 0 ? 0 : startIdx + 1;
  const rangeTo = Math.min(startIdx + itemsPerPage, filteredEntries.length);

  return (
    <div className="bg-surface-100 min-h-screen pb-16 text-ink-900">
      {/* Top Marketplace Hero Banner */}
      <div className="bg-white border-b border-slate-200/90 py-5 sm:py-7 shadow-xs">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-ink-500 mb-3" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-brand-600 transition-colors">
              {tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-ink-900">
              {tx({ vi: 'Sàn Agency Việt Nam', en: 'Vietnam Agency Directory', zh: '越南 Agency 目录' })}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-[11px] font-bold mb-2">
                <Building2 className="w-3.5 h-3.5" />
                <span>
                  {tx({
                    vi: `${agencyList.length} Agency Uy Tín • ${agencyCategories.length} Chuyên Môn • ${SERVICE_CLUSTERS.length} Nhóm Dịch Vụ`,
                    en: `${agencyList.length} Verified Agencies • ${agencyCategories.length} Specialties • ${SERVICE_CLUSTERS.length} Services`,
                    zh: `${agencyList.length} 家精选代理商 • ${agencyCategories.length} 大专长 • ${SERVICE_CLUSTERS.length} 类服务`,
                  })}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-ink-900 tracking-tight">
                {tx({
                  vi: 'Sàn Agency Truyền Thông, Quảng Cáo & Marketing Việt Nam',
                  en: 'Vietnam Marketing & Advertising Agency Hub',
                  zh: '越南传播、广告与市场营销代理商目录',
                })}
              </h1>
              <p className="text-xs sm:text-sm text-ink-600 mt-1.5 leading-relaxed">
                {tx({
                  vi: 'Tra cứu thông minh hơn 500 công ty Agency sáng tạo, digital, PR, media, branding, SEO, sự kiện và production house hàng đầu tại Việt Nam — lọc theo dịch vụ, tập đoàn, quy mô, trụ sở và truy cập trực tiếp website chính thức.',
                  en: 'Smart multi-faceted directory of 500+ leading Creative, Digital, Performance, PR, Media, Branding, SEO, Social/KOL, Event, and Production agencies in Vietnam — filter by capability, holding group, size, HQ, and jump straight to official websites.',
                  zh: '智能多维检索越南 500+ 家领先创意、数字、公关、媒介、品牌、SEO、社媒/达人、活动与影视制作机构——支持按服务能力、所属集团、规模、总部筛选并直达官网。',
                })}
              </p>
            </div>

            {/* Smart Search Input with Autocomplete & Keyboard Shortcut */}
            <div ref={searchBoxRef} className="w-full lg:w-[420px] shrink-0 relative">
              <div className="relative">
                <Search className="w-4 h-4 text-ink-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchInput}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder={tx({
                    vi: 'Tìm tên agency, dịch vụ, tập đoàn, khách hàng... (nhấn /)',
                    en: 'Search agency, service, holding group, client... (press /)',
                    zh: '搜索机构名称、服务、集团、客户...（按 / 聚焦）',
                  })}
                  className="w-full pl-10 pr-14 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-brand-600 focus:ring-2 focus:ring-brand-100 text-xs sm:text-sm text-ink-900 placeholder:text-ink-400 outline-none transition-all"
                />
                {searchInput ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput('');
                      updateParams((p) => p.delete('q'));
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-400 hover:text-ink-700"
                    aria-label={tx({ vi: 'Xóa tìm kiếm', en: 'Clear search', zh: '清除搜索' })}
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline-flex items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-bold text-ink-400 bg-white border border-slate-200 rounded">
                    /
                  </kbd>
                )}
              </div>

              {/* Autocomplete Dropdown */}
              {searchFocused &&
                searchInput.trim().length > 0 &&
                (autocomplete.agencies.length > 0 || autocomplete.services.length > 0) && (
                  <div className="absolute left-0 right-0 top-full mt-1.5 z-40 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
                    {autocomplete.services.length > 0 && (
                      <div className="p-2 border-b border-slate-100 bg-slate-50/70">
                        <div className="text-[10px] font-extrabold uppercase tracking-wider text-ink-400 px-1.5 mb-1">
                          {tx({ vi: 'Lọc theo dịch vụ', en: 'Filter by service', zh: '按服务筛选' })}
                        </div>
                        <div className="flex flex-wrap gap-1 px-1">
                          {autocomplete.services.map((sc) => (
                            <button
                              key={sc.id}
                              type="button"
                              onClick={() => {
                                toggleListValue('service', sc.id);
                                setSearchInput('');
                                updateParams((p) => p.delete('q'));
                                setSearchFocused(false);
                              }}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white hover:bg-brand-50 text-[11px] font-bold text-brand-700 border border-brand-200 transition-colors"
                            >
                              <Briefcase className="w-3 h-3" />
                              <span>{tx(sc.label)}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    {autocomplete.agencies.length > 0 && (
                      <div className="py-1">
                        <div className="text-[10px] font-extrabold uppercase tracking-wider text-ink-400 px-3 py-1">
                          {tx({ vi: 'Đi nhanh đến Agency', en: 'Jump to agency', zh: '快速直达机构' })}
                        </div>
                        {autocomplete.agencies.map((ag) => (
                          <Link
                            key={ag.id}
                            to={`/san-agency/${ag.slug}`}
                            onClick={() => setSearchFocused(false)}
                            className="flex items-center gap-2.5 px-3 py-2 hover:bg-brand-50/70 transition-colors"
                          >
                            <AgencyLogo name={ag.name} slug={ag.slug} url={ag.officialUrl} />
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-extrabold text-ink-900 truncate">{ag.name}</div>
                              <div className="text-[10px] text-ink-500 truncate">
                                {(isEn ? ag.categoryEn : ag.category)} • {ag.cities.slice(0, 2).join(', ')}
                              </div>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-ink-400 shrink-0" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}

              <div className="flex flex-wrap items-center gap-1.5 mt-2 text-[11px] text-ink-500">
                <span className="font-semibold">{tx({ vi: 'Phổ biến:', en: 'Popular:', zh: '热门：' })}</span>
                {['Ogilvy', 'Dentsu', 'SEONGON', 'PMAX', 'TikTok Shop', 'VFX'].map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => setSearchInput(kw)}
                    className="px-2 py-0.5 rounded-full bg-slate-100 hover:bg-brand-50 hover:text-brand-700 font-medium transition-colors"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Smart Filter Presets (One-click Role / Goal Scenarios) */}
          <div className="mt-4 pt-3.5 border-t border-slate-100">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wide text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full shrink-0">
                <Zap className="w-3 h-3" />
                {tx({ vi: 'Lọc nhanh:', en: 'Quick presets:', zh: '快捷场景：' })}
              </span>
              {SMART_PRESETS.map((preset) => {
                const active = isPresetActive(preset.params);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    title={tx(preset.description)}
                    onClick={() => applyPreset(preset.params)}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all border ${
                      active
                        ? 'bg-brand-600 text-white border-brand-600 shadow-2xs'
                        : 'bg-slate-50 text-ink-700 border-slate-200 hover:border-brand-400 hover:bg-brand-50/50 hover:text-brand-700'
                    }`}
                  >
                    {tx(preset.label)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick horizontal specialty pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-3 mt-2 border-t border-slate-100 scrollbar-none">
            <button
              type="button"
              onClick={() => clearGroup('cat')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors border ${
                filters.cat.length === 0
                  ? 'bg-ink-900 text-white border-ink-900'
                  : 'bg-white text-ink-700 border-slate-200 hover:border-brand-400 hover:text-brand-700'
              }`}
            >
              {tx({ vi: `Tất cả (${agencyList.length})`, en: `All (${agencyList.length})`, zh: `全部（${agencyList.length}）` })}
            </button>
            {agencyCategories.map((c) => {
              const active = filters.cat.includes(c.slug);
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => toggleListValue('cat', c.slug)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors border ${
                    active
                      ? 'bg-brand-600 text-white border-brand-600'
                      : 'bg-white text-ink-700 border-slate-200 hover:border-brand-400 hover:text-brand-700'
                  }`}
                >
                  {tx({ vi: c.shortName, en: c.shortNameEn, zh: c.shortNameZh || c.shortNameEn })}
                  <span className={`ml-1 text-[10px] tabular-nums ${active ? 'text-brand-100' : 'text-ink-400'}`}>
                    {counts.cat[c.slug] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main E-commerce Marketplace Layout: Left Sidebar + Right Catalog */}
      <div className="w-full px-4 sm:px-6 lg:px-10 pt-6">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Desktop Left Facet Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0 bg-white border border-slate-200/90 rounded-2xl p-4 shadow-soft sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
            {FilterSidebar}
          </aside>

          {/* Right Results Area */}
          <div className="flex-1 min-w-0 w-full space-y-4">
            {/* Upgraded Toolbar: Count + A-Z Toggle + Sort + Per-Page + View Mode + Share */}
            <div className="bg-white border border-slate-200/90 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-2.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-ink-800 hover:bg-slate-50"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-brand-600" />
                  <span>{tx({ vi: 'Bộ lọc', en: 'Filters', zh: '筛选' })}</span>
                  {activeChips.length > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full bg-brand-600 text-white text-[10px]">
                      {activeChips.length}
                    </span>
                  )}
                </button>
                <p className="text-xs text-ink-600">
                  {tx({
                    vi: (
                      <>
                        Hiển thị <strong className="text-ink-900 tabular-nums">{rangeFrom}–{rangeTo}</strong> trong{' '}
                        <strong className="text-brand-700 tabular-nums">{filteredEntries.length}</strong> / {agencyList.length} agency
                      </>
                    ),
                    en: (
                      <>
                        Showing <strong className="text-ink-900 tabular-nums">{rangeFrom}–{rangeTo}</strong> of{' '}
                        <strong className="text-brand-700 tabular-nums">{filteredEntries.length}</strong> ({agencyList.length} total)
                      </>
                    ),
                    zh: (
                      <>
                        显示第 <strong className="text-ink-900 tabular-nums">{rangeFrom}–{rangeTo}</strong> 家，共{' '}
                        <strong className="text-brand-700 tabular-nums">{filteredEntries.length}</strong> / {agencyList.length} 家机构
                      </>
                    ),
                  })}
                </p>
                <button
                  type="button"
                  onClick={() => setShowAlphaBar((v) => !v)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[11px] font-bold transition-colors ${
                    showAlphaBar || filters.letter
                      ? 'bg-brand-50 text-brand-700 border-brand-200'
                      : 'bg-slate-50 text-ink-600 border-slate-200 hover:border-brand-300'
                  }`}
                >
                  <span>A–Z</span>
                  {filters.letter && <span className="text-brand-600">({filters.letter})</span>}
                </button>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {/* Sort Selector */}
                <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-600 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
                  <ArrowUpDown className="w-3.5 h-3.5 text-ink-400 shrink-0" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSort(e.target.value as SortKey)}
                    aria-label={tx({ vi: 'Sắp xếp theo', en: 'Sort by', zh: '排序方式' })}
                    className="bg-transparent text-ink-900 font-bold outline-none cursor-pointer pr-1"
                  >
                    {SORT_OPTIONS.filter((s) => s !== 'relevance' || filters.q.trim()).map((s) => (
                      <option key={s} value={s}>
                        {tx(sortLabels[s])}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Per-page selector */}
                <label className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-ink-600 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
                  <span>{tx({ vi: 'Hiển thị:', en: 'Show:', zh: '每页：' })}</span>
                  <select
                    value={itemsPerPage}
                    onChange={(e) => setPerPage(Number(e.target.value))}
                    aria-label={tx({ vi: 'Số lượng mỗi trang', en: 'Items per page', zh: '每页数量' })}
                    className="bg-transparent text-ink-900 font-bold outline-none cursor-pointer"
                  >
                    {PER_PAGE_OPTIONS.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Grid / List View Switcher */}
                <div className="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/80">
                  <button
                    type="button"
                    onClick={() => setView('grid')}
                    aria-label={tx({ vi: 'Xem dạng lưới', en: 'Grid view', zh: '网格视图' })}
                    title={tx({ vi: 'Xem dạng lưới', en: 'Grid view', zh: '网格视图' })}
                    className={`p-1.5 rounded-md transition-colors ${
                      viewMode === 'grid' ? 'bg-white text-brand-700 shadow-2xs' : 'text-ink-500 hover:text-ink-900'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setView('list')}
                    aria-label={tx({ vi: 'Xem dạng danh sách', en: 'List view', zh: '列表视图' })}
                    title={tx({ vi: 'Xem dạng danh sách', en: 'List view', zh: '列表视图' })}
                    className={`p-1.5 rounded-md transition-colors ${
                      viewMode === 'list' ? 'bg-white text-brand-700 shadow-2xs' : 'text-ink-500 hover:text-ink-900'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={copyLink}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-brand-400 text-[11px] font-semibold text-ink-700 hover:text-brand-700 bg-white transition-colors"
                    title={tx({ vi: 'Sao chép đường dẫn bộ lọc', en: 'Copy filtered link', zh: '复制筛选链接' })}
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    <span>
                      {copied
                        ? tx({ vi: 'Đã chép!', en: 'Copied!', zh: '已复制！' })
                        : tx({ vi: 'Chia sẻ', en: 'Share', zh: '分享' })}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Optional A–Z Alphabet Quick Jump Bar */}
            {showAlphaBar && (
              <div className="bg-white border border-slate-200/90 rounded-xl px-3 py-2 flex flex-wrap items-center gap-1 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setLetter('')}
                  className={`px-2 py-1 rounded text-[11px] font-bold transition-colors ${
                    !filters.letter ? 'bg-ink-900 text-white' : 'text-ink-600 hover:bg-slate-100'
                  }`}
                >
                  {tx({ vi: 'Tất cả', en: 'All', zh: '全部' })}
                </button>
                {ALPHABET_LETTERS.map((l) => {
                  const cnt = counts.letter[l] || 0;
                  const active = filters.letter === l;
                  return (
                    <button
                      key={l}
                      type="button"
                      disabled={!active && cnt === 0}
                      onClick={() => setLetter(l)}
                      title={`${l} (${cnt})`}
                      className={`min-w-[26px] px-1.5 py-1 rounded text-[11px] font-bold transition-colors tabular-nums ${
                        active
                          ? 'bg-brand-600 text-white'
                          : cnt === 0
                            ? 'text-slate-300 cursor-not-allowed'
                            : 'text-ink-700 hover:bg-brand-50 hover:text-brand-700'
                      }`}
                    >
                      {l}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Active Filter Chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-1.5">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-[11px] font-bold hover:bg-brand-100 transition-colors"
                  >
                    <span>{chip.label}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
                {hasMultiSelectable && filters.mode === 'all' && (
                  <button
                    type="button"
                    onClick={() => setMatchMode('any')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[11px] font-bold hover:bg-indigo-100 transition-colors"
                  >
                    <span>{tx({ vi: 'Chế độ: Khớp tất cả (AND)', en: 'Mode: Match All (AND)', zh: '模式：全部满足 (AND)' })}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold text-rose-600 hover:bg-rose-50 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{tx({ vi: 'Xóa bộ lọc', en: 'Clear all', zh: '清除全部' })}</span>
                </button>
              </div>
            )}

            {/* Grid or List of Agency Cards */}
            {paginatedAgencies.length > 0 ? (
              viewMode === 'list' ? (
                <div className="space-y-2.5">
                  {paginatedAgencies.map((agency) => (
                    <AgencyCard key={agency.id} agency={agency} variant="list" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
                  {paginatedAgencies.map((agency) => (
                    <AgencyCard key={agency.id} agency={agency} variant="grid" />
                  ))}
                </div>
              )
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
                <Globe2 className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-base font-extrabold text-ink-900">
                  {tx({ vi: 'Không tìm thấy agency phù hợp', en: 'No matching agencies found', zh: '未找到匹配机构' })}
                </h3>
                <p className="text-xs text-ink-500 max-w-md mx-auto">
                  {filters.mode === 'all'
                    ? tx({
                        vi: 'Bạn đang bật chế độ "Khớp tất cả (AND)". Hãy thử chuyển sang "Bất kỳ (OR)" hoặc bỏ bớt một số bộ lọc.',
                        en: 'You are in "Match All (AND)" mode. Try switching to "Match Any (OR)" or removing a few filters.',
                        zh: '当前为“全部满足 (AND)”模式，建议切换为“任意匹配 (OR)”或减少部分筛选条件。',
                      })
                    : tx({
                        vi: 'Hãy thử đổi từ khóa tìm kiếm hoặc bỏ bớt một số bộ lọc ở cột bên trái.',
                        en: 'Try broadening your search keywords or resetting some filters.',
                        zh: '请尝试更换搜索关键词或清除部分筛选条件。',
                      })}
                </p>
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  {filters.mode === 'all' && (
                    <button
                      type="button"
                      onClick={() => setMatchMode('any')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors"
                    >
                      <span>{tx({ vi: 'Chuyển sang Khớp bất kỳ (OR)', en: 'Switch to Match Any (OR)', zh: '切换为任意匹配 (OR)' })}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{tx({ vi: 'Đặt lại tất cả bộ lọc', en: 'Reset all filters', zh: '重置全部筛选' })}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Smart Ellipsis Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-4">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage(currentPage - 1)}
                  className="p-2 rounded-lg border border-slate-200 bg-white text-ink-700 hover:border-brand-500 disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label={tx({ vi: 'Trang trước', en: 'Previous page', zh: '上一页' })}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {paginationRange.map((item, idx) =>
                  item === 'ellipsis' ? (
                    <span key={`el-${idx}`} className="px-2 text-xs font-bold text-ink-400 select-none">
                      …
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setPage(item)}
                      className={`min-w-[36px] h-9 px-2.5 rounded-lg text-xs font-bold border tabular-nums transition-colors ${
                        item === currentPage
                          ? 'bg-brand-600 text-white border-brand-600'
                          : 'bg-white text-ink-700 border-slate-200 hover:border-brand-400'
                      }`}
                    >
                      {item}
                    </button>
                  ),
                )}
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage(currentPage + 1)}
                  className="p-2 rounded-lg border border-slate-200 bg-white text-ink-700 hover:border-brand-500 disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label={tx({ vi: 'Trang sau', en: 'Next page', zh: '下一页' })}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer with Sticky Result Footer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink-900/50 backdrop-blur-xs lg:hidden flex"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            className="w-80 max-w-[88vw] bg-white h-full flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 shrink-0">
              <span className="font-extrabold text-sm text-ink-900">
                {tx({ vi: 'Bộ lọc Sàn Agency', en: 'Agency Filters', zh: '代理商筛选' })}
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-ink-600"
                aria-label={tx({ vi: 'Đóng bộ lọc', en: 'Close filters', zh: '关闭筛选' })}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{FilterSidebar}</div>
            <div className="p-3.5 border-t border-slate-200 bg-slate-50 flex items-center gap-2 shrink-0">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-ink-700 hover:bg-slate-100"
                >
                  {tx({ vi: 'Xóa lọc', en: 'Reset', zh: '重置' })}
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold transition-colors"
              >
                {tx({
                  vi: `Xem ${filteredEntries.length} agency phù hợp`,
                  en: `View ${filteredEntries.length} matching agencies`,
                  zh: `查看 ${filteredEntries.length} 家匹配机构`,
                })}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
