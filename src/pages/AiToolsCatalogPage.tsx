import React, { useState, useMemo, useEffect, useCallback } from 'react';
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
} from 'lucide-react';
import { ToolCard } from '../components/ToolCard';
import { aiTools, aiToolCategories } from '../data/aiTools';
import { marketingTools } from '../data/tools';
import {
  AI_PLATFORM_OPTIONS,
  NEED_OPTIONS,
  VN_OPTIONS,
  AiToolFacet,
  getAiToolFacet,
} from '../data/ai-tools/aiToolFacets';
import { useSEO } from '../utils/useSEO';
import { matchTool } from '../utils/search';
import {
  useTranslation,
  localizeToolCategory,
  localizeTool,
  localizePricingLabel,
  localizeLevelLabel,
} from '../i18n';

const PRICING_OPTIONS = ['Miễn phí 100%', 'Freemium', 'Mã nguồn mở', 'Dùng thử / Trả phí'] as const;
const LEVEL_OPTIONS = ['Cơ bản', 'Trung bình', 'Nâng cao'] as const;
const SORT_OPTIONS = ['featured', 'free_first', 'newest', 'name'] as const;
const FREE_SET = ['Miễn phí 100%', 'Mã nguồn mở'];
type SortKey = (typeof SORT_OPTIONS)[number];
type FlagKey = 'picks' | 'edu' | 'daily';
type ListKey = 'cat' | 'need' | 'pricing' | 'level' | 'platform' | 'lang';
type GroupKey = ListKey | FlagKey;
const FLAG_KEYS: FlagKey[] = ['picks', 'edu', 'daily'];

interface Filters {
  q: string;
  cat: string[];
  need: string[];
  pricing: string[];
  level: string[];
  platform: string[];
  lang: string[];
  picks: boolean;
  edu: boolean;
  daily: boolean;
}

const splitParam = (v: string | null) => (v ? v.split(',').map((x) => x.trim()).filter(Boolean) : []);

const freeRank = (p: string) => (p === 'Miễn phí 100%' ? 0 : p === 'Mã nguồn mở' ? 1 : p === 'Freemium' ? 2 : 3);

/** Kiểm tra một công cụ có khớp bộ lọc hay không; `skip` bỏ qua một nhóm để tính số lượng theo từng lựa chọn (faceted count). */
function matchesFilters(f: AiToolFacet, filters: Filters, searchOk: boolean, skip?: GroupKey): boolean {
  const t = f.tool;
  if (!searchOk) return false;
  if (skip !== 'cat' && filters.cat.length && !filters.cat.includes(t.categorySlug)) return false;
  if (skip !== 'need' && filters.need.length && !filters.need.some((n) => (f.needs as string[]).includes(n))) return false;
  if (skip !== 'pricing' && filters.pricing.length && !filters.pricing.includes(t.pricing)) return false;
  if (skip !== 'level' && filters.level.length && !filters.level.includes(t.level)) return false;
  if (skip !== 'platform' && filters.platform.length && !filters.platform.some((p) => f.platforms.includes(p))) return false;
  if (skip !== 'lang' && filters.lang.length && !filters.lang.includes(f.vn)) return false;
  if (skip !== 'picks' && filters.picks && !t.featured) return false;
  if (skip !== 'edu' && filters.edu && !f.edu) return false;
  if (skip !== 'daily' && filters.daily && !f.daily) return false;
  return true;
}

const aiFacets: AiToolFacet[] = aiTools.map(getAiToolFacet);

/** Chỉ hiện nền tảng có ít nhất một công cụ AI. */
const platformOptions = AI_PLATFORM_OPTIONS.filter((p) => aiFacets.some((f) => f.platforms.includes(p.key)));

const CheckBox: React.FC<{ on: boolean }> = ({ on }) => (
  <span
    className={`w-3.5 h-3.5 border rounded flex items-center justify-center shrink-0 ${
      on ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 bg-white'
    }`}
  >
    {on && <Check className="w-2.5 h-2.5 stroke-[3]" />}
  </span>
);

const OptionRow: React.FC<{ on: boolean; label: React.ReactNode; count: number; onClick: () => void; title?: string }> = ({
  on,
  label,
  count,
  onClick,
  title,
}) => {
  const disabled = !on && count === 0;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      disabled={disabled}
      title={title}
      onClick={onClick}
      className={`w-full flex items-center gap-2 py-1 px-1.5 rounded text-left transition-colors ${
        on
          ? 'text-brand-600 font-bold bg-brand-50'
          : disabled
            ? 'text-slate-400 cursor-not-allowed'
            : 'text-ink-600 hover:bg-slate-50 hover:text-brand-600'
      }`}
    >
      <CheckBox on={on} />
      <span className="flex-1 min-w-0 truncate">{label}</span>
      <span className={`text-[10px] tabular-nums ${on ? 'text-brand-600' : 'text-ink-400'}`}>{count}</span>
    </button>
  );
};

const GroupTitle: React.FC<{ vi: string; en: string; selected?: number; onClear?: () => void; isEn: boolean }> = ({ vi, en, selected, onClear, isEn }) => (
  <div className="flex items-center justify-between mb-2">
    <h4 className="text-xs font-bold uppercase text-ink-900">
      {isEn ? en : vi}
      {selected ? <span className="ml-1 text-brand-600">({selected})</span> : null}
    </h4>
    {selected && onClear ? (
      <button type="button" onClick={onClear} className="text-[10px] font-semibold text-ink-500 hover:text-brand-600">
        {isEn ? 'Clear' : 'Bỏ chọn'}
      </button>
    ) : null}
  </div>
);

export const AiToolsCatalogPage: React.FC = () => {
  const { lang, isEn } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [showAllNeeds, setShowAllNeeds] = useState(false);
  const [copied, setCopied] = useState(false);
  const itemsPerPage = 24;

  // URL là nguồn sự thật duy nhất: mọi bộ lọc đều chia sẻ được qua đường dẫn (link cũ ?cat=&pricing= vẫn chạy).
  const filters: Filters = useMemo(
    () => ({
      q: searchParams.get('q') || '',
      cat: splitParam(searchParams.get('cat')),
      need: splitParam(searchParams.get('need')),
      pricing: splitParam(searchParams.get('pricing')),
      level: splitParam(searchParams.get('level')),
      platform: splitParam(searchParams.get('platform')),
      lang: splitParam(searchParams.get('lang')),
      picks: searchParams.get('picks') === '1',
      edu: searchParams.get('edu') === '1',
      daily: searchParams.get('daily') === '1',
    }),
    [searchParams],
  );
  const sortParam = searchParams.get('sort') as SortKey | null;
  const sortBy: SortKey = sortParam && SORT_OPTIONS.includes(sortParam) ? sortParam : 'featured';
  const pageParam = parseInt(searchParams.get('page') || '1', 10);

  const [searchInput, setSearchInput] = useState(filters.q);
  useEffect(() => {
    setSearchInput(filters.q);
  }, [filters.q]);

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

  // Gõ tìm kiếm: cập nhật URL sau 300ms để không giật.
  useEffect(() => {
    if (searchInput === filters.q) return;
    const id = window.setTimeout(() => {
      updateParams((p) => {
        if (searchInput.trim()) p.set('q', searchInput);
        else p.delete('q');
      });
    }, 300);
    return () => window.clearTimeout(id);
  }, [searchInput, filters.q, updateParams]);

  const toggleListValue = (key: ListKey, value: string) =>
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

  const setSort = (s: SortKey) =>
    updateParams((p) => {
      if (s === 'featured') p.delete('sort');
      else p.set('sort', s);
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
    setSearchParams(sortBy === 'featured' ? {} : { sort: sortBy }, { replace: true });
  };

  const localizedAiCats = useMemo(
    () => (isEn ? aiToolCategories.map((ac) => localizeToolCategory(ac, lang)) : aiToolCategories),
    [isEn, lang],
  );

  const aiHubJsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: isEn
          ? 'AI Tools Hub for Students, Academic Research & Creators — Marketing2Student'
          : 'Sàn AI Tools Cho Sinh Viên, NCKH & Sáng Tạo — Marketing2Student',
        description: isEn
          ? `Directory of ${aiTools.length}+ EEAT-verified AI tools for students, researchers and marketers, grouped into ${aiToolCategories.length} categories.`
          : `Danh mục ${aiTools.length}+ công cụ AI đã thẩm định EEAT cho sinh viên, nhà nghiên cứu và Marketer, chia thành ${aiToolCategories.length} chuyên mục.`,
        url: 'https://marketing2student.com/ai-tools',
        inLanguage: isEn ? 'en' : 'vi',
      },
    ],
    [isEn]
  );

  useSEO({
    title: isEn
      ? 'AI Tools Hub for Students, Academic Research & Creators — Marketing2Student'
      : 'Sàn AI Tools Cho Sinh Viên, NCKH & Sáng Tạo — Marketing2Student',
    description: isEn
      ? `Explore ${aiTools.length}+ EEAT-verified AI tools (LLMs, Academic Research SLR, Image/Video/Audio, Slide Decks, Vibe Coding & AI Agents) with .edu.vn student perks.`
      : `Khám phá ${aiTools.length}+ công cụ Trí tuệ Nhân tạo (LLM, AI Nghiên cứu khoa học, Tạo ảnh/Video/Nhạc, Làm Slide, Vibe Coding & AI Agents) đã thẩm định EEAT kèm ưu đãi .edu.vn.`,
    canonicalUrl: 'https://marketing2student.com/ai-tools',
    keywords: ['ai tools hub', 'free AI tools for students', 'academic research AI', 'ChatGPT', 'Claude', 'NotebookLM', 'Vibe Coding', 'marketing2student'],
    jsonLdSchemas: aiHubJsonLd,
  });

  // Kết quả tìm kiếm theo từ khóa (tính một lần cho mỗi từ khóa).
  const searchOk = useMemo(() => {
    const ok = new Set<number>();
    for (const f of aiFacets) {
      const t = f.tool;
      if (!filters.q || matchTool(t, filters.q) || (isEn && matchTool(localizeTool(t, lang), filters.q))) ok.add(t.id);
    }
    return ok;
  }, [filters.q, isEn, lang]);

  const filteredTools = useMemo(() => {
    const list = aiFacets.filter((f) => matchesFilters(f, filters, searchOk.has(f.tool.id))).map((f) => f.tool);
    return list.sort((a, b) => {
      if (sortBy === 'featured') {
        if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
        return a.id - b.id;
      }
      if (sortBy === 'free_first') return freeRank(a.pricing) - freeRank(b.pricing) || a.id - b.id;
      if (sortBy === 'newest') return b.id - a.id;
      return a.name.localeCompare(b.name);
    });
  }, [filters, searchOk, sortBy]);

  // Số lượng theo từng lựa chọn, tính trên các bộ lọc khác đang bật.
  const counts = useMemo(() => {
    const c = {
      cat: {} as Record<string, number>,
      need: {} as Record<string, number>,
      pricing: {} as Record<string, number>,
      level: {} as Record<string, number>,
      platform: {} as Record<string, number>,
      lang: {} as Record<string, number>,
      picks: 0,
      edu: 0,
      daily: 0,
      free: 0,
    };
    const bump = (r: Record<string, number>, k: string) => (r[k] = (r[k] || 0) + 1);
    for (const f of aiFacets) {
      const ok = searchOk.has(f.tool.id);
      if (!ok) continue;
      const t = f.tool;
      if (matchesFilters(f, filters, ok, 'cat')) bump(c.cat, t.categorySlug);
      if (matchesFilters(f, filters, ok, 'need')) f.needs.forEach((n) => bump(c.need, n));
      if (matchesFilters(f, filters, ok, 'pricing')) {
        bump(c.pricing, t.pricing);
        if (FREE_SET.includes(t.pricing)) c.free++;
      }
      if (matchesFilters(f, filters, ok, 'level')) bump(c.level, t.level);
      if (matchesFilters(f, filters, ok, 'platform')) f.platforms.forEach((p) => bump(c.platform, p));
      if (matchesFilters(f, filters, ok, 'lang')) bump(c.lang, f.vn);
      if (t.featured && matchesFilters(f, filters, ok, 'picks')) c.picks++;
      if (f.edu && matchesFilters(f, filters, ok, 'edu')) c.edu++;
      if (f.daily && matchesFilters(f, filters, ok, 'daily')) c.daily++;
    }
    return c;
  }, [filters, searchOk]);

  const totalPages = Math.ceil(filteredTools.length / itemsPerPage) || 1;
  const currentPage = Math.min(Math.max(1, Number.isFinite(pageParam) ? pageParam : 1), totalPages);
  const paginatedTools = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredTools.slice(start, start + itemsPerPage);
  }, [filteredTools, currentPage]);

  const pageNumbers = useMemo(() => {
    const pages: (number | '…')[] = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) pages.push(i);
      else if (pages[pages.length - 1] !== '…') pages.push('…');
    }
    return pages;
  }, [totalPages, currentPage]);

  const flagMeta: Record<FlagKey, { vi: string; en: string; icon: React.ReactNode; hint: [string, string] }> = {
    picks: {
      vi: 'Khuyên dùng',
      en: 'Student picks',
      icon: <Sparkles className="w-3.5 h-3.5" />,
      hint: ['Được tuyển chọn nổi bật cho sinh viên', 'Highlighted picks for students'],
    },
    edu: {
      vi: 'Ưu đãi sinh viên',
      en: 'Student perks',
      icon: <GraduationCap className="w-3.5 h-3.5" />,
      hint: [
        'Có gói Student/Education, giảm giá hoặc Pro miễn phí khi xác minh email trường',
        'Student/Education plan, discount or free Pro with a school email',
      ],
    },
    daily: {
      vi: 'Credits free mỗi ngày',
      en: 'Daily free credits',
      icon: <CalendarClock className="w-3.5 h-3.5" />,
      hint: ['Bản miễn phí có hạn mức làm mới mỗi ngày', 'Free plan with a quota that resets every day'],
    },
  };

  const catName = (slug: string) => localizedAiCats.find((c) => c.slug === slug)?.name || slug;
  const optLabel = (opts: { key: string; vi: string; en: string }[], k: string) => {
    const o = opts.find((x) => x.key === k);
    return o ? (isEn ? o.en : o.vi) : k;
  };

  const activeChips: { key: string; label: string; onRemove: () => void }[] = [
    ...(filters.q
      ? [{ key: 'q', label: `"${filters.q}"`, onRemove: () => { setSearchInput(''); updateParams((p) => p.delete('q')); } }]
      : []),
    ...FLAG_KEYS.filter((k) => filters[k]).map((k) => ({
      key: k,
      label: isEn ? flagMeta[k].en : flagMeta[k].vi,
      onRemove: () => toggleFlag(k),
    })),
    ...filters.need.map((v) => ({ key: `nd-${v}`, label: optLabel(NEED_OPTIONS, v), onRemove: () => toggleListValue('need', v) })),
    ...filters.cat.map((v) => ({ key: `cat-${v}`, label: catName(v), onRemove: () => toggleListValue('cat', v) })),
    ...filters.pricing.map((v) => ({ key: `pr-${v}`, label: localizePricingLabel(v, lang), onRemove: () => toggleListValue('pricing', v) })),
    ...filters.lang.map((v) => ({ key: `lg-${v}`, label: optLabel(VN_OPTIONS, v), onRemove: () => toggleListValue('lang', v) })),
    ...filters.level.map((v) => ({ key: `lv-${v}`, label: localizeLevelLabel(v, lang), onRemove: () => toggleListValue('level', v) })),
    ...filters.platform.map((v) => ({ key: `pl-${v}`, label: optLabel(platformOptions, v), onRemove: () => toggleListValue('platform', v) })),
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

  const clearGroup = (key: ListKey) => updateParams((p) => p.delete(key));

  const visibleNeeds = showAllNeeds ? NEED_OPTIONS : NEED_OPTIONS.filter((n, i) => i < 7 || filters.need.includes(n.key));

  const FilterSidebar = (
    <div className="space-y-5 text-ink-800">
      <div className="filter-head flex items-center justify-between pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2 font-extrabold text-xs uppercase tracking-wider text-ink-900">
          <Filter className="w-4 h-4 text-brand-600" />
          <span>{isEn ? 'AI TOOLS FILTERS' : 'BỘ LỌC SÀN AI TOOLS'}</span>
        </div>
        {hasActiveFilters && (
          <button type="button" onClick={handleClearFilters} className="text-[10px] font-bold text-rose-600 hover:underline">
            {isEn ? 'Reset all' : 'Xóa tất cả'}
          </button>
        )}
      </div>

      {/* Student essentials */}
      <div>
        <GroupTitle isEn={isEn} vi="Dành cho Sinh viên" en="For Students" />
        <div className="space-y-1 text-xs">
          {FLAG_KEYS.map((k) => (
            <OptionRow
              key={k}
              on={filters[k]}
              count={counts[k]}
              onClick={() => toggleFlag(k)}
              title={isEn ? flagMeta[k].hint[1] : flagMeta[k].hint[0]}
              label={
                <span className="inline-flex items-center gap-1.5">
                  {flagMeta[k].icon}
                  {isEn ? flagMeta[k].en : flagMeta[k].vi}
                </span>
              }
            />
          ))}
        </div>
      </div>

      {/* Use case */}
      <div className="pt-3 border-t border-slate-200">
        <GroupTitle isEn={isEn} vi="Bạn Cần AI Để" en="I Need AI For" selected={filters.need.length} onClear={() => clearGroup('need')} />
        <div className="space-y-1 text-xs">
          {visibleNeeds.map((n) => (
            <OptionRow
              key={n.key}
              on={filters.need.includes(n.key)}
              count={counts.need[n.key] || 0}
              onClick={() => toggleListValue('need', n.key)}
              label={isEn ? n.en : n.vi}
            />
          ))}
          {NEED_OPTIONS.length > 7 && (
            <button
              type="button"
              onClick={() => setShowAllNeeds((v) => !v)}
              className="w-full flex items-center gap-1 px-1.5 py-1 text-[11px] font-semibold text-brand-600 hover:underline"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllNeeds ? 'rotate-180' : ''}`} />
              {showAllNeeds
                ? isEn ? 'Show less' : 'Thu gọn'
                : isEn ? `Show all ${NEED_OPTIONS.length} needs` : `Xem đủ ${NEED_OPTIONS.length} nhu cầu`}
            </button>
          )}
        </div>
      </div>

      {/* Category */}
      <div className="pt-3 border-t border-slate-200">
        <GroupTitle isEn={isEn} vi="Chuyên Mục AI" en="AI Category" selected={filters.cat.length} onClear={() => clearGroup('cat')} />
        <div className="space-y-1 text-xs">
          {localizedAiCats.map((c) => (
            <OptionRow
              key={c.id}
              on={filters.cat.includes(c.slug)}
              count={counts.cat[c.slug] || 0}
              onClick={() => toggleListValue('cat', c.slug)}
              title={c.name}
              label={c.name}
            />
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="pt-3 border-t border-slate-200">
        <GroupTitle isEn={isEn} vi="Chi Phí & Hạn Mức" en="Pricing & Quotas" selected={filters.pricing.length} onClear={() => clearGroup('pricing')} />
        <div className="space-y-1 text-xs">
          {PRICING_OPTIONS.map((p) => (
            <OptionRow
              key={p}
              on={filters.pricing.includes(p)}
              count={counts.pricing[p] || 0}
              onClick={() => toggleListValue('pricing', p)}
              label={localizePricingLabel(p, lang)}
            />
          ))}
        </div>
      </div>

      {/* Vietnamese */}
      <div className="pt-3 border-t border-slate-200">
        <GroupTitle isEn={isEn} vi="Tiếng Việt" en="Vietnamese Support" selected={filters.lang.length} onClear={() => clearGroup('lang')} />
        <div className="space-y-1 text-xs">
          {VN_OPTIONS.map((o) => (
            <OptionRow
              key={o.key}
              on={filters.lang.includes(o.key)}
              count={counts.lang[o.key] || 0}
              onClick={() => toggleListValue('lang', o.key)}
              title={isEn ? o.hint[1] : o.hint[0]}
              label={isEn ? o.en : o.vi}
            />
          ))}
        </div>
      </div>

      {/* Level */}
      <div className="pt-3 border-t border-slate-200">
        <GroupTitle isEn={isEn} vi="Mức Độ Tiếp Cận" en="Difficulty Level" selected={filters.level.length} onClear={() => clearGroup('level')} />
        <div className="space-y-1 text-xs">
          {LEVEL_OPTIONS.map((lvl) => (
            <OptionRow
              key={lvl}
              on={filters.level.includes(lvl)}
              count={counts.level[lvl] || 0}
              onClick={() => toggleListValue('level', lvl)}
              label={localizeLevelLabel(lvl, lang)}
            />
          ))}
        </div>
      </div>

      {/* Platform */}
      <div className="pt-3 border-t border-slate-200">
        <GroupTitle isEn={isEn} vi="Nền Tảng Sử Dụng" en="Platform" selected={filters.platform.length} onClear={() => clearGroup('platform')} />
        <div className="space-y-1 text-xs">
          {platformOptions.map((p) => (
            <OptionRow
              key={p.key}
              on={filters.platform.includes(p.key)}
              count={counts.platform[p.key] || 0}
              onClick={() => toggleListValue('platform', p.key)}
              label={isEn ? p.en : p.vi}
            />
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200">
        <Link
          to="/cong-cu"
          className="block p-3 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-200 hover:border-brand-300 transition-colors space-y-1"
        >
          <div className="flex items-center justify-between text-xs font-extrabold text-ink-900">
            <span className="flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5 text-brand-600" />
              <span>{isEn ? 'Martech Tools Hub' : 'Sàn Công Cụ Martech'}</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-brand-600" />
          </div>
          <p className="text-[11px] text-ink-500 leading-snug">
            {isEn
              ? `Browse ${marketingTools.length}+ SEO, GA4, Ads, CRM, E-commerce & Make-in-VN tools.`
              : `Tra cứu thêm ${marketingTools.length}+ công cụ SEO, GA4, Ads, CRM, TMĐT & Make-in-VN.`}
          </p>
        </Link>
      </div>
    </div>
  );

  const freeOn = filters.pricing.length === 2 && FREE_SET.every((p) => filters.pricing.includes(p));
  const catOnly = (slug: string) => filters.cat.length === 1 && filters.cat[0] === slug;
  const toggleCatOnly = (slug: string) =>
    updateParams((p) => {
      if (catOnly(slug)) p.delete('cat');
      else p.set('cat', slug);
    });
  const catTotal = (slug: string) => aiTools.filter((t) => t.categorySlug === slug).length;
  const sortLabels: Record<SortKey, [string, string]> = {
    featured: ['Khuyên dùng trước', 'Student picks first'],
    free_first: ['Miễn phí lên trước', 'Free first'],
    newest: ['Mới thêm gần đây', 'Recently added'],
    name: ['Tên A–Z', 'Name A–Z'],
  };

  return (
    <div className="bg-surface-100 min-h-screen pb-16 text-ink-900">
      <div className="bg-gradient-to-r from-[#1c244b] via-[#1e2d67] to-[#046bd2] text-white border-b border-brand-900 py-7 shadow-xs">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2 text-xs text-brand-100 mb-3">
            <Link to="/" className="hover:underline font-semibold">
              {isEn ? 'Home' : 'Trang chủ'}
            </Link>
            <span>›</span>
            <span className="text-white font-bold">
              {isEn ? `AI Tools Hub (${aiTools.length}+)` : `Sàn AI Tools (${aiTools.length}+)`}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-white/15 border border-white/20 text-white text-[10px] font-black uppercase tracking-wider mb-2">
                <Bot className="w-3.5 h-3.5 text-amber-300" />
                <span>AI TOOLS DIRECTORY FOR STUDENTS & RESEARCHERS</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {isEn
                  ? 'Comprehensive AI Tools Hub — Study, Research, Creative & Vibe Coding'
                  : 'Sàn AI Tools Toàn Diện — Học Tập, NCKH, Sáng Tạo & Vibe Coding'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 mt-1.5 max-w-3xl leading-relaxed">
                {isEn
                  ? `Curated ecosystem of ${aiTools.length}+ Artificial Intelligence tools documenting daily free quotas, university .edu.vn student perks, language support, and practical prompts.`
                  : `Hệ sinh thái ${aiTools.length}+ công cụ Trí tuệ Nhân tạo tuyển chọn: ghi rõ hạn mức miễn phí hàng ngày, đặc quyền email sinh viên (.edu.vn), độ chuẩn tiếng Việt và mẫu câu lệnh thực hành.`}
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xs p-3.5 rounded-xl border border-white/20 self-start md:self-auto shrink-0">
              <div className="text-center px-2">
                <div className="text-lg font-black text-amber-300">{aiTools.length}+</div>
                <div className="text-[10px] uppercase text-slate-200 font-bold">AI Tools</div>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div className="text-center px-2">
                <div className="text-lg font-black text-emerald-300">{aiToolCategories.length}</div>
                <div className="text-[10px] uppercase text-slate-200 font-bold">
                  {isEn ? 'Categories' : 'Chuyên mục'}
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
                  <span className="font-bold text-sm text-brand-600">{isEn ? 'AI TOOLS FILTERS' : 'BỘ LỌC SÀN AI TOOLS'}</span>
                  <button onClick={() => setMobileFilterOpen(false)} className="p-1" aria-label={isEn ? 'Close' : 'Đóng'}>
                    <X className="w-5 h-5 text-slate-500" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 [&_.filter-head]:hidden">{FilterSidebar}</div>
                <div className="p-4 border-t border-slate-200 flex gap-2">
                  {hasActiveFilters && (
                    <button
                      onClick={handleClearFilters}
                      aria-label={isEn ? 'Reset filters' : 'Xóa bộ lọc'}
                      className="px-3 py-2.5 border border-slate-300 text-ink-700 font-bold text-xs uppercase rounded-lg"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => setMobileFilterOpen(false)}
                    className="flex-1 py-2.5 bg-brand-600 text-white font-bold text-xs uppercase rounded-lg"
                  >
                    {isEn ? `Show ${filteredTools.length} AI tools` : `Xem ${filteredTools.length} công cụ AI`}
                  </button>
                </div>
              </div>
            </div>
          )}

          <section className="flex-1 min-w-0 w-full space-y-3">
            <div className="bg-white border border-slate-200/90 rounded-xl p-3 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex w-full sm:w-auto items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden shrink-0 inline-flex items-center gap-1.5 px-3 py-2 bg-brand-600 text-white font-bold text-xs rounded-lg"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>
                    {isEn ? 'Filters' : 'Bộ lọc'}
                    {hasActiveFilters ? ` (${activeChips.length})` : ''}
                  </span>
                </button>
                <div className="relative flex-1 sm:w-96">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    aria-label={isEn ? 'Search AI tools' : 'Tìm công cụ AI'}
                    placeholder={
                      isEn
                        ? 'Search NotebookLM, Gamma, CapCut, SciSpace, agents...'
                        : 'Tìm NotebookLM, Gamma, viết caption, làm slide, bóc băng...'
                    }
                    className="w-full pl-9 pr-8 py-2 text-xs border border-slate-200 rounded-lg text-ink-900 focus:outline-none focus:border-brand-600"
                  />
                  {searchInput && (
                    <button
                      onClick={() => {
                        setSearchInput('');
                        updateParams((p) => p.delete('q'));
                      }}
                      aria-label={isEn ? 'Clear search' : 'Xóa từ khóa'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
              <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-3 text-xs text-ink-500 font-medium">
                <span aria-live="polite">
                  {isEn ? 'Showing ' : 'Hiển thị '}
                  <span className="font-bold text-brand-600">{filteredTools.length}</span>
                  {isEn ? ` of ${aiTools.length} AI tools` : ` / ${aiTools.length} công cụ AI`}
                </span>
                <label className="flex items-center gap-1.5">
                  <span className="hidden sm:inline">{isEn ? 'Sort:' : 'Sắp xếp:'}</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSort(e.target.value as SortKey)}
                    className="border border-slate-200 rounded-lg px-2 py-1.5 text-xs font-semibold text-ink-800 bg-white focus:outline-none focus:border-brand-600"
                  >
                    {SORT_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {isEn ? sortLabels[s][1] : sortLabels[s][0]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {/* Quick filters */}
            <div className="bg-slate-200/70 p-2.5 sm:p-3 rounded-lg flex flex-nowrap sm:flex-wrap items-center gap-2 text-xs overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <span className="hidden sm:inline text-ink-600 font-medium mr-1">{isEn ? 'Quick filters:' : 'Lọc nhanh:'}</span>
              {FLAG_KEYS.map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={filters[k]}
                  title={isEn ? flagMeta[k].hint[1] : flagMeta[k].hint[0]}
                  onClick={() => toggleFlag(k)}
                  className={`px-3 py-1.5 shrink-0 rounded font-semibold transition-all flex items-center gap-1 ${
                    filters[k] ? 'bg-brand-600 text-white shadow-xs' : 'bg-white text-ink-800 hover:text-brand-600'
                  }`}
                >
                  {flagMeta[k].icon}
                  <span>
                    {isEn ? flagMeta[k].en : flagMeta[k].vi} ({counts[k]})
                  </span>
                </button>
              ))}
              <button
                type="button"
                aria-pressed={freeOn}
                onClick={() =>
                  updateParams((p) => {
                    if (freeOn) p.delete('pricing');
                    else p.set('pricing', FREE_SET.join(','));
                  })
                }
                className={`shrink-0 px-3 py-1.5 rounded font-semibold transition-all ${
                  freeOn ? 'bg-emerald-600 text-white shadow-xs' : 'bg-white text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                {isEn ? `0 VND (free & open source) (${counts.free})` : `0 đồng (miễn phí & mã nguồn mở) (${counts.free})`}
              </button>
              <button
                type="button"
                aria-pressed={catOnly('ai-research-academic')}
                onClick={() => toggleCatOnly('ai-research-academic')}
                className={`px-3 py-1.5 shrink-0 rounded font-bold transition-all flex items-center gap-1 ${
                  catOnly('ai-research-academic')
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'bg-white text-emerald-800 border border-emerald-200 hover:bg-emerald-50'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>
                  {isEn ? `Research AI (${catTotal('ai-research-academic')})` : `AI NCKH (${catTotal('ai-research-academic')})`}
                </span>
              </button>
              <button
                type="button"
                aria-pressed={catOnly('vietnam-ai-tools')}
                onClick={() => toggleCatOnly('vietnam-ai-tools')}
                className={`px-3 py-1.5 shrink-0 rounded font-bold transition-all flex items-center gap-1 ${
                  catOnly('vietnam-ai-tools')
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'bg-white text-rose-700 border border-rose-200 hover:bg-rose-50'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>
                  {isEn ? `Vietnam AI (${catTotal('vietnam-ai-tools')})` : `AI Việt Nam (${catTotal('vietnam-ai-tools')})`}
                </span>
              </button>
            </div>

            {/* Need chips: lối tắt theo nhu cầu, cuộn ngang trên điện thoại */}
            <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 text-xs overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <span className="text-ink-500 font-medium mr-1 shrink-0">{isEn ? 'I need AI for:' : 'Cần AI để:'}</span>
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
                    {isEn ? n.en : n.vi}
                    <span className={`ml-1 tabular-nums ${on ? 'text-slate-300' : 'text-ink-400'}`}>{cnt}</span>
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-ink-500 font-medium mr-1">{isEn ? 'Active:' : 'Đang lọc:'}</span>
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 font-semibold hover:bg-brand-100"
                    aria-label={(isEn ? 'Remove filter ' : 'Bỏ lọc ') + chip.label}
                  >
                    <span className="max-w-[14rem] truncate">{chip.label}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
                <button type="button" onClick={handleClearFilters} className="ml-1 font-bold text-rose-600 hover:underline">
                  {isEn ? 'Reset all' : 'Xóa tất cả'}
                </button>
                <button
                  type="button"
                  onClick={copyLink}
                  className="ml-auto inline-flex items-center gap-1 font-semibold text-ink-600 hover:text-brand-600"
                  title={isEn ? 'Copy a link to this filtered list' : 'Sao chép đường dẫn danh sách đang lọc để gửi cho lớp'}
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Link2 className="w-3.5 h-3.5" />}
                  <span>{copied ? (isEn ? 'Link copied' : 'Đã sao chép') : isEn ? 'Copy filter link' : 'Sao chép link bộ lọc'}</span>
                </button>
              </div>
            )}

            {paginatedTools.length > 0 ? (
              <>
                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3">
                  {paginatedTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <nav className="py-6 flex items-center justify-center gap-2 flex-wrap" aria-label={isEn ? 'Pagination' : 'Phân trang'}>
                    <button
                      disabled={currentPage <= 1}
                      onClick={() => setPage(currentPage - 1)}
                      aria-label={isEn ? 'Previous page' : 'Trang trước'}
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
                      aria-label={isEn ? 'Next page' : 'Trang sau'}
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
                  {isEn ? 'No matching AI tools found' : 'Không tìm thấy công cụ AI phù hợp'}
                </h3>
                <p className="text-xs text-ink-500 mt-1">
                  {isEn
                    ? 'Try removing a filter above, or search with a shorter keyword.'
                    : 'Thử bỏ bớt một bộ lọc ở trên, hoặc tìm với từ khóa ngắn hơn.'}
                </p>
                <button
                  onClick={handleClearFilters}
                  className="mt-4 px-5 py-2 bg-brand-600 text-white text-xs font-bold rounded-lg uppercase"
                >
                  {isEn ? 'Reset filters' : 'Xóa bộ lọc'}
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
