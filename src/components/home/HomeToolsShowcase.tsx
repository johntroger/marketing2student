import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, ChevronRight, Wrench } from 'lucide-react';
import { ToolCard } from '../ToolCard';
import catalogStats from '../../data/catalogStats.json';
import homeHighlights from '../../data/homeHighlights.json';
import { useTranslation, localizeToolCategory } from '../../i18n';
import type { MarketingTool, ToolCategoryInfo } from '../../types';

type Hub = 'martech' | 'ai';

/** Một khối chung cho Sàn Công Cụ và Sàn AI Tools, chuyển qua lại bằng tab. */
export const HomeToolsShowcase: React.FC = () => {
  const { lang, tx } = useTranslation();
  const isLocalized = lang !== 'vi';
  const [hub, setHub] = useState<Hub>('martech');

  const featured = useMemo(
    () => ({
      martech: homeHighlights.featuredMartechTools as MarketingTool[],
      ai: homeHighlights.featuredAiTools as MarketingTool[],
    }),
    [],
  );
  const categories = useMemo(() => {
    const list = (hub === 'martech'
      ? homeHighlights.martechCategories
      : homeHighlights.aiCategories) as ToolCategoryInfo[];
    return isLocalized ? list.map((c) => localizeToolCategory(c, lang)) : list;
  }, [hub, isLocalized, lang]);

  const base = hub === 'martech' ? '/cong-cu' : '/ai-tools';
  const tabs: { id: Hub; label: string; icon: React.ReactNode }[] = [
    {
      id: 'martech',
      label: tx({
        vi: `Sàn Công Cụ (${catalogStats.marketingTools}+)`,
        en: `Martech Hub (${catalogStats.marketingTools}+)`,
        zh: `Martech 工具库（${catalogStats.marketingTools}+）`,
      }),
      icon: <Wrench className="w-4 h-4" />,
    },
    {
      id: 'ai',
      label: tx({
        vi: `Sàn AI Tools (${catalogStats.aiTools}+)`,
        en: `AI Tools Hub (${catalogStats.aiTools}+)`,
        zh: `AI 工具库（${catalogStats.aiTools}+）`,
      }),
      icon: <Bot className="w-4 h-4" />,
    },
  ];

  return (
    <section
      aria-labelledby="home-tools"
      className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 pb-4 border-b border-slate-100 mb-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider bg-brand-600 text-white px-2 py-0.5 rounded">
            {tx({ vi: 'Sàn công cụ', en: 'Tool hubs', zh: '工具平台' })}
          </span>
          <h2 id="home-tools" className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight mt-1.5">
            {tx({
              vi: 'Công cụ khuyên dùng cho sinh viên Marketing',
              en: 'Recommended tools for marketing students',
              zh: '推荐给市场营销学生的精选工具',
            })}
          </h2>
          <p className="text-sm text-ink-600 mt-1">
            {tx({
              vi: 'Mỗi công cụ ghi rõ bản miễn phí, ưu đãi sinh viên và giới hạn, đối chiếu với trang của nhà cung cấp.',
              en: 'Each tool lists its free tier, student perks and limits, checked against the vendor site.',
              zh: '每个工具均标注免费版、学生优惠与限制（详情支持英文版查看）。',
            })}
          </p>
        </div>
        <div role="tablist" aria-label={tx({ vi: 'Sàn công cụ', en: 'Tool hubs', zh: '工具平台' })} className="flex gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={hub === t.id}
              onClick={() => setHub(t.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold border transition-colors ${
                hub === t.id
                  ? 'bg-ink-900 text-white border-ink-900'
                  : 'bg-white text-ink-700 border-slate-200 hover:border-brand-400'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-3 snap-x -mx-1 px-1 [scrollbar-width:thin]">
        {categories.map((c) => (
          <Link
            key={c.id}
            to={hub === 'martech' ? `/cong-cu?cat=${c.slug}` : `/ai-tools?cat=${c.slug}`}
            className="shrink-0 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-ink-700 hover:border-brand-400 hover:text-brand-700 transition-colors whitespace-nowrap"
          >
            {c.name}
          </Link>
        ))}
      </div>

      <div role="tabpanel" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {featured[hub].map((tool, i) => (
          <div key={tool.id} className={`[&>*]:h-full ${i >= 4 ? 'hidden sm:block' : ''}`}>
            <ToolCard tool={tool} />
          </div>
        ))}
      </div>

      <div className="pt-4 text-right">
        <Link to={base} className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline">
          <span>
            {hub === 'martech'
              ? tx({ vi: 'Xem toàn bộ Sàn Công Cụ', en: 'Browse the whole Martech Hub', zh: '浏览全部 Martech 工具' })
              : tx({ vi: 'Xem toàn bộ Sàn AI Tools', en: 'Browse the whole AI Tools Hub', zh: '浏览全部 AI 工具' })}
          </span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
};
