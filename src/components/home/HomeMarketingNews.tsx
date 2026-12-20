import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, ChevronRight, Clock, Newspaper, TrendingDown, TrendingUp } from 'lucide-react';
import { useTranslation } from '../../i18n';
import {
  CADENCE_META,
  getCadenceLabel,
  getMarketingNewsList,
} from '../../services/marketingNewsService';
import type { NewsCadence } from '../../types/news';

/** Khối Tin tức Marketing trên trang chủ (giữ nguyên giao diện cũ, tách thành component). */
export const HomeMarketingNews: React.FC = () => {
  const { lang, tx } = useTranslation();
  const latestMarketingNews = useMemo(() => getMarketingNewsList(lang).slice(0, 4), [lang]);

  return (
    <section className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 border-b border-slate-100 mb-5 gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#146EBE] px-2.5 py-0.5 rounded inline-flex items-center gap-1">
              <Newspaper className="w-3 h-3" />
              {tx({ vi: 'TIN TỨC MARKETING', en: 'MARKETING NEWS', zh: '营销资讯' })}
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight">
              {tx({
                vi: 'Bản Tin Thị Trường Marketing — Ngày, Tuần, Tháng, Năm',
                en: 'Marketing Briefings — Daily, Weekly, Monthly & Annual',
                zh: '市场营销简报 — 每日 / 每周 / 每月 / 年度',
              })}
            </h2>
          </div>
          <p className="text-xs text-ink-500 mt-1">
            {tx({
              vi: 'Tổng hợp dữ liệu chuẩn hóa kèm biểu đồ tương tác về Paid Media, Social Commerce, Hành vi tiêu dùng và AI MarTech.',
              en: 'Standardized data synthesis with interactive SVG charts across Paid Media, Social Commerce, Consumer Trends, and AI MarTech.',
              zh: '标准化数据汇总与交互式图表，覆盖 Paid Media、Social Commerce、消费趋势与 AI MarTech。',
            })}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {(['daily', 'weekly', 'monthly', 'yearly'] as NewsCadence[]).map((cad) => (
            <Link
              key={cad}
              to={CADENCE_META[cad].path}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-[#146EBE] hover:text-[#146EBE] text-[11px] font-bold text-ink-700 transition-colors"
            >
              {getCadenceLabel(cad, lang)}
            </Link>
          ))}
          <Link
            to="/tin-tuc-marketing"
            className="inline-flex items-center gap-1 text-xs font-bold text-white bg-[#146EBE] hover:bg-[#0f5ba0] px-3 py-1.5 rounded-lg transition-colors"
          >
            <span>{tx({ vi: 'Xem tất cả', en: 'View Hub', zh: '查看全部' })}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {latestMarketingNews.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {(() => {
            const lead = latestMarketingNews[0];
            const rest = latestMarketingNews.slice(1);
            return (
              <>
                <Link
                  to={`/tin-tuc-marketing/${lead.slug}`}
                  className={`${rest.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'} group rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-[#146EBE] p-5 flex flex-col justify-between gap-4 transition-all`}
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${CADENCE_META[lead.cadence].badgeClass}`}>
                        {getCadenceLabel(lead.cadence, lang, true)} • {lead.period_key}
                      </span>
                      <span className="text-ink-500 tabular-nums text-[11px]">{lead.published_at.slice(0, 10)}</span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-ink-500">
                        <Clock className="w-3 h-3" /> {lead.reading_minutes} {tx({ vi: 'phút', en: 'min', zh: '分钟' })}
                      </span>
                      {lead.chart_count > 0 && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-support-700 bg-support-50 px-2 py-0.5 rounded-full">
                          <BarChart3 className="w-3 h-3" />
                          {lead.chart_count} {tx({ vi: 'biểu đồ', en: 'charts', zh: '张图表' })}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-ink-900 group-hover:text-[#146EBE] leading-snug">
                      {lead.title}
                    </h3>
                    <p className="text-xs text-ink-600 leading-relaxed line-clamp-2">
                      {lead.tldr || lead.excerpt}
                    </p>
                  </div>

                  {lead.kpi_strip.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-200/70">
                      {lead.kpi_strip.slice(0, 4).map((kpi) => (
                        <div key={kpi.label} className="p-2 rounded-lg bg-white border border-slate-100">
                          <div className="text-[10px] text-ink-500 truncate">{kpi.label}</div>
                          <div className="font-mono text-xs sm:text-sm font-bold text-ink-900 tabular-nums">
                            {kpi.value}
                          </div>
                          {kpi.change && (
                            <div
                              className={`text-[10px] font-semibold inline-flex items-center gap-0.5 ${
                                kpi.trend === 'down'
                                  ? 'text-rose-600'
                                  : kpi.trend === 'up'
                                    ? 'text-emerald-600'
                                    : 'text-ink-500'
                              }`}
                            >
                              {kpi.trend === 'up' && <TrendingUp className="w-2.5 h-2.5 shrink-0" />}
                              {kpi.trend === 'down' && <TrendingDown className="w-2.5 h-2.5 shrink-0" />}
                              <span className="truncate">{kpi.change}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </Link>

                {rest.length > 0 && (
                  <div className="lg:col-span-5 flex flex-col gap-2.5">
                    {rest.map((item) => (
                      <Link
                        key={item.slug}
                        to={`/tin-tuc-marketing/${item.slug}`}
                        className="flex-1 rounded-xl border border-slate-200 bg-white hover:border-[#146EBE] p-3.5 flex flex-col justify-between gap-1.5 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${CADENCE_META[item.cadence].badgeClass}`}>
                            {getCadenceLabel(item.cadence, lang, true)} • {item.period_key}
                          </span>
                          <span className="text-[11px] text-ink-500 tabular-nums">{item.published_at.slice(0, 10)}</span>
                        </div>
                        <h3 className="text-xs sm:text-sm font-bold text-ink-900 hover:text-[#146EBE] line-clamp-2 leading-snug">
                          {item.title}
                        </h3>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            );
          })()}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-ink-500">
          {tx({
            vi: 'Chuyên mục Tin tức Marketing đã sẵn sàng — các bản tin định kỳ Ngày, Tuần, Tháng, Năm sẽ xuất hiện tại đây.',
            en: 'Marketing News hub is live — scheduled Daily, Weekly, Monthly, and Annual editions will appear here.',
            zh: '营销资讯中心已就绪 — 每日、每周、每月与年度简报将在此展示。',
          })}
        </div>
      )}
    </section>
  );
};
