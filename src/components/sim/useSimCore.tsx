import React, { useEffect, useRef, useState } from 'react';
import { History, RotateCcw } from 'lucide-react';
import { useTranslation } from '../../i18n';
import {
  applyCampaignRules,
  completeSimCampaign,
  processSectionMd,
  type CampaignFlags,
  type RuledGrade,
  type SimGrade,
  type SimLabSlug,
} from '../../services/simEconomyService';
import type { ProcessInfo } from './report/types';

/**
 * Phần lõi dùng chung của mọi phòng lab: trạng thái chiến dịch, luật chơi
 * (Tối ưu tham chiếu, Nghiên cứu thị trường), thông báo và mục "Quá trình làm bài".
 * Lab chỉ còn lo mô hình và giao diện riêng của mình.
 */
export interface SimNotice {
  ok: boolean;
  msg: string;
}

export function useSimCore<TCampaign, TReport>(labSlug: SimLabSlug) {
  const [campaign, setCampaign] = useState<TCampaign | null>(null);
  const [report, setReport] = useState<TReport | null>(null);
  const [computing, setComputing] = useState(false);
  const [intelUnlocked, setIntelUnlocked] = useState(false);
  const [campaignFlags, setCampaignFlags] = useState<CampaignFlags | null>(null);
  const [ruleNote, setRuleNote] = useState('');
  const [usedOptimizer, setUsedOptimizer] = useState(false);
  const [notice, setNotice] = useState<SimNotice | null>(null);
  const { isEn, tx } = useTranslation();

  /** Gọi khi bắt đầu chiến dịch: ghi lại những gì sinh viên đã dùng ở Sandbox. */
  const beginCampaign = () => {
    setReport(null);
    setCampaignFlags({ optimizer: usedOptimizer, research: intelUnlocked });
    setRuleNote('');
  };

  /** Mở Nghiên cứu thị trường; nếu đang trong chiến dịch thì chiến dịch chịu chi phí. */
  const openResearch = (campaignActive: boolean) => {
    setIntelUnlocked(true);
    if (campaignActive) setCampaignFlags((cf) => (cf ? { ...cf, research: true } : cf));
  };

  /** Chấm điểm theo luật chung rồi ghi hạng, huy hiệu và thông báo. */
  const gradeAndFinish = (
    gradeFn: (studentM: number, oracleM: number, baseM: number) => { grade: string; score: number },
    studentM: number,
    oracleM: number,
    baseM: number,
  ): RuledGrade & { rewardVne: number } => {
    const ruled = applyCampaignRules(gradeFn, studentM, oracleM, baseM, campaignFlags ?? { optimizer: usedOptimizer, research: intelUnlocked });
    const reward = completeSimCampaign({ labSlug, grade: ruled.grade as SimGrade, score: ruled.score });
    // ruleNote (tiếng Việt) đi vào phụ lục; thông báo trên màn hình theo ngôn ngữ đang chọn.
    const msg = [
      tx({
        vi: reward.message,
        en: `Campaign finished: Grade ${ruled.grade} (${Math.round(ruled.score)}/100). Open the AI Report section to write it up.`,
        zh: `战役已完成：评级 ${ruled.grade}（${Math.round(ruled.score)}/100）。请打开 AI 报告模块生成总结。`,
      }),
      ruled.researchCostM > 0
        ? tx({
            vi: ruled.note,
            en: `Market Research cost deducted: ${Math.round(ruled.researchCostM).toLocaleString('en-US')}M VND.`,
            zh: `已扣除市场调研成本：${Math.round(ruled.researchCostM).toLocaleString('zh-CN')}M VND。`,
          })
        : isEn
          ? ''
          : ruled.note,
      ruled.capped
        ? tx({
            vi: '',
            en: `Quant Optimizer was used, so the grade is capped at B (raw score ${ruled.rawScore}/100).`,
            zh: `由于使用了参考优化器，最高评级限制为 B（原始分 ${ruled.rawScore}/100）。`,
          })
        : '',
    ]
      .filter(Boolean)
      .join(' ');
    setNotice({ ok: true, msg });
    setRuleNote(ruled.note);
    return { ...ruled, rewardVne: reward.rewardVne };
  };

  const processMd = (missions: { done: boolean }[], quizSolved?: boolean) =>
    processSectionMd({
      flags: { optimizer: usedOptimizer, research: intelUnlocked },
      campaignFlags,
      missionsDone: missions.filter((m) => m.done).length,
      missionsTotal: missions.length,
      quizSolved,
      ruleNote,
    });

  /** Dữ liệu quá trình làm bài cho báo cáo phân tích. */
  const processInfo = (missions: { done: boolean }[], quizSolved?: boolean): ProcessInfo => ({
    optimizer: usedOptimizer,
    research: intelUnlocked,
    campaignFlags,
    missionsDone: missions.filter((m) => m.done).length,
    missionsTotal: missions.length,
    quizSolved,
  });

  /** Phần trạng thái lõi cần tự lưu. */
  const coreSave = { campaign, report, intelUnlocked, campaignFlags, ruleNote, usedOptimizer };
  const restoreCore = (d: Partial<typeof coreSave>) => {
    setCampaign((d.campaign ?? null) as TCampaign | null);
    setReport((d.report ?? null) as TReport | null);
    setIntelUnlocked(Boolean(d.intelUnlocked));
    setCampaignFlags(d.campaignFlags ?? null);
    setRuleNote(d.ruleNote ?? '');
    setUsedOptimizer(Boolean(d.usedOptimizer));
  };

  return {
    campaign,
    setCampaign,
    report,
    setReport,
    computing,
    setComputing,
    intelUnlocked,
    setIntelUnlocked,
    campaignFlags,
    setCampaignFlags,
    ruleNote,
    setRuleNote,
    usedOptimizer,
    setUsedOptimizer,
    notice,
    setNotice,
    beginCampaign,
    openResearch,
    gradeAndFinish,
    processMd,
    processInfo,
    coreSave,
    restoreCore,
  };
}

// ---------------------------------------------------------------------------
// Tự lưu bài đang làm
// ---------------------------------------------------------------------------
const SAVE_PREFIX = 'm2s_sim_save_v1:';
const SAVE_MAX_AGE_MS = 30 * 24 * 3600 * 1000;

interface SavedWork<T> {
  savedAt: number;
  label: string;
  data: T;
}

function readSave<T>(slug: string): SavedWork<T> | null {
  try {
    const raw = localStorage.getItem(SAVE_PREFIX + slug);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedWork<T>;
    if (!parsed?.data || Date.now() - parsed.savedAt > SAVE_MAX_AGE_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** Thông tin bài đang làm dở (để hub hiện nhãn "Đang làm dở"). */
export function getSimSaveInfo(slug: string): { savedAt: number; label: string } | null {
  const saved = readSave<unknown>(slug);
  return saved ? { savedAt: saved.savedAt, label: saved.label } : null;
}

export function clearSimSave(slug: string): void {
  try {
    localStorage.removeItem(SAVE_PREFIX + slug);
  } catch {
    // ignore
  }
}

/**
 * Lưu bài vào trình duyệt mỗi khi dữ liệu đổi. Lần mở sau, nếu có bài đã lưu
 * (và trang không được mở từ link chia sẻ), hiện banner hỏi tiếp tục hay làm mới.
 * Trong lúc banner còn hiện, không ghi đè bản đã lưu.
 */
export function useSimAutosave<T>(params: {
  slug: string;
  data: T;
  label: string;
  apply: (data: T) => void;
  /** Có tham số từ link chia sẻ thì không hỏi khôi phục. */
  fromShareLink: boolean;
}) {
  const { slug, data, label, apply, fromShareLink } = params;
  const [pending, setPending] = useState<SavedWork<T> | null>(() => (fromShareLink ? null : readSave<T>(slug)));
  const dirty = useRef(false);
  const serialized = JSON.stringify(data);
  const first = useRef(serialized);

  useEffect(() => {
    if (pending) return;
    if (!dirty.current && serialized === first.current) return; // chưa đổi gì: không ghi đè bản cũ
    dirty.current = true;
    const t = window.setTimeout(() => {
      try {
        localStorage.setItem(SAVE_PREFIX + slug, JSON.stringify({ savedAt: Date.now(), label, data }));
      } catch {
        // Hết dung lượng: bỏ qua
      }
    }, 600);
    return () => window.clearTimeout(t);
  }, [serialized, pending, slug, label]); // eslint-disable-line react-hooks/exhaustive-deps

  const resume = () => {
    if (!pending) return;
    try {
      apply(pending.data);
    } catch {
      clearSimSave(slug);
    }
    dirty.current = true;
    setPending(null);
  };

  const discard = () => {
    clearSimSave(slug);
    dirty.current = true;
    setPending(null);
  };

  const { isEn, isZh } = useTranslation();
  const banner = pending ? <SimResumeBanner saved={pending} isEn={isEn} isZh={isZh} onResume={resume} onDiscard={discard} /> : null;
  return { banner };
}

const SimResumeBanner: React.FC<{ saved: SavedWork<unknown>; isEn: boolean; isZh: boolean; onResume: () => void; onDiscard: () => void }> = ({
  saved,
  isEn,
  isZh,
  onResume,
  onDiscard,
}) => {
  const when = new Date(saved.savedAt).toLocaleString(isZh ? 'zh-CN' : isEn ? 'en-GB' : 'vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
  return (
    <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-start gap-2 text-xs text-sky-900">
        <History className="w-4 h-4 mt-0.5 text-sky-600 shrink-0" />
        {isZh ? (
          <span>
            您有未完成的模拟进度（保存于 <b>{when}</b>）。是否继续上次的进度？
          </span>
        ) : isEn ? (
          <span>
            You have unfinished work in this lab, saved at <b>{when}</b>. Continue where you left off?
          </span>
        ) : (
          <span>
            Bạn có bài đang làm dở, lưu lúc <b>{when}</b>: {saved.label}. Tiếp tục từ chỗ đó?
          </span>
        )}
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={onResume} className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold">
          {isZh ? '继续上次进度' : isEn ? 'Continue my work' : 'Tiếp tục bài đang làm'}
        </button>
        <button
          type="button"
          onClick={onDiscard}
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-ink-700 inline-flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" /> {isZh ? '重新开始' : isEn ? 'Start over' : 'Bắt đầu mới'}
        </button>
      </div>
    </div>
  );
};
