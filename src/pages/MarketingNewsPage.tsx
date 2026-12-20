import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  ChevronRight,
  Clock,
  Newspaper,
  Search,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { useTranslation } from '../i18n';
import { useSEO } from '../utils/useSEO';
import type { LocalizedMarketingNewsItem, MarketingNewsFocusTag, NewsCadence } from '../types/news';
import {
  CADENCE_META,
  FOCUS_TAG_ORDER,
  MARKETING_FOCUS_TAGS,
  getCadenceLabel,
  getMarketingNewsList,
} from '../services/marketingNewsService';
import { NewsSidebarShell, type SidebarNavGroup } from '../components/news/NewsSidebarShell';

export const MarketingNewsPage: React.FC<{ cadenceFilter?: NewsCadence }> = ({ cadenceFilter }) => {
  const { lang, tx } = useTranslation();
  const [query, setQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<MarketingNewsFocusTag | 'all'>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');

  const allNewsPosts = useMemo(() => getMarketingNewsList(lang), [lang]);

  const latestByCadence = useMemo(() => {
    const map: Partial<Record<NewsCadence, LocalizedMarketingNewsItem>> = {};
    for (const p of allNewsPosts) {
      if (p.cadence && !map[p.cadence]) map[p.cadence] = p;
    }
    return map;
  }, [allNewsPosts]);

  const availableYears = useMemo(() => {
    const set = new Set<string>();
    for (const p of allNewsPosts) {
      const y = p.period_key?.slice(0, 4) || p.published_at.slice(0, 4);
      if (y) set.add(y);
    }
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [allNewsPosts]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allNewsPosts.filter((p) => {
      if (cadenceFilter && p.cadence !== cadenceFilter) return false;
      if (selectedTag !== 'all' && !(p.focus_tags || []).includes(selectedTag)) return false;
      if (selectedYear !== 'all') {
        const y = p.period_key?.slice(0, 4) || p.published_at.slice(0, 4);
        if (y !== selectedYear) return false;
      }
      if (q) {
        const hay = `${p.title} ${p.tldr} ${p.excerpt} ${p.period_key}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allNewsPosts, cadenceFilter, selectedTag, selectedYear, query]);

  const pageTitle = cadenceFilter
    ? `${getCadenceLabel(cadenceFilter, lang)} — ${tx({ vi: 'Tin tức Marketing', en: 'Marketing News', zh: '营销资讯' })}`
    : tx({
        vi: 'Tin tức Marketing — Tổng hợp Ngày, Tuần, Tháng, Năm',
        en: 'Marketing News — Daily, Weekly, Monthly & Annual Briefings',
        zh: '营销资讯 — 每日 / 每周 / 每月 / 年度数据综述',
      });

  const canonicalPath = cadenceFilter ? CADENCE_META[cadenceFilter].path : '/tin-tuc-marketing';

  useSEO({
    title: `${pageTitle} | Marketing2Student`,
    description: tx({
      vi: 'Tổng hợp và phân tích Tin tức Marketing theo chu kỳ Ngày, Tuần, Tháng, Năm: hành vi tiêu dùng, Paid Media, Social Commerce, Thương hiệu và AI MarTech kèm biểu đồ tương tác.',
      en: 'Structured synthesis of Vietnam and global Marketing, Paid Media, Social Commerce, and AI MarTech trends across Daily, Weekly, Monthly, and Annual cadences with interactive charts.',
      zh: '按日、周、月、年四大周期汇总分析越南及全球营销、付费媒体、社交电商与 AI MarTech 趋势，附交互式图表。',
    }),
    canonicalUrl: `https://marketing2student.com${canonicalPath}`,
    keywords: [
      'tin tức marketing',
      'marketing news vietnam',
      'bản tin marketing',
      'social commerce',
      'ai martech',
      'marketing2student',
    ],
    jsonLdSchemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: pageTitle,
        url: `https://marketing2student.com${canonicalPath}`,
        publisher: { '@type': 'Organization', name: 'Marketing2Student' },
      },
    ],
  });

  const heroLead = latestByCadence.daily || allNewsPosts[0];
  const pinnedCadences: NewsCadence[] = ['weekly', 'monthly', 'yearly'];

  const cadenceCounts = useMemo(() => {
    const counts: Record<NewsCadence, number> = { daily: 0, weekly: 0, monthly: 0, yearly: 0 };
    for (const p of allNewsPosts) {
      if (p.cadence in counts) counts[p.cadence] += 1;
    }
    return counts;
  }, [allNewsPosts]);

  const tagCounts = useMemo(() => {
    const counts: Partial<Record<MarketingNewsFocusTag, number>> = {};
    for (const p of allNewsPosts) {
      if (cadenceFilter && p.cadence !== cadenceFilter) continue;
      for (const t of p.focus_tags || []) {
        if (t in MARKETING_FOCUS_TAGS) {
          counts[t] = (counts[t] || 0) + 1;
        }
      }
    }
    return counts;
  }, [allNewsPosts, cadenceFilter]);

  const sidebarGroups: SidebarNavGroup[] = [
    {
      label: tx({ vi: 'Chu kỳ tổng hợp', en: 'Reporting Cadence', zh: '报告周期' }),
      items: [
        {
          id: 'all-cadences',
          to: '/tin-tuc-marketing',
          title: tx({ vi: 'Tất cả chu kỳ', en: 'All Cadences', zh: '全部周期' }),
          accentColor: '#146EBE',
          active: !cadenceFilter,
          count: allNewsPosts.length,
        },
        (['daily', 'weekly', 'monthly', 'yearly'] as NewsCadence[]).map((cad) => ({
          id: cad,
          to: CADENCE_META[cad].path,
          title: getCadenceLabel(cad, lang),
          accentColor: CADENCE_META[cad].accentColor,
          active: cadenceFilter === cad,
          count: cadenceCounts[cad],
        })),
      ].flat(),
    },
    {
      label: tx({ vi: 'Chủ đề Marketing', en: 'Marketing Focus Topics', zh: '营销焦点主题' }),
      items: [
        {
          id: 'tag-all',
          onClick: () => setSelectedTag('all'),
          title: tx({ vi: 'Mọi chủ đề Marketing', en: 'All Marketing Topics', zh: '全部营销主题' }),
          accentColor: '#64748B',
          active: selectedTag === 'all',
        },
        ...FOCUS_TAG_ORDER.map((tag) => ({
          id: `tag-${tag}`,
          onClick: () => setSelectedTag(tag),
          title: tx({
            vi: MARKETING_FOCUS_TAGS[tag].vi,
            en: MARKETING_FOCUS_TAGS[tag].en,
            zh: MARKETING_FOCUS_TAGS[tag].zh,
          }),
          accentColor: MARKETING_FOCUS_TAGS[tag].color,
          active: selectedTag === tag,
          count: tagCounts[tag] || 0,
        })),
      ],
    },
  ];

  const heroBanner = (
    <section className="rounded-2xl bg-gradient-to-r from-[#1c244b] via-[#1e3a8a] to-[#0F766E] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
      <div className="space-y-2.5 max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-200">
          <Link to="/" className="hover:underline">
            {tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/tin-tuc-marketing" className="hover:underline">
            {tx({ vi: 'Tin tức Marketing', en: 'Marketing News', zh: '营销资讯' })}
          </Link>
          {cadenceFilter && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-semibold text-white">{getCadenceLabel(cadenceFilter, lang)}</span>
            </>
          )}
        </nav>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold uppercase tracking-wider">
          <BarChart3 className="w-3.5 h-3.5 text-amber-300" />
          {tx({
            vi: 'Dữ liệu chuẩn hóa • Biểu đồ tương tác • 4 Chu kỳ',
            en: 'Standardized Data • Interactive Charts • 4 Cadences',
            zh: '标准化数据 • 交互式图表 • 4 大周期',
          })}
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-snug">
          {pageTitle}
        </h1>

        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
          {tx({
            vi: 'Hệ thống bản tin tổng hợp Marketing theo cấu trúc Ngày – Tuần – Tháng – Năm, cập nhật hành vi tiêu dùng, Paid Media, Social Commerce, chiến dịch thương hiệu và AI MarTech kèm biểu đồ dữ liệu trực quan.',
            en: 'Structured synthesis of Vietnam and regional marketing shifts across Daily, Weekly, Monthly, and Annual cadences — covering consumer trends, Paid Media, Social Commerce, Brand campaigns, and AI MarTech.',
            zh: '按日、周、月、年四大周期系统整理越南及全球市场营销动态，涵盖消费者行为、Paid Media、Social Commerce、品牌战役与 AI MarTech（含交互图表，详情内容支持英文版）。',
          })}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <Link
          to="/case-study"
          className="px-4 py-2.5 rounded-xl bg-white text-[#1c244b] hover:bg-sky-50 text-xs font-bold inline-flex items-center gap-1.5 transition-colors shadow-xs"
        >
          {tx({ vi: 'Case Study Kinh điển', en: 'Classic Case Studies', zh: '经典案例库' })}
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          to="/ai-lab"
          className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
        >
          {tx({ vi: 'Phòng Lab AI Marketing', en: 'AI Marketing Lab', zh: 'AI 营销实验室' })}
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );

  return (
    <NewsSidebarShell
      sidebarTitle={tx({ vi: 'Tin tức Marketing', en: 'Marketing News', zh: '营销资讯' })}
      groups={sidebarGroups}
      topBanner={heroBanner}
    >
      {/* Tier 1: Multi-Cadence Spotlight Bento */}
      {!cadenceFilter && allNewsPosts.length > 0 && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {heroLead && (
            <Link
              to={`/tin-tuc-marketing/${heroLead.slug}`}
              className="lg:col-span-8 group rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[#146EBE] hover:shadow-card-hover transition-all"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${CADENCE_META[heroLead.cadence].badgeClass}`}
                  >
                    {getCadenceLabel(heroLead.cadence, lang, true)} • {heroLead.period_key}
                  </span>
                  <span className="text-ink-500 tabular-nums">{heroLead.published_at.slice(0, 10)}</span>
                  {heroLead.chart_count > 0 && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-support-700 bg-support-50 px-2 py-0.5 rounded-full">
                      <BarChart3 className="w-3 h-3" />
                      {heroLead.chart_count} {tx({ vi: 'biểu đồ', en: 'charts', zh: '张图表' })}
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-ink-900 group-hover:text-[#146EBE] transition-colors leading-snug">
                  {heroLead.title}
                </h2>
                <p className="text-xs sm:text-sm text-ink-600 leading-relaxed line-clamp-3">
                  {heroLead.tldr || heroLead.excerpt}
                </p>
              </div>

              {heroLead.kpi_strip.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-slate-100">
                  {heroLead.kpi_strip.slice(0, 4).map((kpi) => (
                    <div key={kpi.label} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="text-[10px] text-ink-500 truncate">{kpi.label}</div>
                      <div className="font-mono text-sm font-bold text-ink-900 tabular-nums mt-0.5">{kpi.value}</div>
                      {kpi.change && (
                        <div
                          className={`text-[10px] font-semibold inline-flex items-center gap-0.5 mt-0.5 ${
                            kpi.trend === 'down'
                              ? 'text-rose-600'
                              : kpi.trend === 'up'
                                ? 'text-emerald-600'
                                : 'text-ink-500'
                          }`}
                        >
                          {kpi.trend === 'up' && <TrendingUp className="w-3 h-3 shrink-0" />}
                          {kpi.trend === 'down' && <TrendingDown className="w-3 h-3 shrink-0" />}
                          <span className="truncate">{kpi.change}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </Link>
          )}

          <div className="lg:col-span-4 flex flex-col gap-3">
            {pinnedCadences.map((cad) => {
              const item = latestByCadence[cad];
              const meta = CADENCE_META[cad];
              return item ? (
                <Link
                  key={cad}
                  to={`/tin-tuc-marketing/${item.slug}`}
                  className="flex-1 rounded-xl border border-slate-200 bg-white p-4 hover:border-[#146EBE] transition-colors flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${meta.badgeClass}`}>
                      {getCadenceLabel(cad, lang, true)} • {item.period_key}
                    </span>
                    <span className="text-[11px] text-ink-500 tabular-nums">{item.published_at.slice(0, 10)}</span>
                  </div>
                  <h3 className="text-sm font-bold text-ink-900 line-clamp-2 leading-snug hover:text-[#146EBE]">
                    {item.title}
                  </h3>
                </Link>
              ) : (
                <Link
                  key={cad}
                  to={meta.path}
                  className="flex-1 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4 flex flex-col justify-center gap-1 hover:border-[#146EBE] transition-colors"
                >
                  <span className={`self-start px-2 py-0.5 rounded-full border text-[10px] font-bold ${meta.badgeClass}`}>
                    {getCadenceLabel(cad, lang)}
                  </span>
                  <span className="text-xs text-ink-500">
                    {tx({
                      vi: 'Sẵn sàng đón bản tin định kỳ đầu tiên',
                      en: 'Ready for first scheduled edition',
                      zh: '首期定期简报即将发布',
                    })}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Tier 2: Compact Search & Year Filter Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-600">
          <span className="font-bold text-ink-900">
            {cadenceFilter ? getCadenceLabel(cadenceFilter, lang) : tx({ vi: 'Tất cả chu kỳ', en: 'All Cadences', zh: '全部周期' })}
          </span>
          {selectedTag !== 'all' && (
            <>
              <span>•</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#146EBE]/10 text-[#146EBE] font-semibold inline-flex items-center gap-1.5">
                {tx(MARKETING_FOCUS_TAGS[selectedTag])}
                <button
                  type="button"
                  onClick={() => setSelectedTag('all')}
                  aria-label={tx({ vi: 'Bỏ lọc chủ đề', en: 'Clear topic filter', zh: '清除主题筛选' })}
                  className="hover:text-rose-600 font-bold cursor-pointer"
                >
                  ×
                </button>
              </span>
            </>
          )}
          <span>•</span>
          <span className="font-mono tabular-nums">
            {filteredPosts.length} {tx({ vi: 'bản tin', en: 'briefings', zh: '期简报' })}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {availableYears.length > 0 && (
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              aria-label={tx({ vi: 'Lọc theo năm', en: 'Filter by year', zh: '按年份筛选' })}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-ink-800"
            >
              <option value="all">{tx({ vi: 'Mọi năm', en: 'All years', zh: '全部年份' })}</option>
              {availableYears.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          )}

          <div className="relative flex-1 sm:w-64">
            <Search className="w-3.5 h-3.5 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tx({ vi: 'Tìm theo kỳ hoặc từ khóa...', en: 'Search period or keyword...', zh: '按周期或关键词搜索...' })}
              className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs text-ink-900 placeholder:text-ink-400 focus:outline-none focus:border-[#146EBE]"
            />
          </div>
        </div>
      </section>

      {/* Tier 3: Briefings Grid */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
          <Calendar className="w-8 h-8 text-[#146EBE] mx-auto opacity-80" />
          <h2 className="text-lg font-extrabold text-ink-900">
            {tx({
              vi: 'Chưa có bản tin phù hợp trong bộ lọc hiện tại',
              en: 'No matching marketing briefings found',
              zh: '当前筛选条件下暂无匹配简报',
            })}
          </h2>
          <p className="text-xs text-ink-500 max-w-md mx-auto">
            {tx({
              vi: 'Khung chuyên mục Tin tức Marketing đã sẵn sàng. Các bản tin tổng hợp Ngày, Tuần, Tháng, Năm có kèm biểu đồ sẽ xuất hiện tại đây ngay sau khi xuất bản.',
              en: 'The Marketing News framework is active. Daily, Weekly, Monthly, and Annual synthesis reports with interactive charts will appear here once published.',
              zh: '营销资讯专栏已就绪，包含交互式图表的日、周、月、年汇总报告发布后将显示于此。',
            })}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPosts.map((post) => {
            const cadMeta = CADENCE_META[post.cadence];
            return (
              <Link
                key={post.slug}
                to={`/tin-tuc-marketing/${post.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-[#146EBE] hover:shadow-card-hover flex flex-col transition-all"
              >
                {post.featured_image ? (
                  <div className="h-44 bg-slate-100 overflow-hidden">
                    <img
                      src={post.featured_image}
                      alt={post.featured_image_alt || post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="h-28 bg-gradient-to-br from-[#1c244b] via-[#1e3a8a] to-[#0F766E] p-4 flex items-end justify-between text-white">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold bg-white/15 px-2.5 py-1 rounded-full">
                      <Newspaper className="w-3.5 h-3.5 text-amber-300" />
                      <span>{post.period_key}</span>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-sky-200">
                      Marketing2Student
                    </span>
                  </div>
                )}

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-500 tabular-nums">
                      <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${cadMeta.badgeClass}`}>
                        {getCadenceLabel(post.cadence, lang, true)} • {post.period_key}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.reading_minutes} {tx({ vi: 'phút', en: 'min', zh: '分钟' })}
                      </span>
                    </div>

                    <h2 className="text-base font-extrabold text-ink-900 group-hover:text-[#146EBE] line-clamp-2 leading-snug">
                      {post.title}
                    </h2>

                    <p className="text-xs text-ink-600 line-clamp-3 leading-relaxed">
                      {post.tldr || post.excerpt}
                    </p>

                    {post.kpi_strip.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        {post.kpi_strip.slice(0, 2).map((k) => (
                          <div
                            key={k.label}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-100"
                          >
                            <div className="text-[10px] text-ink-500 truncate">{k.label}</div>
                            <div className="font-mono text-xs font-bold text-ink-900 tabular-nums">{k.value}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-bold text-[#146EBE] inline-flex items-center gap-1">
                      {tx({ vi: 'Đọc phân tích', en: 'Read briefing', zh: '阅读简报' })} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    {post.chart_count > 0 && (
                      <span className="text-[11px] font-semibold text-ink-500 inline-flex items-center gap-1">
                        <BarChart3 className="w-3.5 h-3.5 text-support-600" />
                        {post.chart_count} {tx({ vi: 'biểu đồ', en: 'charts', zh: '张图表' })}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </NewsSidebarShell>
  );
};
