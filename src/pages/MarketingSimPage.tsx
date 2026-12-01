import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  Coins,
  Compass,
  DollarSign,
  FlaskConical,
  Search,
  ShoppingBag,
  Sparkles,
  Swords,
  Trophy,
  Users,
} from 'lucide-react';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import { getPointsState, POINTS_UPDATED_EVENT } from '../services/vnePointsService';
import {
  getDailyCmoChallenge,
  getSimProgress,
  SIM_COSTS,
  SIM_LAB_CATALOG,
  SIM_REWARDS,
  type SimLabSlug,
} from '../services/simEconomyService';

const LAB_ICONS: Record<SimLabSlug, React.ReactNode> = {
  'ngan-sach-da-kenh': <BarChart3 className="w-5 h-5 text-brand-600" />,
  'dau-thau-tim-kiem-seo': <Search className="w-5 h-5 text-sky-600" />,
  'san-tmdt-livestream': <ShoppingBag className="w-5 h-5 text-pink-600" />,
  'crm-giu-chan-ab-test': <Users className="w-5 h-5 text-teal-600" />,
  'chien-luoc-stp-4p': <Compass className="w-5 h-5 text-indigo-600" />,
  'dinh-gia-tam-ly': <DollarSign className="w-5 h-5 text-amber-600" />,
};

export const MarketingSimPage: React.FC = () => {
  const { isEn } = useTranslation();
  useSEO({
    title: isEn
      ? 'Marketing Simulation Hub (Digital & Strategy Labs) | Marketing2Student'
      : 'Trung tâm Mô phỏng Marketing & Digital Marketing (6 Phòng Lab) | Marketing2Student',
    description: isEn
      ? 'Practice Digital Marketing & Marketing Strategy across 6 interactive Simternship labs: MMM Budget, SEM/SEO Auction, Shopee/TikTok Mega Sale P&L, CRM RFM, STP 4Ps, and Pricing.'
      : 'Hệ sinh thái 6 Phòng Lab Mô phỏng Marketing thực chiến dùng VNE Points: Ngân sách MMM, Đấu thầu SEM/SEO, Sàn TMĐT Mega Sale, CRM & A/B Test, Chiến lược STP 4Ps và Định giá.',
    canonicalUrl: 'https://marketing2student.com/mo-phong-marketing',
  });

  const [points, setPoints] = useState(() => getPointsState());
  const [progress, setProgress] = useState(() => getSimProgress());
  const dailyChallenge = getDailyCmoChallenge();

  useEffect(() => {
    const sync = () => {
      setPoints(getPointsState());
      setProgress(getSimProgress());
    };
    window.addEventListener(POINTS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(POINTS_UPDATED_EVENT, sync);
  }, []);

  const digitalLabs = SIM_LAB_CATALOG.filter((l) => l.track === 'digital');
  const strategyLabs = SIM_LAB_CATALOG.filter((l) => l.track === 'strategy');

  return (
    <div className="bg-surface-100 min-h-screen py-8 text-ink-900">
      <div className="w-full px-4 sm:px-6 lg:px-10 space-y-8">
        {/* Hub Hero + VNE Wallet */}
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold">
                <FlaskConical className="w-3.5 h-3.5" />
                <span>Marketing Simulation Hub • 6 Interactive Labs</span>
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink-900">
                {isEn
                  ? 'Marketing & Digital Marketing Simulation Hub'
                  : 'Trung tâm Mô phỏng Marketing & Digital Marketing Thực chiến'}
              </h1>
              <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                {isEn
                  ? 'Run multi-round CMO campaigns powered by VNE Points. Experiment freely in Sandbox Mode (0 VNE) or enter Ranked CMO Campaigns (-20 VNE) to win up to +50 VNE, unlock Market Research Intel, and export Capstone Appendices.'
                  : 'Trải nghiệm nhập vai Giám đốc Marketing (CMO) qua 6 phòng Lab chuyên biệt. Thử nghiệm miễn phí ở chế độ Sandbox (0 VNE) hoặc dùng VNE Points khởi chạy Chiến dịch đa vòng (-20 VNE), mua Báo cáo Thị trường (-10 VNE), thắng thưởng tới +50 VNE và xuất Phụ lục Đồ án.'}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 min-w-[280px] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-ink-500 uppercase tracking-wider">
                  {isEn ? 'Your VNE Wallet' : 'Ví VNE Points'}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-brand-700">
                  <Award className="w-3.5 h-3.5" />
                  <span>{points.tierTitle}</span>
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <Coins className="w-6 h-6 text-amber-500 self-center" />
                <span className="text-3xl font-black text-ink-900">{points.totalPoints}</span>
                <span className="text-xs font-bold text-ink-500">VNE Points</span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-ink-600 pt-1 border-t border-slate-200">
                <span>Chiến dịch đã hoàn thành: <strong>{progress.completedCampaigns}</strong></span>
                <Link to="/web3" className="font-bold text-brand-600 hover:underline">
                  Ví &amp; NFT →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Daily CMO Challenge + VNE Tokenomics Strip */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-gradient-to-br from-brand-600 to-indigo-700 text-white rounded-2xl p-6 shadow-soft flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
                  <Trophy className="w-3.5 h-3.5 text-amber-300" />
                  <span>{isEn ? 'Daily CMO Challenge' : `Thử thách CMO Hàng ngày • ${dailyChallenge.dateKey}`}</span>
                </span>
                {dailyChallenge.completedToday && (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-[11px] font-bold">
                    Đã hoàn thành Hạng S hôm nay
                  </span>
                )}
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold">
                {isEn ? dailyChallenge.lab.titleEn : dailyChallenge.lab.titleVi}
              </h2>
              <p className="text-xs sm:text-sm text-white/85">
                Đạt Hạng S trong chế độ Chiến dịch CMO hôm nay để nhận ngay <strong>+{SIM_REWARDS.S} VNE Points</strong> và Huy hiệu <strong>CMO Daily Champion</strong>.
              </p>
            </div>
            <div>
              <Link
                to={`/mo-phong-marketing/${dailyChallenge.lab.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-brand-700 hover:bg-amber-50 text-xs font-extrabold transition-colors"
              >
                <span>{isEn ? 'Enter Today’s Lab' : 'Vào Phòng Lab Thử thách Ngay'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-soft p-6 space-y-3">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Cơ chế VNE Points trong Mô phỏng</span>
            </h2>
            <ul className="space-y-2 text-xs text-ink-600">
              <li className="flex justify-between">
                <span>• Chế độ Sandbox 1 kỳ (thử nghiệm):</span>
                <strong className="text-emerald-600">0 VNE (Miễn phí)</strong>
              </li>
              <li className="flex justify-between">
                <span>• Vé Chiến dịch CMO đa vòng:</span>
                <strong>-{SIM_COSTS.CAMPAIGN_ENTRY} VNE</strong>
              </li>
              <li className="flex justify-between">
                <span>• Mua Báo cáo Thị trường / Tối ưu Toán:</span>
                <strong>-{SIM_COSTS.MARKET_RESEARCH} VNE</strong>
              </li>
              <li className="flex justify-between">
                <span>• Xuất Phụ lục Đồ án (.md):</span>
                <strong>-{SIM_COSTS.CAPSTONE_EXPORT} VNE</strong>
              </li>
              <li className="flex justify-between pt-2 border-t border-slate-100">
                <span>• Thưởng Hạng B / A / S:</span>
                <strong className="text-brand-600">+{SIM_REWARDS.B} / +{SIM_REWARDS.A} / +{SIM_REWARDS.S} VNE</strong>
              </li>
            </ul>
            <div className="pt-1">
              <Link
                to="/luyen-tap"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:underline"
              >
                <Swords className="w-3.5 h-3.5" />
                <span>Thiếu VNE? Qua Đấu trường Luyện tập kiếm thêm →</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Track 1: Digital Marketing Labs */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-ink-900">
                Nhánh 1: Digital Marketing Thực chiến (4 Phòng Lab)
              </h2>
              <p className="text-xs text-ink-500">
                Phân bổ ngân sách, Đấu thầu SEM/SEO, P&amp;L Sàn TMĐT Shopee/TikTok Shop, và CRM RFM + A/B Testing.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {digitalLabs.map((lab) => {
              const bestGrade = progress.bestGrades[lab.slug];
              const bestScore = progress.bestScores[lab.slug];
              return (
                <Link
                  key={lab.slug}
                  to={`/mo-phong-marketing/${lab.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200 hover:border-brand-500 shadow-soft p-6 flex flex-col justify-between gap-4 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                          {LAB_ICONS[lab.slug]}
                        </div>
                        <div>
                          <span className="text-[11px] font-bold text-brand-600 uppercase">
                            {isEn ? lab.badgeEn : lab.badgeVi}
                          </span>
                          <div className="text-[11px] text-ink-500">
                            {isEn ? lab.roundsLabelEn : lab.roundsLabelVi}
                          </div>
                        </div>
                      </div>
                      {bestGrade && (
                        <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-extrabold">
                          Hạng {bestGrade} ({bestScore}/100)
                        </span>
                      )}
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-ink-900 group-hover:text-brand-600 transition-colors">
                      {isEn ? lab.titleEn : lab.titleVi}
                    </h3>
                    <p className="text-xs text-ink-600 leading-relaxed">
                      {isEn ? lab.shortDescEn : lab.shortDescVi}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1.5">
                      {lab.frameworks.map((fw) => (
                        <span
                          key={fw}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-ink-600 text-[10px] font-semibold"
                        >
                          {fw}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-brand-600 inline-flex items-center gap-1">
                      <span>Mở Lab</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Track 2: Strategic Marketing Labs */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-ink-900">
              Nhánh 2: Marketing Chiến lược &amp; Nền tảng (2 Phòng Lab)
            </h2>
            <p className="text-xs text-ink-500">
              Phục vụ Nguyên lý Marketing, Quản trị Thương hiệu &amp; Chiến lược Giá: Bản đồ Nhận thức STP, 4Ps, Chim mồi &amp; Price War.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {strategyLabs.map((lab) => {
              const bestGrade = progress.bestGrades[lab.slug];
              const bestScore = progress.bestScores[lab.slug];
              return (
                <Link
                  key={lab.slug}
                  to={`/mo-phong-marketing/${lab.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200 hover:border-brand-500 shadow-soft p-6 flex flex-col justify-between gap-4 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                          {LAB_ICONS[lab.slug]}
                        </div>
                        <div>
                          <span className="text-[11px] font-bold text-indigo-600 uppercase">
                            {isEn ? lab.badgeEn : lab.badgeVi}
                          </span>
                          <div className="text-[11px] text-ink-500">
                            {isEn ? lab.roundsLabelEn : lab.roundsLabelVi}
                          </div>
                        </div>
                      </div>
                      {bestGrade && (
                        <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-extrabold">
                          Hạng {bestGrade} ({bestScore}/100)
                        </span>
                      )}
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-ink-900 group-hover:text-brand-600 transition-colors">
                      {isEn ? lab.titleEn : lab.titleVi}
                    </h3>
                    <p className="text-xs text-ink-600 leading-relaxed">
                      {isEn ? lab.shortDescEn : lab.shortDescVi}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1.5">
                      {lab.frameworks.map((fw) => (
                        <span
                          key={fw}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-ink-600 text-[10px] font-semibold"
                        >
                          {fw}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-brand-600 inline-flex items-center gap-1">
                      <span>Mở Lab</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
