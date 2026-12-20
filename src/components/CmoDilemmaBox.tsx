import React, { useEffect, useState } from 'react';
import { CheckCircle2, Coins, HelpCircle, Sparkles, XCircle } from 'lucide-react';
import type { CaseStudyDilemmaOption } from '../types';
import {
  claimArticleReadReward,
  hasClaimedArticleRead,
  POINTS_UPDATED_EVENT,
} from '../services/vnePointsService';
import { useTranslation } from '../i18n';

interface CmoDilemmaBoxProps {
  caseSlug: string;
  caseTitle: string;
  situationPrompt: string;
  options: CaseStudyDilemmaOption[];
}

export const CmoDilemmaBox: React.FC<CmoDilemmaBoxProps> = ({
  caseSlug,
  caseTitle,
  situationPrompt,
  options,
}) => {
  const { tx } = useTranslation();
  const rewardKey = `case-dilemma-${caseSlug}`;
  const storageChoiceKey = `m2s_cmo_choice_${caseSlug}`;

  const [selectedId, setSelectedId] = useState<'A' | 'B' | 'C' | null>(() => {
    try {
      const saved = localStorage.getItem(storageChoiceKey);
      if (saved === 'A' || saved === 'B' || saved === 'C') return saved;
    } catch {
      // ignore
    }
    return null;
  });
  const [claimed, setClaimed] = useState(() => hasClaimedArticleRead(rewardKey));
  const [rewardNotice, setRewardNotice] = useState('');

  useEffect(() => {
    const sync = () => setClaimed(hasClaimedArticleRead(rewardKey));
    window.addEventListener(POINTS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(POINTS_UPDATED_EVENT, sync);
  }, [rewardKey]);

  const handleSelect = (optId: 'A' | 'B' | 'C') => {
    setSelectedId(optId);
    try {
      localStorage.setItem(storageChoiceKey, optId);
    } catch {
      // ignore
    }
    if (!hasClaimedArticleRead(rewardKey)) {
      const res = claimArticleReadReward(
        rewardKey,
        tx({ vi: `Ghế nóng CMO: ${caseTitle}`, en: `CMO Dilemma: ${caseTitle}`, zh: `CMO 决策挑战：${caseTitle}` }),
      );
      if (res.ok) {
        setClaimed(true);
        setRewardNotice(
          tx({
            vi: '+10 VNE Points đã được cộng vào ví cho quyết định CMO của bạn!',
            en: '+10 VNE Points awarded for completing the CMO Dilemma!',
            zh: '+10 VNE Points 已发放到您的钱包（完成 CMO 决策挑战）！',
          }),
        );
      }
    }
  };

  return (
    <section className="rounded-2xl border-2 border-brand-200 bg-gradient-to-br from-brand-50/60 via-white to-amber-50/40 p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-brand-100">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0">
            <HelpCircle className="w-4 h-4" />
          </span>
          <div>
            <h3 className="text-sm sm:text-base font-black text-ink-900 uppercase tracking-tight">
              {tx({ vi: 'Ghế nóng CMO: Nếu là bạn năm đó?', en: 'CMO Hot Seat: Your Strategic Call', zh: 'CMO 决策室：如果换作当年的你？' })}
            </h3>
            <p className="text-[11px] text-ink-500">
              {tx({
                vi: 'Chọn phương án chiến lược trước khi xem nước đi thực tế của thương hiệu',
                en: 'Choose a strategic option before reading the brand’s real execution',
                zh: '先选择您的战略方案，再对比品牌的真实执行决策',
              })}
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
            claimed
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-amber-50 text-amber-800 border-amber-200'
          }`}
        >
          <Coins className="w-3.5 h-3.5 text-amber-500" />
          <span>{claimed ? tx({ vi: 'Đã nhận +10 VNE', en: 'Earned +10 VNE', zh: '已领取 +10 VNE' }) : '+10 VNE Points'}</span>
        </span>
      </div>

      <p className="text-sm font-semibold text-ink-800 leading-relaxed">{situationPrompt}</p>

      <div className="space-y-2.5">
        {options.map((opt) => {
          const isPicked = selectedId === opt.id;
          const isRevealed = selectedId !== null;
          let cardStyle =
            'border-slate-200 bg-white hover:border-brand-500 hover:bg-brand-50/40 cursor-pointer';

          if (isRevealed) {
            if (opt.isActualChoice) {
              cardStyle = 'border-emerald-400 bg-emerald-50/60';
            } else if (isPicked) {
              cardStyle = 'border-amber-400 bg-amber-50/60';
            } else {
              cardStyle = 'border-slate-200 bg-slate-50/70 opacity-85';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              className={`w-full text-left rounded-xl border p-3.5 transition-all ${cardStyle}`}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={`w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center shrink-0 mt-0.5 ${
                    isRevealed && opt.isActualChoice
                      ? 'bg-emerald-600 text-white'
                      : isPicked
                        ? 'bg-brand-600 text-white'
                        : 'bg-slate-100 text-ink-700'
                  }`}
                >
                  {opt.id}
                </span>
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold text-ink-900">{opt.label}</span>
                    {isRevealed && opt.isActualChoice && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{tx({ vi: 'Lựa chọn thực tế', en: 'Actual Choice', zh: '真实决策' })}</span>
                      </span>
                    )}
                    {isRevealed && isPicked && !opt.isActualChoice && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full shrink-0">
                        <XCircle className="w-3 h-3" />
                        <span>{tx({ vi: 'Bạn đã chọn', en: 'Your Pick', zh: '您的选择' })}</span>
                      </span>
                    )}
                  </div>
                  {isRevealed && (
                    <p className="text-xs text-ink-700 leading-relaxed pt-1 border-t border-slate-200/70">
                      {opt.rationale}
                    </p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {rewardNotice && (
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{rewardNotice}</span>
        </div>
      )}
    </section>
  );
};
