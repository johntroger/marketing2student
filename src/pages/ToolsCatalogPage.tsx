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
  Wrench,
  Bot,
  Flag,
  GraduationCap,
  Award,
  Languages,
  Link2,
  LayoutGrid,
  List,
  ExternalLink,
  ArrowUpRight,
  Layers,
  Zap,
} from 'lucide-react';
import { ToolCard, ToolLogo } from '../components/ToolCard';
import { toolCategories } from '../data/toolCategories';
import { martechToolList, useMartechToolList } from '../services/martechToolList';
import catalogStats from '../data/catalogStats.json';
import {
  ALPHABET_LETTERS,
  AUDIENCE_OPTIONS,
  CAPABILITY_CLUSTERS,
  ECOSYSTEM_OPTIONS,
  LEVEL_OPTIONS,
  PLATFORM_OPTIONS,
  PRICING_OPTIONS,
  SMART_TOOL_PRESETS,
  SORT_OPTIONS,
  FlagKey,
  MatchMode,
  SortKey,
  ToolFilters,
  ViewMode,
  buildPaginationRange,
  buildToolIndex,
  freeRank,
  matchesToolFilters,
  scoreToolQuery,
  splitParam,
} from '../data/tools/toolFacets';
import { useSEO } from '../utils/useSEO';
import { normalizeVietnamese } from '../utils/search';
import { MarketingTool, ToolListItem } from '../types';
import {
  useTranslation,
  localizeToolCategory,
  localizeToolListItem,
  localizePricingLabel,
  localizeLevelLabel,
} from '../i18n';

const PER_PAGE_OPTIONS = [24, 48, 96] as const;

type ListParamKey = 'cat' | 'cap' | 'pricing' | 'level' | 'eco' | 'aud' | 'platform';
type SectionKey = 'students' | 'cat' | 'cap' | 'pricing' | 'level' | 'eco' | 'aud' | 'platform';

const pricingBadgeColors: Record<MarketingTool['pricing'], string> = {
  'Miễn phí 100%': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Mã nguồn mở': 'bg-teal-50 text-teal-700 border-teal-200',
  'Freemium': 'bg-brand-50 text-brand-700 border-brand-200',
  'Dùng thử / Trả phí': 'bg-amber-50 text-amber-800 border-amber-200',
};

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

export const ToolsCatalogPage: React.FC = () => {
  const { lang, isEn, tx } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [showAllCats, setShowAllCats] = useState(false);
  const [showAllCaps, setShowAllCaps] = useState(false);
  const [capSearch, setCapSearch] = useState('');
  const [showAlphaBar, setShowAlphaBar] = useState(false);
  const [copied, setCopied] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    students: true,
    cat: true,
    cap: true,
    pricing: true,
    level: true,
    eco: true,
    aud: false,
    platform: false,
  });

  const toggleSection = (key: SectionKey) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  // URL là nguồn sự thật duy nhất: mọi bộ lọc đều chia sẻ được qua đường dẫn.
  const filters: ToolFilters = useMemo(
    () => ({
      q: searchParams.get('q') || '',
      cat: splitParam(searchParams.get('cat')),
      cap: splitParam(searchParams.get('cap')),
      capMode: (searchParams.get('capMode') === 'all' ? 'all' : 'any') as MatchMode,
      pricing: splitParam(searchParams.get('pricing')),
      level: splitParam(searchParams.get('level')),
      eco: splitParam(searchParams.get('eco')),
      aud: splitParam(searchParams.get('aud')),
      platform: splitParam(searchParams.get('platform')),
      picks: searchParams.get('picks') === '1',
      edu: searchParams.get('edu') === '1',
      cert: searchParams.get('cert') === '1',
      vn: searchParams.get('vn') === '1',
      letter: (searchParams.get('letter') || '').toUpperCase(),
    }),
    [searchParams],
  );

  const sortParam = searchParams.get('sort') as SortKey | null;
  const sortBy: SortKey =
    sortParam && SORT_OPTIONS.includes(sortParam)
      ? sortParam
      : filters.q.trim()
        ? 'relevance'
        : 'featured';

  const viewMode: ViewMode = searchParams.get('view') === 'list' ? 'list' : 'grid';
  const perPageRaw = parseInt(searchParams.get('perPage') || '24', 10);
  const itemsPerPage = PER_PAGE_OPTIONS.includes(perPageRaw as (typeof PER_PAGE_OPTIONS)[number])
    ? perPageRaw
    : 24;
  const pageParam = parseInt(searchParams.get('page') || '1', 10);

  const [searchInput, setSearchInput] = useState(filters.q);
  useEffect(() => {
    setSearchInput(filters.q);
  }, [filters.q]);

  const tools = useMartechToolList(Boolean(searchInput.trim()));
  const indexedTools = useMemo(() => buildToolIndex(tools), [tools]);

  // Phím tắt '/' để tìm nhanh và 'Escape' để đóng autocomplete.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setSearchFocused(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Đóng dropdown khi click ra ngoài khung tìm kiếm.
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

  // Gõ tìm kiếm: cập nhật URL sau 250ms để mượt mà.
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

  const setCapMode = (mode: MatchMode) =>
    updateParams((p) => {
      if (mode === 'any') p.delete('capMode');
      else p.set('capMode', mode);
    });

  const setLetter = (l: string) =>
    updateParams((p) => {
      if (!l || p.get('letter')?.toUpperCase() === l) p.delete('letter');
      else p.set('letter', l);
    });

  const setSort = (s: SortKey) =>
    updateParams((p) => {
      if (s === 'featured') p.delete('sort');
      else p.set('sort', s);
    });

  const setView = (v: ViewMode) =>
    updateParams((p) => {
      if (v === 'grid') p.delete('view');
      else p.set('view', v);
    }, true);

  const setPerPage = (n: number) =>
    updateParams((p) => {
      if (n === 24) p.delete('perPage');
      else p.set('perPage', String(n));
    });

  const setPage = (n: number) => {
    updateParams((p) => {
      if (n <= 1) p.delete('page');
      else p.set('page', String(n));
    }, true);
    window.scrollTo(0, 0);
  };

  const handleClearFilters = () => {
    setSearchInput('');
    setCapSearch('');
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams();
        if (prev.get('view')) next.set('view', prev.get('view')!);
        if (prev.get('perPage')) next.set('perPage', prev.get('perPage')!);
        return next;
      },
      { replace: true },
    );
  };

  const applyPreset = (params: Record<string, string>) => {
    const isAlreadyActive = Object.entries(params).every(([k, v]) => (searchParams.get(k) || '') === v);
    setSearchInput('');
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams();
        if (prev.get('view')) next.set('view', prev.get('view')!);
        if (prev.get('perPage')) next.set('perPage', prev.get('perPage')!);
        if (!isAlreadyActive) {
          for (const [k, v] of Object.entries(params)) {
            next.set(k, v);
          }
        }
        return next;
      },
      { replace: true },
    );
  };

  const localizedToolCats = useMemo(
    () => (isEn ? toolCategories.map((tc) => localizeToolCategory(tc, lang)) : toolCategories),
    [isEn, lang],
  );

  useSEO({
    title: tx({
      vi: 'Sàn Công Cụ Digital Marketing & AI Cho Sinh Viên — Marketing2Student',
      en: 'Digital Marketing & Martech Tools Directory — Marketing2Student',
      zh: '数字营销与 Martech 工具库 — Marketing2Student',
    }),
    description: tx({
      vi: `Khám phá ${martechToolList.length}+ công cụ Digital Marketing, SEO, Đo lường GA4, Thiết kế, TMĐT, CRM và Tự động hóa được ThS. Trần Thanh Tùng tuyển chọn và thẩm định cho sinh viên.`,
      en: `Explore ${martechToolList.length}+ EEAT-verified Digital Marketing, SEO, GA4 Analytics, Design, E-commerce, CRM, and Make-in-Vietnam tools curated by Tung Tran, MBA.`,
      zh: `探索 ${martechToolList.length}+ 款经 EEAT 审核的数字营销、SEO、GA4 分析、设计、电商、CRM 及越南本土工具，由 Tran Thanh Tung (MBA) 精选。`,
    }),
    canonicalUrl: 'https://marketing2student.com/cong-cu',
    keywords: ['marketing tools', 'martech directory', 'free SEO tools', 'GA4', 'Meta Ad Library', 'marketing2student'],
    jsonLdSchemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: tx({
          vi: 'Sàn Công Cụ Digital Marketing & Martech — Marketing2Student',
          en: 'Digital Marketing & Martech Tools Directory — Marketing2Student',
          zh: '数字营销与 Martech 工具库 — Marketing2Student',
        }),
        description: tx({
          vi: `Danh mục ${martechToolList.length}+ công cụ Digital Marketing và Martech đã qua thẩm định EEAT dành cho sinh viên và Marketer thực chiến.`,
          en: `Directory of ${martechToolList.length}+ EEAT-verified Digital Marketing and Martech tools for students and practitioners.`,
          zh: `收录 ${martechToolList.length}+ 款经 EEAT 审核的数字营销与 Martech 工具目录。`,
        }),
        url: 'https://marketing2student.com/cong-cu',
      },
    ],
  });

  // Điểm tìm kiếm theo từ khóa hiện tại (cho lọc + sắp xếp độ liên quan).
  const scoreMap = useMemo(() => {
    const map = new Map<number, number>();
    const q = filters.q.trim();
    for (const f of indexedTools) {
      const s = q ? scoreToolQuery(f, q) : 1;
      if (s > 0) map.set(f.tool.id, s);
    }
    return map;
  }, [indexedTools, filters.q]);

  // Gợi ý Autocomplete trực tiếp khi người dùng gõ trong ô tìm kiếm.
  const autocompleteSuggestions = useMemo(() => {
    const q = searchInput.trim();
    if (!q || q.length < 1) return { tools: [] as ToolListItem[], caps: [] as typeof CAPABILITY_CLUSTERS };
    const matchedTools: { tool: ToolListItem; score: number }[] = [];
    for (const f of indexedTools) {
      const s = scoreToolQuery(f, q);
      if (s > 0) matchedTools.push({ tool: f.tool, score: s + (f.tool.featured ? 8 : 0) });
    }
    matchedTools.sort((a, b) => b.score - a.score || a.tool.id - b.tool.id);

    const normQ = normalizeVietnamese(q);
    const matchedCaps = CAPABILITY_CLUSTERS.filter(
      (c) =>
        normalizeVietnamese(c.label.vi).includes(normQ) ||
        normalizeVietnamese(c.label.en).includes(normQ) ||
        c.label.zh.includes(q) ||
        c.keywords.some((kw) => normalizeVietnamese(kw).includes(normQ)),
    ).slice(0, 3);

    return {
      tools: matchedTools.slice(0, 6).map((m) => m.tool),
      caps: matchedCaps,
    };
  }, [indexedTools, searchInput]);

  const filteredTools = useMemo(() => {
    const list = indexedTools
      .filter((f) => matchesToolFilters(f, filters, scoreMap.has(f.tool.id)))
      .map((f) => f.tool);

    return list.sort((a, b) => {
      if (sortBy === 'relevance' && filters.q.trim()) {
        const diff = (scoreMap.get(b.id) || 0) - (scoreMap.get(a.id) || 0);
        if (diff !== 0) return diff;
      }
      if (sortBy === 'featured') {
        if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
        return a.id - b.id;
      }
      if (sortBy === 'free_first') return freeRank(a.pricing) - freeRank(b.pricing) || a.id - b.id;
      if (sortBy === 'newest') return b.id - a.id;
      if (sortBy === 'name_desc') return b.name.localeCompare(a.name);
      return a.name.localeCompare(b.name);
    });
  }, [indexedTools, filters, scoreMap, sortBy]);

  // Số lượng theo từng lựa chọn (faceted count), tính trên các bộ lọc khác đang bật.
  const counts = useMemo(() => {
    const c = {
      cat: {} as Record<string, number>,
      cap: {} as Record<string, number>,
      pricing: {} as Record<string, number>,
      level: {} as Record<string, number>,
      eco: {} as Record<string, number>,
      aud: {} as Record<string, number>,
      platform: {} as Record<string, number>,
      letter: {} as Record<string, number>,
      picks: 0,
      edu: 0,
      cert: 0,
      vn: 0,
    };
    for (const f of indexedTools) {
      const ok = scoreMap.has(f.tool.id);
      if (!ok) continue;
      const t = f.tool;
      if (matchesToolFilters(f, filters, ok, 'cat')) c.cat[t.categorySlug] = (c.cat[t.categorySlug] || 0) + 1;
      if (matchesToolFilters(f, filters, ok, 'cap')) {
        for (const cap of f.capabilities) c.cap[cap] = (c.cap[cap] || 0) + 1;
      }
      if (matchesToolFilters(f, filters, ok, 'pricing')) c.pricing[t.pricing] = (c.pricing[t.pricing] || 0) + 1;
      if (matchesToolFilters(f, filters, ok, 'level')) c.level[t.level] = (c.level[t.level] || 0) + 1;
      if (matchesToolFilters(f, filters, ok, 'eco')) {
        for (const eco of f.ecosystems) c.eco[eco] = (c.eco[eco] || 0) + 1;
      }
      if (matchesToolFilters(f, filters, ok, 'aud')) {
        for (const aud of f.audiences) c.aud[aud] = (c.aud[aud] || 0) + 1;
      }
      if (matchesToolFilters(f, filters, ok, 'platform')) {
        for (const pl of f.platforms) c.platform[pl] = (c.platform[pl] || 0) + 1;
      }
      if (matchesToolFilters(f, filters, ok, 'letter')) c.letter[f.letter] = (c.letter[f.letter] || 0) + 1;
      if (t.featured && matchesToolFilters(f, filters, ok, 'picks')) c.picks++;
      if (f.edu && matchesToolFilters(f, filters, ok, 'edu')) c.edu++;
      if (f.cert && matchesToolFilters(f, filters, ok, 'cert')) c.cert++;
      if (f.vn && matchesToolFilters(f, filters, ok, 'vn')) c.vn++;
    }
    return c;
  }, [indexedTools, filters, scoreMap]);

  const totalPages = Math.ceil(filteredTools.length / itemsPerPage) || 1;
  const currentPage = Math.min(Math.max(1, Number.isFinite(pageParam) ? pageParam : 1), totalPages);
  const paginatedTools = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredTools.slice(start, start + itemsPerPage);
  }, [filteredTools, currentPage, itemsPerPage]);

  const pageNumbers = useMemo(() => buildPaginationRange(currentPage, totalPages), [currentPage, totalPages]);

  const flagMeta: Record<FlagKey, { vi: string; en: string; zh: string; icon: React.ReactNode; hint: { vi: string; en: string; zh: string } }> = {
    picks: {
      vi: 'Khuyên dùng',
      en: 'Student picks',
      zh: '精选推荐',
      icon: <Sparkles className="w-3.5 h-3.5" />,
      hint: {
        vi: 'Được tuyển chọn nổi bật cho sinh viên',
        en: 'Highlighted picks for students',
        zh: '为大学生精选的重点工具',
      },
    },
    edu: {
      vi: 'Ưu đãi sinh viên',
      en: 'Student perks',
      zh: '学生优惠',
      icon: <GraduationCap className="w-3.5 h-3.5" />,
      hint: {
        vi: 'Có gói Education, giá sinh viên hoặc dùng email trường',
        en: 'Education plans, student pricing or school email access',
        zh: '提供教育版、学生折扣或校园邮箱免费权益',
      },
    },
    cert: {
      vi: 'Có chứng chỉ miễn phí',
      en: 'Free courses & certs',
      zh: '免费课程与证书',
      icon: <Award className="w-3.5 h-3.5" />,
      hint: {
        vi: 'Có học viện, khóa học hoặc chứng chỉ miễn phí chính chủ',
        en: 'Official free academy, courses or certificates',
        zh: '提供官方免费学院、课程或认证证书',
      },
    },
    vn: {
      vi: 'Giao diện tiếng Việt',
      en: 'Vietnamese UI',
      zh: '支持越南语界面',
      icon: <Languages className="w-3.5 h-3.5" />,
      hint: {
        vi: 'Giao diện tiếng Việt hoặc công cụ Make-in-VN',
        en: 'Vietnamese interface or Make-in-Vietnam tool',
        zh: '支持越南语界面或越南本土工具',
      },
    },
  };

  const catName = (slug: string) => localizedToolCats.find((c) => c.slug === slug)?.name || slug;
  const capLabel = (id: string) => {
    const o = CAPABILITY_CLUSTERS.find((c) => c.id === id);
    return o ? tx(o.label) : id;
  };
  const ecoLabel = (key: string) => {
    const o = ECOSYSTEM_OPTIONS.find((e) => e.key === key);
    return o ? tx(o.label) : key;
  };
  const audLabel = (key: string) => {
    const o = AUDIENCE_OPTIONS.find((a) => a.key === key);
    return o ? tx(o.label) : key;
  };
  const platformLabel = (k: string) => {
    const o = PLATFORM_OPTIONS.find((p) => p.key === k);
    return o ? tx({ vi: o.vi, en: o.en, zh: o.zh }) : k;
  };

  const activeChips: { key: string; label: string; onRemove: () => void }[] = [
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
            key: 'letter',
            label: `${tx({ vi: 'Chữ cái', en: 'Letter', zh: '首字母' })}: ${filters.letter}`,
            onRemove: () => setLetter(''),
          },
        ]
      : []),
    ...filters.cat.map((v) => ({ key: `cat-${v}`, label: catName(v), onRemove: () => toggleListValue('cat', v) })),
    ...filters.cap.map((v) => ({ key: `cap-${v}`, label: capLabel(v), onRemove: () => toggleListValue('cap', v) })),
    ...filters.pricing.map((v) => ({ key: `pr-${v}`, label: localizePricingLabel(v, lang), onRemove: () => toggleListValue('pricing', v) })),
    ...filters.level.map((v) => ({ key: `lv-${v}`, label: localizeLevelLabel(v, lang), onRemove: () => toggleListValue('level', v) })),
    ...filters.eco.map((v) => ({ key: `eco-${v}`, label: ecoLabel(v), onRemove: () => toggleListValue('eco', v) })),
    ...filters.aud.map((v) => ({ key: `aud-${v}`, label: audLabel(v), onRemove: () => toggleListValue('aud', v) })),
    ...filters.platform.map((v) => ({ key: `pl-${v}`, label: platformLabel(v), onRemove: () => toggleListValue('platform', v) })),
    ...(['picks', 'edu', 'cert', 'vn'] as FlagKey[])
      .filter((k) => filters[k])
      .map((k) => ({ key: k, label: tx({ vi: flagMeta[k].vi, en: flagMeta[k].en, zh: flagMeta[k].zh }), onRemove: () => toggleFlag(k) })),
  ];
  const hasActiveFilters = activeChips.length > 0;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard không khả dụng: bỏ qua */
    }
  };

  const clearGroup = (key: ListParamKey) => updateParams((p) => p.delete(key));

  const sortedCats = [...localizedToolCats];
  const visibleCats = showAllCats ? sortedCats : sortedCats.filter((c, i) => i < 7 || filters.cat.includes(c.slug));

  const filteredCapClusters = useMemo(() => {
    const q = normalizeVietnamese(capSearch);
    const list = q
      ? CAPABILITY_CLUSTERS.filter(
          (c) =>
            normalizeVietnamese(c.label.vi).includes(q) ||
            normalizeVietnamese(c.label.en).includes(q) ||
            c.label.zh.includes(capSearch.trim()) ||
            c.keywords.some((kw) => normalizeVietnamese(kw).includes(q)),
        )
      : CAPABILITY_CLUSTERS;
    return showAllCaps || q ? list : list.filter((c, i) => i < 8 || filters.cap.includes(c.id));
  }, [capSearch, showAllCaps, filters.cap]);

  const FilterSidebar = (
    <div className="space-y-4 text-ink-800">
      <div className="filter-head flex items-center justify-between pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2 font-extrabold text-xs uppercase tracking-wider text-ink-900">
          <Filter className="w-4 h-4 text-brand-600" />
          <span>{tx({ vi: 'BỘ LỌC CÔNG CỤ', en: 'TOOL FILTERS', zh: '工具筛选' })}</span>
        </div>
        {hasActiveFilters && (
          <button type="button" onClick={handleClearFilters} className="text-[10px] font-bold text-rose-600 hover:underline">
            {tx({ vi: 'Xóa tất cả', en: 'Reset all', zh: '重置全部' })}
          </button>
        )}
      </div>

      {/* 1. Student essentials */}
      <CollapsibleGroup
        topBorder={false}
        tx={tx}
        vi="Dành cho Sinh viên"
        en="For Students"
        zh="学生专属"
        open={openSections.students}
        onToggle={() => toggleSection('students')}
        selected={(['picks', 'edu', 'cert', 'vn'] as FlagKey[]).filter((k) => filters[k]).length}
        onClear={() =>
          updateParams((p) => {
            p.delete('picks');
            p.delete('edu');
            p.delete('cert');
            p.delete('vn');
          })
        }
      >
        {(['picks', 'edu', 'cert', 'vn'] as FlagKey[]).map((k) => (
          <OptionRow
            key={k}
            on={filters[k]}
            count={counts[k]}
            onClick={() => toggleFlag(k)}
            title={tx(flagMeta[k].hint)}
            label={
              <span className="inline-flex items-center gap-1.5">
                {flagMeta[k].icon}
                {tx({ vi: flagMeta[k].vi, en: flagMeta[k].en, zh: flagMeta[k].zh })}
              </span>
            }
          />
        ))}
      </CollapsibleGroup>

      {/* 2. Category */}
      <CollapsibleGroup
        tx={tx}
        vi="Nhóm Công Cụ"
        en="Tool Category"
        zh="工具分类"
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
            title={c.name}
            label={c.name}
          />
        ))}
        {sortedCats.length > 7 && (
          <button
            type="button"
            onClick={() => setShowAllCats((v) => !v)}
            className="w-full flex items-center gap-1 px-1.5 py-1 text-[11px] font-semibold text-brand-600 hover:underline"
          >
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllCats ? 'rotate-180' : ''}`} />
            {showAllCats
              ? tx({ vi: 'Thu gọn', en: 'Show less', zh: '收起' })
              : tx({ vi: `Xem đủ ${sortedCats.length} nhóm`, en: `Show all ${sortedCats.length} categories`, zh: `查看全部 ${sortedCats.length} 个分类` })}
          </button>
        )}
      </CollapsibleGroup>

      {/* 3. Capability / Use-Case Clusters (with sidebar search + AND/OR mode) */}
      <CollapsibleGroup
        tx={tx}
        vi="Tác vụ & Nghiệp vụ"
        en="Use-Cases & Capabilities"
        zh="核心场景与功能"
        open={openSections.cap}
        onToggle={() => toggleSection('cap')}
        selected={filters.cap.length}
        onClear={() => clearGroup('cap')}
      >
        <div className="relative mb-1.5">
          <Search className="w-3 h-3 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={capSearch}
            onChange={(e) => setCapSearch(e.target.value)}
            placeholder={tx({ vi: 'Lọc nhanh tác vụ...', en: 'Filter use-cases...', zh: '快速筛选场景...' })}
            className="w-full pl-7 pr-6 py-1 text-[11px] border border-slate-200 rounded-md focus:outline-none focus:border-brand-600 bg-slate-50/70"
          />
          {capSearch && (
            <button
              type="button"
              onClick={() => setCapSearch('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label={tx({ vi: 'Xóa', en: 'Clear', zh: '清除' })}
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {filters.cap.length >= 2 && (
          <div className="flex items-center justify-between gap-1 bg-slate-100 rounded-md p-0.5 mb-1.5 text-[10px] font-bold">
            <button
              type="button"
              onClick={() => setCapMode('any')}
              className={`flex-1 py-1 rounded transition-colors ${
                filters.capMode === 'any' ? 'bg-white text-brand-700 shadow-2xs' : 'text-ink-500 hover:text-ink-800'
              }`}
            >
              {tx({ vi: 'Khớp bất kỳ (OR)', en: 'Match Any (OR)', zh: '匹配任一 (OR)' })}
            </button>
            <button
              type="button"
              onClick={() => setCapMode('all')}
              className={`flex-1 py-1 rounded transition-colors ${
                filters.capMode === 'all' ? 'bg-white text-brand-700 shadow-2xs' : 'text-ink-500 hover:text-ink-800'
              }`}
            >
              {tx({ vi: 'Khớp tất cả (AND)', en: 'Match All (AND)', zh: '全部匹配 (AND)' })}
            </button>
          </div>
        )}

        {filteredCapClusters.map((c) => (
          <OptionRow
            key={c.id}
            on={filters.cap.includes(c.id)}
            count={counts.cap[c.id] || 0}
            onClick={() => toggleListValue('cap', c.id)}
            title={tx(c.label)}
            label={tx(c.label)}
          />
        ))}
        {!capSearch && CAPABILITY_CLUSTERS.length > 8 && (
          <button
            type="button"
            onClick={() => setShowAllCaps((v) => !v)}
            className="w-full flex items-center gap-1 px-1.5 py-1 text-[11px] font-semibold text-brand-600 hover:underline"
          >
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllCaps ? 'rotate-180' : ''}`} />
            {showAllCaps
              ? tx({ vi: 'Thu gọn', en: 'Show less', zh: '收起' })
              : tx({ vi: `Xem đủ ${CAPABILITY_CLUSTERS.length} tác vụ`, en: `Show all ${CAPABILITY_CLUSTERS.length} capabilities`, zh: `查看全部 ${CAPABILITY_CLUSTERS.length} 个场景` })}
          </button>
        )}
      </CollapsibleGroup>

      {/* 4. Pricing */}
      <CollapsibleGroup
        tx={tx}
        vi="Chi Phí & Bản Quyền"
        en="Pricing & License"
        zh="价格与许可"
        open={openSections.pricing}
        onToggle={() => toggleSection('pricing')}
        selected={filters.pricing.length}
        onClear={() => clearGroup('pricing')}
      >
        {PRICING_OPTIONS.map((p) => (
          <OptionRow
            key={p}
            on={filters.pricing.includes(p)}
            count={counts.pricing[p] || 0}
            onClick={() => toggleListValue('pricing', p)}
            label={localizePricingLabel(p, lang)}
          />
        ))}
      </CollapsibleGroup>

      {/* 5. Level */}
      <CollapsibleGroup
        tx={tx}
        vi="Mức Độ Tiếp Cận"
        en="Difficulty Level"
        zh="上手难度"
        open={openSections.level}
        onToggle={() => toggleSection('level')}
        selected={filters.level.length}
        onClear={() => clearGroup('level')}
      >
        {LEVEL_OPTIONS.map((lvl) => (
          <OptionRow
            key={lvl}
            on={filters.level.includes(lvl)}
            count={counts.level[lvl] || 0}
            onClick={() => toggleListValue('level', lvl)}
            label={localizeLevelLabel(lvl, lang)}
          />
        ))}
      </CollapsibleGroup>

      {/* 6. Integration Ecosystem */}
      <CollapsibleGroup
        tx={tx}
        vi="Hệ Sinh Thái Tích Hợp"
        en="Ecosystem & Integrations"
        zh="集成生态体系"
        open={openSections.eco}
        onToggle={() => toggleSection('eco')}
        selected={filters.eco.length}
        onClear={() => clearGroup('eco')}
      >
        {ECOSYSTEM_OPTIONS.map((e) => (
          <OptionRow
            key={e.key}
            on={filters.eco.includes(e.key)}
            count={counts.eco[e.key] || 0}
            onClick={() => toggleListValue('eco', e.key)}
            title={tx(e.label)}
            label={tx(e.label)}
          />
        ))}
      </CollapsibleGroup>

      {/* 7. Target Audience / Scale */}
      <CollapsibleGroup
        tx={tx}
        vi="Quy Mô & Đối Tượng"
        en="Team Size & Audience"
        zh="适用规模与对象"
        open={openSections.aud}
        onToggle={() => toggleSection('aud')}
        selected={filters.aud.length}
        onClear={() => clearGroup('aud')}
      >
        {AUDIENCE_OPTIONS.map((a) => (
          <OptionRow
            key={a.key}
            on={filters.aud.includes(a.key)}
            count={counts.aud[a.key] || 0}
            onClick={() => toggleListValue('aud', a.key)}
            title={tx(a.label)}
            label={tx(a.label)}
          />
        ))}
      </CollapsibleGroup>

      {/* 8. Platform */}
      <CollapsibleGroup
        tx={tx}
        vi="Nền Tảng Sử Dụng"
        en="Platform"
        zh="支持平台"
        open={openSections.platform}
        onToggle={() => toggleSection('platform')}
        selected={filters.platform.length}
        onClear={() => clearGroup('platform')}
      >
        {PLATFORM_OPTIONS.map((p) => (
          <OptionRow
            key={p.key}
            on={filters.platform.includes(p.key)}
            count={counts.platform[p.key] || 0}
            onClick={() => toggleListValue('platform', p.key)}
            label={tx({ vi: p.vi, en: p.en, zh: p.zh })}
          />
        ))}
      </CollapsibleGroup>

      <div className="pt-4 border-t border-slate-200">
        <Link
          to="/ai-tools"
          className="block p-3 rounded-xl bg-gradient-to-br from-[#1c244b] to-[#046bd2] text-white shadow-xs hover:opacity-95 transition-opacity space-y-1"
        >
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="flex items-center gap-1.5">
              <Bot className="w-3.5 h-3.5 text-amber-300" />
              <span>{tx({ vi: `Sàn AI Tools (${catalogStats.aiTools}+)`, en: `AI Tools Hub (${catalogStats.aiTools}+)`, zh: `AI 工具库 (${catalogStats.aiTools}+)` })}</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-white" />
          </div>
          <p className="text-[11px] text-slate-200 leading-snug">
            {tx({
              vi: 'Tìm ChatGPT, NotebookLM, Tạo ảnh/Video AI, Làm Slide & Vibe Coding tại Sàn AI riêng biệt.',
              en: 'Explore ChatGPT, NotebookLM, AI Image/Video, Slide Decks & Vibe Coding in our dedicated AI Hub.',
              zh: '在专属 AI 工具库探索 ChatGPT、NotebookLM、AI 生图/视频、PPT 制作与 Vibe Coding 工具。',
            })}
          </p>
        </Link>
      </div>
    </div>
  );

  const sortLabels: Record<SortKey, { vi: string; en: string; zh: string }> = {
    featured: { vi: 'Khuyên dùng trước', en: 'Student picks first', zh: '精选推荐优先' },
    relevance: { vi: 'Độ liên quan nhất', en: 'Most relevant', zh: '相关度优先' },
    free_first: { vi: 'Miễn phí lên trước', en: 'Free first', zh: '免费优先' },
    newest: { vi: 'Mới thêm gần đây', en: 'Recently added', zh: '最新收录' },
    name: { vi: 'Tên A–Z', en: 'Name A–Z', zh: '名称 A–Z' },
    name_desc: { vi: 'Tên Z–A', en: 'Name Z–A', zh: '名称 Z–A' },
  };

  const presetAccentCls = (accent: string | undefined, active: boolean) => {
    if (active) {
      if (accent === 'emerald') return 'bg-emerald-600 text-white border-emerald-600 shadow-xs';
      if (accent === 'rose') return 'bg-rose-600 text-white border-rose-600 shadow-xs';
      if (accent === 'amber') return 'bg-amber-600 text-white border-amber-600 shadow-xs';
      if (accent === 'indigo') return 'bg-indigo-600 text-white border-indigo-600 shadow-xs';
      return 'bg-brand-600 text-white border-brand-600 shadow-xs';
    }
    if (accent === 'emerald') return 'bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50';
    if (accent === 'rose') return 'bg-white text-rose-700 border-rose-200 hover:bg-rose-50';
    if (accent === 'amber') return 'bg-white text-amber-800 border-amber-200 hover:bg-amber-50';
    if (accent === 'indigo') return 'bg-white text-indigo-700 border-indigo-200 hover:bg-indigo-50';
    return 'bg-white text-ink-800 border-slate-200 hover:border-brand-400 hover:text-brand-600';
  };

  return (
    <div className="bg-surface-100 min-h-screen pb-16 text-ink-900">
      <div className="bg-white border-b border-slate-200/90 py-5 sm:py-7 shadow-xs">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2 text-xs text-ink-500 mb-3">
            <Link to="/" className="text-brand-600 hover:underline">{tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}</Link>
            <span>›</span>
            <span className="text-ink-900 font-bold">
              {tx({ vi: 'Sàn Công Cụ Marketing & Martech', en: 'Marketing & Martech Tools Hub', zh: '营销与 Martech 工具库' })}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-brand-100 text-ink-900 text-[10px] font-black uppercase tracking-wider mb-1.5">
                <Wrench className="w-3.5 h-3.5 text-brand-600" />
                <span>MARKETING TOOLS DIRECTORY FOR STUDENTS</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900 tracking-tight">
                {tx({
                  vi: 'Sàn Công Cụ Digital Marketing & Martech Tuyển Chọn',
                  en: 'Curated Digital Marketing & Martech Tools Hub',
                  zh: '精选数字营销与 Martech 工具库',
                })}
              </h1>
              <p className="text-xs sm:text-sm text-ink-600 mt-1 max-w-2xl leading-relaxed line-clamp-2 sm:line-clamp-none">
                {tx({
                  vi: `Tổng hợp, phân loại và thẩm định ${martechToolList.length.toLocaleString('vi-VN')}+ nền tảng SEO, Đo lường GA4, Thiết kế, TMĐT, Quảng cáo, PR & CRM — nói rõ chi phí, giới hạn bản miễn phí và mẹo áp dụng vào đồ án.`,
                  en: `Structured directory of ${martechToolList.length.toLocaleString('en-US')}+ SEO, GA4 Analytics, Design, E-commerce, Ads, PR & CRM platforms — documenting pricing, free-tier caps, and student project tips.`,
                  zh: `系统整理 ${martechToolList.length.toLocaleString('en-US')}+ 款 SEO、GA4 分析、设计、电商、广告、PR 与 CRM 平台，标明定价、免费额度与课程项目实用技巧。`,
                })}
              </p>
            </div>

            <div className="hidden md:flex items-center gap-3 bg-brand-50/80 p-3.5 rounded-xl border border-brand-200 self-start md:self-auto">
              <div className="text-center px-2">
                <div className="text-lg font-black text-brand-600 tabular-nums">{martechToolList.length.toLocaleString('en-US')}</div>
                <div className="text-[10px] uppercase text-ink-600 font-bold">
                  {tx({ vi: 'Công cụ chuẩn', en: 'Verified Tools', zh: '已验证工具' })}
                </div>
              </div>
              <div className="w-px h-8 bg-brand-200" />
              <div className="text-center px-2">
                <div className="text-lg font-black text-emerald-600 tabular-nums">
                  {indexedTools.filter((f) => f.tool.pricing === 'Miễn phí 100%' || f.tool.pricing === 'Mã nguồn mở').length}+
                </div>
                <div className="text-[10px] uppercase text-ink-600 font-bold">
                  {tx({ vi: '0đ & Mở', en: 'Free & OSS', zh: '免费与开源' })}
                </div>
              </div>
              <div className="w-px h-8 bg-brand-200" />
              <div className="text-center px-2">
                <div className="text-lg font-black text-indigo-600">VI·EN·ZH</div>
                <div className="text-[10px] uppercase text-ink-600 font-bold">
                  {tx({ vi: 'Đa ngôn ngữ', en: 'Trilingual', zh: '三语支持' })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-10 pt-6">
        <div className="flex flex-col lg:flex-row items-start gap-5">
          <aside className="hidden lg:block w-72 shrink-0 bg-white border border-slate-200/90 p-4 rounded-xl shadow-soft lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
            {FilterSidebar}
          </aside>

          {mobileFilterOpen && (
            <div className="fixed inset-0 z-50 bg-black/60 flex justify-end" onClick={() => setMobileFilterOpen(false)}>
              <div
                className="w-full max-w-xs bg-white h-full flex flex-col shadow-2xl"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
              >
                <div className="flex items-center justify-between p-4 border-b border-slate-200">
                  <span className="font-bold text-sm text-brand-600">{tx({ vi: 'BỘ LỌC CÔNG CỤ', en: 'TOOL FILTERS', zh: '工具筛选' })}</span>
                  <button onClick={() => setMobileFilterOpen(false)} className="p-1" aria-label={tx({ vi: 'Đóng', en: 'Close', zh: '关闭' })}>
                    <X className="w-5 h-5 text-slate-500" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 [&_.filter-head]:hidden">{FilterSidebar}</div>
                <div className="p-4 border-t border-slate-200 flex gap-2">
                  {hasActiveFilters && (
                    <button
                      onClick={handleClearFilters}
                      className="px-3 py-2.5 border border-slate-300 text-ink-700 font-bold text-xs uppercase rounded-lg"
                      aria-label={tx({ vi: 'Xóa bộ lọc', en: 'Reset filters', zh: '重置筛选' })}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => setMobileFilterOpen(false)}
                    className="flex-1 py-2.5 bg-brand-600 text-white font-bold text-xs uppercase rounded-lg"
                  >
                    {tx({ vi: `Xem ${filteredTools.length} công cụ`, en: `Show ${filteredTools.length} tools`, zh: `查看 ${filteredTools.length} 款工具` })}
                  </button>
                </div>
              </div>
            </div>
          )}

          <section className="flex-1 min-w-0 w-full space-y-3">
            {/* Search & Toolbar */}
            <div className="bg-white border border-slate-200/90 rounded-xl p-3 shadow-2xs flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden shrink-0 inline-flex items-center gap-1.5 px-3 py-2 bg-brand-600 text-white font-bold text-xs rounded-lg"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>
                    {tx({ vi: 'Bộ lọc', en: 'Filters', zh: '筛选' })}
                    {hasActiveFilters ? ` (${activeChips.length})` : ''}
                  </span>
                </button>

                {/* Search box with instant autocomplete */}
                <div ref={searchBoxRef} className="relative flex-1 max-w-xl">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchInput}
                    onFocus={() => setSearchFocused(true)}
                    onChange={(e) => setSearchInput(e.target.value)}
                    aria-label={tx({ vi: 'Tìm công cụ', en: 'Search tools', zh: '搜索工具' })}
                    placeholder={tx({
                      vi: 'Tìm 1.000+ công cụ (GA4, Canva, Shopify, CRM, SPSS...) — nhấn /',
                      en: 'Search 1,000+ tools (GA4, Canva, Shopify, CRM, SPSS...) — press /',
                      zh: '搜索 1,000+ 款工具（GA4、Canva、Shopify、CRM、SPSS…）— 按 /',
                    })}
                    className="w-full pl-9 pr-12 py-2 text-xs border border-slate-200 rounded-lg text-ink-900 focus:outline-none focus:border-brand-600 bg-slate-50/50 focus:bg-white transition-colors"
                  />
                  {searchInput ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchInput('');
                        updateParams((p) => p.delete('q'));
                      }}
                      aria-label={tx({ vi: 'Xóa từ khóa', en: 'Clear search', zh: '清除搜索' })}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold text-slate-400 bg-slate-100 border border-slate-200 rounded absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                      /
                    </kbd>
                  )}

                  {/* Instant Autocomplete Dropdown */}
                  {searchFocused && searchInput.trim().length > 0 && (autocompleteSuggestions.tools.length > 0 || autocompleteSuggestions.caps.length > 0) && (
                    <div className="absolute left-0 right-0 top-full mt-1.5 z-40 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden divide-y divide-slate-100">
                      {autocompleteSuggestions.caps.length > 0 && (
                        <div className="p-2 bg-slate-50/70">
                          <div className="px-2 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-ink-400 flex items-center gap-1">
                            <Layers className="w-3 h-3" />
                            <span>{tx({ vi: 'Lọc theo nhóm tác vụ', en: 'Filter by capability', zh: '按场景筛选' })}</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5 px-1">
                            {autocompleteSuggestions.caps.map((cap) => (
                              <button
                                key={cap.id}
                                type="button"
                                onClick={() => {
                                  toggleListValue('cap', cap.id);
                                  setSearchInput('');
                                  updateParams((p) => p.delete('q'));
                                  setSearchFocused(false);
                                }}
                                className="px-2.5 py-1 rounded-full bg-white border border-brand-200 text-brand-700 hover:bg-brand-50 text-[11px] font-semibold"
                              >
                                + {tx(cap.label)}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {autocompleteSuggestions.tools.length > 0 && (
                        <div className="p-1.5">
                          <div className="px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ink-400">
                            {tx({ vi: 'Mở nhanh trang công cụ', en: 'Jump directly to tool', zh: '直达工具详情' })}
                          </div>
                          {autocompleteSuggestions.tools.map((raw) => {
                            const loc = isEn ? localizeToolListItem(raw, lang) : raw;
                            return (
                              <Link
                                key={raw.id}
                                to={`/cong-cu/${raw.slug}`}
                                onClick={() => setSearchFocused(false)}
                                className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-brand-50/70 transition-colors"
                              >
                                <ToolLogo name={loc.name} slug={loc.slug} url={loc.officialUrl} size="sm" />
                                <div className="min-w-0 flex-1">
                                  <div className="text-xs font-bold text-ink-900 truncate">{loc.name}</div>
                                  <div className="text-[10px] text-ink-500 truncate">{loc.tagline}</div>
                                </div>
                                <span className={`shrink-0 px-1.5 py-0.5 text-[9px] font-bold rounded border ${pricingBadgeColors[raw.pricing]}`}>
                                  {localizePricingLabel(raw.pricing, lang)}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Right controls: count, sort, per-page, view mode, A-Z */}
              <div className="flex flex-wrap items-center justify-between xl:justify-end gap-2 text-xs text-ink-500 font-medium">
                <span aria-live="polite" className="mr-1">
                  <span className="font-extrabold text-brand-600 tabular-nums">{filteredTools.length.toLocaleString('en-US')}</span>
                  <span className="text-ink-400"> / {martechToolList.length.toLocaleString('en-US')}</span>
                </span>

                <button
                  type="button"
                  onClick={() => setShowAlphaBar((v) => !v)}
                  aria-pressed={showAlphaBar || Boolean(filters.letter)}
                  className={`px-2 py-1.5 rounded-lg border text-[11px] font-bold transition-colors ${
                    showAlphaBar || filters.letter
                      ? 'bg-brand-50 border-brand-300 text-brand-700'
                      : 'bg-white border-slate-200 text-ink-700 hover:border-brand-400'
                  }`}
                  title={tx({ vi: 'Lọc nhanh theo chữ cái A–Z', en: 'Jump by A–Z initial letter', zh: '按首字母 A–Z 快速定位' })}
                >
                  A–Z{filters.letter ? `: ${filters.letter}` : ''}
                </button>

                <select
                  value={sortBy}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  aria-label={tx({ vi: 'Sắp xếp', en: 'Sort tools', zh: '排序方式' })}
                  className="border border-slate-200 rounded-lg px-2 py-1.5 text-xs font-semibold text-ink-800 bg-white focus:outline-none focus:border-brand-600"
                >
                  {SORT_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {tx(sortLabels[s])}
                    </option>
                  ))}
                </select>

                <select
                  value={itemsPerPage}
                  onChange={(e) => setPerPage(Number(e.target.value))}
                  aria-label={tx({ vi: 'Số công cụ mỗi trang', en: 'Items per page', zh: '每页数量' })}
                  className="border border-slate-200 rounded-lg px-2 py-1.5 text-xs font-semibold text-ink-800 bg-white focus:outline-none focus:border-brand-600"
                >
                  {PER_PAGE_OPTIONS.map((n) => (
                    <option key={n} value={n}>
                      {n} / {tx({ vi: 'trang', en: 'page', zh: '页' })}
                    </option>
                  ))}
                </select>

                <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                  <button
                    type="button"
                    onClick={() => setView('grid')}
                    aria-label={tx({ vi: 'Dạng lưới', en: 'Grid view', zh: '网格视图' })}
                    aria-pressed={viewMode === 'grid'}
                    className={`p-1.5 rounded-md transition-colors ${
                      viewMode === 'grid' ? 'bg-white text-brand-600 shadow-2xs' : 'text-ink-500 hover:text-ink-800'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setView('list')}
                    aria-label={tx({ vi: 'Dạng danh sách', en: 'List view', zh: '列表视图' })}
                    aria-pressed={viewMode === 'list'}
                    className={`p-1.5 rounded-md transition-colors ${
                      viewMode === 'list' ? 'bg-white text-brand-600 shadow-2xs' : 'text-ink-500 hover:text-ink-800'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Smart 1-click presets */}
            <div className="bg-slate-200/70 p-2.5 rounded-xl flex flex-nowrap sm:flex-wrap items-center gap-1.5 text-xs overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-ink-600 font-bold mr-1">
                <Zap className="w-3.5 h-3.5 text-brand-600" />
                {tx({ vi: 'Gợi ý nhanh:', en: 'Smart presets:', zh: '快捷组合：' })}
              </span>
              {SMART_TOOL_PRESETS.map((preset) => {
                const active = Object.entries(preset.params).every(([k, v]) => (searchParams.get(k) || '') === v);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => applyPreset(preset.params)}
                    className={`px-2.5 py-1.5 shrink-0 rounded-lg border text-[11px] font-bold transition-all ${presetAccentCls(
                      preset.accent,
                      active,
                    )}`}
                  >
                    {tx(preset.label)}
                  </button>
                );
              })}
            </div>

            {/* Collapsible A–Z Alphabet Jump Bar */}
            {(showAlphaBar || filters.letter) && (
              <div className="bg-white border border-slate-200/90 rounded-xl p-2.5 flex flex-wrap items-center gap-1 text-[11px]">
                <button
                  type="button"
                  onClick={() => setLetter('')}
                  className={`px-2 py-1 rounded font-bold transition-colors ${
                    !filters.letter ? 'bg-brand-600 text-white' : 'text-ink-600 hover:bg-slate-100'
                  }`}
                >
                  {tx({ vi: 'Tất cả', en: 'All', zh: '全部' })}
                </button>
                {ALPHABET_LETTERS.map((l) => {
                  const cnt = counts.letter[l] || 0;
                  const on = filters.letter === l;
                  return (
                    <button
                      key={l}
                      type="button"
                      disabled={!on && cnt === 0}
                      onClick={() => setLetter(l)}
                      title={`${l} (${cnt})`}
                      className={`min-w-[1.7rem] px-1.5 py-1 rounded font-bold tabular-nums transition-colors ${
                        on
                          ? 'bg-brand-600 text-white shadow-2xs'
                          : cnt === 0
                            ? 'text-slate-300 cursor-not-allowed'
                            : 'text-ink-700 hover:bg-brand-50 hover:text-brand-600'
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
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-ink-500 font-medium mr-1">{tx({ vi: 'Đang lọc:', en: 'Active:', zh: '当前筛选：' })}</span>
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 font-semibold hover:bg-brand-100"
                    aria-label={tx({ vi: `Bỏ lọc ${chip.label}`, en: `Remove filter ${chip.label}`, zh: `移除筛选 ${chip.label}` })}
                  >
                    <span className="max-w-[14rem] truncate">{chip.label}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
                <button type="button" onClick={handleClearFilters} className="ml-1 font-bold text-rose-600 hover:underline">
                  {tx({ vi: 'Xóa tất cả', en: 'Reset all', zh: '重置全部' })}
                </button>
                <button
                  type="button"
                  onClick={copyLink}
                  className="ml-auto inline-flex items-center gap-1 font-semibold text-ink-600 hover:text-brand-600"
                  title={tx({
                    vi: 'Sao chép đường dẫn danh sách đang lọc để gửi cho lớp',
                    en: 'Copy a link to this filtered list',
                    zh: '复制当前筛选结果链接',
                  })}
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Link2 className="w-3.5 h-3.5" />}
                  <span>
                    {copied
                      ? tx({ vi: 'Đã sao chép', en: 'Link copied', zh: '已复制链接' })
                      : tx({ vi: 'Sao chép link bộ lọc', en: 'Copy filter link', zh: '复制筛选链接' })}
                  </span>
                </button>
              </div>
            )}

            {/* Results: Grid View or Compact List View */}
            {paginatedTools.length > 0 ? (
              <>
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3">
                    {paginatedTools.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white border border-slate-200/90 rounded-xl shadow-soft divide-y divide-slate-100 overflow-hidden">
                    {paginatedTools.map((rawTool) => {
                      const tool = isEn ? localizeToolListItem(rawTool, lang) : rawTool;
                      const isVn = rawTool.categorySlug === 'vietnam-martech';
                      return (
                        <div
                          key={rawTool.id}
                          className="group p-3 sm:px-4 sm:py-3 hover:bg-brand-50/40 transition-colors flex flex-col sm:flex-row sm:items-center gap-3"
                        >
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <ToolLogo name={tool.name} slug={tool.slug} url={tool.officialUrl} />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <Link
                                  to={`/cong-cu/${rawTool.slug}`}
                                  className="text-sm font-extrabold text-ink-900 group-hover:text-brand-600 transition-colors"
                                >
                                  {tool.name}
                                </Link>
                                <span className="text-[10px] font-semibold text-brand-600 bg-brand-50 px-1.5 py-0.5 rounded">
                                  {tool.category}
                                </span>
                                {isVn && (
                                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[9px] font-bold uppercase">
                                    <Flag className="w-2.5 h-2.5" />
                                    VN
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-ink-600 line-clamp-1 mt-0.5">{tool.tagline}</p>
                              <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                                <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded border ${pricingBadgeColors[rawTool.pricing]}`}>
                                  {localizePricingLabel(rawTool.pricing, lang)}
                                </span>
                                <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded bg-slate-100 text-ink-600">
                                  {localizeLevelLabel(rawTool.level, lang)}
                                </span>
                                {rawTool.tags.slice(0, 3).map((tag) => (
                                  <span key={tag} className="hidden md:inline-block px-1.5 py-0.5 text-[10px] text-ink-500 bg-slate-50 border border-slate-200/80 rounded">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 sm:self-center">
                            <a
                              href={rawTool.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] font-bold text-ink-700 hover:border-brand-500 hover:text-brand-600"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span>{tx({ vi: 'Trang chủ', en: 'Website', zh: '官网' })}</span>
                            </a>
                            <Link
                              to={`/cong-cu/${rawTool.slug}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-brand-600 text-white text-[11px] font-bold hover:bg-brand-700"
                            >
                              <span>{tx({ vi: 'Chi tiết', en: 'Details', zh: '详情' })}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {totalPages > 1 && (
                  <nav className="py-6 flex items-center justify-center gap-2 flex-wrap" aria-label={tx({ vi: 'Phân trang', en: 'Pagination', zh: '分页' })}>
                    <button
                      disabled={currentPage <= 1}
                      onClick={() => setPage(currentPage - 1)}
                      aria-label={tx({ vi: 'Trang trước', en: 'Previous page', zh: '上一页' })}
                      className="p-2 border border-slate-300 bg-white text-ink-600 rounded hover:bg-slate-50 disabled:opacity-40"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {pageNumbers.map((pNum, i) =>
                      pNum === '…' ? (
                        <span key={`gap-${i}`} className="px-1 text-ink-400">…</span>
                      ) : (
                        <button
                          key={pNum}
                          onClick={() => setPage(pNum)}
                          aria-current={currentPage === pNum ? 'page' : undefined}
                          className={`w-9 h-9 text-xs font-bold rounded transition-all ${
                            currentPage === pNum
                              ? 'bg-brand-600 text-white shadow-xs'
                              : 'bg-white border border-slate-300 text-ink-700 hover:bg-slate-50'
                          }`}
                        >
                          {pNum}
                        </button>
                      ),
                    )}

                    <button
                      disabled={currentPage >= totalPages}
                      onClick={() => setPage(currentPage + 1)}
                      aria-label={tx({ vi: 'Trang sau', en: 'Next page', zh: '下一页' })}
                      className="p-2 border border-slate-300 bg-white text-ink-600 rounded hover:bg-slate-50 disabled:opacity-40"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </nav>
                )}
              </>
            ) : (
              <div className="bg-white p-12 text-center rounded-xl border border-slate-200 shadow-soft">
                <Wrench className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-sm font-bold text-ink-900">
                  {tx({ vi: 'Không tìm thấy công cụ phù hợp', en: 'No matching tools found', zh: '未找到匹配的工具' })}
                </h3>
                <p className="text-xs text-ink-500 mt-1">
                  {tx({
                    vi: 'Thử bỏ bớt một bộ lọc ở trên, chuyển chế độ khớp sang OR, hoặc tìm với từ khóa ngắn hơn.',
                    en: 'Try removing a filter above, switching match mode to OR, or searching with a shorter keyword.',
                    zh: '请尝试移除部分筛选条件、切换为“匹配任一 (OR)”，或使用更简短的关键词。',
                  })}
                </p>
                <button
                  onClick={handleClearFilters}
                  className="mt-4 px-5 py-2 bg-brand-600 text-white text-xs font-bold rounded-lg uppercase"
                >
                  {tx({ vi: 'Xóa bộ lọc', en: 'Reset filters', zh: '重置筛选' })}
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
