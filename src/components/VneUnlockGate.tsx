import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Coins, Lock, Swords, Unlock } from 'lucide-react';
import {
  DEFAULT_UNLOCK_COST,
  getPointsState,
  isItemUnlocked,
  POINTS_UPDATED_EVENT,
  unlockItemWithPoints,
} from '../services/vnePointsService';
import { useTranslation } from '../i18n';

interface VneUnlockGateProps {
  itemKey: string;
  title: string;
  description: string;
  cost?: number;
  children: React.ReactNode;
}

export const VneUnlockGate: React.FC<VneUnlockGateProps> = ({
  itemKey,
  title,
  description,
  cost = DEFAULT_UNLOCK_COST,
  children,
}) => {
  const { tx } = useTranslation();
  const [unlocked, setUnlocked] = useState(() => isItemUnlocked(itemKey));
  const [pointsState, setPointsState] = useState(() => getPointsState());
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setUnlocked(isItemUnlocked(itemKey));
    setErrorMsg('');
  }, [itemKey]);

  useEffect(() => {
    const sync = () => {
      setPointsState(getPointsState());
      setUnlocked(isItemUnlocked(itemKey));
    };
    window.addEventListener(POINTS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(POINTS_UPDATED_EVENT, sync);
  }, [itemKey]);

  if (unlocked) {
    return <>{children}</>;
  }

  const handleUnlock = () => {
    const res = unlockItemWithPoints(itemKey, cost, title);
    if (res.ok) {
      setUnlocked(true);
      setErrorMsg('');
    } else {
      setErrorMsg(
        tx({
          vi: res.message,
          en: `Insufficient VNE Points (need ${cost} VNE). Complete quizzes or Practice Arena challenges to earn free points.`,
          zh: `VNE Points 余额不足（需要 ${cost} VNE）。完成测验或实战竞技场挑战即可免费获取积分。`,
        }),
      );
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-soft border-2 border-brand-200 p-6 sm:p-8 text-center space-y-4">
      <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-200 flex items-center justify-center mx-auto">
        <Lock className="w-6 h-6 text-brand-600" />
      </div>

      <div className="space-y-1.5 max-w-xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold">
          <Coins className="w-3.5 h-3.5 text-amber-500" />
          <span>{tx({ vi: `Mở khóa Học liệu • ${cost} VNE Points`, en: `Resource Unlock • ${cost} VNE Points`, zh: `解锁学习资源 • ${cost} VNE Points` })}</span>
        </span>
        <h3 className="text-lg sm:text-xl font-extrabold text-ink-900">
          {tx({ vi: `Mở khóa "${title}"`, en: `Unlock "${title}"`, zh: `解锁“${title}”` })}
        </h3>
        <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">{description}</p>
      </div>

      <div className="text-xs text-ink-500">
        {tx({ vi: 'Số dư hiện tại của bạn:', en: 'Your current balance:', zh: '您当前余额：' })}{' '}
        <strong className="text-brand-700">{pointsState.totalPoints} VNE Points</strong>
      </div>

      {errorMsg && (
        <div className="max-w-lg mx-auto p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
          {errorMsg}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
        <button
          type="button"
          onClick={handleUnlock}
          className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors shadow-xs"
        >
          <Unlock className="w-4 h-4 text-amber-300" />
          <span>{tx({ vi: `Mở khóa ngay (-${cost} VNE Points)`, en: `Unlock Now (-${cost} VNE Points)`, zh: `立即解锁（-${cost} VNE Points）` })}</span>
        </button>

        {pointsState.totalPoints < cost && (
          <Link
            to="/luyen-tap"
            className="px-5 py-3 rounded-xl border border-slate-300 bg-white hover:border-brand-600 text-ink-800 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Swords className="w-4 h-4 text-brand-600" />
            <span>{tx({ vi: 'Kiếm VNE Points tại Đấu trường', en: 'Earn VNE Points in Practice Arena', zh: '在实战竞技场获取 VNE Points' })}</span>
          </Link>
        )}
      </div>
    </div>
  );
};
