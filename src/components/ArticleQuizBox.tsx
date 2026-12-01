import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Coins, HelpCircle, Swords, XCircle } from 'lucide-react';
import { claimArticleReadReward, hasClaimedArticleRead } from '../services/vnePointsService';
import { useTranslation } from '../i18n';

interface ArticleQuizLocale {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  diagnosticTag?: string;
}

interface ArticleQuizBundle {
  vi?: ArticleQuizLocale;
  en?: ArticleQuizLocale;
}

interface ArticleQuizBankFile {
  items?: Array<{
    slug: string;
    quiz?: ArticleQuizBundle;
  }>;
}

let cachedQuizBankPromise: Promise<Map<string, ArticleQuizBundle>> | null = null;

function loadArticleQuizBank(): Promise<Map<string, ArticleQuizBundle>> {
  if (!cachedQuizBankPromise) {
    cachedQuizBankPromise = fetch('/data/article-quizzes.json')
      .then((res) => (res.ok ? res.json() : { items: [] }))
      .then((data: ArticleQuizBankFile) => {
        const map = new Map<string, ArticleQuizBundle>();
        for (const item of data.items || []) {
          if (item?.slug && item?.quiz) {
            map.set(item.slug, item.quiz);
          }
        }
        return map;
      })
      .catch(() => new Map<string, ArticleQuizBundle>());
  }
  return cachedQuizBankPromise;
}

interface ArticleQuizBoxProps {
  articleSlug: string;
  articleTitle: string;
}

export const ArticleQuizBox: React.FC<ArticleQuizBoxProps> = ({ articleSlug, articleTitle }) => {
  const { isEn } = useTranslation();
  const [quizBundle, setQuizBundle] = useState<ArticleQuizBundle | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [cooldownSec, setCooldownSec] = useState(0);
  const [claimed, setClaimed] = useState(() => hasClaimedArticleRead(articleSlug));
  const [rewardMsg, setRewardMsg] = useState('');

  useEffect(() => {
    let cancelled = false;
    setSelected(null);
    setCooldownSec(0);
    setRewardMsg('');
    setClaimed(hasClaimedArticleRead(articleSlug));

    void loadArticleQuizBank().then((bank) => {
      if (!cancelled) {
        setQuizBundle(bank.get(articleSlug) || null);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [articleSlug]);

  useEffect(() => {
    if (cooldownSec <= 0) return;
    const timer = setTimeout(() => {
      setCooldownSec((s) => {
        if (s <= 1) {
          setSelected(null);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearTimeout(timer);
  }, [cooldownSec]);

  // Follow VNEconomics strict English policy: only render quiz if matching language exists
  const quiz = isEn ? quizBundle?.en || null : quizBundle?.vi || null;

  const handleSelectOption = (idx: number) => {
    if (!quiz || selected !== null || cooldownSec > 0) return;
    setSelected(idx);
    if (idx === quiz.correctIndex) {
      if (!claimed) {
        const res = claimArticleReadReward(articleSlug, articleTitle);
        setClaimed(true);
        setRewardMsg(
          isEn
            ? res.ok
              ? '+10 VNE Points credited to your learning balance!'
              : 'You have already claimed points for this article.'
            : res.message,
        );
      }
    } else {
      setCooldownSec(10);
    }
  };

  if (!quiz) {
    return (
      <section className="bg-white rounded-2xl shadow-soft border border-brand-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 text-[11px] font-bold border border-brand-200">
            <Coins className="w-3.5 h-3.5 text-amber-500" />
            <span>{isEn ? 'Reading Reward • +10 VNE Points' : 'Đọc hiểu nhận +10 VNE Points'}</span>
          </span>
          <h3 className="text-sm sm:text-base font-extrabold text-ink-900">
            {isEn ? 'Confirm completion of this lesson' : 'Xác nhận hoàn thành bài học này'}
          </h3>
          <p className="text-xs text-ink-600">
            {isEn
              ? 'Earn VNE Points to unlock Prompt Packs, Media Plan Templates, and mint Testnet NFT Certificates.'
              : 'Tích lũy VNE Points để mở khóa Prompt Pack, Template Media Plan và đúc Chứng chỉ NFT Testnet.'}
          </p>
        </div>
        <div className="shrink-0">
          {claimed ? (
            <div className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>{isEn ? 'Claimed +10 VNE Points' : 'Đã nhận +10 VNE Points'}</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                const res = claimArticleReadReward(articleSlug, articleTitle);
                if (res.ok) setClaimed(true);
                setRewardMsg(
                  isEn
                    ? res.ok
                      ? '+10 VNE Points credited to your wallet!'
                      : 'Already claimed for this article.'
                    : res.message,
                );
              }}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors shadow-xs"
            >
              <Coins className="w-4 h-4 text-amber-300" />
              <span>{isEn ? 'Mark as Read (+10 VNE)' : 'Xác nhận đọc xong (+10 VNE)'}</span>
            </button>
          )}
          {rewardMsg && <p className="text-[11px] text-emerald-600 font-semibold mt-1.5">{rewardMsg}</p>}
        </div>
      </section>
    );
  }

  return (
    <section
      id="article-read-quiz"
      className="bg-white rounded-2xl shadow-soft border-2 border-brand-200 p-6 sm:p-7 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-600 text-white text-[11px] font-bold uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>{isEn ? 'Reading Comprehension Quiz (+10 VNE Points)' : 'Kiểm tra tóm tắt bài viết (+10 VNE Points)'}</span>
        </span>
        {claimed ? (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
            <CheckCircle2 className="w-4 h-4" />
            <span>{isEn ? 'Verified (+10 VNE)' : 'Đã xác nhận đọc hiểu (+10 VNE)'}</span>
          </span>
        ) : (
          <Link
            to="/luyen-tap"
            className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-600 hover:underline"
          >
            <Swords className="w-3.5 h-3.5" />
            <span>{isEn ? 'Open Practice Arena →' : 'Vào Đấu trường Luyện tập →'}</span>
          </Link>
        )}
      </div>

      <h3 className="text-base sm:text-lg font-extrabold text-ink-900 leading-snug">
        {quiz.prompt}
      </h3>

      <div className="space-y-2.5">
        {quiz.options.map((opt, idx) => {
          const isAnswered = selected !== null;
          const isCorrect = idx === quiz.correctIndex;
          const isChosen = idx === selected;
          let cls = 'border-slate-200 bg-slate-50/70 hover:border-brand-500 hover:bg-brand-50/30 text-ink-800';
          if (isAnswered) {
            if (isCorrect && (isChosen || claimed)) {
              cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
            } else if (isChosen && !isCorrect) {
              cls = 'border-rose-500 bg-rose-50 text-rose-900';
            }
          }
          return (
            <button
              key={idx}
              type="button"
              disabled={isAnswered || cooldownSec > 0}
              onClick={() => handleSelectOption(idx)}
              className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors flex items-start gap-3 ${cls}`}
            >
              <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold shrink-0">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1 pt-0.5">{opt}</span>
              {isAnswered && isCorrect && (isChosen || claimed) && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              )}
              {isAnswered && isChosen && !isCorrect && (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {selected !== null && selected === quiz.correctIndex && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5 text-xs sm:text-sm text-emerald-900">
          <div className="font-bold flex items-center gap-1.5">
            <Coins className="w-4 h-4 text-amber-500" />
            <span>
              {rewardMsg || (isEn ? 'Correct! Comprehension verified (+10 VNE Points).' : 'Chính xác! Đã xác nhận đọc hiểu (+10 VNE Points).')}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-emerald-800">{quiz.explanation}</p>
        </div>
      )}

      {cooldownSec > 0 && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-800 flex items-center gap-2">
          <Clock className="w-4 h-4 shrink-0" />
          <span>
            {isEn
              ? `Not quite! Review the key points above and retry in ${cooldownSec}s.`
              : `Chưa chính xác! Hãy xem lại nội dung bài viết phía trên và thử lại sau ${cooldownSec} giây.`}
          </span>
        </div>
      )}
    </section>
  );
};
