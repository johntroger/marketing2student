import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  FlaskConical,
  Globe2,
  Map as MapIcon,
  Route,
  Swords,
  Users,
  Wrench,
} from 'lucide-react';
import { useTranslation } from '../../i18n';
import { categoryTopicMaps, type TopicMapBranch } from '../../data/topicMaps';

const BRANCH_ICONS: Record<TopicMapBranch['iconName'], React.FC<{ className?: string }>> = {
  Globe2,
  Swords,
  Users,
  Route,
  FlaskConical,
  Wrench,
};

/** Giới thiệu các bản đồ chủ đề của Blog (Market & Customer Research, Chiến lược Digital Marketing). */
export const HomeResearchMaps: React.FC = () => {
  const { tx } = useTranslation();
  const [activeSlug, setActiveSlug] = useState(categoryTopicMaps[0]?.categorySlug ?? '');
  const map = categoryTopicMaps.find((m) => m.categorySlug === activeSlug) ?? categoryTopicMaps[0];
  if (!map) return null;

  return (
    <section
      aria-labelledby="home-topic-maps"
      className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 pb-4 border-b border-slate-100 mb-5">
        <div>
          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200 px-2 py-0.5 rounded">
            <MapIcon className="w-3 h-3" />
            <span>{tx({ vi: 'Lộ trình học', en: 'Learning paths', zh: '学习路径' })}</span>
          </span>
          <h2 id="home-topic-maps" className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight mt-1.5">
            {tx({
              vi: 'Học theo bản đồ chủ đề, không đọc tản mạn',
              en: 'Follow a topic map instead of random reading',
              zh: '按主题地图系统学习，告别碎片化阅读',
            })}
          </h2>
        </div>
        <div role="tablist" aria-label={tx({ vi: 'Bản đồ chủ đề', en: 'Topic maps', zh: '主题地图' })} className="flex flex-wrap gap-2">
          {categoryTopicMaps.map((m) => {
            const active = m.categorySlug === map.categorySlug;
            return (
              <button
                key={m.categorySlug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSlug(m.categorySlug)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                  active
                    ? 'bg-ink-900 text-white border-ink-900'
                    : 'bg-white text-ink-700 border-slate-200 hover:border-brand-400'
                }`}
              >
                {tx({ vi: m.title, en: m.titleEn, zh: m.titleZh || m.titleEn })}
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-sm text-ink-600 mb-4 max-w-3xl">{tx({ vi: map.intro, en: map.introEn, zh: map.introZh || map.introEn })}</p>

      <div role="tabpanel" className="flex sm:grid overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-5 px-5 sm:mx-0 sm:px-0 pb-2 sm:pb-0 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {map.branches.map((branch) => {
          const Icon = BRANCH_ICONS[branch.iconName] ?? Globe2;
          return (
            <div key={branch.id} className="snap-start shrink-0 w-[82%] sm:w-auto rounded-xl border border-slate-200 p-4 flex flex-col">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 shrink-0 rounded-lg bg-teal-50 border border-teal-200 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-teal-700" />
                </div>
                <h3 className="text-sm font-extrabold text-ink-900">{tx({ vi: branch.name, en: branch.nameEn, zh: branch.nameZh || branch.nameEn })}</h3>
              </div>
              <p className="text-xs text-ink-600 mt-2 leading-relaxed line-clamp-2">
                {tx({ vi: branch.summary, en: branch.summaryEn, zh: branch.summaryZh || branch.summaryEn })}
              </p>
              <div className="mt-auto pt-3 flex flex-wrap gap-1.5">
                {branch.leaves.slice(0, 4).map((leaf) => (
                  <Link
                    key={leaf.id}
                    to={`/category/${map.categorySlug}?chu-de=${leaf.id}`}
                    className="text-[11px] font-semibold text-teal-800 bg-teal-50/60 border border-teal-200 rounded-full px-2 py-0.5 hover:bg-teal-100 transition-colors"
                  >
                    {tx({ vi: leaf.name, en: leaf.nameEn, zh: leaf.nameZh || leaf.nameEn })}
                  </Link>
                ))}
                {branch.leaves.length > 4 && (
                  <span className="text-[11px] text-ink-500 px-1 py-0.5">+{branch.leaves.length - 4}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-4 text-right">
        <Link
          to={`/category/${map.categorySlug}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline"
        >
          <span>
            {tx({
              vi: `Mở toàn bộ ${map.title}`,
              en: `Open the full map: ${map.titleEn}`,
              zh: `查看完整地图：${map.titleZh || map.titleEn}`,
            })}
          </span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
};
