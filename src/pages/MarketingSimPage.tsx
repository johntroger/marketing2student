import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  Compass,
  DollarSign,
  FlaskConical,
  History,
  Search,
  ShoppingBag,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import { getSimSaveInfo } from '../components/sim/useSimCore';
import { AI_UPDATED_EVENT, getUserAIConfig } from '../services/userAIService';
import {
  getDailyCmoChallenge,
  getSimProgress,
  SIM_LAB_CATALOG,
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
      : '6 phòng Lab mô phỏng Marketing thực chiến, miễn phí: Ngân sách MMM, Đấu thầu SEM/SEO, Sàn TMĐT Mega Sale, CRM & A/B Test, Chiến lược STP 4Ps và Định giá. Tự tạo báo cáo AI từ số liệu bằng API key của bạn.',
    canonicalUrl: 'https://marketing2student.com/mo-phong-marketing',
  });

  const [progress, setProgress] = useState(() => getSimProgress());
  const [hasKey, setHasKey] = useState(() => Boolean(getUserAIConfig().apiKey));
  const dailyChallenge = getDailyCmoChallenge();
  const bestCount = Object.keys(progress.bestGrades).length;
  const readSaves = () =>
    Object.fromEntries(
      SIM_LAB_CATALOG.map((l) => {
        const info = getSimSaveInfo(l.slug);
        // Bài đã xong chiến dịch thì không gắn nhãn "Đang làm dở".
        return [l.slug, info && !info.label.startsWith('đã có kết quả') ? info : null];
      }),
    ) as Record<SimLabSlug, ReturnType<typeof getSimSaveInfo>>;
  const [saves, setSaves] = useState(readSaves);
  const badgeLabel = (b: string) => {
    const m = /^Hạng S: (.+)$/.exec(b);
    const lab = m ? SIM_LAB_CATALOG.find((l) => l.slug === m[1]) : undefined;
    if (lab) return `${isEn ? 'Grade S' : 'Hạng S'} · ${isEn ? lab.badgeEn : lab.badgeVi}`;
    return b;
  };

  useEffect(() => {
    const sync = () => {
      setHasKey(Boolean(getUserAIConfig().apiKey));
      setProgress(getSimProgress());
      setSaves(readSaves());
    };
    window.addEventListener(AI_UPDATED_EVENT, sync);
    window.addEventListener('focus', sync);
    return () => {
      window.removeEventListener(AI_UPDATED_EVENT, sync);
      window.removeEventListener('focus', sync);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const digitalLabs = SIM_LAB_CATALOG.filter((l) => l.track === 'digital');
  const strategyLabs = SIM_LAB_CATALOG.filter((l) => l.track === 'strategy');

  return (
    <div className="bg-surface-100 min-h-screen py-8 text-ink-900">
      <div className="w-full px-4 sm:px-6 lg:px-10 space-y-8">
        {/* Hub Hero + tiến độ */}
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
                  ? 'Play the CMO across 6 labs, all free: experiment in Sandbox Mode, run ranked multi-round campaigns, open market research, export a capstone appendix, then let AI write your report from your own numbers using your own API key.'
                  : 'Nhập vai Giám đốc Marketing (CMO) qua 6 phòng Lab, tất cả miễn phí: thử nghiệm ở chế độ Sandbox, chạy Chiến dịch đa vòng có xếp hạng, mở Nghiên cứu Thị trường, xuất Phụ lục Đồ án, rồi để AI viết báo cáo từ chính số liệu của bạn bằng API key cá nhân.'}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 min-w-[280px] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-ink-500 uppercase tracking-wider">
                  {isEn ? 'Your progress' : 'Tiến độ của bạn'}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-brand-700">
                  <Award className="w-3.5 h-3.5" />
                  <span>{isEn ? `${progress.badges.length} badges` : `${progress.badges.length} huy hiệu`}</span>
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <Trophy className="w-6 h-6 text-amber-500 self-center" />
                <span className="text-3xl font-black text-ink-900">{progress.completedCampaigns}</span>
                <span className="text-xs font-bold text-ink-500">{isEn ? 'campaigns completed' : 'chiến dịch đã hoàn thành'}</span>
              </div>
              <div className="flex items-center justify-between gap-3 text-[11px] text-ink-600 pt-1 border-t border-slate-200">
                <span>
                  {isEn ? 'Labs with a grade:' : 'Lab đã có hạng:'} <strong>{bestCount}/6</strong>
                </span>
                <Link to="/ai-lab" className="inline-flex items-center gap-1 font-bold text-violet-700 hover:underline">
                  <Bot className="w-3.5 h-3.5" />
                  {hasKey ? (isEn ? 'AI key connected' : 'Đã kết nối AI key') : isEn ? 'Connect AI key →' : 'Kết nối AI key →'}
                </Link>
              </div>
              {progress.badges.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 pt-1" aria-label={isEn ? 'Your badges' : 'Huy hiệu của bạn'}>
                  {progress.badges.map((b) => (
                    <span
                      key={b}
                      className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold inline-flex items-center gap-1"
                    >
                      <Award className="w-3 h-3" />
                      {badgeLabel(b)}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-ink-500">
                  {isEn
                    ? 'Earn a badge by reaching Grade S in a lab campaign, or in the Daily CMO Challenge.'
                    : 'Đạt hạng S trong chiến dịch của một lab, hoặc ở Thử thách CMO hàng ngày, để nhận huy hiệu.'}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Daily CMO Challenge + AI báo cáo */}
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
                {isEn ? (
                  <>Reach Grade S in today’s CMO Campaign to earn the <strong>CMO Daily Champion</strong> badge.</>
                ) : (
                  <>Đạt Hạng S trong chế độ Chiến dịch CMO hôm nay để nhận Huy hiệu <strong>CMO Daily Champion</strong>.</>
                )}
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
              <Sparkles className="w-4 h-4 text-violet-500" />
              <span>{isEn ? 'AI report from your numbers' : 'AI Báo cáo từ số liệu của bạn'}</span>
            </h2>
            <ul className="space-y-2 text-xs text-ink-600">
              <li>{isEn ? '• No points needed: everything is free in Sandbox. In ranked campaigns, Market Research costs part of the result and the Optimizer caps the grade at B.' : '• Không cần điểm: ở Sandbox mọi thứ miễn phí. Trong Chiến dịch có xếp hạng, Nghiên cứu thị trường bị trừ chi phí và Tối ưu tham chiếu giới hạn hạng B.'}</li>
              <li>{isEn ? '• Each lab has an AI Report section: campaign report, CMO review, written appendix, slide outline, and follow-up Q&A.' : '• Mỗi lab có mục AI Báo cáo: báo cáo chiến dịch, nhận xét của CMO, phụ lục viết thành văn, dàn ý slide và hỏi đáp tiếp.'}</li>
              <li>{isEn ? '• AI runs on your own key (Gemini has a free tier). The key stays in your browser and is sent only to the AI provider.' : '• AI chạy bằng key của bạn (Gemini có gói miễn phí). Key chỉ nằm trong trình duyệt và chỉ gửi tới nhà cung cấp AI.'}</li>
            </ul>
            <div className="pt-1">
              <Link to="/ai-lab" className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:underline">
                <Bot className="w-3.5 h-3.5" />
                <span>{hasKey ? (isEn ? 'Manage your AI key in AI Lab →' : 'Quản lý AI key tại AI Lab →') : isEn ? 'Get a free Gemini key in 2 minutes →' : 'Tạo key Gemini miễn phí trong 2 phút →'}</span>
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
                      <div className="flex flex-col items-end gap-1">
                        {bestGrade && (
                          <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-extrabold">
                            {isEn ? 'Grade' : 'Hạng'} {bestGrade} ({bestScore}/100)
                          </span>
                        )}
                        {saves[lab.slug] && (
                          <span
                            className="px-2 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-[10px] font-bold inline-flex items-center gap-1"
                            title={saves[lab.slug]?.label}
                          >
                            <History className="w-3 h-3" />
                            {isEn ? 'In progress' : 'Đang làm dở'}
                          </span>
                        )}
                      </div>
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
                      <div className="flex flex-col items-end gap-1">
                        {bestGrade && (
                          <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-extrabold">
                            {isEn ? 'Grade' : 'Hạng'} {bestGrade} ({bestScore}/100)
                          </span>
                        )}
                        {saves[lab.slug] && (
                          <span
                            className="px-2 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-[10px] font-bold inline-flex items-center gap-1"
                            title={saves[lab.slug]?.label}
                          >
                            <History className="w-3 h-3" />
                            {isEn ? 'In progress' : 'Đang làm dở'}
                          </span>
                        )}
                      </div>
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
