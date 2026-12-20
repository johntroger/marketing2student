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
  Wrench,
  Bot,
  Flag,
  GraduationCap,
  Award,
  Languages,
  Link2,
} from 'lucide-react';
import { ToolCard } from '../components/ToolCard';
import { marketingTools, toolCategories } from '../data/tools';
import { aiTools } from '../data/aiTools';
import {
  PLATFORM_OPTIONS,
  PlatformKey,
  getToolPlatforms,
  hasVietnameseUI,
  hasEduPerk,
  hasFreeCert,
} from '../data/tools/toolFacets';
import { useSEO } from '../utils/useSEO';
import { matchTool } from '../utils/search';
import { MarketingTool } from '../types';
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
type SortKey = (typeof SORT_OPTIONS)[number];
type FlagKey = 'picks' | 'edu' | 'cert' | 'vn';
type GroupKey = 'cat' | 'pricing' | 'level' | 'platform' | FlagKey;

interface Filters {
  q: string;
  cat: string[];
  pricing: string[];
  level: string[];
  platform: string[];
  picks: boolean;
  edu: boolean;
  cert: boolean;
  vn: boolean;
}

interface ToolFacet {
  tool: MarketingTool;
  platforms: PlatformKey[];
  vn: boolean;
  edu: boolean;
  cert: boolean;
}

const splitParam = (v: string | null) => (v ? v.split(',').map((x) => x.trim()).filter(Boolean) : []);

const freeRank = (p: string) => (p === 'Miễn phí 100%' ? 0 : p === 'Mã nguồn mở' ? 1 : p === 'Freemium' ? 2 : 3);

/** Kiểm tra một công cụ có khớp bộ lọc hay không; `skip` bỏ qua một nhóm để tính số lượng theo từng lựa chọn (faceted count). */
function matchesFilters(f: ToolFacet, filters: Filters, searchOk: boolean, skip?: GroupKey): boolean {
  const t = f.tool;
  if (!searchOk) return false;
  if (skip !== 'cat' && filters.cat.length && !filters.cat.includes(t.categorySlug)) return false;
  if (skip !== 'pricing' && filters.pricing.length && !filters.pricing.includes(t.pricing)) return false;
  if (skip !== 'level' && filters.level.length && !filters.level.includes(t.level)) return false;
  if (skip !== 'platform' && filters.platform.length && !filters.platform.some((p) => f.platforms.includes(p as PlatformKey)))
    return false;
  if (skip !== 'picks' && filters.picks && !t.featured) return false;
  if (skip !== 'edu' && filters.edu && !f.edu) return false;
  if (skip !== 'cert' && filters.cert && !f.cert) return false;
  if (skip !== 'vn' && filters.vn && !f.vn) return false;
  return true;
}

const toolFacets: ToolFacet[] = marketingTools.map((tool) => ({
  tool,
  platforms: getToolPlatforms(tool),
  vn: hasVietnameseUI(tool),
  edu: hasEduPerk(tool),
  cert: hasFreeCert(tool),
}));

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

const PLATFORM_ZH: Record<PlatformKey, string> = {
  web: 'Web / 云端',
  extension: '浏览器插件',
  mobile: '移动应用',
  desktop: '桌面客户端',
  wordpress: 'WordPress 插件',
  api: '支持 API / 集成',
};

const GroupTitle: React.FC<{ vi: string; en: string; zh: string; selected?: number; onClear?: () => void; tx: <T>(v: { vi: T; en: T; zh?: T }) => T }> = ({ vi, en, zh, selected, onClear, tx }) => (
  <div className="flex items-center justify-between mb-2">
    <h4 className="text-xs font-bold uppercase text-ink-900">
      {tx({ vi, en, zh })}
      {selected ? <span className="ml-1 text-brand-600">({selected})</span> : null}
    </h4>
    {selected && onClear ? (
      <button type="button" onClick={onClear} className="text-[10px] font-semibold text-ink-500 hover:text-brand-600">
        {tx({ vi: 'Bỏ chọn', en: 'Clear', zh: '清除' })}
      </button>
    ) : null}
  </div>
);

export const ToolsCatalogPage: React.FC = () => {
  const { lang, isEn, tx } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [showAllCats, setShowAllCats] = useState(false);
  const [copied, setCopied] = useState(false);
  const itemsPerPage = 24;

  // URL là nguồn sự thật duy nhất: mọi bộ lọc đều chia sẻ được qua đường dẫn.
  const filters: Filters = useMemo(
    () => ({
      q: searchParams.get('q') || '',
      cat: splitParam(searchParams.get('cat')),
      pricing: splitParam(searchParams.get('pricing')),
      level: splitParam(searchParams.get('level')),
      platform: splitParam(searchParams.get('platform')),
      picks: searchParams.get('picks') === '1',
      edu: searchParams.get('edu') === '1',
      cert: searchParams.get('cert') === '1',
      vn: searchParams.get('vn') === '1',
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

  const toggleListValue = (key: 'cat' | 'pricing' | 'level' | 'platform', value: string) =>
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
      vi: `Khám phá ${marketingTools.length}+ công cụ Digital Marketing, AI Content, SEO, Đo lường GA4 và Tự động hóa được ThS. Trần Thanh Tùng tuyển chọn và thẩm định cho sinh viên.`,
      en: `Explore ${marketingTools.length}+ EEAT-verified Digital Marketing, SEO, GA4 Analytics, Design, CRM, and Make-in-Vietnam tools curated by Tung Tran, MBA.`,
      zh: `探索 ${marketingTools.length}+ 款经 EEAT 审核的数字营销、SEO、GA4 分析、设计、CRM 及越南本土工具，由 Tran Thanh Tung (MBA) 精选。`,
    }),
    canonicalUrl: 'https://marketing2student.com/cong-cu',
    keywords: ['marketing tools', 'AI marketing tools', 'free SEO tools', 'GA4', 'Meta Ad Library', 'marketing2student'],
    jsonLdSchemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: tx({
          vi: 'Sàn Công Cụ Digital Marketing & AI Cho Sinh Viên — Marketing2Student',
          en: 'Digital Marketing & Martech Tools Directory — Marketing2Student',
          zh: '数字营销与 Martech 工具库 — Marketing2Student',
        }),
        description: tx({
          vi: `Danh mục ${marketingTools.length}+ công cụ Digital Marketing và AI đã qua thẩm định EEAT dành cho sinh viên và Marketer thực chiến.`,
          en: `Directory of ${marketingTools.length}+ EEAT-verified Digital Marketing and Analytics tools for students and practitioners.`,
          zh: `收录 ${marketingTools.length}+ 款经 EEAT 审核的数字营销与数据分析工具目录。`,
        }),
        url: 'https://marketing2student.com/cong-cu',
      },
    ],
  });

  // Kết quả tìm kiếm theo từ khóa (tính một lần cho mỗi từ khóa).
  const searchOk = useMemo(() => {
    const ok = new Set<number>();
    for (const f of toolFacets) {
      const t = f.tool;
      if (!filters.q || matchTool(t, filters.q) || (isEn && matchTool(localizeTool(t, lang), filters.q))) ok.add(t.id);
    }
    return ok;
  }, [filters.q, isEn, lang]);

  const filteredTools = useMemo(() => {
    const list = toolFacets.filter((f) => matchesFilters(f, filters, searchOk.has(f.tool.id))).map((f) => f.tool);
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
      pricing: {} as Record<string, number>,
      level: {} as Record<string, number>,
      platform: {} as Record<string, number>,
      picks: 0,
      edu: 0,
      cert: 0,
      vn: 0,
    };
    for (const f of toolFacets) {
      const ok = searchOk.has(f.tool.id);
      if (!ok) continue;
      const t = f.tool;
      if (matchesFilters(f, filters, ok, 'cat')) c.cat[t.categorySlug] = (c.cat[t.categorySlug] || 0) + 1;
      if (matchesFilters(f, filters, ok, 'pricing')) c.pricing[t.pricing] = (c.pricing[t.pricing] || 0) + 1;
      if (matchesFilters(f, filters, ok, 'level')) c.level[t.level] = (c.level[t.level] || 0) + 1;
      if (matchesFilters(f, filters, ok, 'platform')) f.platforms.forEach((p) => (c.platform[p] = (c.platform[p] || 0) + 1));
      if (t.featured && matchesFilters(f, filters, ok, 'picks')) c.picks++;
      if (f.edu && matchesFilters(f, filters, ok, 'edu')) c.edu++;
      if (f.cert && matchesFilters(f, filters, ok, 'cert')) c.cert++;
      if (f.vn && matchesFilters(f, filters, ok, 'vn')) c.vn++;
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
  const platformLabel = (k: string) => {
    const o = PLATFORM_OPTIONS.find((p) => p.key === k);
    return o ? tx({ vi: o.vi, en: o.en, zh: PLATFORM_ZH[o.key] || o.en }) : k;
  };

  const activeChips: { key: string; label: string; onRemove: () => void }[] = [
    ...(filters.q
      ? [{ key: 'q', label: `"${filters.q}"`, onRemove: () => { setSearchInput(''); updateParams((p) => p.delete('q')); } }]
      : []),
    ...filters.cat.map((v) => ({ key: `cat-${v}`, label: catName(v), onRemove: () => toggleListValue('cat', v) })),
    ...filters.pricing.map((v) => ({ key: `pr-${v}`, label: localizePricingLabel(v, lang), onRemove: () => toggleListValue('pricing', v) })),
    ...filters.level.map((v) => ({ key: `lv-${v}`, label: localizeLevelLabel(v, lang), onRemove: () => toggleListValue('level', v) })),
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

  const clearGroup = (key: 'cat' | 'pricing' | 'level' | 'platform') => updateParams((p) => p.delete(key));

  const sortedCats = [...localizedToolCats];
  const visibleCats = showAllCats ? sortedCats : sortedCats.filter((c, i) => i < 7 || filters.cat.includes(c.slug));

  const FilterSidebar = (
    <div className="space-y-5 text-ink-800">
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

      {/* Student essentials */}
      <div>
        <GroupTitle tx={tx} vi="Dành cho Sinh viên" en="For Students" zh="学生专属" />
        <div className="space-y-1 text-xs">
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
        </div>
      </div>

      {/* Category */}
      <div className="pt-3 border-t border-slate-200">
        <GroupTitle tx={tx} vi="Nhóm Công Cụ" en="Tool Category" zh="工具分类" selected={filters.cat.length} onClear={() => clearGroup('cat')} />
        <div className="space-y-1 text-xs">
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
        </div>
      </div>

      {/* Pricing */}
      <div className="pt-3 border-t border-slate-200">
        <GroupTitle tx={tx} vi="Chi Phí & Bản Quyền" en="Pricing & License" zh="价格与许可" selected={filters.pricing.length} onClear={() => clearGroup('pricing')} />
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

      {/* Level */}
      <div className="pt-3 border-t border-slate-200">
        <GroupTitle tx={tx} vi="Mức Độ Tiếp Cận" en="Difficulty Level" zh="上手难度" selected={filters.level.length} onClear={() => clearGroup('level')} />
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
        <GroupTitle tx={tx} vi="Nền Tảng Sử Dụng" en="Platform" zh="支持平台" selected={filters.platform.length} onClear={() => clearGroup('platform')} />
        <div className="space-y-1 text-xs">
          {PLATFORM_OPTIONS.map((p) => (
            <OptionRow
              key={p.key}
              on={filters.platform.includes(p.key)}
              count={counts.platform[p.key] || 0}
              onClick={() => toggleListValue('platform', p.key)}
              label={tx({ vi: p.vi, en: p.en, zh: PLATFORM_ZH[p.key] || p.en })}
            />
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200">
        <Link
          to="/ai-tools"
          className="block p-3 rounded-xl bg-gradient-to-br from-[#1c244b] to-[#046bd2] text-white shadow-xs hover:opacity-95 transition-opacity space-y-1"
        >
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="flex items-center gap-1.5">
              <Bot className="w-3.5 h-3.5 text-amber-300" />
              <span>{tx({ vi: `Sàn AI Tools (${aiTools.length}+)`, en: `AI Tools Hub (${aiTools.length}+)`, zh: `AI 工具库 (${aiTools.length}+)` })}</span>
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

  const vnCatOn = filters.cat.length === 1 && filters.cat[0] === 'vietnam-martech';
  const sortLabels: Record<SortKey, { vi: string; en: string; zh: string }> = {
    featured: { vi: 'Khuyên dùng trước', en: 'Student picks first', zh: '精选推荐优先' },
    free_first: { vi: 'Miễn phí lên trước', en: 'Free first', zh: '免费优先' },
    newest: { vi: 'Mới thêm gần đây', en: 'Recently added', zh: '最新收录' },
    name: { vi: 'Tên A–Z', en: 'Name A–Z', zh: '名称 A–Z' },
  };

  return (
    <div className="bg-surface-100 min-h-screen pb-16 text-ink-900">
      <div className="bg-white border-b border-slate-200/90 py-5 sm:py-7 shadow-xs">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2 text-xs text-ink-500 mb-3">
            <Link to="/" className="text-brand-600 hover:underline">{tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}</Link>
            <span>›</span>
            <span className="text-ink-900 font-bold">
              {tx({ vi: 'Sàn Công Cụ Marketing & AI', en: 'Marketing & Martech Tools Hub', zh: '营销与 Martech 工具库' })}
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
                  vi: `Tổng hợp, phân loại và thẩm định ${marketingTools.length}+ nền tảng SEO, Đo lường GA4, Thiết kế, TMĐT, Quảng cáo, PR & CRM — nói rõ chi phí, giới hạn bản miễn phí và mẹo áp dụng vào đồ án.`,
                  en: `Structured directory of ${marketingTools.length}+ SEO, GA4 Analytics, Design, E-commerce, Ads, PR & CRM platforms — documenting pricing, free-tier caps, and student project tips.`,
                  zh: `系统整理 ${marketingTools.length}+ 款 SEO、GA4 分析、设计、电商、广告、PR 与 CRM 平台，标明定价、免费额度与课程项目实用技巧。`,
                })}
              </p>
            </div>

            <div className="hidden md:flex items-center gap-3 bg-brand-50/80 p-3.5 rounded-xl border border-brand-200 self-start md:self-auto">
              <div className="text-center px-2">
                <div className="text-lg font-black text-brand-600">{marketingTools.length}+</div>
                <div className="text-[10px] uppercase text-ink-600 font-bold">
                  {tx({ vi: 'Công cụ chuẩn', en: 'Verified Tools', zh: '已验证工具' })}
                </div>
              </div>
              <div className="w-px h-8 bg-brand-200" />
              <div className="text-center px-2">
                <div className="text-lg font-black text-emerald-600">EEAT</div>
                <div className="text-[10px] uppercase text-ink-600 font-bold">
                  {tx({ vi: 'Minh bạch', en: 'Transparent', zh: '透明可信' })}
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
            <div className="bg-white border border-slate-200/90 rounded-xl p-3 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex w-full sm:w-auto items-center gap-2">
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
              <div className="relative flex-1 sm:w-96">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  aria-label={tx({ vi: 'Tìm công cụ', en: 'Search tools', zh: '搜索工具' })}
                  placeholder={tx({
                    vi: 'Tìm GA4, Canva, Semrush, Heatmap, CRM, khảo sát...',
                    en: 'Search GA4, Canva, Semrush, Heatmaps, CRM...',
                    zh: '搜索 GA4、Canva、Semrush、热力图、CRM...',
                  })}
                  className="w-full pl-9 pr-8 py-2 text-xs border border-slate-200 rounded-lg text-ink-900 focus:outline-none focus:border-brand-600"
                />
                {searchInput && (
                  <button
                    onClick={() => {
                      setSearchInput('');
                      updateParams((p) => p.delete('q'));
                    }}
                    aria-label={tx({ vi: 'Xóa từ khóa', en: 'Clear search', zh: '清除搜索' })}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              </div>
              <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-3 text-xs text-ink-500 font-medium">
                <span aria-live="polite">
                  {tx({ vi: 'Hiển thị ', en: 'Showing ', zh: '显示 ' })}
                  <span className="font-bold text-brand-600">{filteredTools.length}</span>
                  {tx({ vi: ` / ${marketingTools.length} công cụ`, en: ` of ${marketingTools.length} tools`, zh: ` / ${marketingTools.length} 款工具` })}
                </span>
                <label className="flex items-center gap-1.5">
                  <span className="hidden sm:inline">{tx({ vi: 'Sắp xếp:', en: 'Sort:', zh: '排序：' })}</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSort(e.target.value as SortKey)}
                    className="border border-slate-200 rounded-lg px-2 py-1.5 text-xs font-semibold text-ink-800 bg-white focus:outline-none focus:border-brand-600"
                  >
                    {SORT_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {tx(sortLabels[s])}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {/* Quick filters */}
            <div className="bg-slate-200/70 p-2.5 sm:p-3 rounded-lg flex flex-nowrap sm:flex-wrap items-center gap-2 text-xs overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <span className="hidden sm:inline text-ink-600 font-medium mr-1">{tx({ vi: 'Lọc nhanh:', en: 'Quick filters:', zh: '快速筛选：' })}</span>
              {(['picks', 'edu', 'cert', 'vn'] as FlagKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={filters[k]}
                  title={tx(flagMeta[k].hint)}
                  onClick={() => toggleFlag(k)}
                  className={`px-3 py-1.5 shrink-0 rounded font-semibold transition-all flex items-center gap-1 ${
                    filters[k] ? 'bg-brand-600 text-white shadow-xs' : 'bg-white text-ink-800 hover:text-brand-600'
                  }`}
                >
                  {flagMeta[k].icon}
                  <span>
                    {tx({ vi: flagMeta[k].vi, en: flagMeta[k].en, zh: flagMeta[k].zh })} ({counts[k]})
                  </span>
                </button>
              ))}
              <button
                type="button"
                aria-pressed={filters.pricing.length === 2 && filters.pricing.includes('Miễn phí 100%') && filters.pricing.includes('Mã nguồn mở')}
                onClick={() =>
                  updateParams((p) => {
                    const on = splitParam(p.get('pricing')).sort().join(',') === ['Miễn phí 100%', 'Mã nguồn mở'].sort().join(',');
                    if (on) p.delete('pricing');
                    else p.set('pricing', 'Miễn phí 100%,Mã nguồn mở');
                  })
                }
                className={`shrink-0 px-3 py-1.5 rounded font-semibold transition-all ${
                  filters.pricing.length === 2 && filters.pricing.includes('Miễn phí 100%') && filters.pricing.includes('Mã nguồn mở')
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                {tx({ vi: '0 đồng (miễn phí & mã nguồn mở)', en: '0 VND (free & open source)', zh: '免费与开源' })}
              </button>
              <button
                type="button"
                aria-pressed={vnCatOn}
                onClick={() =>
                  updateParams((p) => {
                    if (vnCatOn) p.delete('cat');
                    else p.set('cat', 'vietnam-martech');
                  })
                }
                className={`px-3 py-1.5 shrink-0 rounded font-bold transition-all flex items-center gap-1 sm:ml-auto ${
                  vnCatOn ? 'bg-rose-600 text-white shadow-xs' : 'bg-white text-rose-700 border border-rose-200 hover:bg-rose-50'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>
                  {tx({
                    vi: `Công cụ Việt Nam (${marketingTools.filter((t) => t.categorySlug === 'vietnam-martech').length})`,
                    en: `Make-in-VN (${marketingTools.filter((t) => t.categorySlug === 'vietnam-martech').length})`,
                    zh: `越南本土 (${marketingTools.filter((t) => t.categorySlug === 'vietnam-martech').length})`,
                  })}
                </span>
              </button>
            </div>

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

            {paginatedTools.length > 0 ? (
              <>
                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3">
                  {paginatedTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>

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
                    vi: 'Thử bỏ bớt một bộ lọc ở trên, hoặc tìm với từ khóa ngắn hơn.',
                    en: 'Try removing a filter above, or search with a shorter keyword.',
                    zh: '请尝试移除上方部分筛选条件，或使用更简短的关键词搜索。',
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
