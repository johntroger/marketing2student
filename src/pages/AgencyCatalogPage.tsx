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
  Building2,
  GraduationCap,
  MapPin,
  Globe2,
  Users,
  Link2,
  Wrench,
  Bot,
} from 'lucide-react';
import { AgencyCard } from '../components/AgencyCard';
import { agencies, agencyCategories } from '../data/agencies';
import { marketingTools } from '../data/tools';
import { aiTools } from '../data/aiTools';
import { useSEO } from '../utils/useSEO';
import { matchAgency } from '../utils/search';
import { Agency, AgencyCity, AgencySize, AgencyType } from '../types';
import { useTranslation } from '../i18n';

const CITY_OPTIONS: AgencyCity[] = ['TP.HCM', 'Hà Nội', 'Đà Nẵng', 'Toàn quốc'];
const TYPE_OPTIONS: AgencyType[] = [
  'Global Network',
  'Local Independent',
  'Holding Group',
  'Regional Network',
];
const SIZE_OPTIONS: AgencySize[] = ['Large (200+)', 'Mid-size (50–200)', 'Boutique (< 50)'];
const SORT_OPTIONS = ['featured', 'name', 'oldest', 'size'] as const;
type SortKey = (typeof SORT_OPTIONS)[number];
type FlagKey = 'featured' | 'intern';
type GroupKey = 'cat' | 'city' | 'type' | 'size' | FlagKey;

interface Filters {
  q: string;
  cat: string[];
  city: string[];
  type: string[];
  size: string[];
  featured: boolean;
  intern: boolean;
}

const splitParam = (v: string | null) =>
  v
    ? v
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean)
    : [];

const sizeRank = (s: AgencySize) =>
  s === 'Large (200+)' ? 0 : s === 'Mid-size (50–200)' ? 1 : 2;

function agencyHasCategory(a: Agency, catSlug: string): boolean {
  return a.categorySlug === catSlug || Boolean(a.secondaryCategories?.includes(catSlug as Agency['categorySlug']));
}

function matchesFilters(a: Agency, filters: Filters, searchOk: boolean, skip?: GroupKey): boolean {
  if (!searchOk) return false;
  if (skip !== 'cat' && filters.cat.length && !filters.cat.some((c) => agencyHasCategory(a, c))) return false;
  if (skip !== 'city' && filters.city.length && !filters.city.some((c) => a.cities.includes(c as AgencyCity))) return false;
  if (skip !== 'type' && filters.type.length && !filters.type.includes(a.agencyType)) return false;
  if (skip !== 'size' && filters.size.length && !filters.size.includes(a.companySize)) return false;
  if (skip !== 'featured' && filters.featured && !a.featured) return false;
  if (skip !== 'intern' && filters.intern && !a.hiringInterns) return false;
  return true;
}

const CheckBox: React.FC<{ on: boolean }> = ({ on }) => (
  <span
    className={`w-3.5 h-3.5 border rounded flex items-center justify-center shrink-0 ${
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

const GroupTitle: React.FC<{
  vi: string;
  en: string;
  zh: string;
  selected?: number;
  onClear?: () => void;
  tx: <T,>(v: { vi: T; en: T; zh?: T }) => T;
}> = ({ vi, en, zh, selected, onClear, tx }) => (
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

export const AgencyCatalogPage: React.FC = () => {
  const { tx } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [showAllCats, setShowAllCats] = useState(false);
  const [copied, setCopied] = useState(false);
  const itemsPerPage = 24;

  const filters: Filters = useMemo(
    () => ({
      q: searchParams.get('q') || '',
      cat: splitParam(searchParams.get('cat')),
      city: splitParam(searchParams.get('city')),
      type: splitParam(searchParams.get('type')),
      size: splitParam(searchParams.get('size')),
      featured: searchParams.get('featured') === '1',
      intern: searchParams.get('intern') === '1',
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

  const toggleListValue = (key: 'cat' | 'city' | 'type' | 'size', value: string) =>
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

  const searchMap = useMemo(() => {
    const map = new Map<number, boolean>();
    for (const a of agencies) {
      map.set(a.id, matchAgency(a, filters.q));
    }
    return map;
  }, [filters.q]);

  const filteredAgencies = useMemo(() => {
    const list = agencies.filter((a) => matchesFilters(a, filters, Boolean(searchMap.get(a.id))));
    const sorted = [...list];
    if (sortBy === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    } else if (sortBy === 'oldest') {
      sorted.sort((a, b) => (a.foundedYear || 2099) - (b.foundedYear || 2099));
    } else if (sortBy === 'size') {
      sorted.sort((a, b) => sizeRank(a.companySize) - sizeRank(b.companySize) || a.name.localeCompare(b.name, 'vi'));
    } else {
      sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.id - b.id);
    }
    return sorted;
  }, [filters, searchMap, sortBy]);

  const counts = useMemo(() => {
    const cat: Record<string, number> = {};
    const city: Record<string, number> = {};
    const type: Record<string, number> = {};
    const size: Record<string, number> = {};
    let featured = 0;
    let intern = 0;

    for (const a of agencies) {
      const sOk = Boolean(searchMap.get(a.id));
      if (matchesFilters(a, filters, sOk, 'cat')) {
        const allCats = new Set<string>([a.categorySlug, ...(a.secondaryCategories || [])]);
        for (const c of allCats) {
          cat[c] = (cat[c] || 0) + 1;
        }
      }
      if (matchesFilters(a, filters, sOk, 'city')) {
        for (const c of a.cities) {
          city[c] = (city[c] || 0) + 1;
        }
      }
      if (matchesFilters(a, filters, sOk, 'type')) {
        type[a.agencyType] = (type[a.agencyType] || 0) + 1;
      }
      if (matchesFilters(a, filters, sOk, 'size')) {
        size[a.companySize] = (size[a.companySize] || 0) + 1;
      }
      if (matchesFilters(a, filters, sOk, 'featured') && a.featured) featured += 1;
      if (matchesFilters(a, filters, sOk, 'intern') && a.hiringInterns) intern += 1;
    }

    return { cat, city, type, size, featured, intern };
  }, [filters, searchMap]);

  const totalPages = Math.max(1, Math.ceil(filteredAgencies.length / itemsPerPage));
  const currentPage = Math.min(Math.max(1, Number.isNaN(pageParam) ? 1 : pageParam), totalPages);
  const paginatedAgencies = filteredAgencies.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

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

  const flagMeta: Record<FlagKey, { vi: string; en: string; zh: string; hint: { vi: string; en: string; zh: string }; icon: React.ReactNode }> = {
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
  };

  const catName = (slug: string) => {
    const found = agencyCategories.find((c) => c.slug === slug);
    return found ? tx({ vi: found.shortName, en: found.shortNameEn, zh: found.shortNameZh || found.shortNameEn }) : slug;
  };

  const activeChips = [
    ...(filters.q ? [{ key: 'q', label: `"${filters.q}"`, onRemove: () => { setSearchInput(''); updateParams((p) => p.delete('q')); } }] : []),
    ...filters.cat.map((v) => ({ key: `cat-${v}`, label: catName(v), onRemove: () => toggleListValue('cat', v) })),
    ...filters.city.map((v) => ({ key: `city-${v}`, label: cityLabel(v as AgencyCity), onRemove: () => toggleListValue('city', v) })),
    ...filters.type.map((v) => ({ key: `type-${v}`, label: v, onRemove: () => toggleListValue('type', v) })),
    ...filters.size.map((v) => ({ key: `size-${v}`, label: v, onRemove: () => toggleListValue('size', v) })),
    ...(['featured', 'intern'] as FlagKey[])
      .filter((k) => filters[k])
      .map((k) => ({ key: k, label: tx(flagMeta[k]), onRemove: () => toggleFlag(k) })),
  ];
  const hasActiveFilters = activeChips.length > 0;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard error */
    }
  };

  const clearGroup = (key: 'cat' | 'city' | 'type' | 'size') => updateParams((p) => p.delete(key));

  const visibleCats = showAllCats
    ? agencyCategories
    : agencyCategories.filter((c, i) => i < 7 || filters.cat.includes(c.slug));

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: tx({
          vi: `Sàn Agency Truyền thông, Quảng cáo & Marketing Việt Nam (${agencies.length}+)`,
          en: `Vietnam Marketing & Advertising Agency Directory (${agencies.length}+)`,
          zh: `越南营销与广告 Agency 名录 (${agencies.length}+)`,
        }),
        description: tx({
          vi: 'Tổng hợp hơn 60 công ty Agency truyền thông, quảng cáo, sáng tạo, digital, PR, media, branding, SEO, sự kiện và sản xuất phim hàng đầu tại Việt Nam kèm link website chính thức.',
          en: 'Curated directory of Vietnam’s leading Creative, Digital, Performance, PR, Media, Branding, SEO, Social/KOL, Event, and Production agencies with official links.',
          zh: '精选越南领先的创意、数字、效果广告、PR、媒介、品牌、SEO、社媒/达人、活动与影视制作代理机构，附官方网址。',
        }),
        url: 'https://marketing2student.com/san-agency',
        numberOfItems: agencies.length,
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
      vi: `Sàn Agency Việt Nam (${agencies.length}+ Công Ty Truyền Thông, Quảng Cáo & Marketing) | Marketing2Student`,
      en: `Vietnam Marketing & Advertising Agency Directory (${agencies.length}+) | Marketing2Student`,
      zh: `越南营销与广告代理商目录（${agencies.length}+） | Marketing2Student`,
    }),
    description: tx({
      vi: `Tra cứu ${agencies.length}+ công ty Agency truyền thông, quảng cáo, digital marketing, PR, media, branding, SEO, sự kiện và production house uy tín tại Việt Nam kèm giới thiệu và link website chính thức.`,
      en: `Explore ${agencies.length}+ top advertising, PR, digital, media, branding, SEO, and event agencies in Vietnam with overview, services, internship tips, and official websites.`,
      zh: `浏览越南 ${agencies.length}+ 家顶尖广告、公关、数字营销、媒介、品牌、SEO 与活动策划机构，附简介、实习建议与官网链接。`,
    }),
    canonicalUrl: 'https://marketing2student.com/san-agency',
    jsonLdSchemas: jsonLd,
  });

  const FilterSidebar = (
    <div className="space-y-5 text-ink-800">
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2 font-extrabold text-xs uppercase tracking-wider text-ink-900">
          <Filter className="w-4 h-4 text-brand-600" />
          <span>{tx({ vi: 'BỘ LỌC AGENCY', en: 'AGENCY FILTERS', zh: '代理商筛选' })}</span>
        </div>
        {hasActiveFilters && (
          <button type="button" onClick={handleClearFilters} className="text-[10px] font-bold text-rose-600 hover:underline">
            {tx({ vi: 'Xóa tất cả', en: 'Reset all', zh: '重置全部' })}
          </button>
        )}
      </div>

      {/* Quick flags */}
      <div>
        <GroupTitle tx={tx} vi="Ưu Tiên Chọn Lọc" en="Highlights" zh="精选筛选" />
        <div className="space-y-1 text-xs">
          {(['featured', 'intern'] as FlagKey[]).map((k) => (
            <OptionRow
              key={k}
              on={filters[k]}
              count={counts[k]}
              onClick={() => toggleFlag(k)}
              title={tx(flagMeta[k].hint)}
              label={
                <span className="inline-flex items-center gap-1.5">
                  {flagMeta[k].icon}
                  {tx(flagMeta[k])}
                </span>
              }
            />
          ))}
        </div>
      </div>

      {/* Specialty Category */}
      <div className="pt-3 border-t border-slate-200">
        <GroupTitle
          tx={tx}
          vi="Chuyên Môn Chính"
          en="Specialty"
          zh="核心专长"
          selected={filters.cat.length}
          onClear={() => clearGroup('cat')}
        />
        <div className="space-y-1 text-xs">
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
        </div>
      </div>

      {/* City / Location */}
      <div className="pt-3 border-t border-slate-200">
        <GroupTitle
          tx={tx}
          vi="Khu Vực Hoạt Động"
          en="City / Region"
          zh="城市 / 区域"
          selected={filters.city.length}
          onClear={() => clearGroup('city')}
        />
        <div className="space-y-1 text-xs">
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
        </div>
      </div>

      {/* Agency Type */}
      <div className="pt-3 border-t border-slate-200">
        <GroupTitle
          tx={tx}
          vi="Loại Hình Agency"
          en="Agency Type"
          zh="机构类型"
          selected={filters.type.length}
          onClear={() => clearGroup('type')}
        />
        <div className="space-y-1 text-xs">
          {TYPE_OPTIONS.map((t) => (
            <OptionRow
              key={t}
              on={filters.type.includes(t)}
              count={counts.type[t] || 0}
              onClick={() => toggleListValue('type', t)}
              label={typeLabel(t)}
            />
          ))}
        </div>
      </div>

      {/* Company Size */}
      <div className="pt-3 border-t border-slate-200">
        <GroupTitle
          tx={tx}
          vi="Quy Mô Nhân Sự"
          en="Company Size"
          zh="公司规模"
          selected={filters.size.length}
          onClear={() => clearGroup('size')}
        />
        <div className="space-y-1 text-xs">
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
        </div>
      </div>

      {/* Cross-links to sibling hubs */}
      <div className="pt-4 border-t border-slate-200 space-y-2.5">
        <Link
          to="/cong-cu"
          className="block p-3 rounded-xl bg-gradient-to-br from-[#0B2545] to-[#146EBE] text-white shadow-xs hover:opacity-95 transition-opacity space-y-1"
        >
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5 text-sky-300" />
              <span>{tx({ vi: `Sàn Công Cụ (${marketingTools.length}+)`, en: `MarTech Hub (${marketingTools.length}+)`, zh: `营销工具库（${marketingTools.length}+）` })}</span>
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
              <span>{tx({ vi: `Sàn AI Tools (${aiTools.length}+)`, en: `AI Tools Hub (${aiTools.length}+)`, zh: `AI 工具库（${aiTools.length}+）` })}</span>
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

  const sortLabels: Record<SortKey, { vi: string; en: string; zh: string }> = {
    featured: { vi: 'Nổi bật trước', en: 'Featured first', zh: '精选优先' },
    name: { vi: 'Tên A–Z', en: 'Name A–Z', zh: '名称 A–Z' },
    oldest: { vi: 'Lâu đời nhất', en: 'Oldest first', zh: '成立最早' },
    size: { vi: 'Quy mô lớn nhất', en: 'Largest first', zh: '规模最大' },
  };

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
                    vi: `${agencies.length} Agency Uy Tín • ${agencyCategories.length} Nhóm Chuyên Môn`,
                    en: `${agencies.length} Verified Agencies • ${agencyCategories.length} Specialties`,
                    zh: `${agencies.length} 家精选代理商 • ${agencyCategories.length} 大专业领域`,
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
                  vi: 'Tổng hợp các công ty Agency truyền thông, quảng cáo, sáng tạo, digital, PR, media, branding, SEO, sự kiện và production house hàng đầu tại Việt Nam — kèm giới thiệu sơ lược, định hướng thực tập và link website chính thức.',
                  en: 'Browse Vietnam’s leading Creative, Digital, Performance, PR, Media, Branding, SEO, Social/KOL, Event, and Production agencies — complete with concise profiles, internship guidance, and official website links.',
                  zh: '汇集越南顶尖创意、数字、效果、公关、媒介、品牌、SEO、社媒/KOL、活动及制作机构——提供简介、实习指引与官网直达。',
                })}
              </p>
            </div>

            {/* Search input */}
            <div className="w-full lg:w-[380px] shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-ink-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder={tx({
                    vi: 'Tìm tên agency, dịch vụ, khách hàng, TP...',
                    en: 'Search agency, service, client, city...',
                    zh: '搜索机构名称、服务、客户、城市...',
                  })}
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-brand-600 focus:ring-2 focus:ring-brand-100 text-xs sm:text-sm text-ink-900 placeholder:text-ink-400 outline-none transition-all"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput('');
                      updateParams((p) => p.delete('q'));
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-400 hover:text-ink-700"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mt-2 text-[11px] text-ink-500">
                <span className="font-semibold">{tx({ vi: 'Phổ biến:', en: 'Popular:', zh: '热门：' })}</span>
                {['Ogilvy', 'Dentsu', 'SEONGON', 'PMAX', 'Vero', 'Rice'].map((kw) => (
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

          {/* Quick horizontal specialty pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-4 mt-4 border-t border-slate-100 scrollbar-none">
            <button
              type="button"
              onClick={() => clearGroup('cat')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors border ${
                filters.cat.length === 0
                  ? 'bg-ink-900 text-white border-ink-900'
                  : 'bg-white text-ink-700 border-slate-200 hover:border-brand-400 hover:text-brand-700'
              }`}
            >
              {tx({ vi: `Tất cả (${agencies.length})`, en: `All (${agencies.length})`, zh: `全部（${agencies.length}）` })}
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
                  <span className={`ml-1 text-[10px] ${active ? 'text-brand-100' : 'text-ink-400'}`}>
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
          <aside className="hidden lg:block w-64 shrink-0 bg-white border border-slate-200/90 rounded-2xl p-4 shadow-soft sticky top-24">
            {FilterSidebar}
          </aside>

          {/* Right Results Area */}
          <div className="flex-1 min-w-0 w-full space-y-4">
            {/* Sort & Mobile Filter Toolbar */}
            <div className="bg-white border border-slate-200/90 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-2.5">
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
                    vi: <>Hiển thị <strong className="text-ink-900 tabular-nums">{filteredAgencies.length}</strong> / {agencies.length} agency</>,
                    en: <>Showing <strong className="text-ink-900 tabular-nums">{filteredAgencies.length}</strong> of {agencies.length} agencies</>,
                    zh: <>显示 <strong className="text-ink-900 tabular-nums">{filteredAgencies.length}</strong> / {agencies.length} 家机构</>,
                  })}
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg text-[11px]">
                  {SORT_OPTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSort(s)}
                      className={`px-2.5 py-1 rounded-md font-bold transition-colors ${
                        sortBy === s ? 'bg-white text-brand-700 shadow-2xs' : 'text-ink-600 hover:text-ink-900'
                      }`}
                    >
                      {tx(sortLabels[s])}
                    </button>
                  ))}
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

            {/* Grid of Agency Cards */}
            {paginatedAgencies.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
                {paginatedAgencies.map((agency) => (
                  <AgencyCard key={agency.id} agency={agency} />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
                <Globe2 className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-base font-extrabold text-ink-900">
                  {tx({ vi: 'Không tìm thấy agency phù hợp', en: 'No matching agencies found', zh: '未找到匹配机构' })}
                </h3>
                <p className="text-xs text-ink-500 max-w-md mx-auto">
                  {tx({
                    vi: 'Hãy thử đổi từ khóa tìm kiếm hoặc bỏ bớt một số bộ lọc ở cột bên trái.',
                    en: 'Try broadening your search keywords or resetting some filters.',
                    zh: '请尝试更换搜索关键词或清除部分筛选条件。',
                  })}
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{tx({ vi: 'Đặt lại tất cả bộ lọc', en: 'Reset all filters', zh: '重置全部筛选' })}</span>
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-1.5 pt-4">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage(currentPage - 1)}
                  className="p-2 rounded-lg border border-slate-200 bg-white text-ink-700 hover:border-brand-500 disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPage(p)}
                    className={`min-w-[36px] h-9 px-2.5 rounded-lg text-xs font-bold border transition-colors ${
                      p === currentPage
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'bg-white text-ink-700 border-slate-200 hover:border-brand-400'
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage(currentPage + 1)}
                  className="p-2 rounded-lg border border-slate-200 bg-white text-ink-700 hover:border-brand-500 disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink-900/50 backdrop-blur-xs lg:hidden flex"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            className="w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-extrabold text-sm text-ink-900">
                {tx({ vi: 'Lọc Agency', en: 'Filter Agencies', zh: '筛选代理商' })}
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-ink-600"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterSidebar}
          </div>
        </div>
      )}
    </div>
  );
};
