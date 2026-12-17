import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, ChevronRight, Wrench } from 'lucide-react';
import { ToolCard } from '../ToolCard';
import { marketingTools, toolCategories } from '../../data/tools';
import { aiTools, aiToolCategories } from '../../data/aiTools';
import { useTranslation, localizeToolCategory } from '../../i18n';

type Hub = 'martech' | 'ai';

/** Một khối chung cho Sàn Công Cụ và Sàn AI Tools, chuyển qua lại bằng tab. */
export const HomeToolsShowcase: React.FC = () => {
  const { lang, isEn } = useTranslation();
  const [hub, setHub] = useState<Hub>('martech');

  const featured = useMemo(
    () => ({
      martech: marketingTools.filter((t) => t.featured).slice(0, 8),
      ai: aiTools.filter((t) => t.featured).slice(0, 8),
    }),
    [],
  );
  const categories = useMemo(() => {
    const list = hub === 'martech' ? toolCategories : aiToolCategories;
    return isEn ? list.map((c) => localizeToolCategory(c, lang)) : list;
  }, [hub, isEn, lang]);

  const base = hub === 'martech' ? '/cong-cu' : '/ai-tools';
  const tabs: { id: Hub; label: string; icon: React.ReactNode }[] = [
    {
      id: 'martech',
      label: isEn ? `Martech Hub (${marketingTools.length}+)` : `Sàn Công Cụ (${marketingTools.length}+)`,
      icon: <Wrench className="w-4 h-4" />,
    },
    {
      id: 'ai',
      label: isEn ? `AI Tools Hub (${aiTools.length}+)` : `Sàn AI Tools (${aiTools.length}+)`,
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
            {isEn ? 'Tool hubs' : 'Sàn công cụ'}
          </span>
          <h2 id="home-tools" className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight mt-1.5">
            {isEn ? 'Recommended tools for marketing students' : 'Công cụ khuyên dùng cho sinh viên Marketing'}
          </h2>
          <p className="text-sm text-ink-600 mt-1">
            {isEn
              ? 'Each tool lists its free tier, student perks and limits, checked against the vendor site.'
              : 'Mỗi công cụ ghi rõ bản miễn phí, ưu đãi sinh viên và giới hạn, đối chiếu với trang của nhà cung cấp.'}
          </p>
        </div>
        <div role="tablist" aria-label={isEn ? 'Tool hubs' : 'Sàn công cụ'} className="flex gap-2">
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
              ? isEn ? 'Browse the whole Martech Hub' : 'Xem toàn bộ Sàn Công Cụ'
              : isEn ? 'Browse the whole AI Tools Hub' : 'Xem toàn bộ Sàn AI Tools'}
          </span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
};
