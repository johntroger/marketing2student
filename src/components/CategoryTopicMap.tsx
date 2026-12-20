import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FlaskConical,
  Globe2,
  Map as MapIcon,
  Route,
  Swords,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import type { CategoryTopicMap as TopicMapData, TopicMapBranch, TopicMapLeaf } from '../data/topicMaps';
import { useTranslation } from '../i18n/LanguageContext';

const BRANCH_ICONS: Record<TopicMapBranch['iconName'], React.FC<{ className?: string }>> = {
  Globe2,
  Swords,
  Users,
  Route,
  FlaskConical,
  Wrench,
};

const BRANCH_TONES = [
  'bg-blue-50 text-blue-700 border-blue-200',
  'bg-rose-50 text-rose-700 border-rose-200',
  'bg-emerald-50 text-emerald-700 border-emerald-200',
  'bg-amber-50 text-amber-700 border-amber-200',
  'bg-violet-50 text-violet-700 border-violet-200',
  'bg-cyan-50 text-cyan-700 border-cyan-200',
];

interface CategoryTopicMapProps {
  map: TopicMapData;
  isEn: boolean;
  activeLeafId: string | null;
  countForLeaf: (leaf: TopicMapLeaf) => number;
  onSelectLeaf: (leafId: string | null) => void;
}

/** Trang hub dạng cây chủ đề, hiển thị trên đầu trang chuyên mục Blog có khai báo topic map. */
export const CategoryTopicMap: React.FC<CategoryTopicMapProps> = ({
  map,
  isEn: _isEn,
  activeLeafId,
  countForLeaf,
  onSelectLeaf,
}) => {
  const { tx } = useTranslation();
  const totalLeaves = map.branches.reduce((n, b) => n + b.leaves.length, 0);
  const coveredLeaves = map.branches.reduce(
    (n, b) => n + b.leaves.filter((l) => countForLeaf(l) > 0).length,
    0,
  );

  let active: { branch: TopicMapBranch; leaf: TopicMapLeaf; tone: string } | undefined;
  map.branches.forEach((branch, i) => {
    const leaf = branch.leaves.find((l) => l.id === activeLeafId);
    if (leaf) active = { branch, leaf, tone: BRANCH_TONES[i % BRANCH_TONES.length] };
  });

  return (
    <section
      aria-labelledby="topic-map-title"
      className="bg-white rounded-xl border border-slate-200 shadow-soft p-4 sm:p-6 space-y-5"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-brand-700 bg-brand-50 px-2.5 py-1 rounded border border-brand-200">
            <MapIcon className="w-3.5 h-3.5" />
            {tx({ vi: 'Bản đồ chủ đề', en: 'Topic map', zh: '主题地图' })}
          </span>
          <h2 id="topic-map-title" className="text-lg sm:text-xl font-extrabold text-ink-900 mt-2">
            {tx({ vi: map.title, en: map.titleEn, zh: map.titleZh || map.titleEn })}
          </h2>
          <p className="text-xs sm:text-sm text-ink-600 mt-1 max-w-3xl leading-relaxed">
            {tx({ vi: map.intro, en: map.introEn, zh: map.introZh || map.introEn })}
          </p>
        </div>
        <div className="flex items-center gap-3 text-center bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 self-start md:self-auto">
          <div className="px-1.5">
            <div className="text-base font-black text-ink-900">{map.branches.length}</div>
            <div className="text-[10px] uppercase font-bold text-ink-600">{tx({ vi: 'Nhánh', en: 'Branches', zh: '分支' })}</div>
          </div>
          <div className="w-px h-7 bg-slate-200" />
          <div className="px-1.5">
            <div className="text-base font-black text-ink-900">{totalLeaves}</div>
            <div className="text-[10px] uppercase font-bold text-ink-600">{tx({ vi: 'Chủ đề', en: 'Topics', zh: '主题' })}</div>
          </div>
          <div className="w-px h-7 bg-slate-200" />
          <div className="px-1.5">
            <div className="text-base font-black text-brand-600">{coveredLeaves}</div>
            <div className="text-[10px] uppercase font-bold text-ink-600">{tx({ vi: 'Đã có bài', en: 'With articles', zh: '已有文章' })}</div>
          </div>
        </div>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {map.branches.map((branch, i) => {
          const Icon = BRANCH_ICONS[branch.iconName];
          const tone = BRANCH_TONES[i % BRANCH_TONES.length];
          const isActiveBranch = active?.branch.id === branch.id;
          return (
            <li
              key={branch.id}
              id={`nhanh-${branch.id}`}
              className={`scroll-mt-44 rounded-xl border p-4 transition-colors ${
                isActiveBranch ? 'border-brand-300 bg-brand-50/40' : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className={`w-9 h-9 shrink-0 rounded-lg border flex items-center justify-center ${tone}`}>
                  <Icon className="w-[18px] h-[18px]" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold text-ink-900 leading-snug">
                    <span className="text-ink-400 mr-1">{i + 1}.</span>
                    {tx({ vi: branch.name, en: branch.nameEn, zh: branch.nameZh || branch.nameEn })}
                  </h3>
                  <p className="text-[11px] text-ink-600 leading-relaxed mt-0.5">
                    {tx({ vi: branch.summary, en: branch.summaryEn, zh: branch.summaryZh || branch.summaryEn })}
                  </p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-1.5 mt-3">
                {branch.leaves.map((leaf) => {
                  const count = countForLeaf(leaf);
                  const selected = leaf.id === activeLeafId;
                  return (
                    <li key={leaf.id}>
                      <button
                        type="button"
                        onClick={() => onSelectLeaf(selected ? null : leaf.id)}
                        aria-pressed={selected}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          selected
                            ? 'bg-brand-600 border-brand-600 text-white shadow-xs'
                            : count > 0
                              ? 'bg-white border-slate-300 text-ink-800 hover:border-brand-400 hover:text-brand-700'
                              : 'bg-slate-50 border-dashed border-slate-300 text-ink-500 hover:border-brand-400 hover:text-brand-700'
                        }`}
                      >
                        <span>{tx({ vi: leaf.name, en: leaf.nameEn, zh: leaf.nameZh || leaf.nameEn })}</span>
                        {count > 0 && (
                          <span
                            className={`min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-black flex items-center justify-center ${
                              selected ? 'bg-white/25 text-white' : 'bg-brand-100 text-brand-700'
                            }`}
                          >
                            {count}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ol>

      <p className="text-[11px] text-ink-500 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-100 border border-brand-300" />
          {tx({ vi: 'Con số = số bài đã có', en: 'Number = published articles', zh: '数字 = 已发布文章数' })}
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-50 border border-dashed border-slate-400" />
          {tx({ vi: 'Viền đứt = chưa có bài', en: 'Dashed = no articles yet', zh: '虚线 = 暂无文章' })}
        </span>
      </p>

      {active && (
        <div
          id="chu-de-dang-chon"
          className="rounded-xl border border-brand-200 bg-brand-50/50 p-4 sm:p-5 scroll-mt-44"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] text-ink-500 font-semibold">
                {tx({ vi: active.branch.name, en: active.branch.nameEn, zh: active.branch.nameZh || active.branch.nameEn })}
                <span className="mx-1">›</span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-ink-900">
                {tx({ vi: active.leaf.name, en: active.leaf.nameEn, zh: active.leaf.nameZh || active.leaf.nameEn })}
              </h3>
              <p className="text-xs sm:text-sm text-ink-700 mt-1 leading-relaxed max-w-3xl">
                {tx({ vi: active.leaf.summary, en: active.leaf.summaryEn, zh: active.leaf.summaryZh || active.leaf.summaryEn })}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectLeaf(null)}
              className="shrink-0 w-8 h-8 rounded-lg border border-slate-300 bg-white flex items-center justify-center text-ink-600 hover:text-brand-700"
              aria-label={tx({ vi: 'Bỏ chọn chủ đề', en: 'Clear topic', zh: '取消选择主题' })}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {active.leaf.tools && active.leaf.tools.length > 0 && (
            <div className="mt-4">
              <h4 className="text-[11px] font-black uppercase tracking-wider text-ink-700 mb-2">
                {tx({ vi: 'Công cụ thực hành', en: 'Tools to practise with', zh: '推荐练习工具' })}
              </h4>
              <ul className="flex flex-wrap gap-2">
                {active.leaf.tools.map((tool) => (
                  <li key={`${tool.section}-${tool.slug}`}>
                    <Link
                      to={`/${tool.section}/${tool.slug}`}
                      className="group inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-ink-800 hover:border-brand-400 hover:text-brand-700 shadow-2xs"
                    >
                      <span
                        className={`text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded ${
                          tool.section === 'ai-tools' ? 'bg-violet-100 text-violet-700' : 'bg-slate-100 text-ink-600'
                        }`}
                      >
                        {tool.section === 'ai-tools' ? 'AI' : 'Tool'}
                      </span>
                      <span>{tool.name}</span>
                      <ArrowRight className="w-3 h-3 opacity-50 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
