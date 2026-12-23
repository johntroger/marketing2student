import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Building2, ChevronRight, Wrench } from 'lucide-react';
import { ToolCard } from '../ToolCard';
import { AgencyCard } from '../AgencyCard';
import catalogStats from '../../data/catalogStats.json';
import homeHighlights from '../../data/homeHighlights.json';
import { useTranslation, localizeToolCategory } from '../../i18n';
import type { AgencyCategoryInfo, AgencyListItem, ToolCategoryInfo, ToolListItem } from '../../types';

type Hub = 'martech' | 'ai' | 'agency';
type Chip = { slug: string; name: string };

/** Một khối chung cho Sàn Công Cụ, Sàn AI Tools và Sàn Agency, chuyển qua lại bằng tab. */
export const HomeToolsShowcase: React.FC = () => {
  const { lang, tx } = useTranslation();
  const isLocalized = lang !== 'vi';
  const [hub, setHub] = useState<Hub>('martech');

  // '' = Khuyên dùng (8 công cụ nổi bật); còn lại là slug nhóm, mỗi nhóm tối đa 4 công cụ.
  const [cat, setCat] = useState('');
  const categories: Chip[] = useMemo(() => {
    if (hub === 'agency') {
      return (homeHighlights.agencyCategories as AgencyCategoryInfo[]).map((c) => ({
        slug: c.slug,
        name: tx({ vi: c.name, en: c.nameEn, zh: c.nameZh || c.nameEn }),
      }));
    }
    const list = (hub === 'martech'
      ? homeHighlights.martechCategories
      : homeHighlights.aiCategories) as ToolCategoryInfo[];
    return isLocalized ? list.map((c) => localizeToolCategory(c, lang)) : list;
  }, [hub, isLocalized, lang, tx]);
  const tools = useMemo(() => {
    if (hub === 'agency') return [];
    if (!cat) {
      return (hub === 'martech' ? homeHighlights.featuredMartechTools : homeHighlights.featuredAiTools) as ToolListItem[];
    }
    const byCat = (hub === 'martech'
      ? homeHighlights.martechToolsByCategory
      : homeHighlights.aiToolsByCategory) as Record<string, ToolListItem[]>;
    return byCat[cat] ?? [];
  }, [hub, cat]);
  const agencies = useMemo(() => {
    if (hub !== 'agency') return [];
    if (!cat) return homeHighlights.featuredAgencies as AgencyListItem[];
    return ((homeHighlights.agenciesByCategory as Record<string, AgencyListItem[]>)[cat] ?? []);
  }, [hub, cat]);
  const selectHub = (next: Hub) => {
    setHub(next);
    setCat('');
  };

  const base = hub === 'martech' ? '/cong-cu' : hub === 'ai' ? '/ai-tools' : '/san-agency';
  const moreLink = cat ? `${base}?cat=${cat}` : base;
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
    {
      id: 'agency',
      label: tx({
        vi: `Sàn Agency (${catalogStats.agencies}+)`,
        en: `Agency Directory (${catalogStats.agencies}+)`,
        zh: `代理商目录（${catalogStats.agencies}+）`,
      }),
      icon: <Building2 className="w-4 h-4" />,
    },
  ];

  return (
    <section
      aria-labelledby="home-tools"
      className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 pb-4 border-b border-slate-100 mb-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider bg-brand-600 text-white px-2 py-0.5 rounded">
            {tx({ vi: 'Sàn công cụ & Agency', en: 'Tool & agency hubs', zh: '工具与代理商平台' })}
          </span>
          <h2 id="home-tools" className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight mt-1.5">
            {tx({
              vi: 'Công cụ khuyên dùng và agency để thực tập',
              en: 'Recommended tools and agencies to intern at',
              zh: '精选工具与可实习的代理商',
            })}
          </h2>
          <p className="text-sm text-ink-600 mt-1">
            {tx({
              vi: 'Công cụ ghi rõ bản miễn phí, ưu đãi sinh viên và giới hạn. Sàn Agency giúp tìm agency Việt Nam theo dịch vụ, thành phố và cơ hội thực tập.',
              en: 'Tools list free tiers, student perks and limits. The agency directory finds Vietnamese agencies by service, city and internship openings.',
              zh: '工具标注免费版、学生优惠与限制；代理商目录可按服务、城市与实习机会查找越南代理商。',
            })}
          </p>
        </div>
        <div role="tablist" aria-label={tx({ vi: 'Sàn công cụ', en: 'Tool hubs', zh: '工具平台' })} className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 w-full sm:w-fit">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={hub === t.id}
              onClick={() => selectHub(t.id)}
              className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                hub === t.id
                  ? 'bg-white text-ink-900 shadow-sm'
                  : 'text-ink-600 hover:text-ink-900'
              }`}
            >
              <span className="hidden sm:inline-flex">{t.icon}</span>
              <span>{t.label.replace(/\s*[（(].*$/, '')}</span>
              <span className="hidden sm:inline font-semibold opacity-70 tabular-nums">
                {t.label.match(/[（(](.*)[)）]/)?.[1]}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div
        role="group"
        aria-label={tx({ vi: 'Nhóm công cụ', en: 'Tool categories', zh: '工具分类' })}
        className="flex gap-2 overflow-x-auto pb-2 mb-3 snap-x -mx-1 px-1 [scrollbar-width:thin]"
      >
        {[{ slug: '', name: tx({ vi: 'Khuyên dùng', en: 'Top picks', zh: '精选推荐' }) }, ...categories].map((c) => {
          const active = cat === c.slug;
          return (
            <button
              key={c.slug || 'picks'}
              type="button"
              aria-pressed={active}
              onClick={() => setCat(c.slug)}
              className={`shrink-0 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-slate-50 text-ink-700 border-slate-200 hover:border-brand-400 hover:text-brand-700'
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" aria-live="polite" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {tools.map((tool, i) => (
          <div key={tool.id} className={`[&>*]:h-full ${i >= 4 ? 'hidden sm:block' : ''}`}>
            <ToolCard tool={tool} />
          </div>
        ))}
        {agencies.map((agency, i) => (
          <div key={agency.id} className={`[&>*]:h-full ${i >= 4 ? 'hidden sm:block' : ''}`}>
            <AgencyCard agency={agency} />
          </div>
        ))}
      </div>

      <div className="pt-4 text-right">
        <Link to={moreLink} className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline">
          <span>
            {cat
              ? tx({
                  vi: `Xem cả nhóm ${categories.find((c) => c.slug === cat)?.name ?? ''}`,
                  en: `See all in ${categories.find((c) => c.slug === cat)?.name ?? ''}`,
                  zh: `查看「${categories.find((c) => c.slug === cat)?.name ?? ''}」全部工具`,
                })
              : hub === 'martech'
                ? tx({ vi: 'Xem toàn bộ Sàn Công Cụ', en: 'Browse the whole Martech Hub', zh: '浏览全部 Martech 工具' })
                : hub === 'ai'
                  ? tx({ vi: 'Xem toàn bộ Sàn AI Tools', en: 'Browse the whole AI Tools Hub', zh: '浏览全部 AI 工具' })
                  : tx({ vi: 'Xem toàn bộ Sàn Agency', en: 'Browse the whole Agency Directory', zh: '浏览全部代理商' })}
          </span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
};
