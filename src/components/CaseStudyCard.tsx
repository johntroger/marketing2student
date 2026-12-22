import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Globe2, MapPin, TrendingUp, AlertTriangle, RefreshCw } from 'lucide-react';
import type { CaseStudyListItem } from '../types';
import { getCaseStudyCategoryById } from '../data/caseStudyMeta';
import { useTranslation } from '../i18n';

interface CaseStudyCardProps {
  item: CaseStudyListItem;
  variant?: 'grid' | 'list';
}

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ item, variant = 'grid' }) => {
  const { lang, tx } = useTranslation();
  const cat = getCaseStudyCategoryById(item.academicCategorySlug);

  const outcomeConfig = {
    iconic_success: {
      label: tx({ vi: 'Thành công biểu tượng', en: 'Iconic Success', zh: '标杆成功' }),
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      Icon: Award,
    },
    turnaround: {
      label: tx({ vi: 'Lội ngược dòng', en: 'Turnaround', zh: '逆转翻盘' }),
      badgeClass: 'bg-violet-50 text-violet-700 border-violet-200',
      Icon: RefreshCw,
    },
    classic_failure: {
      label: tx({ vi: 'Thất bại / Tái cấu trúc', en: 'Failure / Restructuring', zh: '失败 / 重组' }),
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      Icon: AlertTriangle,
    },
  }[item.outcome];

  const OutcomeIcon = outcomeConfig.Icon;
  const displayTitle =
    lang === 'zh'
      ? item.titleZh || item.titleEn || item.title
      : lang === 'en'
        ? item.titleEn || item.title
        : item.title;
  const displaySummary =
    lang === 'zh'
      ? item.executiveSummaryZh || item.executiveSummaryEn || item.executiveSummary
      : lang === 'en'
        ? item.executiveSummaryEn || item.executiveSummary
        : item.executiveSummary;
  const displayMetric =
    lang === 'zh'
      ? item.headlineMetricZh || item.headlineMetricEn || item.headlineMetric
      : lang === 'en'
        ? item.headlineMetricEn || item.headlineMetric
        : item.headlineMetric;
  const displayRegion =
    lang === 'zh'
      ? item.countryOrRegionZh || item.countryOrRegionEn || item.countryOrRegion
      : lang === 'en'
        ? item.countryOrRegionEn || item.countryOrRegion
        : item.countryOrRegion;
  const displayIndustry =
    lang === 'zh'
      ? item.industryZh || item.industryEn || item.industry
      : lang === 'en'
        ? item.industryEn || item.industry
        : item.industry;

  if (variant === 'list') {
    return (
      <Link
        to={`/case-study/${item.slug}`}
        className="group bg-white rounded-xl border border-slate-200/90 hover:border-brand-500/70 shadow-2xs hover:shadow-md transition-all duration-200 p-4 flex flex-col md:flex-row md:items-center gap-4"
      >
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-ink-900 text-white text-xs font-extrabold tracking-tight">
              {item.brand}
            </span>
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-bold ${outcomeConfig.badgeClass}`}>
              <OutcomeIcon className="w-3 h-3" />
              <span>{outcomeConfig.label}</span>
            </span>
            {cat && (
              <span className="px-2 py-0.5 rounded-md bg-brand-50 text-brand-700 border border-brand-200/70 text-[10px] font-bold">
                {tx({ vi: cat.shortName, en: cat.shortNameEn, zh: cat.shortNameZh || cat.shortNameEn })}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-500">
              {item.scope === 'vietnam-asia' ? (
                <MapPin className="w-3 h-3 text-rose-500 shrink-0" />
              ) : (
                <Globe2 className="w-3 h-3 text-brand-600 shrink-0" />
              )}
              <span>{displayRegion} • {item.eraOrYear}</span>
            </span>
            <span className="text-[11px] text-ink-400 hidden sm:inline">• {displayIndustry}</span>
          </div>

          <h3 className="text-sm sm:text-base font-extrabold text-ink-900 group-hover:text-brand-600 transition-colors leading-snug line-clamp-1">
            {displayTitle}
          </h3>

          <p className="text-xs text-ink-600 leading-relaxed line-clamp-2">
            {displaySummary}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {item.frameworksUsed.slice(0, 3).map((fw) => (
              <span
                key={fw}
                className="text-[10px] font-medium text-ink-600 bg-slate-100 px-2 py-0.5 rounded truncate max-w-[180px]"
              >
                {fw}
              </span>
            ))}
          </div>
        </div>

        <div className="md:w-64 shrink-0 flex flex-col justify-between gap-2.5 md:border-l md:border-slate-100 md:pl-4">
          <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-3 py-2 flex items-start gap-2">
            <TrendingUp className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5" />
            <span className="text-xs font-bold text-ink-900 line-clamp-2 leading-snug">{displayMetric}</span>
          </div>
          <span className="inline-flex items-center justify-end gap-1 text-xs font-bold text-brand-600 group-hover:translate-x-0.5 transition-transform">
            <span>{tx({ vi: 'Giải phẫu Case Study', en: 'Analyze Case Study', zh: '查看深度解析' })}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/case-study/${item.slug}`}
      className="group bg-white rounded-2xl border border-slate-200/90 hover:border-brand-500/70 shadow-xs hover:shadow-lg transition-all duration-200 p-5 flex flex-col justify-between"
    >
      <div>
        {/* Top Row: Brand + Scope + Outcome */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-ink-900 text-white text-xs font-extrabold tracking-tight shrink-0">
              {item.brand}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-500 truncate">
              {item.scope === 'vietnam-asia' ? (
                <MapPin className="w-3 h-3 text-rose-500 shrink-0" />
              ) : (
                <Globe2 className="w-3 h-3 text-brand-600 shrink-0" />
              )}
              <span className="truncate">{displayRegion} • {item.eraOrYear}</span>
            </span>
          </div>
        </div>

        {/* Outcome & Academic Category Badges */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-bold ${outcomeConfig.badgeClass}`}>
            <OutcomeIcon className="w-3 h-3" />
            <span>{outcomeConfig.label}</span>
          </span>
          {cat && (
            <span className="px-2 py-0.5 rounded-md bg-brand-50 text-brand-700 border border-brand-200/70 text-[10px] font-bold">
              {tx({ vi: cat.shortName, en: cat.shortNameEn, zh: cat.shortNameZh || cat.shortNameEn })}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-base font-extrabold text-ink-900 group-hover:text-brand-600 transition-colors leading-snug line-clamp-2 mb-2">
          {displayTitle}
        </h3>

        {/* Summary */}
        <p className="text-xs text-ink-600 leading-relaxed line-clamp-3 mb-3">
          {displaySummary}
        </p>

        {/* Headline Metric Highlight */}
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2 mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-brand-600 shrink-0" />
          <span className="text-xs font-bold text-ink-900 line-clamp-1">{displayMetric}</span>
        </div>
      </div>

      {/* Footer: Frameworks + Read CTA */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1 min-w-0">
          {item.frameworksUsed.slice(0, 2).map((fw) => (
            <span
              key={fw}
              className="text-[10px] font-medium text-ink-600 bg-slate-100 px-2 py-0.5 rounded truncate max-w-[145px]"
            >
              {fw}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 group-hover:translate-x-0.5 transition-transform shrink-0">
          <span>{tx({ vi: 'Giải phẫu', en: 'Analyze', zh: '查看解析' })}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
};
