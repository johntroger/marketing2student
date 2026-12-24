import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bot,
  Download,
  Eye,
  FileText,
  FlaskConical,
  Play,
  Sparkles,
  Swords,
  Trophy,
} from 'lucide-react';
import { type SimGrade, type SimLabMeta } from '../../services/simEconomyService';
import { useTranslation } from '../../i18n';

/** Mục Báo cáo phân tích (thuật toán, không cần AI key) ở cuối mỗi lab. */
export const SIM_REPORT_SECTION_ID = 'bao-cao-phan-tich';
const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export const SimBreadcrumbBar: React.FC<{
  lab: SimLabMeta;
  mode: 'sandbox' | 'campaign';
  onModeChange?: (m: 'sandbox' | 'campaign') => void;
}> = ({ lab, mode }) => {
  const { tx } = useTranslation();

  return (
    <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/mo-phong-marketing"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-600 hover:text-brand-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{tx({ vi: 'Trung tâm Mô phỏng Marketing', en: 'All Simulation Labs', zh: '全部模拟实验室' })}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`#${SIM_REPORT_SECTION_ID}`}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(SIM_REPORT_SECTION_ID);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-50 border border-brand-200 text-brand-800 text-xs font-bold hover:border-brand-500"
          >
            <FileText className="w-3.5 h-3.5 text-brand-600" />
            <span>{tx({ vi: 'Báo cáo phân tích', en: 'Analysis report', zh: '分析报告' })}</span>
          </a>
          <a
            href="#ai-bao-cao"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('ai-bao-cao');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-50 border border-violet-200 text-violet-800 text-xs font-bold hover:border-violet-400"
          >
            <Bot className="w-3.5 h-3.5 text-violet-600" />
            <span>{tx({ vi: 'AI Báo cáo bằng key của bạn', en: 'AI report with your key', zh: '使用个人 Key 生成 AI 报告' })}</span>
          </a>
          <Link
            to="/luyen-tap"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-brand-500 text-xs font-bold text-ink-700"
          >
            <Swords className="w-3.5 h-3.5 text-brand-600" />
            <span>{tx({ vi: 'Luyện tập', en: 'Practice', zh: '练习' })}</span>
          </Link>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>{tx({ vi: lab.badgeVi, en: lab.badgeEn, zh: lab.badgeZh })}</span>
            </span>
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                mode === 'campaign'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-slate-100 text-ink-600'
              }`}
            >
              {mode === 'campaign'
                ? tx({
                    vi: 'Chế độ Chiến dịch CMO (Tính hạng)',
                    en: 'CMO Campaign Mode (Ranked)',
                    zh: 'CMO 战役模式（排位计分）',
                  })
                : tx({
                    vi: 'Chế độ Sandbox Tự do',
                    en: 'Sandbox Mode (Free)',
                    zh: '沙盒模式（自由试验）',
                  })}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-ink-900">
            {tx({ vi: lab.titleVi, en: lab.titleEn, zh: lab.titleZh })}
          </h1>
          <p className="text-xs sm:text-sm text-ink-600 max-w-3xl">
            {tx({ vi: lab.shortDescVi, en: lab.shortDescEn, zh: lab.shortDescZh })}
          </p>
        </div>
      </div>
    </div>
  );
};

/** Sự kiện để nút trong lab chọn sẵn loại tài liệu ở mục AI Báo cáo. */
export const SIM_AI_PRESET_EVENT = 'm2s:sim-ai-preset';

export const SimActionBar: React.FC<{
  campaignActive: boolean;
  campaignFinished: boolean;
  intelUnlocked: boolean;
  onStartCampaign: () => void;
  onBuyIntel: () => void;
  onBuyQuantHint?: () => void;
  onExportCapstone: () => void;
  notice?: { ok: boolean; msg: string } | null;
  gradeResult?: { grade: SimGrade; score: number; note?: string } | null;
}> = ({
  campaignActive,
  campaignFinished,
  intelUnlocked,
  onStartCampaign,
  onBuyIntel,
  onBuyQuantHint,
  onExportCapstone,
  notice,
  gradeResult,
}) => {
  const { tx } = useTranslation();
  return (
    <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {!campaignActive && (
            <button
              type="button"
              onClick={onStartCampaign}
              className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{tx({ vi: 'Khởi chạy Chiến dịch CMO', en: 'Start CMO Campaign', zh: '启动 CMO 战役' })}</span>
            </button>
          )}

          <button
            type="button"
            disabled={intelUnlocked}
            onClick={onBuyIntel}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition-colors ${
              intelUnlocked
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 cursor-default'
                : 'bg-white border-slate-200 hover:border-amber-400 text-ink-800'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-amber-500" />
            <span>
              {intelUnlocked
                ? tx({ vi: 'Đã mở Báo cáo Thị trường', en: 'Market Intel Unlocked', zh: '已解锁市场情报' })
                : campaignActive
                  ? tx({
                      vi: 'Mở Nghiên cứu Thị trường (tính phí chiến dịch)',
                      en: 'Market Research (cost charged to campaign)',
                      zh: '解锁市场调研（计入战役成本）',
                    })
                  : tx({ vi: 'Mở Nghiên cứu Thị trường', en: 'Open Market Research', zh: '打开市场调研' })}
            </span>
          </button>

          {onBuyQuantHint && (
            <button
              type="button"
              onClick={onBuyQuantHint}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-brand-500 text-ink-800 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-600" />
              <span>{tx({ vi: 'Tối ưu Tham chiếu', en: 'Quant Optimizer', zh: '参考优化器' })}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onExportCapstone}
            className="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-amber-300" />
            <span>{tx({ vi: 'Xuất Phụ lục Đồ án', en: 'Export Capstone Appendix', zh: '导出课程附录' })}</span>
          </button>
        </div>

        {campaignFinished && gradeResult && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-extrabold text-amber-900">
              <Trophy className="w-4 h-4 text-amber-600" />
              <span>
                {tx({ vi: 'Hạng', en: 'Grade', zh: '评级' })} {gradeResult.grade} ({gradeResult.score}/100)
              </span>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection(SIM_REPORT_SECTION_ID)}
              className="px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              {tx({ vi: 'Phân tích điểm số', en: 'Analyse my score', zh: '解析得分' })}
            </button>
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(new CustomEvent(SIM_AI_PRESET_EVENT, { detail: 'report' }));
                scrollToSection('ai-bao-cao');
              }}
              className="px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Bot className="w-3.5 h-3.5" />
              {tx({ vi: 'Nhờ AI viết báo cáo', en: 'Ask AI to write the report', zh: '让 AI 撰写报告' })}
            </button>
          </div>
        )}
      </div>

      {campaignFinished && gradeResult?.note && (
        <p className="text-[11px] font-semibold text-amber-800">{gradeResult.note}</p>
      )}

      <p className="text-[10.5px] text-ink-500">
        {tx({
          vi: 'Luật chiến dịch: Tối ưu tham chiếu chỉ dùng ở Sandbox, đã dùng rồi mới chạy chiến dịch thì hạng tối đa B. Nghiên cứu thị trường xem miễn phí ở Sandbox; nếu đã mở trước hoặc trong chiến dịch thì chi phí nghiên cứu bị trừ khi chấm điểm.',
          en: 'Campaign rules: Quant Optimizer works in Sandbox only, and using it before a campaign caps the grade at B. Market Research is free in Sandbox; if it is open before or during a campaign, its cost is deducted when the campaign is graded.',
          zh: '战役规则：参考优化器仅限沙盒模式使用，若在战役前使用过则最高评级为 B。市场调研在沙盒模式免费，若在战役前或战役中开启，则评分时将扣除相应成本。',
        })}
      </p>

      {notice && (
        <div
          className={`p-3 rounded-xl text-xs font-semibold border ${
            notice.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-700'
          }`}
        >
          {notice.msg}
        </div>
      )}
    </div>
  );
};

export interface SimpleChartPoint {
  label: string;
  value: number;
  secondary?: number;
}

export const SvgSimpleLineChart: React.FC<{
  title: string;
  points: SimpleChartPoint[];
  primaryLabel?: string;
  secondaryLabel?: string;
  unit?: string;
  zeroLine?: boolean;
}> = ({ title, points, primaryLabel, secondaryLabel, unit = '', zeroLine = false }) => {
  const { tx } = useTranslation();
  const effectivePrimaryLabel = primaryLabel ?? tx({ vi: 'Giá trị', en: 'Value', zh: '数值' });
  if (points.length === 0) return null;
  const width = 560;
  const height = 200;
  const padX = 44;
  const padY = 22;

  const allVals = points.flatMap((p) =>
    p.secondary !== undefined ? [p.value, p.secondary] : [p.value],
  );
  if (zeroLine) allVals.push(0);
  const minV = Math.min(...allVals);
  const maxV = Math.max(...allVals);
  const span = Math.max(1e-6, maxV - minV);

  const toX = (idx: number) =>
    padX + (idx / Math.max(1, points.length - 1)) * (width - padX * 2);
  const toY = (v: number) => height - padY - ((v - minV) / span) * (height - padY * 2);

  const primaryPath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.value).toFixed(1)}`)
    .join(' ');

  const secondaryPath =
    secondaryLabel && points.every((p) => p.secondary !== undefined)
      ? points
          .map(
            (p, i) =>
              `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.secondary as number).toFixed(1)}`,
          )
          .join(' ')
      : '';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold text-ink-800">{title}</span>
        <div className="flex items-center gap-3 text-[11px] font-semibold">
          <span className="inline-flex items-center gap-1 text-brand-700">
            <span className="w-2.5 h-0.5 bg-brand-600 inline-block" />
            {effectivePrimaryLabel}
          </span>
          {secondaryLabel && (
            <span className="inline-flex items-center gap-1 text-amber-700">
              <span className="w-2.5 h-0.5 bg-amber-500 inline-block" />
              {secondaryLabel}
            </span>
          )}
        </div>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-48 bg-slate-50/70 rounded-xl border border-slate-200"
      >
        {zeroLine && (
          <line
            x1={padX}
            y1={toY(0)}
            x2={width - padX}
            y2={toY(0)}
            stroke="#94a3b8"
            strokeDasharray="4 4"
            strokeWidth="1"
          />
        )}
        <path d={primaryPath} fill="none" stroke="#0284c7" strokeWidth="2.5" strokeLinejoin="round" />
        {secondaryPath && (
          <path
            d={secondaryPath}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray="5 3"
            strokeLinejoin="round"
          />
        )}
        {points.map((p, i) => (
          <g key={p.label + i}>
            <circle cx={toX(i)} cy={toY(p.value)} r="3.5" fill="#0284c7" />
            {(i === 0 || i === points.length - 1 || i % Math.ceil(points.length / 6) === 0) && (
              <text
                x={toX(i)}
                y={height - 6}
                textAnchor="middle"
                fontSize="9.5"
                fill="#64748b"
              >
                {p.label}
              </text>
            )}
          </g>
        ))}
        <text x={6} y={padY + 4} fontSize="9.5" fill="#64748b">
          {maxV.toFixed(1)}
          {unit}
        </text>
        <text x={6} y={height - padY} fontSize="9.5" fill="#64748b">
          {minV.toFixed(1)}
          {unit}
        </text>
      </svg>
    </div>
  );
};
