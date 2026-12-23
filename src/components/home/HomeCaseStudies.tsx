import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, ChevronRight, RefreshCw, TrendingUp } from 'lucide-react';
import { useTranslation } from '../../i18n';
import catalogStats from '../../data/catalogStats.json';
import homeHighlights from '../../data/homeHighlights.json';

const SHOW = 4;

function dayIndex(): number {
  const now = new Date();
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
}

export const HomeCaseStudies: React.FC = () => {
  const { lang, tx } = useTranslation();
  const isLocalized = lang !== 'vi';
  const pool = homeHighlights.showcaseCaseStudies;
  // Đổi bộ 4 case mỗi ngày (theo ngày giờ máy người xem); nút "Bộ khác" xem tiếp trong ngày.
  const groupCount = Math.max(1, Math.floor(pool.length / SHOW));
  const [offset, setOffset] = useState(0);
  const group = (dayIndex() + offset) % groupCount;
  const showcase = useMemo(() => pool.slice(group * SHOW, group * SHOW + SHOW), [pool, group]);
  const vnCount = homeHighlights.caseStudyVnCount;
  const totalCases = catalogStats.caseStudies;

  return (
    <section
      aria-labelledby="home-case-studies"
      className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-100 mb-5">
        <div>
          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-rose-50 text-rose-800 border border-rose-200 px-2 py-0.5 rounded">
            <Briefcase className="w-3 h-3" />
            <span>{tx({ vi: 'Case study', en: 'Case study', zh: '经典案例' })}</span>
          </span>
          <h2 id="home-case-studies" className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight mt-1.5">
            {tx({
              vi: `${totalCases} chiến dịch để phân tích như một CMO`,
              en: `${totalCases} campaigns to analyse like a CMO`,
              zh: `${totalCases} 个经典营销战役供您像 CMO 一样剖析`,
            })}
          </h2>
          <p className="text-sm text-ink-600 mt-1">
            {tx({
              vi: `${vnCount} case Việt Nam và châu Á, còn lại là chiến dịch quốc tế, mỗi case có nguồn, tình huống CMO và dàn ý slide.`,
              en: `${vnCount} from Vietnam and Asia, the rest international, each with sources, a CMO dilemma and slide outline.`,
              zh: `涵盖 ${vnCount} 个越南与亚洲案例及全球经典案例，附来源、CMO 决策情景与 PPT 大纲。`,
            })}
          </p>
        </div>
        <div className="shrink-0 flex items-center gap-4">
          {groupCount > 1 && (
            <button
              type="button"
              onClick={() => setOffset((o) => o + 1)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-ink-700 hover:text-brand-700"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{tx({ vi: 'Bộ khác', en: 'Show others', zh: '换一组' })}</span>
            </button>
          )}
          <Link
            to="/case-study"
            className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline"
          >
            <span>{tx({ vi: 'Xem tất cả case study', en: 'All case studies', zh: '查看全部案例' })}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div aria-live="polite" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {showcase.map((item) => (
          <Link
            key={item.slug}
            to={`/case-study/${item.slug}`}
            className="group rounded-xl border border-slate-200 p-4 hover:border-brand-400 hover:bg-brand-50/30 transition-colors flex flex-col"
          >
            <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
              <span className="text-rose-700 truncate">
                {isLocalized ? item.categoryShortNameEn : item.categoryShortName}
              </span>
              <span className="text-ink-500 shrink-0">{item.eraOrYear}</span>
            </div>
            <p className="text-xs font-bold text-ink-500 mt-2">{item.brand}</p>
            <h3 className="text-sm font-extrabold text-ink-900 leading-snug mt-0.5 line-clamp-3 group-hover:text-brand-700 transition-colors">
              {isLocalized && item.titleEn ? item.titleEn : item.title}
            </h3>
            <p className="mt-auto pt-3 flex items-start gap-1.5 text-xs font-semibold text-emerald-700">
              <TrendingUp className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span className="line-clamp-2">
                {isLocalized && item.headlineMetricEn ? item.headlineMetricEn : item.headlineMetric}
              </span>
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};
