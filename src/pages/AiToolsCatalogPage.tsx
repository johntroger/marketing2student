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
  Bot,
  Wrench,
  Flag,
  GraduationCap,
  CalendarClock,
  Link2,
  LayoutGrid,
  List,
  ExternalLink,
  ArrowUpRight,
  Layers,
  Zap,
  Code2,
} from 'lucide-react';
import { ToolCard, ToolLogo } from '../components/ToolCard';
import { aiToolCategories } from '../data/aiToolCategories';
import { aiToolList, useAiToolList } from '../services/aiToolList';
import catalogStats from '../data/catalogStats.json';
import {
  AI_AUDIENCE_OPTIONS,
  AI_DEPLOY_OPTIONS,
  AI_LEVEL_OPTIONS,
  AI_MODALITY_OPTIONS,
  AI_PLATFORM_OPTIONS,
  AI_PRICING_OPTIONS,
  AI_SORT_OPTIONS,
  ALPHABET_LETTERS,
  NEED_OPTIONS,
  SMART_AI_PRESETS,
  VN_OPTIONS,
  AiFilters,
  AiFlagKey,
  AiListKey,
  AiMatchMode,
  AiSortKey,
  AiViewMode,
  buildAiToolIndex,
  buildPaginationRange,
  freeRank,
  matchesAiFilters,
  scoreAiToolQuery,
  splitParam,
} from '../data/ai-tools/aiToolFacets';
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
const FLAG_KEYS: AiFlagKey[] = ['picks', 'edu', 'daily', 'oss'];

type SectionKey =
  | 'students'
  | 'mod'
  | 'need'
  | 'cat'
  | 'pricing'
  | 'deploy'
  | 'aud'
  | 'lang'
  | 'level'
  | 'platform';

const platformOptions = AI_PLATFORM_OPTIONS.filter((p) => aiToolList.some((t) => t.facets.platforms.includes(p.key)));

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

export const AiToolsCatalogPage: React.FC = () => {
  const { lang, isEn, isZh, tx } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [showAllCats, setShowAllCats] = useState(false);
  const [showAllNeeds, setShowAllNeeds] = useState(false);
  const [catSearch, setCatSearch] = useState('');
  const [needSearch, setNeedSearch] = useState('');
  const [showAlphaBar, setShowAlphaBar] = useState(false);
  const [copied, setCopied] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    students: true,
    mod: true,
    need: true,
    cat: true,
    pricing: true,
    deploy: true,
    aud: false,
    lang: false,
    level: false,
    platform: false,
  });

  const toggleSection = (key: SectionKey) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  // URL là nguồn sự thật duy nhất (tương thích ngược 100% link cũ ?cat=&need=&pricing=&picks=&edu=&daily=&lang=&level=&platform=).
  const filters: AiFilters = useMemo(
    () => ({
      q: searchParams.get('q') || '',
      cat: splitParam(searchParams.get('cat')),
      need: splitParam(searchParams.get('need')),
      needMode: (searchParams.get('needMode') === 'all' ? 'all' : 'any') as AiMatchMode,
      mod: splitParam(searchParams.get('mod')),
      deploy: splitParam(searchParams.get('deploy')),
      aud: splitParam(searchParams.get('aud')),
      pricing: splitParam(searchParams.get('pricing')),
      level: splitParam(searchParams.get('level')),
      platform: splitParam(searchParams.get('platform')),
      lang: splitParam(searchParams.get('lang')),
      picks: searchParams.get('picks') === '1',
      edu: searchParams.get('edu') === '1',
      daily: searchParams.get('daily') === '1',
      oss: searchParams.get('oss') === '1',
      letter: (searchParams.get('letter') || '').toUpperCase(),
    }),
    [searchParams],
  );

  const sortParam = searchParams.get('sort') as AiSortKey | null;
  const sortBy: AiSortKey =
    sortParam && AI_SORT_OPTIONS.includes(sortParam)
      ? sortParam
      : filters.q.trim()
        ? 'relevance'
        : 'featured';

  const viewMode: AiViewMode = searchParams.get('view') === 'list' ? 'list' : 'grid';
  const perPageRaw = parseInt(searchParams.get('perPage') || '24', 10);
  const itemsPerPage = PER_PAGE_OPTIONS.includes(perPageRaw as (typeof PER_PAGE_OPTIONS)[number])
    ? perPageRaw
    : 24;
  const pageParam = parseInt(searchParams.get('page') || '1', 10);

  const [searchInput, setSearchInput] = useState(filters.q);
  useEffect(() => {
    setSearchInput(filters.q);
  }, [filters.q]);

  const tools = useAiToolList(Boolean(searchInput.trim()));
  const aiFacets = useMemo(() => buildAiToolIndex(tools), [tools]);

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

  const toggleListValue = (key: AiListKey, value: string) =>
    updateParams((p) => {
      const cur = splitParam(p.get(key));
      const next = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value];
      if (next.length) p.set(key, next.join(','));
      else p.delete(key);
    });

  const toggleFlag = (key: AiFlagKey) =>
    updateParams((p) => {
      if (p.get(key) === '1') p.delete(key);
      else p.set(key, '1');
    });

  const setNeedMode = (mode: AiMatchMode) =>
    updateParams((p) => {
      if (mode === 'any') p.delete('needMode');
      else p.set('needMode', mode);
    });

  const setLetter = (l: string) =>
    updateParams((p) => {
      if (!l || p.get('letter')?.toUpperCase() === l) p.delete('letter');
      else p.set('letter', l);
    });

  const setSort = (s: AiSortKey) =>
    updateParams((p) => {
      if (s === 'featured') p.delete('sort');
      else p.set('sort', s);
    });

  const setView = (v: AiViewMode) =>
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

  const applyPreset = (params: Record<string, string>) => {
    const isSame = Object.entries(params).every(([k, v]) => (searchParams.get(k) || '') === v);
    setSearchInput('');
    if (isSame) {
      updateParams((p) => {
        Object.keys(params).forEach((k) => p.delete(k));
      });
    } else {
      const next: Record<string, string> = { ...params };
      if (viewMode === 'list') next.view = 'list';
      if (itemsPerPage !== 24) next.perPage = String(itemsPerPage);
      setSearchParams(next, { replace: true });
    }
  };

  const handleClearFilters = () => {
    setSearchInput('');
    const preserved: Record<string, string> = {};
    if (sortBy !== 'featured' && sortBy !== 'relevance') preserved.sort = sortBy;
    if (viewMode === 'list') preserved.view = 'list';
    if (itemsPerPage !== 24) preserved.perPage = String(itemsPerPage);
    setSearchParams(preserved, { replace: true });
  };

  const localizedAiCats = useMemo(
    () => (lang !== 'vi' ? aiToolCategories.map((ac) => localizeToolCategory(ac, lang)) : aiToolCategories),
    [lang],
  );

  const aiHubJsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: tx({
          vi: 'Sàn AI Tools Cho Sinh Viên, NCKH & Sáng Tạo — Marketing2Student',
          en: 'AI Tools Hub for Students, Academic Research & Creators — Marketing2Student',
          zh: 'AI 工具库：学习、科研、创意与 Vibe Coding — Marketing2Student',
        }),
        description: tx({
          vi: `Danh mục ${aiToolList.length.toLocaleString('vi-VN')}+ công cụ AI đã thẩm định EEAT cho sinh viên, nhà nghiên cứu và Marketer, chia thành ${aiToolCategories.length} chuyên mục.`,
          en: `Directory of ${aiToolList.length.toLocaleString('en-US')}+ EEAT-verified AI tools for students, researchers and marketers, grouped into ${aiToolCategories.length} categories.`,
          zh: `收录 ${aiToolList.length.toLocaleString('en-US')}+ 款经 EEAT 审核的 AI 工具，分为 ${aiToolCategories.length} 个分类，适合学生、研究者与营销人员。`,
        }),
        url: 'https://marketing2student.com/ai-tools',
        inLanguage: isZh ? 'zh-CN' : isEn ? 'en' : 'vi',
      },
    ],
    [isEn, isZh, tx],
  );

  useSEO({
    title: tx({
      vi: 'Sàn AI Tools Cho Sinh Viên, NCKH & Sáng Tạo — Marketing2Student',
      en: 'AI Tools Hub for Students, Academic Research & Creators — Marketing2Student',
      zh: 'AI 工具库：学习、科研、创意与 Vibe Coding — Marketing2Student',
    }),
    description: tx({
      vi: `Khám phá ${aiToolList.length.toLocaleString('vi-VN')}+ công cụ Trí tuệ Nhân tạo (LLM, AI NCKH, Tạo ảnh/Video/Nhạc, Làm Slide, Vibe Coding, Marketing & AI Agents) kèm bộ lọc đa chiều và ưu đãi .edu.vn.`,
      en: `Explore ${aiToolList.length.toLocaleString('en-US')}+ EEAT-verified AI tools (LLMs, Academic Research, Image/Video/Audio, Slides, Vibe Coding, Marketing & AI Agents) with multi-facet filters and .edu.vn student perks.`,
      zh: `探索 ${aiToolList.length.toLocaleString('en-US')}+ 款经 EEAT 审核的 AI 工具（大语言模型、学术科研、生图/视频/音乐、PPT、Vibe Coding、营销与 AI Agent），支持多维筛选并附 .edu.vn 学生权益。`,
    }),
    canonicalUrl: 'https://marketing2student.com/ai-tools',
    keywords: [
      'ai tools hub',
      '1000 ai tools',
      'free AI tools for students',
      'academic research AI',
      'ChatGPT',
      'Claude',
      'NotebookLM',
      'Vibe Coding',
      'marketing2student',
    ],
    jsonLdSchemas: aiHubJsonLd,
  });

  // Chấm điểm tìm kiếm theo từ khóa (hỗ trợ tiếng Việt không dấu, EN, ZH).
  const queryScores = useMemo(() => {
    const scores = new Map<number, number>();
    const q = filters.q.trim();
    if (!q) return scores;
    for (const f of aiFacets) {
      const s = scoreAiToolQuery(f, q);
      if (s > 0) scores.set(f.tool.id, s);
    }
    return scores;
  }, [aiFacets, filters.q]);

  const hasQuery = filters.q.trim().length > 0;

  // Gợi ý tức thì khi đang gõ tìm kiếm (autocomplete).
  const autocompleteSuggestions = useMemo(() => {
    const q = searchInput.trim();
    if (q.length < 1) return { tools: [] as ToolListItem[], needs: [] as typeof NEED_OPTIONS };
    const normQ = normalizeVietnamese(q);
    const matchedNeeds = NEED_OPTIONS.filter(
      (n) =>
        normalizeVietnamese(n.vi).includes(normQ) ||
        normalizeVietnamese(n.en).includes(normQ) ||
        n.zh.toLowerCase().includes(q.toLowerCase()) ||
        n.keywords.some((kw) => normalizeVietnamese(kw).includes(normQ)),
    ).slice(0, 4);

    const scored: { tool: ToolListItem; score: number }[] = [];
    for (const f of aiFacets) {
      const s = scoreAiToolQuery(f, q);
      if (s > 0) scored.push({ tool: f.tool, score: s + (f.tool.featured ? 8 : 0) });
    }
    scored.sort((a, b) => b.score - a.score || a.tool.id - b.tool.id);
    return {
      tools: scored.slice(0, 6).map((x) => x.tool),
      needs: matchedNeeds,
    };
  }, [aiFacets, searchInput]);

  const filteredTools = useMemo(() => {
    const list = aiFacets
      .filter((f) => matchesAiFilters(f, filters, !hasQuery || queryScores.has(f.tool.id)))
      .map((f) => f.tool);

    return list.sort((a, b) => {
      if (sortBy === 'relevance' && hasQuery) {
        const sa = queryScores.get(a.id) || 0;
        const sb = queryScores.get(b.id) || 0;
        if (sb !== sa) return sb - sa;
        if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
        return a.id - b.id;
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
  }, [aiFacets, filters, hasQuery, queryScores, sortBy]);

  // Faceted counts cho từng nhóm bộ lọc.
  const counts = useMemo(() => {
    const c = {
      cat: {} as Record<string, number>,
      need: {} as Record<string, number>,
      mod: {} as Record<string, number>,
      deploy: {} as Record<string, number>,
      aud: {} as Record<string, number>,
      pricing: {} as Record<string, number>,
      level: {} as Record<string, number>,
      platform: {} as Record<string, number>,
      lang: {} as Record<string, number>,
      letter: {} as Record<string, number>,
      picks: 0,
      edu: 0,
      daily: 0,
      oss: 0,
    };
    const bump = (r: Record<string, number>, k: string) => (r[k] = (r[k] || 0) + 1);
    for (const f of aiFacets) {
      const ok = !hasQuery || queryScores.has(f.tool.id);
      if (!ok) continue;
      const t = f.tool;
      if (matchesAiFilters(f, filters, ok, 'cat')) bump(c.cat, t.categorySlug);
      if (matchesAiFilters(f, filters, ok, 'need')) f.needs.forEach((n) => bump(c.need, n));
      if (matchesAiFilters(f, filters, ok, 'mod')) f.modalities.forEach((m) => bump(c.mod, m));
      if (matchesAiFilters(f, filters, ok, 'deploy')) f.deployments.forEach((d) => bump(c.deploy, d));
      if (matchesAiFilters(f, filters, ok, 'aud')) f.audiences.forEach((a) => bump(c.aud, a));
      if (matchesAiFilters(f, filters, ok, 'pricing')) bump(c.pricing, t.pricing);
      if (matchesAiFilters(f, filters, ok, 'level')) bump(c.level, t.level);
      if (matchesAiFilters(f, filters, ok, 'platform')) f.platforms.forEach((p) => bump(c.platform, p));
      if (matchesAiFilters(f, filters, ok, 'lang')) bump(c.lang, f.vn);
      if (matchesAiFilters(f, filters, ok, 'letter')) bump(c.letter, f.letter);
      if (t.featured && matchesAiFilters(f, filters, ok, 'picks')) c.picks++;
      if (f.edu && matchesAiFilters(f, filters, ok, 'edu')) c.edu++;
      if (f.daily && matchesAiFilters(f, filters, ok, 'daily')) c.daily++;
      if (f.oss && matchesAiFilters(f, filters, ok, 'oss')) c.oss++;
    }
    return c;
  }, [aiFacets, filters, hasQuery, queryScores]);

  const totalPages = Math.ceil(filteredTools.length / itemsPerPage) || 1;
  const currentPage = Math.min(Math.max(1, Number.isFinite(pageParam) ? pageParam : 1), totalPages);
  const paginatedTools = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredTools.slice(start, start + itemsPerPage);
  }, [filteredTools, currentPage, itemsPerPage]);

  const pageNumbers = useMemo(() => buildPaginationRange(currentPage, totalPages), [currentPage, totalPages]);

  const flagMeta: Record<
    AiFlagKey,
    { vi: string; en: string; zh: string; icon: React.ReactNode; hint: { vi: string; en: string; zh: string } }
  > = {
    picks: {
      vi: 'Khuyên dùng',
      en: 'Student picks',
      zh: '精选推荐',
      icon: <Sparkles className="w-3.5 h-3.5" />,
      hint: {
        vi: 'Được tuyển chọn nổi bật cho sinh viên & Marketer',
        en: 'Highlighted picks for students & marketers',
        zh: '为大学生与营销人员精选的重点 AI 工具',
      },
    },
    edu: {
      vi: 'Ưu đãi sinh viên (.edu)',
      en: 'Student perks (.edu)',
      zh: '学生优惠 (.edu)',
      icon: <GraduationCap className="w-3.5 h-3.5" />,
      hint: {
        vi: 'Có gói Student/Education, giảm giá hoặc Pro miễn phí khi xác minh email trường',
        en: 'Student/Education plan, discount or free Pro with a school email',
        zh: '提供学生版/教育版、折扣或校园邮箱认证免费 Pro',
      },
    },
    daily: {
      vi: 'Credits free mỗi ngày',
      en: 'Daily free credits',
      zh: '每日免费额度',
      icon: <CalendarClock className="w-3.5 h-3.5" />,
      hint: {
        vi: 'Bản miễn phí có hạn mức/credits làm mới mỗi ngày',
        en: 'Free plan with a quota/credits that reset every day',
        zh: '免费方案提供每日重置的额度/Credits',
      },
    },
    oss: {
      vi: 'Open Source / Mở',
      en: 'Open Source / Open Weights',
      zh: '开源 / 开放权重',
      icon: <Code2 className="w-3.5 h-3.5" />,
      hint: {
        vi: 'Mã nguồn mở hoặc mở trọng số (có thể tự host / dùng miễn phí)',
        en: 'Open source or open-weights AI tools (self-hostable / free)',
        zh: '开源或开放权重 AI 工具（可自托管或免费使用）',
      },
    },
  };

  const catName = (slug: string) => localizedAiCats.find((c) => c.slug === slug)?.name || slug;
  const needName = (key: string) => {
    const o = NEED_OPTIONS.find((x) => x.key === key);
    return o ? tx({ vi: o.vi, en: o.en, zh: o.zh }) : key;
  };
  const modName = (key: string) => {
    const o = AI_MODALITY_OPTIONS.find((x) => x.key === key);
    return o ? tx(o.label) : key;
  };
  const deployName = (key: string) => {
    const o = AI_DEPLOY_OPTIONS.find((x) => x.key === key);
    return o ? tx(o.label) : key;
  };
  const audName = (key: string) => {
    const o = AI_AUDIENCE_OPTIONS.find((x) => x.key === key);
    return o ? tx(o.label) : key;
  };
  const platformName = (key: string) => {
    const o = platformOptions.find((x) => x.key === key);
    return o ? tx({ vi: o.vi, en: o.en, zh: o.zh }) : key;
  };
  const vnName = (key: string) => {
    const o = VN_OPTIONS.find((x) => x.key === key);
    return o ? tx({ vi: o.vi, en: o.en, zh: o.zh }) : key;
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
    ...FLAG_KEYS.filter((k) => filters[k]).map((k) => ({
      key: k,
      label: tx({ vi: flagMeta[k].vi, en: flagMeta[k].en, zh: flagMeta[k].zh }),
      onRemove: () => toggleFlag(k),
    })),
    ...filters.mod.map((v) => ({ key: `mod-${v}`, label: modName(v), onRemove: () => toggleListValue('mod', v) })),
    ...filters.need.map((v) => ({ key: `nd-${v}`, label: needName(v), onRemove: () => toggleListValue('need', v) })),
    ...filters.cat.map((v) => ({ key: `cat-${v}`, label: catName(v), onRemove: () => toggleListValue('cat', v) })),
    ...filters.deploy.map((v) => ({ key: `dp-${v}`, label: deployName(v), onRemove: () => toggleListValue('deploy', v) })),
    ...filters.aud.map((v) => ({ key: `au-${v}`, label: audName(v), onRemove: () => toggleListValue('aud', v) })),
    ...filters.pricing.map((v) => ({
      key: `pr-${v}`,
      label: localizePricingLabel(v, lang),
      onRemove: () => toggleListValue('pricing', v),
    })),
    ...filters.lang.map((v) => ({ key: `lg-${v}`, label: vnName(v), onRemove: () => toggleListValue('lang', v) })),
    ...filters.level.map((v) => ({
      key: `lv-${v}`,
      label: localizeLevelLabel(v, lang),
      onRemove: () => toggleListValue('level', v),
    })),
    ...filters.platform.map((v) => ({
      key: `pl-${v}`,
      label: platformName(v),
      onRemove: () => toggleListValue('platform', v),
    })),
  ];
  const hasActiveFilters = activeChips.length > 0;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const clearGroup = (key: AiListKey) => updateParams((p) => p.delete(key));

  // Lọc danh sách chuyên mục & nhu cầu trong sidebar khi gõ mini search
  const filteredCats = useMemo(() => {
    const norm = normalizeVietnamese(catSearch.trim());
    const list = norm
      ? localizedAiCats.filter(
          (c) =>
            normalizeVietnamese(c.name).includes(norm) ||
            c.name.toLowerCase().includes(catSearch.trim().toLowerCase()),
        )
      : localizedAiCats;
    if (norm || showAllCats) return list;
    return list.filter((c, i) => i < 8 || filters.cat.includes(c.slug));
  }, [catSearch, localizedAiCats, showAllCats, filters.cat]);

  const filteredNeeds = useMemo(() => {
    const norm = normalizeVietnamese(needSearch.trim());
    const list = norm
      ? NEED_OPTIONS.filter(
          (n) =>
            normalizeVietnamese(n.vi).includes(norm) ||
            normalizeVietnamese(n.en).includes(norm) ||
            n.zh.toLowerCase().includes(needSearch.trim().toLowerCase()),
        )
      : NEED_OPTIONS;
    if (norm || showAllNeeds) return list;
    return list.filter((n, i) => i < 8 || filters.need.includes(n.key));
  }, [needSearch, showAllNeeds, filters.need]);

  const FilterSidebar = (
    <div className="space-y-3.5 text-ink-800">
      <div className="filter-head flex items-center justify-between pb-2.5 border-b border-slate-200">
        <div className="flex items-center gap-2 font-extrabold text-xs uppercase tracking-wider text-ink-900">
          <Filter className="w-4 h-4 text-brand-600" />
          <span>{tx({ vi: 'BỘ LỌC SÀN AI TOOLS', en: 'AI TOOLS FILTERS', zh: 'AI 工具筛选' })}</span>
        </div>
        {hasActiveFilters && (
          <button type="button" onClick={handleClearFilters} className="text-[10px] font-bold text-rose-600 hover:underline">
            {tx({ vi: 'Xóa tất cả', en: 'Reset all', zh: '重置全部' })}
          </button>
        )}
      </div>

      {/* 1. Student & Highlights */}
      <CollapsibleGroup
        tx={tx}
        topBorder={false}
        vi="Tiêu Điểm & Sinh Viên"
        en="Highlights & Students"
        zh="精选与学生专属"
        open={openSections.students}
        onToggle={() => toggleSection('students')}
        selected={FLAG_KEYS.filter((k) => filters[k]).length}
      >
        {FLAG_KEYS.map((k) => (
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

      {/* 2. AI Modality / Output */}
      <CollapsibleGroup
        tx={tx}
        vi="Đầu Ra / Modality AI"
        en="AI Output / Modality"
        zh="AI 输出模态"
        open={openSections.mod}
        onToggle={() => toggleSection('mod')}
        selected={filters.mod.length}
        onClear={() => clearGroup('mod')}
      >
        {AI_MODALITY_OPTIONS.map((m) => (
          <OptionRow
            key={m.key}
            on={filters.mod.includes(m.key)}
            count={counts.mod[m.key] || 0}
            onClick={() => toggleListValue('mod', m.key)}
            title={tx(m.label)}
            label={tx(m.label)}
          />
        ))}
      </CollapsibleGroup>

      {/* 3. Needs / Use cases with ANY/ALL + search */}
      <CollapsibleGroup
        tx={tx}
        vi="Bạn Cần AI Để"
        en="I Need AI For"
        zh="使用场景"
        open={openSections.need}
        onToggle={() => toggleSection('need')}
        selected={filters.need.length}
        onClear={() => clearGroup('need')}
      >
        {filters.need.length > 1 && (
          <div className="flex items-center justify-between gap-1 px-1.5 py-1 mb-1 rounded-md bg-slate-50 border border-slate-200/80 text-[10px]">
            <span className="font-semibold text-ink-500">
              {tx({ vi: 'Chế độ khớp:', en: 'Match mode:', zh: '匹配方式：' })}
            </span>
            <div className="inline-flex rounded bg-white border border-slate-200 p-0.5">
              <button
                type="button"
                onClick={() => setNeedMode('any')}
                className={`px-1.5 py-0.5 rounded font-bold ${
                  filters.needMode === 'any' ? 'bg-brand-600 text-white' : 'text-ink-600 hover:text-brand-600'
                }`}
              >
                {tx({ vi: 'Bất kỳ (OR)', en: 'Any (OR)', zh: '任一 (OR)' })}
              </button>
              <button
                type="button"
                onClick={() => setNeedMode('all')}
                className={`px-1.5 py-0.5 rounded font-bold ${
                  filters.needMode === 'all' ? 'bg-brand-600 text-white' : 'text-ink-600 hover:text-brand-600'
                }`}
              >
                {tx({ vi: 'Tất cả (AND)', en: 'All (AND)', zh: '全部 (AND)' })}
              </button>
            </div>
          </div>
        )}
        <div className="relative mb-1.5">
          <Search className="w-3 h-3 text-slate-400 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={needSearch}
            onChange={(e) => setNeedSearch(e.target.value)}
            placeholder={tx({ vi: 'Lọc nhanh nhu cầu...', en: 'Filter needs...', zh: '筛选场景...' })}
            className="w-full pl-6 pr-2 py-1 text-[11px] border border-slate-200 rounded-md bg-slate-50/70 focus:bg-white focus:outline-none focus:border-brand-500"
          />
        </div>
        {filteredNeeds.map((n) => (
          <OptionRow
            key={n.key}
            on={filters.need.includes(n.key)}
            count={counts.need[n.key] || 0}
            onClick={() => toggleListValue('need', n.key)}
            title={tx({ vi: n.vi, en: n.en, zh: n.zh })}
            label={tx({ vi: n.vi, en: n.en, zh: n.zh })}
          />
        ))}
        {!needSearch && NEED_OPTIONS.length > 8 && (
          <button
            type="button"
            onClick={() => setShowAllNeeds((v) => !v)}
            className="w-full flex items-center gap-1 px-1.5 py-1 text-[11px] font-semibold text-brand-600 hover:underline"
          >
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllNeeds ? 'rotate-180' : ''}`} />
            {showAllNeeds
              ? tx({ vi: 'Thu gọn', en: 'Show less', zh: '收起' })
              : tx({
                  vi: `Xem đủ ${NEED_OPTIONS.length} nhu cầu`,
                  en: `Show all ${NEED_OPTIONS.length} needs`,
                  zh: `查看全部 ${NEED_OPTIONS.length} 个场景`,
                })}
          </button>
        )}
      </CollapsibleGroup>

      {/* 4. AI Category (15 categories with search) */}
      <CollapsibleGroup
        tx={tx}
        vi="Chuyên Mục AI (15)"
        en="AI Categories (15)"
        zh="AI 分类 (15)"
        open={openSections.cat}
        onToggle={() => toggleSection('cat')}
        selected={filters.cat.length}
        onClear={() => clearGroup('cat')}
      >
        <div className="relative mb-1.5">
          <Search className="w-3 h-3 text-slate-400 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={catSearch}
            onChange={(e) => setCatSearch(e.target.value)}
            placeholder={tx({ vi: 'Tìm chuyên mục...', en: 'Filter categories...', zh: '筛选分类...' })}
            className="w-full pl-6 pr-2 py-1 text-[11px] border border-slate-200 rounded-md bg-slate-50/70 focus:bg-white focus:outline-none focus:border-brand-500"
          />
        </div>
        {filteredCats.map((c) => (
          <OptionRow
            key={c.id}
            on={filters.cat.includes(c.slug)}
            count={counts.cat[c.slug] || 0}
            onClick={() => toggleListValue('cat', c.slug)}
            title={c.name}
            label={c.name}
          />
        ))}
        {!catSearch && localizedAiCats.length > 8 && (
          <button
            type="button"
            onClick={() => setShowAllCats((v) => !v)}
            className="w-full flex items-center gap-1 px-1.5 py-1 text-[11px] font-semibold text-brand-600 hover:underline"
          >
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllCats ? 'rotate-180' : ''}`} />
            {showAllCats
              ? tx({ vi: 'Thu gọn', en: 'Show less', zh: '收起' })
              : tx({
                  vi: `Xem đủ ${localizedAiCats.length} chuyên mục`,
                  en: `Show all ${localizedAiCats.length} categories`,
                  zh: `查看全部 ${localizedAiCats.length} 个分类`,
                })}
          </button>
        )}
      </CollapsibleGroup>

      {/* 5. Pricing */}
      <CollapsibleGroup
        tx={tx}
        vi="Chi Phí & Hạn Mức"
        en="Pricing & Quotas"
        zh="价格与额度"
        open={openSections.pricing}
        onToggle={() => toggleSection('pricing')}
        selected={filters.pricing.length}
        onClear={() => clearGroup('pricing')}
      >
        {AI_PRICING_OPTIONS.map((p) => (
          <OptionRow
            key={p}
            on={filters.pricing.includes(p)}
            count={counts.pricing[p] || 0}
            onClick={() => toggleListValue('pricing', p)}
            label={localizePricingLabel(p, lang)}
          />
        ))}
      </CollapsibleGroup>

      {/* 6. Deployment & Openness */}
      <CollapsibleGroup
        tx={tx}
        vi="Triển Khai & Độ Mở"
        en="Deployment & Openness"
        zh="部署方式与开放度"
        open={openSections.deploy}
        onToggle={() => toggleSection('deploy')}
        selected={filters.deploy.length}
        onClear={() => clearGroup('deploy')}
      >
        {AI_DEPLOY_OPTIONS.map((d) => (
          <OptionRow
            key={d.key}
            on={filters.deploy.includes(d.key)}
            count={counts.deploy[d.key] || 0}
            onClick={() => toggleListValue('deploy', d.key)}
            title={tx(d.label)}
            label={tx(d.label)}
          />
        ))}
      </CollapsibleGroup>

      {/* 7. Target Audience / Role */}
      <CollapsibleGroup
        tx={tx}
        vi="Đối Tượng & Vai Trò"
        en="Audience & Role"
        zh="适用人群与角色"
        open={openSections.aud}
        onToggle={() => toggleSection('aud')}
        selected={filters.aud.length}
        onClear={() => clearGroup('aud')}
      >
        {AI_AUDIENCE_OPTIONS.map((a) => (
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

      {/* 8. Vietnamese Support */}
      <CollapsibleGroup
        tx={tx}
        vi="Hỗ Trợ Tiếng Việt"
        en="Vietnamese Support"
        zh="语言支持"
        open={openSections.lang}
        onToggle={() => toggleSection('lang')}
        selected={filters.lang.length}
        onClear={() => clearGroup('lang')}
      >
        {VN_OPTIONS.map((o) => (
          <OptionRow
            key={o.key}
            on={filters.lang.includes(o.key)}
            count={counts.lang[o.key] || 0}
            onClick={() => toggleListValue('lang', o.key)}
            title={tx(o.hint)}
            label={tx({ vi: o.vi, en: o.en, zh: o.zh })}
          />
        ))}
      </CollapsibleGroup>

      {/* 9. Difficulty Level */}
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
        {AI_LEVEL_OPTIONS.map((lvl) => (
          <OptionRow
            key={lvl}
            on={filters.level.includes(lvl)}
            count={counts.level[lvl] || 0}
            onClick={() => toggleListValue('level', lvl)}
            label={localizeLevelLabel(lvl, lang)}
          />
        ))}
      </CollapsibleGroup>

      {/* 10. Platform */}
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
        {platformOptions.map((p) => (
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
          to="/cong-cu"
          className="block p-3 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-200 hover:border-brand-300 transition-colors space-y-1"
        >
          <div className="flex items-center justify-between text-xs font-extrabold text-ink-900">
            <span className="flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5 text-brand-600" />
              <span>{tx({ vi: 'Sàn Công Cụ Martech', en: 'Martech Tools Hub', zh: 'Martech 工具库' })}</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-brand-600" />
          </div>
          <p className="text-[11px] text-ink-500 leading-snug">
            {tx({
              vi: `Tra cứu thêm ${catalogStats.marketingTools.toLocaleString('vi-VN')}+ công cụ SEO, GA4, Ads, CRM, TMĐT & Make-in-VN.`,
              en: `Browse ${catalogStats.marketingTools.toLocaleString('en-US')}+ SEO, GA4, Ads, CRM, E-commerce & Make-in-VN tools.`,
              zh: `浏览另外 ${catalogStats.marketingTools.toLocaleString('en-US')}+ 款 SEO、GA4、广告、CRM、电商与越南本土工具。`,
            })}
          </p>
        </Link>
      </div>
    </div>
  );

  const sortLabels: Record<AiSortKey, { vi: string; en: string; zh: string }> = {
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
      <div className="bg-gradient-to-r from-[#1c244b] via-[#1e2d67] to-[#046bd2] text-white border-b border-brand-900 py-7 shadow-xs">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2 text-xs text-brand-100 mb-3">
            <Link to="/" className="hover:underline font-semibold">
              {tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}
            </Link>
            <span>›</span>
            <span className="text-white font-bold">
              {tx({
                vi: `Sàn AI Tools (${aiToolList.length.toLocaleString('vi-VN')}+)`,
                en: `AI Tools Hub (${aiToolList.length.toLocaleString('en-US')}+)`,
                zh: `AI 工具库 (${aiToolList.length.toLocaleString('en-US')}+)`,
              })}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-white/15 border border-white/20 text-white text-[10px] font-black uppercase tracking-wider mb-2">
                <Bot className="w-3.5 h-3.5 text-amber-300" />
                <span>AI TOOLS DIRECTORY FOR STUDENTS & RESEARCHERS</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {tx({
                  vi: 'Sàn AI Tools Toàn Diện — Học Tập, NCKH, Sáng Tạo & Vibe Coding',
                  en: 'Comprehensive AI Tools Hub — Study, Research, Creative & Vibe Coding',
                  zh: '全方位 AI 工具库 — 学习、科研、创意与 Vibe Coding',
                })}
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 mt-1.5 max-w-3xl leading-relaxed">
                {tx({
                  vi: `Hệ sinh thái ${aiToolList.length.toLocaleString('vi-VN')}+ công cụ Trí tuệ Nhân tạo tuyển chọn: lọc đa chiều theo đầu ra AI, nhu cầu thực chiến, Open Source/Local, hạn mức miễn phí hàng ngày và ưu đãi .edu.vn.`,
                  en: `Curated ecosystem of ${aiToolList.length.toLocaleString('en-US')}+ Artificial Intelligence tools: filter by AI modality, practical use cases, Open Source/Local deployment, daily free quotas, and university .edu.vn perks.`,
                  zh: `精选 ${aiToolList.length.toLocaleString('en-US')}+ 款人工智能工具生态：支持按 AI 模态、实用场景、开源/本地部署、每日免费额度与 .edu.vn 学生权益多维筛选。`,
                })}
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xs p-3.5 rounded-xl border border-white/20 self-start md:self-auto shrink-0">
              <div className="text-center px-2">
                <div className="text-lg font-black text-amber-300 tabular-nums">{aiToolList.length.toLocaleString('en-US')}</div>
                <div className="text-[10px] uppercase text-slate-200 font-bold">AI Tools</div>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div className="text-center px-2">
                <div className="text-lg font-black text-emerald-300 tabular-nums">{aiToolCategories.length}</div>
                <div className="text-[10px] uppercase text-slate-200 font-bold">
                  {tx({ vi: 'Chuyên mục', en: 'Categories', zh: '分类' })}
                </div>
              </div>
              <div className="w-px h-8 bg-white/20 hidden sm:block" />
              <div className="text-center px-2 hidden sm:block">
                <div className="text-lg font-black text-sky-200">VI·EN·ZH</div>
                <div className="text-[10px] uppercase text-slate-200 font-bold">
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
                  <span className="font-bold text-sm text-brand-600">
                    {tx({ vi: 'BỘ LỌC SÀN AI TOOLS', en: 'AI TOOLS FILTERS', zh: 'AI 工具筛选' })}
                  </span>
                  <button
                    onClick={() => setMobileFilterOpen(false)}
                    className="p-1"
                    aria-label={tx({ vi: 'Đóng', en: 'Close', zh: '关闭' })}
                  >
                    <X className="w-5 h-5 text-slate-500" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 [&_.filter-head]:hidden">{FilterSidebar}</div>
                <div className="p-4 border-t border-slate-200 flex gap-2">
                  {hasActiveFilters && (
                    <button
                      onClick={handleClearFilters}
                      aria-label={tx({ vi: 'Xóa bộ lọc', en: 'Reset filters', zh: '重置筛选' })}
                      className="px-3 py-2.5 border border-slate-300 text-ink-700 font-bold text-xs uppercase rounded-lg"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => setMobileFilterOpen(false)}
                    className="flex-1 py-2.5 bg-brand-600 text-white font-bold text-xs uppercase rounded-lg"
                  >
                    {tx({
                      vi: `Xem ${filteredTools.length} công cụ AI`,
                      en: `Show ${filteredTools.length} AI tools`,
                      zh: `查看 ${filteredTools.length} 款 AI 工具`,
                    })}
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
                    aria-label={tx({ vi: 'Tìm công cụ AI', en: 'Search AI tools', zh: '搜索 AI 工具' })}
                    placeholder={tx({
                      vi: 'Tìm 1.000+ AI (NotebookLM, Cursor, Suno, RAG, làm slide...) — nhấn /',
                      en: 'Search 1,000+ AI tools (NotebookLM, Cursor, Suno, RAG, agents...) — press /',
                      zh: '搜索 1,000+ 款 AI 工具（NotebookLM、Cursor、Suno、RAG、Agent…）— 按 /',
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
                  {searchFocused &&
                    searchInput.trim().length > 0 &&
                    (autocompleteSuggestions.tools.length > 0 || autocompleteSuggestions.needs.length > 0) && (
                      <div className="absolute left-0 right-0 top-full mt-1.5 z-40 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden divide-y divide-slate-100">
                        {autocompleteSuggestions.needs.length > 0 && (
                          <div className="p-2 bg-slate-50/70">
                            <div className="px-2 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-ink-400 flex items-center gap-1">
                              <Layers className="w-3 h-3" />
                              <span>{tx({ vi: 'Lọc theo nhu cầu AI', en: 'Filter by AI need', zh: '按 AI 场景筛选' })}</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5 px-1">
                              {autocompleteSuggestions.needs.map((nd) => (
                                <button
                                  key={nd.key}
                                  type="button"
                                  onClick={() => {
                                    toggleListValue('need', nd.key);
                                    setSearchInput('');
                                    updateParams((p) => p.delete('q'));
                                    setSearchFocused(false);
                                  }}
                                  className="px-2.5 py-1 rounded-full bg-white border border-brand-200 text-brand-700 hover:bg-brand-50 text-[11px] font-semibold"
                                >
                                  + {tx({ vi: nd.vi, en: nd.en, zh: nd.zh })}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {autocompleteSuggestions.tools.length > 0 && (
                          <div className="p-1.5">
                            <div className="px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ink-400">
                              {tx({ vi: 'Mở nhanh công cụ AI', en: 'Jump directly to AI tool', zh: '直达 AI 工具详情' })}
                            </div>
                            {autocompleteSuggestions.tools.map((raw) => {
                              const loc = lang !== 'vi' ? localizeToolListItem(raw, lang) : raw;
                              return (
                                <Link
                                  key={raw.id}
                                  to={`/ai-tools/${raw.slug}`}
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

              {/* Right controls: count, A-Z, sort, per-page, view mode */}
              <div className="flex flex-wrap items-center justify-between xl:justify-end gap-2 text-xs text-ink-500 font-medium">
                <span aria-live="polite" className="mr-1">
                  <span className="font-extrabold text-brand-600 tabular-nums">{filteredTools.length.toLocaleString('en-US')}</span>
                  <span className="text-ink-400"> / {aiToolList.length.toLocaleString('en-US')}</span>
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
                  onChange={(e) => setSort(e.target.value as AiSortKey)}
                  aria-label={tx({ vi: 'Sắp xếp', en: 'Sort AI tools', zh: '排序方式' })}
                  className="border border-slate-200 rounded-lg px-2 py-1.5 text-xs font-semibold text-ink-800 bg-white focus:outline-none focus:border-brand-600"
                >
                  {AI_SORT_OPTIONS.map((s) => (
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
              {SMART_AI_PRESETS.map((preset) => {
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

            {/* Need chips: lối tắt theo nhu cầu */}
            <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 text-xs overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <span className="text-ink-500 font-medium mr-1 shrink-0">{tx({ vi: 'Cần AI để:', en: 'I need AI for:', zh: '我想用 AI 来：' })}</span>
              {NEED_OPTIONS.map((n) => {
                const on = filters.need.includes(n.key);
                const cnt = counts.need[n.key] || 0;
                return (
                  <button
                    key={n.key}
                    type="button"
                    aria-pressed={on}
                    disabled={!on && cnt === 0}
                    onClick={() => toggleListValue('need', n.key)}
                    className={`shrink-0 px-2.5 py-1 rounded-full border font-semibold transition-colors ${
                      on
                        ? 'bg-ink-900 border-ink-900 text-white'
                        : cnt === 0
                          ? 'bg-white border-slate-200 text-slate-300 cursor-not-allowed'
                          : 'bg-white border-slate-300 text-ink-700 hover:border-brand-400 hover:text-brand-600'
                    }`}
                  >
                    {tx({ vi: n.vi, en: n.en, zh: n.zh })}
                    <span className={`ml-1 tabular-nums ${on ? 'text-slate-300' : 'text-ink-400'}`}>{cnt}</span>
                  </button>
                );
              })}
            </div>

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
                      const tool = lang !== 'vi' ? localizeToolListItem(rawTool, lang) : rawTool;
                      const isVn = rawTool.categorySlug === 'vietnam-ai-tools';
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
                                  to={`/ai-tools/${rawTool.slug}`}
                                  className="text-sm font-extrabold text-ink-900 group-hover:text-brand-600 transition-colors"
                                >
                                  {tool.name}
                                </Link>
                                <span className="text-[10px] font-semibold text-brand-600 bg-brand-50 px-1.5 py-0.5 rounded">
                                  {catName(rawTool.categorySlug)}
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
                                  <span
                                    key={tag}
                                    className="hidden md:inline-block px-1.5 py-0.5 text-[10px] text-ink-500 bg-slate-50 border border-slate-200/80 rounded"
                                  >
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
                              to={`/ai-tools/${rawTool.slug}`}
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
                        <span key={`gap-${i}`} className="px-1 text-ink-400">
                          …
                        </span>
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
                <Bot className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-sm font-bold text-ink-900">
                  {tx({ vi: 'Không tìm thấy công cụ AI phù hợp', en: 'No matching AI tools found', zh: '未找到匹配的 AI 工具' })}
                </h3>
                <p className="text-xs text-ink-500 mt-1">
                  {tx({
                    vi: 'Thử bỏ bớt một bộ lọc ở trên, chuyển chế độ khớp sang OR, hoặc tìm với từ khóa ngắn hơn.',
                    en: 'Try removing a filter above, switching match mode to OR, or searching with a shorter keyword.',
                    zh: '请尝试移除部分筛选条件、切换为“任一 (OR)”，或使用更简短的关键词搜索。',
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
