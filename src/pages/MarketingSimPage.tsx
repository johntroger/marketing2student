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
  const { tx } = useTranslation();
  useSEO({
    title: tx({
      vi: 'Trung tâm Mô phỏng Marketing & Digital Marketing (6 Phòng Lab) | Marketing2Student',
      en: 'Marketing Simulation Hub (Digital & Strategy Labs) | Marketing2Student',
      zh: '市场营销模拟中心（6 大互动实验室） | Marketing2Student',
    }),
    description: tx({
      vi: '6 phòng Lab mô phỏng Marketing thực chiến, miễn phí: Ngân sách MMM, Đấu thầu SEM/SEO, Sàn TMĐT Mega Sale, CRM & A/B Test, Chiến lược STP 4Ps và Định giá. Tự tạo báo cáo AI từ số liệu bằng API key của bạn.',
      en: 'Practice Digital Marketing & Marketing Strategy across 6 interactive Simternship labs: MMM Budget, SEM/SEO Auction, Shopee/TikTok Mega Sale P&L, CRM RFM, STP 4Ps, and Pricing.',
      zh: '6 大免费互动营销模拟实验室：MMM 预算分配、SEM/SEO 竞价、电商大促 P&L、CRM RFM 与 A/B 测试、STP 4Ps 与心理定价。',
    }),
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
        const isDone =
          info &&
          (info.label.startsWith('đã có kết quả') ||
            info.label.startsWith('campaign finished') ||
            info.label.startsWith('战役已结束'));
        return [l.slug, info && !isDone ? info : null];
      }),
    ) as Record<SimLabSlug, ReturnType<typeof getSimSaveInfo>>;
  const [saves, setSaves] = useState(readSaves);
  const badgeLabel = (b: string) => {
    const m = /^Hạng S: (.+)$/.exec(b);
    const lab = m ? SIM_LAB_CATALOG.find((l) => l.slug === m[1]) : undefined;
    if (lab) return `${tx({ vi: 'Hạng S', en: 'Grade S', zh: 'S 级' })} · ${tx({ vi: lab.badgeVi, en: lab.badgeEn, zh: lab.badgeZh })}`;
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
                {tx({
                  vi: 'Trung tâm Mô phỏng Marketing & Digital Marketing Thực chiến',
                  en: 'Marketing & Digital Marketing Simulation Hub',
                  zh: '市场营销与数字营销实战模拟中心',
                })}
              </h1>
              <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                {tx({
                  vi: 'Nhập vai Giám đốc Marketing (CMO) qua 6 phòng Lab, tất cả miễn phí: thử nghiệm ở chế độ Sandbox, chạy Chiến dịch đa vòng có xếp hạng, mở Nghiên cứu Thị trường, xuất Phụ lục Đồ án, rồi để AI viết báo cáo từ chính số liệu của bạn bằng API key cá nhân.',
                  en: 'Play the CMO across 6 labs, all free: experiment in Sandbox Mode, run ranked multi-round campaigns, open market research, export a capstone appendix, then let AI write your report from your own numbers using your own API key.',
                  zh: '化身 CMO 体验 6 大免费模拟实验室：在沙盒模式自由试验，参与多轮排位战役，解锁市场调研报告，导出课程附录，并用个人 API Key 让 AI 基于您的数据撰写报告。',
                })}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 min-w-[280px] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-ink-500 uppercase tracking-wider">
                  {tx({ vi: 'Tiến độ của bạn', en: 'Your progress', zh: '学习进度' })}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-brand-700">
                  <Award className="w-3.5 h-3.5" />
                  <span>
                    {tx({
                      vi: `${progress.badges.length} huy hiệu`,
                      en: `${progress.badges.length} badges`,
                      zh: `${progress.badges.length} 枚徽章`,
                    })}
                  </span>
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <Trophy className="w-6 h-6 text-amber-500 self-center" />
                <span className="text-3xl font-black text-ink-900">{progress.completedCampaigns}</span>
                <span className="text-xs font-bold text-ink-500">
                  {tx({ vi: 'chiến dịch đã hoàn thành', en: 'campaigns completed', zh: '已完成战役' })}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 text-[11px] text-ink-600 pt-1 border-t border-slate-200">
                <span>
                  {tx({ vi: 'Lab đã có hạng:', en: 'Labs with a grade:', zh: '已获评级实验室：' })} <strong>{bestCount}/6</strong>
                </span>
                <Link to="/ai-lab" className="inline-flex items-center gap-1 font-bold text-violet-700 hover:underline">
                  <Bot className="w-3.5 h-3.5" />
                  {hasKey
                    ? tx({ vi: 'Đã kết nối AI key', en: 'AI key connected', zh: '已连接 AI Key' })
                    : tx({ vi: 'Kết nối AI key →', en: 'Connect AI key →', zh: '连接 AI Key →' })}
                </Link>
              </div>
              {progress.badges.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 pt-1" aria-label={tx({ vi: 'Huy hiệu của bạn', en: 'Your badges', zh: '我的徽章' })}>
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
                  {tx({
                    vi: 'Đạt hạng S trong chiến dịch của một lab, hoặc ở Thử thách CMO hàng ngày, để nhận huy hiệu.',
                    en: 'Earn a badge by reaching Grade S in a lab campaign, or in the Daily CMO Challenge.',
                    zh: '在任一实验室战役或每日 CMO 挑战中达成 S 级即可获得徽章。',
                  })}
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
                  <span>
                    {tx({
                      vi: `Thử thách CMO Hàng ngày • ${dailyChallenge.dateKey}`,
                      en: `Daily CMO Challenge • ${dailyChallenge.dateKey}`,
                      zh: `每日 CMO 挑战 • ${dailyChallenge.dateKey}`,
                    })}
                  </span>
                </span>
                {dailyChallenge.completedToday && (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-[11px] font-bold">
                    {tx({
                      vi: 'Đã hoàn thành Hạng S hôm nay',
                      en: 'Grade S completed today',
                      zh: '今日已达成 S 级',
                    })}
                  </span>
                )}
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold">
                {tx({ vi: dailyChallenge.lab.titleVi, en: dailyChallenge.lab.titleEn, zh: dailyChallenge.lab.titleZh })}
              </h2>
              <p className="text-xs sm:text-sm text-white/85">
                {tx({
                  vi: <>Đạt Hạng S trong chế độ Chiến dịch CMO hôm nay để nhận Huy hiệu <strong>CMO Daily Champion</strong>.</>,
                  en: <>Reach Grade S in today’s CMO Campaign to earn the <strong>CMO Daily Champion</strong> badge.</>,
                  zh: <>在今日 CMO 战役模式中达成 S 级即可获得 <strong>CMO Daily Champion</strong> 徽章。</>,
                })}
              </p>
            </div>
            <div>
              <Link
                to={`/mo-phong-marketing/${dailyChallenge.lab.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-brand-700 hover:bg-amber-50 text-xs font-extrabold transition-colors"
              >
                <span>{tx({ vi: 'Vào Phòng Lab Thử thách Ngay', en: 'Enter Today’s Lab', zh: '立即进入今日挑战实验室' })}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-soft p-6 space-y-3">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-violet-500" />
              <span>{tx({ vi: 'AI Báo cáo từ số liệu của bạn', en: 'AI report from your numbers', zh: '基于数据的 AI 报告' })}</span>
            </h2>
            <ul className="space-y-2 text-xs text-ink-600">
              <li>
                {tx({
                  vi: '• Không cần điểm: ở Sandbox mọi thứ miễn phí. Trong Chiến dịch có xếp hạng, Nghiên cứu thị trường bị trừ chi phí và Tối ưu tham chiếu giới hạn hạng B.',
                  en: '• No points needed: everything is free in Sandbox. In ranked campaigns, Market Research costs part of the result and the Optimizer caps the grade at B.',
                  zh: '• 无需积分：沙盒模式全部免费。在排位战役中，市场调研会扣除相应成本，参考优化器会将最高评级限制为 B 级。',
                })}
              </li>
              <li>
                {tx({
                  vi: '• Mỗi lab có mục AI Báo cáo: báo cáo chiến dịch, nhận xét của CMO, phụ lục viết thành văn, dàn ý slide và hỏi đáp tiếp.',
                  en: '• Each lab has an AI Report section: campaign report, CMO review, written appendix, slide outline, and follow-up Q&A.',
                  zh: '• 每个实验室均配备 AI 报告模块：战役报告、CMO 点评、书面附录、PPT 大纲与追问对话。',
                })}
              </li>
              <li>
                {tx({
                  vi: '• AI chạy bằng key của bạn (Gemini có gói miễn phí). Key chỉ nằm trong trình duyệt và chỉ gửi tới nhà cung cấp AI.',
                  en: '• AI runs on your own key (Gemini has a free tier). The key stays in your browser and is sent only to the AI provider.',
                  zh: '• AI 使用您自备的 Key（Gemini 提供免费额度）。Key 仅保存在浏览器本地，直连 AI 服务商。',
                })}
              </li>
            </ul>
            <div className="pt-1">
              <Link to="/ai-lab" className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:underline">
                <Bot className="w-3.5 h-3.5" />
                <span>
                  {hasKey
                    ? tx({ vi: 'Quản lý AI key tại AI Lab →', en: 'Manage your AI key in AI Lab →', zh: '前往 AI Lab 管理密钥 →' })
                    : tx({ vi: 'Tạo key Gemini miễn phí trong 2 phút →', en: 'Get a free Gemini key in 2 minutes →', zh: '2 分钟免费获取 Gemini Key →' })}
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Track 1: Digital Marketing Labs */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-ink-900">
                {tx({
                  vi: 'Nhánh 1: Digital Marketing Thực chiến (4 Phòng Lab)',
                  en: 'Track 1: Applied Digital Marketing (4 Labs)',
                  zh: '路径 1：数字营销实战（4 个实验室）',
                })}
              </h2>
              <p className="text-xs text-ink-500">
                {tx({
                  vi: 'Phân bổ ngân sách, Đấu thầu SEM/SEO, P&L Sàn TMĐT Shopee/TikTok Shop, và CRM RFM + A/B Testing.',
                  en: 'Budget Allocation (MMM), SEM/SEO Auction, Shopee/TikTok Shop Mega Sale P&L, and CRM RFM + A/B Testing.',
                  zh: 'MMM 预算分配、SEM/SEO 竞价、Shopee/TikTok 电商大促 P&L 与 CRM RFM + A/B 测试。',
                })}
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
                            {tx({ vi: lab.badgeVi, en: lab.badgeEn, zh: lab.badgeZh })}
                          </span>
                          <div className="text-[11px] text-ink-500">
                            {tx({ vi: lab.roundsLabelVi, en: lab.roundsLabelEn, zh: lab.roundsLabelZh })}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        {bestGrade && (
                          <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-extrabold">
                            {tx({ vi: 'Hạng', en: 'Grade', zh: '评级' })} {bestGrade} ({bestScore}/100)
                          </span>
                        )}
                        {saves[lab.slug] && (
                          <span
                            className="px-2 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-[10px] font-bold inline-flex items-center gap-1"
                            title={saves[lab.slug]?.label}
                          >
                            <History className="w-3 h-3" />
                            {tx({ vi: 'Đang làm dở', en: 'In progress', zh: '进行中' })}
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-ink-900 group-hover:text-brand-600 transition-colors">
                      {tx({ vi: lab.titleVi, en: lab.titleEn, zh: lab.titleZh })}
                    </h3>
                    <p className="text-xs text-ink-600 leading-relaxed">
                      {tx({ vi: lab.shortDescVi, en: lab.shortDescEn, zh: lab.shortDescZh })}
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
                      <span>{tx({ vi: 'Mở Lab', en: 'Open Lab', zh: '进入实验室' })}</span>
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
              {tx({
                vi: 'Nhánh 2: Marketing Chiến lược & Nền tảng (2 Phòng Lab)',
                en: 'Track 2: Marketing Strategy & Foundations (2 Labs)',
                zh: '路径 2：战略营销与基础理论（2 个实验室）',
              })}
            </h2>
            <p className="text-xs text-ink-500">
              {tx({
                vi: 'Phục vụ Nguyên lý Marketing, Quản trị Thương hiệu & Chiến lược Giá: Bản đồ Nhận thức STP, 4Ps, Chim mồi & Price War.',
                en: 'Built for Principles of Marketing, Brand Management & Pricing Strategy: STP Perceptual Map, 4Ps, Decoy & Price War.',
                zh: '服务于市场营销原理、品牌管理与定价策略：STP 认知地图、4Ps、诱饵效应与价格战模拟。',
              })}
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
                            {tx({ vi: lab.badgeVi, en: lab.badgeEn, zh: lab.badgeZh })}
                          </span>
                          <div className="text-[11px] text-ink-500">
                            {tx({ vi: lab.roundsLabelVi, en: lab.roundsLabelEn, zh: lab.roundsLabelZh })}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        {bestGrade && (
                          <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-extrabold">
                            {tx({ vi: 'Hạng', en: 'Grade', zh: '评级' })} {bestGrade} ({bestScore}/100)
                          </span>
                        )}
                        {saves[lab.slug] && (
                          <span
                            className="px-2 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-[10px] font-bold inline-flex items-center gap-1"
                            title={saves[lab.slug]?.label}
                          >
                            <History className="w-3 h-3" />
                            {tx({ vi: 'Đang làm dở', en: 'In progress', zh: '进行中' })}
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-ink-900 group-hover:text-brand-600 transition-colors">
                      {tx({ vi: lab.titleVi, en: lab.titleEn, zh: lab.titleZh })}
                    </h3>
                    <p className="text-xs text-ink-600 leading-relaxed">
                      {tx({ vi: lab.shortDescVi, en: lab.shortDescEn, zh: lab.shortDescZh })}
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
                      <span>{tx({ vi: 'Mở Lab', en: 'Open Lab', zh: '进入实验室' })}</span>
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
