import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  ChevronRight,
  Compass,
  DollarSign,
  FlaskConical,
  Search,
  ShoppingBag,
  Target,
  Users,
} from 'lucide-react';
import { useTranslation } from '../../i18n';
import {
  getDailyCmoChallenge,
  SIM_LAB_CATALOG,
  type SimLabSlug,
} from '../../services/simEconomyService';

const LAB_ICONS: Record<SimLabSlug, React.ReactNode> = {
  'ngan-sach-da-kenh': <BarChart3 className="w-5 h-5 text-brand-600" />,
  'dau-thau-tim-kiem-seo': <Search className="w-5 h-5 text-sky-600" />,
  'san-tmdt-livestream': <ShoppingBag className="w-5 h-5 text-pink-600" />,
  'crm-giu-chan-ab-test': <Users className="w-5 h-5 text-teal-600" />,
  'chien-luoc-stp-4p': <Compass className="w-5 h-5 text-indigo-600" />,
  'dinh-gia-tam-ly': <DollarSign className="w-5 h-5 text-amber-600" />,
};

/** Giới thiệu 6 lab mô phỏng Marketing và thử thách CMO trong ngày. */
export const HomeSimLabs: React.FC = () => {
  const { tx } = useTranslation();
  const daily = useMemo(() => getDailyCmoChallenge(), []);

  return (
    <section
      aria-labelledby="home-sim-labs"
      className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-4 border-b border-slate-100 mb-5">
        <div>
          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-amber-300 text-ink-900 px-2 py-0.5 rounded">
            <FlaskConical className="w-3 h-3" />
            <span>{tx({ vi: 'Lab mô phỏng', en: 'Simulation labs', zh: '模拟实验室' })}</span>
          </span>
          <h2 id="home-sim-labs" className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight mt-1.5">
            {tx({
              vi: `Đóng vai CMO trong ${SIM_LAB_CATALOG.length} phòng lab mô phỏng`,
              en: `Play the CMO in ${SIM_LAB_CATALOG.length} marketing simulations`,
              zh: `在 ${SIM_LAB_CATALOG.length} 个营销模拟实验室中担任 CMO`,
            })}
          </h2>
          <p className="text-sm text-ink-600 mt-1 max-w-2xl">
            {tx({
              vi: 'Miễn phí. Mỗi lab dùng số liệu thị trường 2026, chấm điểm quyết định của bạn và ghi lại hạng S/A/B/C cùng huy hiệu.',
              en: 'Free to play. Each lab uses 2026 market data, scores your decisions and records your S/A/B/C rank and badges.',
              zh: '免费体验。每个实验室采用 2026 年市场数据，为您的决策评分并记录 S/A/B/C 等级与徽章。',
            })}
          </p>
        </div>

        <Link
          to={`/mo-phong-marketing/${daily.lab.slug}`}
          className="group shrink-0 lg:w-80 rounded-xl bg-gradient-to-br from-[#1c244b] to-[#046bd2] text-white p-4 hover:shadow-soft transition-shadow"
        >
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
            <Target className="w-3.5 h-3.5" />
            <span>{tx({ vi: 'Thử thách CMO hôm nay', en: "Today's CMO challenge", zh: '今日 CMO 挑战' })}</span>
          </span>
          <p className="text-sm font-bold mt-1 leading-snug line-clamp-2">
            {tx({ vi: daily.lab.titleVi, en: daily.lab.titleEn, zh: daily.lab.titleZh })}
          </p>
          <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-100 group-hover:text-white">
            {daily.completedToday
              ? tx({ vi: 'Đã hoàn thành, chơi lại', en: 'Done today, play again', zh: '今日已完成，再次挑战' })
              : tx({ vi: 'Bắt đầu thử thách', en: 'Start the challenge', zh: '开始挑战' })}
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </div>

      <div className="flex sm:grid overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-5 px-5 sm:mx-0 sm:px-0 pb-2 sm:pb-0 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {SIM_LAB_CATALOG.map((lab) => (
          <Link
            key={lab.slug}
            to={`/mo-phong-marketing/${lab.slug}`}
            className="group snap-start shrink-0 w-[82%] sm:w-auto rounded-xl border border-slate-200 p-4 hover:border-brand-400 hover:bg-brand-50/30 transition-colors flex flex-col"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 shrink-0 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center">
                {LAB_ICONS[lab.slug]}
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-ink-500">
                  {tx({ vi: lab.badgeVi, en: lab.badgeEn, zh: lab.badgeZh })} · {tx({ vi: lab.difficultyVi, en: lab.difficultyEn, zh: lab.difficultyZh })}
                </span>
                <h3 className="text-sm font-extrabold text-ink-900 leading-snug group-hover:text-brand-700 transition-colors">
                  {tx({ vi: lab.titleVi, en: lab.titleEn, zh: lab.titleZh })}
                </h3>
              </div>
            </div>
            <p className="text-xs text-ink-600 mt-2 leading-relaxed line-clamp-3">
              {tx({ vi: lab.shortDescVi, en: lab.shortDescEn, zh: lab.shortDescZh })}
            </p>
            <div className="mt-auto pt-3 flex flex-wrap gap-1">
              {lab.frameworks.slice(0, 3).map((f) => (
                <span
                  key={f}
                  className="text-[10px] font-semibold text-ink-700 bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5"
                >
                  {f}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      <div className="pt-4 text-right">
        <Link
          to="/mo-phong-marketing"
          className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline"
        >
          <span>{tx({ vi: 'Vào trang Lab mô phỏng', en: 'Open the simulation hub', zh: '进入模拟实验室中心' })}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
};
