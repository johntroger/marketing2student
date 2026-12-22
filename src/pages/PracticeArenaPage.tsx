import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Coins,
  ExternalLink,
  Filter,
  Flame,
  FlaskConical,
  Layers,
  LogIn,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Swords,
  Target,
  Wallet,
  XCircle,
} from 'lucide-react';
import { categories } from '../data/categories';
import { useAuth } from '../context/AuthContext';
import { useSEO } from '../utils/useSEO';
import { useTranslation, localizeCategoryShortName } from '../i18n';
import {
  claimDailyCheckin,
  claimPracticePoints,
  getPointEvents,
  getPointsState,
  hasCheckedInToday,
  POINTS_UPDATED_EVENT,
} from '../services/vnePointsService';
import {
  buildBalancedQuizSession,
  claimDailyQuestReward,
  CORE_FLASHCARDS,
  CORE_PRACTICE_QUESTIONS,
  fetchArticlePracticeQuestions,
  getDailyQuests,
  getDiagnosticTagLabel,
  getMistakeVault,
  getPracticeDomainLabel,
  getPracticeHistory,
  getSrsMap,
  isSrsDue,
  localizeFlashcard,
  localizePracticeQuestion,
  previewSrsInterval,
  recordPracticeMistake,
  resolvePracticeMistake,
  savePracticeSession,
  submitSrsReview,
  type DiagnosticTag,
  type PracticeQuestion,
  type PracticeSourceType,
} from '../services/practiceEngine';

type PracticeTab = 'arena' | 'flashcards' | 'mistakes' | 'quests' | 'analytics';
type ArenaMode = 'classic' | 'blitz60';

export const PracticeArenaPage: React.FC = () => {
  const { tx, lang } = useTranslation();
  const { user, signInWithGoogle } = useAuth();

  useSEO({
    title: tx({
      vi: 'Đấu trường Luyện tập Digital Marketing & AI | Marketing2Student',
      en: 'Digital Marketing & AI Practice Arena | Marketing2Student',
      zh: '数字营销与 AI 练习竞技场 | Marketing2Student',
    }),
    description: tx({
      vi: 'Luyện tập kiến thức Digital Marketing, GA4, SEO, Ads & AI Marketing bằng Trắc nghiệm Arena, Blitz 60s, Flashcard SM-2, Kho Lỗi sai và Nhiệm vụ ngày để kiếm VNE Points.',
      en: 'Practice Digital Marketing, GA4, SEO, Paid Ads & AI Marketing with Quiz Arena, 60s Blitz, SM-2 Flashcards, Mistake Vault, and Daily Quests to earn VNE Points.',
      zh: '通过测验竞技场、60 秒闪电战、SM-2 抽认卡、错题本与每日任务练习数字营销、GA4、SEO、付费广告与 AI 营销，赚取 VNE Points。',
    }),
    canonicalUrl: 'https://marketing2student.com/luyen-tap',
  });

  const [activeTab, setActiveTab] = useState<PracticeTab>('arena');
  const [domainFilter, setDomainFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | PracticeSourceType>('all');
  const [articleQuestions, setArticleQuestions] = useState<PracticeQuestion[]>([]);
  const [arenaMode, setArenaMode] = useState<ArenaMode>('classic');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [blitzActive, setBlitzActive] = useState(false);
  const [blitzSecondsLeft, setBlitzSecondsLeft] = useState(60);

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(() => {
    try {
      return Number(localStorage.getItem('m2s_practice_best_combo_v1') || 0);
    } catch {
      return 0;
    }
  });
  const [quizFinished, setQuizFinished] = useState(false);

  const [srsVersion, setSrsVersion] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);

  const [mistakeVersion, setMistakeVersion] = useState(0);
  const [revengeIndex, setRevengeIndex] = useState(0);
  const [revengeSelected, setRevengeSelected] = useState<number | null>(null);

  const [questVersion, setQuestVersion] = useState(0);
  const [pointsState, setPointsState] = useState(() => getPointsState());
  const [checkedInToday, setCheckedInToday] = useState(() => hasCheckedInToday());
  const [pointEvents, setPointEvents] = useState(() => getPointEvents());
  const [toastMsg, setToastMsg] = useState('');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const syncPts = () => {
      setPointsState(getPointsState());
      setCheckedInToday(hasCheckedInToday());
      setPointEvents(getPointEvents());
    };
    window.addEventListener(POINTS_UPDATED_EVENT, syncPts);
    return () => window.removeEventListener(POINTS_UPDATED_EVENT, syncPts);
  }, []);

  useEffect(() => {
    let cancelled = false;
    void fetchArticlePracticeQuestions().then((items) => {
      if (!cancelled) setArticleQuestions(items);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const allQuestions = useMemo(
    () =>
      [...CORE_PRACTICE_QUESTIONS.map((q) => ({ ...q, sourceType: 'core' as const })), ...articleQuestions].map(
        (q) => localizePracticeQuestion(q),
      ),
    [articleQuestions, lang],
  );

  const questions = useMemo(
    () => buildBalancedQuizSession(allQuestions, domainFilter, sourceFilter, shuffleSeed, 10),
    [allQuestions, domainFilter, sourceFilter, shuffleSeed],
  );

  const currentQuestion: PracticeQuestion | undefined = questions[quizIndex];
  const questState = useMemo(() => getDailyQuests(), [questVersion, lang]);
  const practiceHistory = useMemo(() => getPracticeHistory(), [questVersion, quizFinished]);

  const srsMap = useMemo(() => getSrsMap(), [srsVersion]);
  const flashcards = useMemo(() => {
    const localized = CORE_FLASHCARDS.map((c) => localizeFlashcard(c));
    const filtered = domainFilter === 'all' ? localized : localized.filter((c) => c.domain === domainFilter);
    const list = filtered.length > 0 ? filtered : localized;
    return [...list].sort((a, b) => Number(isSrsDue(srsMap[b.slug])) - Number(isSrsDue(srsMap[a.slug])));
  }, [domainFilter, srsMap, lang]);

  const dueFlashcardsCount = useMemo(
    () => flashcards.filter((c) => isSrsDue(srsMap[c.slug])).length,
    [flashcards, srsMap],
  );
  const currentCard = flashcards[cardIndex % Math.max(1, flashcards.length)];

  const mistakes = useMemo(() => {
    const map = new Map(allQuestions.map((q) => [q.id, q]));
    return getMistakeVault()
      .filter((m) => !m.resolved)
      .map((m) => ({ ...m, question: map.get(m.id) || localizePracticeQuestion(m.question) }));
  }, [mistakeVersion, allQuestions]);

  const currentMistake = mistakes[revengeIndex % Math.max(1, mistakes.length)];

  const analyticsStats = useMemo(() => {
    const totalAnswered = practiceHistory.reduce((s, h) => s + h.total, 0);
    const totalCorrect = practiceHistory.reduce((s, h) => s + h.score, 0);
    const accuracyPct = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    const allMistakes = getMistakeVault();
    const tagCounts: Record<DiagnosticTag, number> = {
      'nham-lan-khai-niem': 0,
      'sai-lech-do-luong': 0,
      'toi-uu-kenh-ngan-sach': 0,
      'ao-giac-ai-prompt': 0,
    };
    allMistakes.forEach((m) => {
      if (m.question.diagnosticTag in tagCounts) {
        tagCounts[m.question.diagnosticTag] += m.mistakeCount;
      }
    });
    return { totalAnswered, totalCorrect, accuracyPct, tagCounts };
  }, [practiceHistory, mistakeVersion]);

  const resetQuiz = (
    nextDomain?: string,
    nextMode?: ArenaMode,
    nextSource?: 'all' | PracticeSourceType,
  ) => {
    if (nextDomain !== undefined) setDomainFilter(nextDomain);
    if (nextMode !== undefined) setArenaMode(nextMode);
    if (nextSource !== undefined) setSourceFilter(nextSource);
    setQuizIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCombo(0);
    setQuizFinished(false);
    if ((nextMode ?? arenaMode) === 'blitz60') {
      setBlitzSecondsLeft(60);
      setBlitzActive(Boolean(nextMode === 'blitz60'));
    } else {
      setBlitzActive(false);
    }
  };

  // 60s Blitz countdown timer
  useEffect(() => {
    if (arenaMode !== 'blitz60' || !blitzActive || quizFinished) return;
    if (blitzSecondsLeft <= 0) {
      setBlitzActive(false);
      setQuizFinished(true);
      const earned = score * 6 + (score >= 5 ? 25 : 0);
      savePracticeSession(domainFilter, score, Math.max(1, quizIndex + 1), earned);
      if (earned > 0) {
        const res = claimPracticePoints(
          earned,
          tx({
            vi: `Blitz 60s (${score} câu đúng)`,
            en: `60s Blitz (${score} correct)`,
            zh: `60 秒闪电战（答对 ${score} 题）`,
          }),
        );
        setToastMsg(res.message);
      }
      setQuestVersion((v) => v + 1);
      return;
    }
    const id = setTimeout(() => setBlitzSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [arenaMode, blitzActive, blitzSecondsLeft, domainFilter, quizFinished, quizIndex, score, tx]);

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    if (arenaMode === 'blitz60' && !blitzActive) setBlitzActive(true);
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((s) => s + 1);
      setCombo((c) => {
        const nextC = c + 1;
        if (nextC > bestCombo) {
          setBestCombo(nextC);
          try {
            localStorage.setItem('m2s_practice_best_combo_v1', String(nextC));
          } catch {
            // Ignore
          }
        }
        return nextC;
      });
    } else {
      setCombo(0);
      recordPracticeMistake(currentQuestion, idx);
      setMistakeVersion((v) => v + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex + 1 < questions.length) {
      setQuizIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setBlitzActive(false);
      setQuizFinished(true);
      const earned =
        score * 5 +
        (score === questions.length ? 15 : 0) +
        (arenaMode === 'blitz60' && score >= 5 ? 25 : 0);
      savePracticeSession(domainFilter, score, questions.length, earned);
      if (earned > 0) {
        const res = claimPracticePoints(
          earned,
          tx({
            vi: `Đấu trường Arena (${score}/${questions.length})`,
            en: `Arena Sprint (${score}/${questions.length})`,
            zh: `测验竞技场（${score}/${questions.length}）`,
          }),
        );
        setToastMsg(res.message);
      }
      setQuestVersion((v) => v + 1);
    }
  };

  // Keyboard shortcuts (1-4 to pick A/B/C/D, Enter to advance)
  useEffect(() => {
    if (activeTab !== 'arena' || quizFinished || !currentQuestion) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (['1', '2', '3', '4'].includes(e.key) && selectedOption === null) {
        const idx = Number(e.key) - 1;
        if (idx < currentQuestion.options.length) handleSelectOption(idx);
      } else if (e.key === 'Enter' && selectedOption !== null) {
        e.preventDefault();
        handleNextQuestion();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handleSrsGrade = (grade: 1 | 3 | 4 | 5) => {
    if (!currentCard) return;
    submitSrsReview(currentCard.slug, grade);
    const reward = grade >= 4 ? 5 : 2;
    const res = claimPracticePoints(
      reward,
      tx({
        vi: `Ôn tập Flashcard SM-2: ${currentCard.term}`,
        en: `SM-2 Flashcard review: ${currentCard.term}`,
        zh: `SM-2 抽认卡复习：${currentCard.term}`,
      }),
    );
    setToastMsg(res.message);
    setSrsVersion((v) => v + 1);
    setQuestVersion((v) => v + 1);
    setCardFlipped(false);
    setCardIndex((i) => (i + 1) % Math.max(1, flashcards.length));
  };

  const handleRevengeAnswer = (idx: number) => {
    if (!currentMistake || revengeSelected !== null) return;
    setRevengeSelected(idx);
    if (idx === currentMistake.question.correctIndex) {
      resolvePracticeMistake(currentMistake.id);
      const res = claimPracticePoints(
        10,
        tx({
          vi: `Phục thù Mistake Vault: ${currentMistake.question.domainLabel}`,
          en: `Mistake Vault cleared: ${currentMistake.question.domainLabel}`,
          zh: `攻克错题本：${currentMistake.question.domainLabel}`,
        }),
      );
      setToastMsg(
        res.ok
          ? tx({
              vi: '+10 VNE Points đã cộng vào ví! Đã giải quyết 1 lỗi trong Kho Lỗi sai.',
              en: '+10 VNE Points credited to your wallet! Cleared 1 item from Mistake Vault.',
              zh: '+10 VNE 积分已发放至钱包！已攻克 1 道错题。',
            })
          : res.message,
      );
      setQuestVersion((v) => v + 1);
    }
  };

  const handleNextRevenge = () => {
    setRevengeSelected(null);
    setMistakeVersion((v) => v + 1);
    setRevengeIndex(0);
  };

  const handleDailyCheckin = () => {
    const res = claimDailyCheckin();
    setToastMsg(res.message);
    setCheckedInToday(hasCheckedInToday());
  };

  const coreCount = CORE_PRACTICE_QUESTIONS.length;
  const articleCount = articleQuestions.length;

  return (
    <div className="bg-surface-100 min-h-screen py-6 pb-14 text-ink-900">
      <div className="w-full px-4 sm:px-6 lg:px-10 space-y-6">
        {/* Signature Hero Banner (adapted from VNEconomics Practice Arena) */}
        <section className="rounded-2xl bg-gradient-to-r from-[#1c244b] via-[#1e2d67] to-[#146EBE] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-soft">
          <div className="space-y-2.5 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold uppercase tracking-wider">
              <Swords className="w-3.5 h-3.5 text-amber-300" />
              {tx({
                vi: `Đấu trường Luyện tập • ${allQuestions.length} câu hỏi • ${CORE_FLASHCARDS.length} Flashcards SM-2`,
                en: `Practice Arena • ${allQuestions.length} Questions • ${CORE_FLASHCARDS.length} SM-2 Flashcards`,
                zh: `实战练习竞技场 • ${allQuestions.length} 道题 • ${CORE_FLASHCARDS.length} 张 SM-2 抽认卡`,
              })}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight">
              {tx({
                vi: 'Đấu trường Luyện tập Digital Marketing & AI',
                en: 'Digital Marketing & AI Practice Arena',
                zh: '数字营销与 AI 实战练习竞技场',
              })}
            </h1>
            <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
              {tx({
                vi: 'Rèn phản xạ thực chiến qua Trắc nghiệm Arena, Tốc độ 60s Blitz, Flashcard SM-2, Kho Lỗi sai và Nhiệm vụ ngày để kiếm VNE Points mở khóa Sách Marketing, 6 Phòng Lab Mô phỏng CMO & AI Prompt Packs.',
                en: 'Sharpen applied mastery via Quiz Arena, 60s Blitz, SM-2 Spaced Repetition Flashcards, Mistake Vault, and Daily Quests to earn VNE Points for Books, 6 CMO Simulation Labs & AI Prompt Packs.',
                zh: '通过测验竞技场、60 秒闪电战、SM-2 间隔重复抽认卡、错题本与每日任务强化实战能力，赚取 VNE Points 解锁营销图书、6 大 CMO 模拟实验室与 AI 提示词包。',
              })}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
            <Link
              to="/web3"
              className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors backdrop-blur-xs"
            >
              <Coins className="w-4 h-4 text-amber-300" />
              <span className="tabular-nums text-sm">{pointsState.totalPoints} VNE Points</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/20 border border-white/20">
                Lv.{pointsState.tierLevel}
              </span>
            </Link>
            <button
              type="button"
              onClick={handleDailyCheckin}
              disabled={checkedInToday}
              className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                checkedInToday
                  ? 'bg-emerald-500/25 border border-emerald-300/40 text-emerald-100 cursor-default'
                  : 'bg-amber-400 hover:bg-amber-300 text-ink-950 shadow-xs'
              }`}
            >
              <CalendarCheck2 className="w-3.5 h-3.5" />
              <span>
                {checkedInToday
                  ? tx({
                      vi: `Đã điểm danh hôm nay (Chuỗi ${pointsState.dailyStreak} ngày)`,
                      en: `Checked in today (${pointsState.dailyStreak}d streak)`,
                      zh: `今日已签到（连续 ${pointsState.dailyStreak} 天）`,
                    })
                  : tx({
                      vi: 'Điểm danh ngày (+20 VNE)',
                      en: 'Daily Check-in (+20 VNE)',
                      zh: '每日签到（+20 VNE）',
                    })}
              </span>
            </button>
          </div>
        </section>

        {/* Account Sync Banner (mirrors VNEconomics guidance while allowing instant guest play) */}
        {!user && (
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs sm:text-sm text-amber-950 font-medium leading-relaxed">
              {tx({
                vi: 'Ví học tập tự động cấp tối thiểu 100 VNE Points mỗi ngày và cộng điểm luyện tập ngay lập tức. Đăng nhập Google miễn phí để đồng bộ số dư VNE Points và tài nguyên đã mở khóa trên mọi thiết bị!',
                en: 'Your learning wallet resets to at least 100 VNE Points daily and credits practice rewards instantly. Sign in with Google for free to sync your VNE balance and unlocked resources across devices!',
                zh: '学习钱包每日自动保底重置 100 VNE Points，练习奖励即时到账。免费登录 Google 账号即可跨设备同步 VNE 余额与已解锁学习资源！',
              })}
            </div>
            <button
              type="button"
              onClick={signInWithGoogle}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{tx({ vi: 'Đăng nhập đồng bộ VNE', en: 'Sign In to Sync VNE', zh: '登录同步 VNE' })}</span>
            </button>
          </div>
        )}

        {toastMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2">
              <Coins className="w-4 h-4 text-amber-500 shrink-0" />
              <span>{toastMsg}</span>
            </span>
            <button type="button" onClick={() => setToastMsg('')} className="text-emerald-700 underline shrink-0">
              {tx({ vi: 'Ẩn', en: 'Dismiss', zh: '忽略' })}
            </button>
          </div>
        )}

        {/* Mastery & Analytics KPI Strip (from VNEconomics) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs tabular-nums">
          <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs">
            <div className="text-ink-500 font-medium">
              {tx({ vi: 'Độ chính xác & Phiên', en: 'Accuracy & Sessions', zh: '准确率与场次' })}
            </div>
            <div className="text-xl font-extrabold text-[#146EBE] mt-1">
              {analyticsStats.accuracyPct}%{' '}
              <span className="text-xs font-semibold text-ink-500">
                ({practiceHistory.length} {tx({ vi: 'lượt', en: 'runs', zh: '次' })})
              </span>
            </div>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs">
            <div className="text-ink-500 font-medium">
              {tx({ vi: 'Thẻ SM-2 cần ôn', en: 'SM-2 Cards Due', zh: '待复习 SM-2 卡片' })}
            </div>
            <div className="text-xl font-extrabold text-emerald-600 mt-1">
              {dueFlashcardsCount} / {flashcards.length}
            </div>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs">
            <div className="text-ink-500 font-medium">
              {tx({ vi: 'Chuỗi Combo Kỷ lục', en: 'Best Streak Combo', zh: '最高连击纪录' })}
            </div>
            <div className="text-xl font-extrabold text-amber-600 mt-1 inline-flex items-center gap-1">
              <Flame className="w-4 h-4" /> x{bestCombo}
            </div>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs">
            <div className="text-ink-500 font-medium">
              {tx({ vi: 'Lỗi cần phục thù', en: 'Mistake Vault', zh: '待攻克错题' })}
            </div>
            <div className="text-xl font-extrabold text-rose-600 mt-1">{mistakes.length}</div>
          </div>
        </div>

        {/* Main Two-Column Layout: Left Sticky Filter Sidebar + Right Workspace (from VNEconomics) */}
        <div className="flex flex-col lg:flex-row gap-5 items-start">
          <button
            type="button"
            onClick={() => setMobileFilterOpen((v) => !v)}
            className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold shadow-2xs"
          >
            <Filter className="w-3.5 h-3.5 text-[#146EBE]" />
            <span>
              {mobileFilterOpen
                ? tx({ vi: 'Thu gọn Bộ lọc', en: 'Hide Filters', zh: '收起筛选' })
                : tx({ vi: 'Bộ lọc Luyện tập', en: 'Practice Filters', zh: '练习筛选' })}
            </span>
          </button>

          <aside
            className={`${
              mobileFilterOpen ? 'block' : 'hidden'
            } lg:block w-full lg:w-64 xl:w-72 shrink-0 lg:sticky lg:top-24 rounded-2xl border border-slate-200 bg-white p-4 space-y-5 text-xs shadow-soft`}
          >
            <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-ink-900 pb-2 border-b border-slate-200">
              <Filter className="w-4 h-4 text-[#146EBE]" />
              <span>{tx({ vi: 'Bộ lọc Luyện tập', en: 'Practice Filters', zh: '练习筛选' })}</span>
            </div>

            {/* Category Pillars with live counts */}
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-ink-500 px-2 pb-1">
                {tx({ vi: 'Chuyên mục Marketing', en: 'Marketing Pillars', zh: '营销专题分类' })}
              </div>
              <button
                type="button"
                onClick={() => resetQuiz('all')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors ${
                  domainFilter === 'all'
                    ? 'bg-[#146EBE]/10 text-[#146EBE] font-bold'
                    : 'text-ink-700 hover:bg-slate-100 font-medium'
                }`}
              >
                <span className="truncate">
                  {tx({ vi: 'Tất cả Chuyên mục', en: 'All Categories', zh: '全部专题' })}
                </span>
                <span className="tabular-nums text-[11px]">({allQuestions.length})</span>
              </button>
              {categories.map((cat) => {
                const cnt = allQuestions.filter((q) => q.domain === cat.slug).length;
                const label = localizeCategoryShortName(cat.slug, cat.shortName);
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => resetQuiz(cat.slug)}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl transition-colors ${
                      domainFilter === cat.slug
                        ? 'bg-[#146EBE]/10 text-[#146EBE] font-bold'
                        : 'text-ink-700 hover:bg-slate-100 font-medium'
                    }`}
                  >
                    <span className="truncate">{label}</span>
                    <span className="tabular-nums text-[11px]">({cnt})</span>
                  </button>
                );
              })}
            </div>

            {/* Question Source */}
            <div className="space-y-1 pt-3 border-t border-slate-200">
              <div className="text-[11px] font-bold uppercase tracking-wider text-ink-500 px-2 pb-1">
                {tx({ vi: 'Nguồn câu hỏi', en: 'Question Source', zh: '题目来源' })}
              </div>
              {(
                [
                  ['all', tx({ vi: 'Tất cả nguồn', en: 'All Questions', zh: '全部题目' }), allQuestions.length],
                  ['core', tx({ vi: 'Nền tảng cốt lõi', en: 'Core Foundations', zh: '核心基础题库' }), coreCount],
                  ['article', tx({ vi: 'Từ Bài viết Blog', en: 'From Blog Articles', zh: '来自博客文章' }), articleCount],
                ] as const
              ).map(([srcKey, srcLabel, cnt]) => (
                <button
                  key={srcKey}
                  type="button"
                  onClick={() => resetQuiz(undefined, undefined, srcKey)}
                  className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl transition-colors ${
                    sourceFilter === srcKey
                      ? 'bg-[#146EBE]/10 text-[#146EBE] font-bold'
                      : 'text-ink-700 hover:bg-slate-100 font-medium'
                  }`}
                >
                  <span className="truncate">{srcLabel}</span>
                  <span className="tabular-nums text-[11px]">({cnt})</span>
                </button>
              ))}
            </div>

            {/* Arena Mode */}
            <div className="space-y-2 pt-3 border-t border-slate-200">
              <div className="text-[11px] font-bold uppercase tracking-wider text-ink-500 px-1">
                {tx({ vi: 'Chế độ Đấu trường', en: 'Arena Mode', zh: '竞技场模式' })}
              </div>
              {(['classic', 'blitz60'] as const).map((m) => (
                <label key={m} className="flex items-center gap-2.5 px-1 py-0.5 cursor-pointer text-ink-700">
                  <input
                    type="radio"
                    name="arena-mode"
                    checked={arenaMode === m}
                    onChange={() => {
                      setActiveTab('arena');
                      resetQuiz(undefined, m);
                    }}
                    className="border-slate-300 text-[#146EBE] focus:ring-[#146EBE]"
                  />
                  <span className="font-medium">
                    {m === 'classic'
                      ? tx({ vi: 'Luyện tập Tự do (10 câu)', en: 'Classic Practice (10 Qs)', zh: '自由练习（10 题）' })
                      : tx({ vi: 'Tốc độ 60s (+25 VNE)', en: '60s Blitz (+25 VNE)', zh: '60 秒闪电战（+25 VNE）' })}
                  </span>
                </label>
              ))}
            </div>

            {/* Where to spend VNE Points on this website */}
            <div className="space-y-2 pt-3 border-t border-slate-200">
              <div className="text-[11px] font-bold uppercase tracking-wider text-ink-500 px-1 flex items-center gap-1.5">
                <Wallet className="w-3.5 h-3.5 text-amber-500" />
                <span>{tx({ vi: 'Sử dụng VNE Points', en: 'Spend VNE Points', zh: '使用 VNE Points' })}</span>
              </div>
              <div className="space-y-1.5">
                <Link
                  to="/thu-vien-sach"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 hover:bg-brand-50 text-ink-800 hover:text-brand-700 font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <BookOpen className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span className="truncate">{tx({ vi: 'Mở khóa Sách Marketing', en: 'Unlock Marketing Books', zh: '解锁营销图书' })}</span>
                  </span>
                  <ArrowRight className="w-3 h-3 shrink-0" />
                </Link>
                <Link
                  to="/mo-phong-marketing"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 hover:bg-brand-50 text-ink-800 hover:text-brand-700 font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <FlaskConical className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                    <span className="truncate">{tx({ vi: '6 Phòng Lab Mô phỏng CMO', en: '6 CMO Simulation Labs', zh: '6 大 CMO 模拟实验室' })}</span>
                  </span>
                  <ArrowRight className="w-3 h-3 shrink-0" />
                </Link>
                <Link
                  to="/ai-lab"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 hover:bg-brand-50 text-ink-800 hover:text-brand-700 font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{tx({ vi: 'Mở khóa AI Prompt Packs', en: 'Unlock AI Prompt Packs', zh: '解锁 AI 提示词包' })}</span>
                  </span>
                  <ArrowRight className="w-3 h-3 shrink-0" />
                </Link>
                <Link
                  to="/web3"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 hover:bg-brand-50 text-ink-800 hover:text-brand-700 font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Award className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span className="truncate">{tx({ vi: 'Ví VNE & Chứng chỉ NFT', en: 'VNE Wallet & Testnet NFT', zh: 'VNE 钱包与 NFT 证书' })}</span>
                  </span>
                  <ArrowRight className="w-3 h-3 shrink-0" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Workspace */}
          <div className="flex-1 min-w-0 w-full space-y-5">
            {/* 5 Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
              {(
                [
                  { id: 'arena', label: tx({ vi: 'Đấu trường Trắc nghiệm', en: 'Quiz Arena', zh: '测验竞技场' }), icon: Swords },
                  {
                    id: 'flashcards',
                    label: tx({
                      vi: `Flashcard SM-2 (${flashcards.length})`,
                      en: `SM-2 Flashcards (${flashcards.length})`,
                      zh: `SM-2 抽认卡（${flashcards.length}）`,
                    }),
                    icon: Layers,
                  },
                  {
                    id: 'mistakes',
                    label: tx({
                      vi: `Kho Lỗi sai (${mistakes.length})`,
                      en: `Mistake Vault (${mistakes.length})`,
                      zh: `错题本（${mistakes.length}）`,
                    }),
                    icon: AlertTriangle,
                  },
                  { id: 'quests', label: tx({ vi: 'Nhiệm vụ Ngày', en: 'Daily Quests', zh: '每日任务' }), icon: Target },
                  { id: 'analytics', label: tx({ vi: 'Phân tích & Lịch sử', en: 'Analytics & History', zh: '分析与历史' }), icon: BarChart3 },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[#146EBE] text-white shadow-xs'
                        : 'bg-white border border-slate-200 text-ink-700 hover:border-[#146EBE]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: ARENA QUIZ */}
            {activeTab === 'arena' && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                <div className="xl:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-soft space-y-5">
                  {quizFinished ? (
                    <div className="text-center space-y-4 py-6">
                      <Award className="w-12 h-12 text-[#146EBE] mx-auto" />
                      <h2 className="text-2xl font-extrabold text-ink-900">
                        {tx({ vi: 'Hoàn thành phiên luyện tập!', en: 'Practice Session Completed!', zh: '本轮练习已完成！' })}
                      </h2>
                      <p className="text-sm text-ink-600 max-w-lg mx-auto">
                        {tx({
                          vi: (
                            <>
                              Bạn trả lời đúng <strong className="text-[#146EBE]">{score}/{questions.length}</strong> câu (Combo: {combo}x). Các câu sai đã tự động lưu vào{' '}
                              <button type="button" onClick={() => setActiveTab('mistakes')} className="text-amber-600 font-bold underline">
                                Mistake Vault
                              </button>{' '}
                              để bạn phục thù kiếm thêm +10 VNE/câu.
                            </>
                          ),
                          en: (
                            <>
                              You scored <strong className="text-[#146EBE]">{score}/{questions.length}</strong> (Combo: {combo}x). Missed questions were automatically saved in your{' '}
                              <button type="button" onClick={() => setActiveTab('mistakes')} className="text-amber-600 font-bold underline">
                                Mistake Vault
                              </button>{' '}
                              for +10 VNE Revenge Drills.
                            </>
                          ),
                          zh: (
                            <>
                              您答对了 <strong className="text-[#146EBE]">{score}/{questions.length}</strong> 题（连击：{combo}x）。错题已自动收录至{' '}
                              <button type="button" onClick={() => setActiveTab('mistakes')} className="text-amber-600 font-bold underline">
                                错题本
                              </button>{' '}
                              ，攻克每题可额外获得 +10 VNE。
                            </>
                          ),
                        })}
                      </p>
                      <div className="flex flex-wrap justify-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setShuffleSeed((s) => s + 1);
                            resetQuiz();
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>{tx({ vi: 'Luyện lại lượt mới', en: 'Start New Round', zh: '开始新一轮' })}</span>
                        </button>
                        {mistakes.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setActiveTab('mistakes')}
                            className="px-5 py-2.5 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold"
                          >
                            {tx({
                              vi: `Phục thù ${mistakes.length} câu sai (+10 VNE/câu)`,
                              en: `Drill ${mistakes.length} Mistakes (+10 VNE each)`,
                              zh: `攻克 ${mistakes.length} 道错题（每题 +10 VNE）`,
                            })}
                          </button>
                        )}
                      </div>
                    </div>
                  ) : currentQuestion ? (
                    <>
                      {/* Mode switcher & Shuffle bar (from VNEconomics) */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => resetQuiz(undefined, 'classic')}
                            className={`px-3 py-1.5 rounded-lg font-bold border transition-colors ${
                              arenaMode === 'classic'
                                ? 'bg-[#146EBE] text-white border-[#146EBE]'
                                : 'border-slate-200 text-ink-600 hover:border-[#146EBE]'
                            }`}
                          >
                            {tx({ vi: 'Luyện tập Tự do', en: 'Classic Mode', zh: '经典模式' })}
                          </button>
                          <button
                            type="button"
                            onClick={() => resetQuiz(undefined, 'blitz60')}
                            className={`px-3 py-1.5 rounded-lg font-bold border inline-flex items-center gap-1 transition-colors ${
                              arenaMode === 'blitz60'
                                ? 'bg-rose-600 text-white border-rose-600'
                                : 'border-slate-200 text-ink-600 hover:border-rose-500'
                            }`}
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>{tx({ vi: 'Tốc độ 60s (+25 VNE)', en: '60s Blitz (+25 VNE)', zh: '60 秒闪电战（+25 VNE）' })}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setShuffleSeed((s) => s + 1);
                              resetQuiz();
                            }}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-200 font-semibold inline-flex items-center gap-1 hover:border-[#146EBE] text-ink-700"
                          >
                            <Shuffle className="w-3.5 h-3.5" />
                            <span>{tx({ vi: 'Trộn câu', en: 'Shuffle', zh: '随机换题' })}</span>
                          </button>
                        </div>
                        {arenaMode === 'blitz60' && (
                          <span
                            className={`px-3 py-1 rounded-full font-extrabold tabular-nums ${
                              blitzSecondsLeft <= 10 ? 'bg-rose-600 text-white animate-pulse' : 'bg-rose-50 text-rose-600 border border-rose-200'
                            }`}
                          >
                            ⏱ {blitzSecondsLeft}s
                          </span>
                        )}
                      </div>

                      {/* Progress + Keyboard Hint + Combo + Score */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[#146EBE] font-bold border border-blue-100">
                          {currentQuestion.domainLabel} • {tx({ vi: 'Câu', en: 'Q', zh: '第' })} {quizIndex + 1}/{questions.length}
                        </span>
                        <div className="flex items-center gap-3 font-bold tabular-nums">
                          <span className="text-ink-400 hidden sm:inline font-normal">
                            {tx({ vi: 'Phím 1-4 • Enter', en: 'Keys 1-4 • Enter', zh: '按键 1-4 • Enter' })}
                          </span>
                          <span className="text-amber-600 inline-flex items-center gap-1">
                            <Flame className="w-4 h-4" /> Combo x{combo}
                          </span>
                          <span className="text-emerald-600">
                            {tx({ vi: 'Đúng:', en: 'Correct:', zh: '正确：' })} {score}
                          </span>
                        </div>
                      </div>

                      <h2 className="text-base sm:text-xl font-extrabold text-ink-900 leading-snug">
                        {currentQuestion.prompt}
                      </h2>

                      {/* Source Article Callout Banner (from VNEconomics) */}
                      {currentQuestion.articleSlug && (
                        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs">
                          <span className="text-amber-950 font-medium">
                            {tx({
                              vi: 'Chưa rõ kiến thức này? Đọc bài viết gốc để nắm ý chính:',
                              en: 'Unsure about this topic? Read the source article first:',
                              zh: '对该知识点不太确定？先阅读原文掌握要点：',
                            })}
                          </span>
                          <Link
                            to={`/${currentQuestion.articleSlug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-bold text-[#146EBE] hover:underline max-w-full"
                          >
                            <BookOpen className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate max-w-[260px] sm:max-w-[360px]">
                              {currentQuestion.articleTitle || currentQuestion.articleSlug}
                            </span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </Link>
                        </div>
                      )}

                      {/* Options A / B / C / D */}
                      <div className="space-y-2.5">
                        {currentQuestion.options.map((opt, idx) => {
                          const isAnswered = selectedOption !== null;
                          const isCorrect = idx === currentQuestion.correctIndex;
                          const isChosen = idx === selectedOption;
                          let cls = 'border-slate-200 bg-slate-50/70 hover:border-[#146EBE] hover:bg-blue-50/30';
                          if (isAnswered) {
                            if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                            else if (isChosen) cls = 'border-rose-500 bg-rose-50 text-rose-950';
                            else cls = 'border-slate-200 bg-slate-50/50 opacity-70';
                          }
                          return (
                            <button
                              key={`${currentQuestion.id}-${idx}`}
                              type="button"
                              disabled={isAnswered}
                              onClick={() => handleSelectOption(idx)}
                              className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm font-medium transition-colors flex items-start gap-3 ${cls}`}
                            >
                              <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold shrink-0">
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <span className="flex-1 pt-0.5">{opt}</span>
                              {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                              {isAnswered && isChosen && !isCorrect && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {/* Expert Explanation Box with Diagnostic Tag */}
                      {selectedOption !== null && (
                        <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-200 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#146EBE]">
                            <span>{tx({ vi: 'Giải thích chuyên sâu', en: 'Expert Explanation', zh: '专业解析' })}</span>
                            <span className="px-2 py-0.5 rounded bg-white border border-blue-200 text-[10px]">
                              {tx({ vi: 'Chẩn đoán:', en: 'Diagnosis:', zh: '诊断标签：' })}{' '}
                              {getDiagnosticTagLabel(currentQuestion.diagnosticTag)}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-ink-800 leading-relaxed">
                            {currentQuestion.explanation}
                          </p>
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                            {currentQuestion.articleSlug ? (
                              <Link
                                to={`/${currentQuestion.articleSlug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-semibold text-[#146EBE] hover:underline inline-flex items-center gap-1"
                              >
                                <BookOpen className="w-3.5 h-3.5" />
                                <span>{tx({ vi: 'Đọc bài viết gốc', en: 'Read Source Article', zh: '阅读原文' })}</span>
                                <ExternalLink className="w-3 h-3" />
                              </Link>
                            ) : (
                              <Link
                                to={`/category/${currentQuestion.domain}`}
                                className="text-xs font-semibold text-[#146EBE] hover:underline inline-flex items-center gap-1"
                              >
                                <BookOpen className="w-3.5 h-3.5" />
                                <span>
                                  {tx({
                                    vi: `Xem thêm bài viết: ${currentQuestion.domainLabel}`,
                                    en: `Explore ${currentQuestion.domainLabel}`,
                                    zh: `浏览专题：${currentQuestion.domainLabel}`,
                                  })}
                                </span>
                              </Link>
                            )}
                            <button
                              type="button"
                              onClick={handleNextQuestion}
                              className="px-4 py-2 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold inline-flex items-center gap-1.5"
                            >
                              <span>
                                {quizIndex + 1 < questions.length
                                  ? tx({ vi: 'Câu tiếp theo', en: 'Next Question', zh: '下一题' })
                                  : tx({ vi: 'Hoàn thành & Nhận VNE', en: 'Finish & Claim VNE', zh: '完成并领取 VNE' })}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-center py-8 space-y-3">
                      <p className="text-sm text-ink-500">
                        {tx({
                          vi: 'Chưa có câu hỏi nào khớp bộ lọc này. Hãy chuyển sang "Tất cả Chuyên mục" hoặc "Tất cả nguồn".',
                          en: 'No questions match this filter. Try switching to "All Categories" or "All Questions".',
                          zh: '当前筛选条件下暂无题目，请切换为“全部专题”或“全部题目”。',
                        })}
                      </p>
                      <button
                        type="button"
                        onClick={() => resetQuiz('all', undefined, 'all')}
                        className="px-4 py-2 rounded-xl bg-[#146EBE] text-white text-xs font-bold"
                      >
                        {tx({ vi: 'Đặt lại bộ lọc', en: 'Reset Filters', zh: '重置筛选' })}
                      </button>
                    </div>
                  )}
                </div>

                {/* Right Rail: 3-Loop Mastery Workflow + VNE Reward Rules */}
                <aside className="xl:col-span-4 space-y-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-soft">
                    <h3 className="font-bold text-sm text-ink-900 inline-flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#146EBE]" />
                      <span>{tx({ vi: 'Quy trình Luyện tập 3 Vòng', en: '3-Loop Mastery Workflow', zh: '三轮精通训练法' })}</span>
                    </h3>
                    <ol className="text-xs text-ink-600 space-y-2.5 list-decimal pl-4 leading-relaxed">
                      <li>
                        <strong className="text-ink-900">
                          {tx({ vi: 'Vòng 1 (Flashcard SM-2):', en: 'Loop 1 (SM-2 Flashcards):', zh: '第一轮（SM-2 抽认卡）：' })}
                        </strong>{' '}
                        {tx({
                          vi: 'Ghi nhớ công thức, định nghĩa cốt lõi & cạm bẫy thực chiến theo lịch lặp lại ngắt quãng.',
                          en: 'Recall core formulas, definitions, and practical pitfalls on spaced intervals.',
                          zh: '按间隔重复节奏记忆核心公式、定义与实战陷阱。',
                        })}
                      </li>
                      <li>
                        <strong className="text-ink-900">
                          {tx({ vi: 'Vòng 2 (Arena Sprint / Blitz):', en: 'Loop 2 (Arena Sprint / Blitz):', zh: '第二轮（竞技场 / 闪电战）：' })}
                        </strong>{' '}
                        {tx({
                          vi: 'Thi đấu trắc nghiệm tình huống GA4, SEO/GEO, Paid Ads, STP & AI Marketing.',
                          en: 'Tackle scenario quizzes on GA4, SEO/GEO, Paid Ads, STP & AI Marketing.',
                          zh: '攻克 GA4、SEO/GEO、付费广告、STP 与 AI 营销情境题。',
                        })}
                      </li>
                      <li>
                        <strong className="text-ink-900">
                          {tx({ vi: 'Vòng 3 (Mistake Vault):', en: 'Loop 3 (Mistake Vault):', zh: '第三轮（错题本复仇）：' })}
                        </strong>{' '}
                        {tx({
                          vi: 'Tự động gom câu sai kèm nhãn chẩn đoán để luyện lại cho tới khi sạch lỗi.',
                          en: 'Missed items are logged with diagnostic tags for targeted Revenge Drills.',
                          zh: '错题自动附带诊断标签入库，针对性复仇练习直至清零。',
                        })}
                      </li>
                    </ol>
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 space-y-3">
                    <h3 className="font-bold text-sm text-amber-950 inline-flex items-center gap-2">
                      <Coins className="w-4 h-4 text-amber-500" />
                      <span>{tx({ vi: 'Cơ chế Kiếm VNE Points', en: 'How to Earn VNE Points', zh: 'VNE 积分赚取规则' })}</span>
                    </h3>
                    <ul className="text-xs text-amber-950/90 space-y-2">
                      <li className="flex items-center justify-between gap-2">
                        <span>{tx({ vi: 'Arena Chuẩn (10 câu)', en: 'Classic Arena (10 Qs)', zh: '经典模式（10 题）' })}</span>
                        <strong className="tabular-nums text-emerald-700">
                          {tx({ vi: '+5/câu • +15 Perfect', en: '+5/Q • +15 Perfect', zh: '+5/题 • 全对 +15' })}
                        </strong>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <span>{tx({ vi: 'Blitz 60 giây (≥5 câu đúng)', en: '60s Blitz (≥5 correct)', zh: '60 秒闪电战（≥5 题）' })}</span>
                        <strong className="tabular-nums text-emerald-700">
                          {tx({ vi: '+6/câu • +25 Bonus', en: '+6/Q • +25 Bonus', zh: '+6/题 • +25 奖励' })}
                        </strong>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <span>{tx({ vi: 'Ôn tập Flashcard SM-2', en: 'SM-2 Flashcard Recall', zh: 'SM-2 抽认卡复习' })}</span>
                        <strong className="tabular-nums text-emerald-700">+2 ~ +5 VNE</strong>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <span>{tx({ vi: 'Phục thù Mistake Vault', en: 'Mistake Vault Revenge', zh: '错题本复仇' })}</span>
                        <strong className="tabular-nums text-emerald-700">+10 VNE</strong>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <span>{tx({ vi: '3 Nhiệm vụ Ngày + Điểm danh', en: '3 Daily Quests + Check-in', zh: '3 项每日任务 + 签到' })}</span>
                        <strong className="tabular-nums text-emerald-700">
                          {tx({ vi: '+95 VNE/ngày', en: '+95 VNE/day', zh: '+95 VNE/天' })}
                        </strong>
                      </li>
                    </ul>
                  </div>
                </aside>
              </div>
            )}

            {/* TAB 2: SM-2 FLASHCARDS */}
            {activeTab === 'flashcards' && currentCard && (
              <div className="max-w-3xl mx-auto space-y-5">
                <div className="flex items-center justify-between text-xs text-ink-500">
                  <span>
                    {tx({ vi: 'Thẻ', en: 'Card', zh: '卡片' })} {(cardIndex % flashcards.length) + 1}/{flashcards.length} •{' '}
                    {currentCard.domainLabel}
                  </span>
                  <span className="font-semibold text-[#146EBE]">
                    {isSrsDue(srsMap[currentCard.slug])
                      ? tx({ vi: 'Đến hạn ôn tập hôm nay', en: 'Due for review today', zh: '今日待复习' })
                      : tx({ vi: 'Đã lên lịch ôn tập', en: 'Scheduled for later', zh: '已排期后续复习' })}
                  </span>
                </div>

                <div
                  onClick={() => setCardFlipped((f) => !f)}
                  className="cursor-pointer rounded-2xl border-2 border-slate-200 bg-white p-7 sm:p-10 min-h-[270px] flex flex-col justify-between shadow-soft hover:border-[#146EBE] transition-colors"
                >
                  {!cardFlipped ? (
                    <div className="my-auto text-center space-y-3">
                      <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-[#146EBE] text-xs font-bold">
                        {currentCard.domainLabel}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-900">{currentCard.term}</h2>
                      <p className="text-sm font-medium text-ink-500">{currentCard.englishName}</p>
                      <p className="text-xs text-ink-400 pt-2">
                        {tx({
                          vi: 'Nhấp vào thẻ để lật xem định nghĩa, công thức & cạm bẫy thực chiến',
                          en: 'Click card to flip for definition, formula & practical pitfalls',
                          zh: '点击卡片翻面查看定义、公式与实战陷阱',
                        })}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-extrabold text-lg text-[#146EBE]">{currentCard.term}</h3>
                        <Link
                          to={`/category/${currentCard.domain}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs font-semibold text-[#146EBE] hover:underline"
                        >
                          {tx({ vi: 'Xem chuyên mục →', en: 'Browse Category →', zh: '浏览专题 →' })}
                        </Link>
                      </div>
                      <p className="text-sm text-ink-800 leading-relaxed">{currentCard.definition}</p>
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-ink-700 leading-relaxed">
                        {currentCard.formulaOrExample}
                      </div>
                      {currentCard.pitfall && (
                        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                          <strong>{tx({ vi: 'Cạm bẫy thực chiến:', en: 'Practical Pitfall:', zh: '实战陷阱：' })}</strong>{' '}
                          {currentCard.pitfall}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(
                    [
                      [1, tx({ vi: 'Quên hẳn', en: 'Again', zh: '忘记重学' }), '+2 VNE', 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'],
                      [3, tx({ vi: 'Nhớ khó', en: 'Hard', zh: '较难' }), '+2 VNE', 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'],
                      [4, tx({ vi: 'Nhớ tốt', en: 'Good', zh: '记得' }), '+5 VNE', 'bg-sky-50 border-sky-200 text-[#146EBE] hover:bg-sky-100'],
                      [5, tx({ vi: 'Rất dễ', en: 'Easy', zh: '很简单' }), '+5 VNE', 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'],
                    ] as const
                  ).map(([grade, label, rewardLabel, style]) => (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => handleSrsGrade(grade)}
                      className={`p-3 rounded-xl border text-center transition-all active:scale-95 ${style}`}
                    >
                      <div className="text-xs font-bold">{label}</div>
                      <div className="text-[11px] opacity-85 mt-0.5">
                        {tx({ vi: 'Ôn lại sau ', en: 'Next: ', zh: '下次：' })}
                        {previewSrsInterval(srsMap[currentCard.slug], grade)}
                      </div>
                      <div className="text-[10px] font-bold opacity-75 mt-0.5">{rewardLabel}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: MISTAKE VAULT (Revenge Drill from VNEconomics) */}
            {activeTab === 'mistakes' && (
              <div className="max-w-3xl mx-auto">
                {!currentMistake ? (
                  <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-3 shadow-soft">
                    <Sparkles className="w-10 h-10 text-emerald-500 mx-auto" />
                    <h2 className="text-xl font-extrabold text-ink-900">
                      {tx({ vi: 'Kho Lỗi sai đang trống!', en: 'Mistake Vault Is Empty!', zh: '错题库空空如也！' })}
                    </h2>
                    <p className="text-xs text-ink-600 max-w-md mx-auto">
                      {tx({
                        vi: 'Mọi câu trả lời sai ở Đấu trường Trắc nghiệm sẽ tự động được lưu tại đây kèm nhãn chẩn đoán để bạn phục thù kiếm +10 VNE/câu.',
                        en: 'Any incorrect answers from Quiz Arena are automatically queued here with diagnostic tags so you can earn +10 VNE per cleared mistake.',
                        zh: '测验竞技场中的所有错题都会自动附带诊断标签收录于此，攻克每题可获 +10 VNE。',
                      })}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('arena')}
                      className="px-4 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold"
                    >
                      {tx({ vi: 'Vào Đấu trường Trắc nghiệm', en: 'Go to Quiz Arena', zh: '前往测验竞技场' })}
                    </button>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-amber-300 bg-white p-6 sm:p-8 space-y-4 shadow-soft">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-bold">
                        Revenge Drill • {mistakes.length} {tx({ vi: 'lỗi chưa vá', en: 'remaining', zh: '道待攻克' })}
                      </span>
                      <span className="text-ink-500 font-semibold">
                        {tx({
                          vi: `Sai ${currentMistake.mistakeCount} lần`,
                          en: `Missed ${currentMistake.mistakeCount}x`,
                          zh: `错 ${currentMistake.mistakeCount} 次`,
                        })}{' '}
                        • {getDiagnosticTagLabel(currentMistake.question.diagnosticTag)}
                      </span>
                    </div>

                    <h2 className="text-base sm:text-lg font-extrabold text-ink-900 leading-snug">
                      {currentMistake.question.prompt}
                    </h2>

                    {currentMistake.question.articleSlug && (
                      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-amber-50/80 border border-amber-200 text-xs">
                        <span className="text-amber-950 font-medium">
                          {tx({ vi: 'Xem lại bài viết gốc:', en: 'Review source article:', zh: '复习原文：' })}
                        </span>
                        <Link
                          to={`/${currentMistake.question.articleSlug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-[#146EBE] hover:underline"
                        >
                          <BookOpen className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate max-w-[260px] sm:max-w-[360px]">
                            {currentMistake.question.articleTitle || currentMistake.question.articleSlug}
                          </span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </Link>
                      </div>
                    )}

                    <div className="space-y-2">
                      {currentMistake.question.options.map((opt, idx) => (
                        <button
                          key={`${currentMistake.id}-${idx}`}
                          type="button"
                          disabled={revengeSelected !== null}
                          onClick={() => handleRevengeAnswer(idx)}
                          className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-medium flex items-start gap-3 transition-colors ${
                            revengeSelected === null
                              ? 'border-slate-200 bg-slate-50/70 hover:border-[#146EBE]'
                              : idx === currentMistake.question.correctIndex
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                                : idx === revengeSelected
                                  ? 'border-rose-500 bg-rose-50 text-rose-950'
                                  : 'border-slate-200 opacity-60'
                          }`}
                        >
                          <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold shrink-0">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="flex-1 pt-0.5">{opt}</span>
                        </button>
                      ))}
                    </div>

                    {revengeSelected !== null && (
                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-blue-50/70 border border-blue-200">
                        <span className="text-xs text-ink-700 leading-relaxed">{currentMistake.question.explanation}</span>
                        <button
                          type="button"
                          onClick={handleNextRevenge}
                          className="shrink-0 px-4 py-2 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>{tx({ vi: 'Tiếp tục', en: 'Continue', zh: '继续' })}</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: DAILY QUESTS */}
            {activeTab === 'quests' && (
              <div className="space-y-5">
                {/* Daily Check-in Bonus Card */}
                <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50/60 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-800">
                      <CalendarCheck2 className="w-4 h-4 text-amber-600" />
                      <span>{tx({ vi: 'Điểm danh Học tập Hằng ngày', en: 'Daily Study Check-in', zh: '每日学习签到' })}</span>
                      <span className="px-2 py-0.5 rounded-full bg-white border border-amber-200 text-emerald-700">
                        +20 VNE
                      </span>
                    </div>
                    <p className="text-xs text-amber-950/80">
                      {tx({
                        vi: `Duy trì chuỗi học tập mỗi ngày để nhận +20 VNE Points miễn phí (Chuỗi hiện tại: ${pointsState.dailyStreak} ngày).`,
                        en: `Keep your daily learning streak alive to claim +20 free VNE Points (Current streak: ${pointsState.dailyStreak} days).`,
                        zh: `坚持每日学习签到即可免费领取 +20 VNE Points（当前连续签到：${pointsState.dailyStreak} 天）。`,
                      })}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={checkedInToday}
                    onClick={handleDailyCheckin}
                    className={`shrink-0 px-5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                      checkedInToday
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-default'
                        : 'bg-[#146EBE] hover:bg-[#0f5ba0] text-white'
                    }`}
                  >
                    {checkedInToday
                      ? tx({ vi: '✓ Đã điểm danh hôm nay', en: '✓ Checked in today', zh: '✓ 今日已签到' })
                      : tx({ vi: 'Điểm danh nhận +20 VNE', en: 'Check in (+20 VNE)', zh: '立即签到（+20 VNE）' })}
                  </button>
                </div>

                {/* 3 Daily Quests */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {questState.quests.map((q) => {
                    const pct = Math.min(100, Math.round((q.current / q.target) * 100));
                    return (
                      <div
                        key={q.id}
                        className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4 shadow-soft"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-[#146EBE] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                              +{q.rewardVne} VNE Points
                            </span>
                            <span className="text-xs font-mono tabular-nums text-ink-500">
                              {q.current}/{q.target}
                            </span>
                          </div>
                          <h3 className="text-base font-extrabold text-ink-900">{q.title}</h3>
                          <p className="text-xs text-ink-600 leading-relaxed">{q.desc}</p>
                          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                            <div className="h-full bg-[#146EBE] rounded-full transition-all" style={{ width: `${pct}%` }} />
                          </div>
                        </div>

                        {q.claimed ? (
                          <span className="w-full py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center text-xs font-bold text-emerald-700">
                            {tx({ vi: '✓ Đã nhận thưởng hôm nay', en: '✓ Claimed today', zh: '✓ 今日已领取' })}
                          </span>
                        ) : q.completed ? (
                          <button
                            type="button"
                            onClick={() => {
                              const res = claimDailyQuestReward(q.id);
                              setToastMsg(res.message);
                              setQuestVersion((v) => v + 1);
                            }}
                            className="w-full py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold"
                          >
                            {tx({
                              vi: `Nhận +${q.rewardVne} VNE Points`,
                              en: `Claim +${q.rewardVne} VNE Points`,
                              zh: `领取 +${q.rewardVne} VNE Points`,
                            })}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setActiveTab(q.id === 'arena_sprint' ? 'arena' : q.id === 'srs_review' ? 'flashcards' : 'mistakes')
                            }
                            className="w-full py-2.5 rounded-xl border border-slate-200 hover:border-[#146EBE] text-ink-800 hover:text-[#146EBE] text-xs font-bold transition-colors"
                          >
                            {tx({ vi: 'Thực hiện ngay →', en: 'Start Quest →', zh: '立即开始 →' })}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 5: ANALYTICS & HISTORY (upgraded from VNEconomics + VNE Wallet Ledger) */}
            {activeTab === 'analytics' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <section className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-soft">
                  <h2 className="text-base font-extrabold flex items-center gap-2 text-ink-900">
                    <BarChart3 className="w-5 h-5 text-[#146EBE]" />
                    <span>
                      {tx({
                        vi: 'Phân tích 4 Nhóm Lỗi sai (Diagnostic Tags)',
                        en: '4 Marketing Diagnostic Error Groups',
                        zh: '4 大营销错误类型诊断',
                      })}
                    </span>
                  </h2>
                  <div className="space-y-3 text-xs">
                    {(Object.keys(analyticsStats.tagCounts) as DiagnosticTag[]).map((tag) => {
                      const count = analyticsStats.tagCounts[tag];
                      const maxVal = Math.max(1, ...Object.values(analyticsStats.tagCounts));
                      const pct = Math.round((count / maxVal) * 100);
                      return (
                        <div key={tag} className="space-y-1">
                          <div className="flex justify-between font-semibold">
                            <span className="text-ink-800">{getDiagnosticTagLabel(tag)}</span>
                            <span className="tabular-nums text-rose-600">
                              {count} {tx({ vi: 'lỗi', en: 'misses', zh: '次错误' })}
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                            <div className="h-full bg-rose-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('mistakes')}
                    className="px-4 py-2 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold"
                  >
                    {tx({ vi: 'Ôn ngay trong Mistake Vault →', en: 'Drill Mistakes Now →', zh: '立即复习错题本 →' })}
                  </button>
                </section>

                <section className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-soft">
                  <h2 className="text-base font-extrabold text-ink-900">
                    {tx({
                      vi: 'Lịch sử Phiên Luyện tập Gần nhất',
                      en: 'Recent Practice Sessions',
                      zh: '近期练习记录',
                    })}
                  </h2>
                  {practiceHistory.length === 0 ? (
                    <div className="text-xs text-ink-500 py-6 text-center">
                      {tx({
                        vi: 'Hãy hoàn thành 1 lượt luyện tập ở tab Đấu trường Trắc nghiệm để xem thống kê chi tiết.',
                        en: 'Complete a quiz round in Quiz Arena to view your session history.',
                        zh: '请在测验竞技场完成一轮练习以查看详细记录。',
                      })}
                    </div>
                  ) : (
                    <div className="space-y-2 text-xs tabular-nums">
                      {practiceHistory.slice(0, 8).map((h) => (
                        <div
                          key={h.id}
                          className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between gap-2"
                        >
                          <div className="truncate">
                            <strong className="text-ink-900">{getPracticeDomainLabel(h.domain)}</strong> • {h.score}/{h.total}{' '}
                            {tx({ vi: 'đúng', en: 'correct', zh: '正确' })}
                          </div>
                          <span className="font-bold text-emerald-600 shrink-0">+{h.pointsEarned} VNE</span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* Recent VNE Points Ledger */}
                <section className="lg:col-span-12 rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-soft">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-base font-extrabold text-ink-900 inline-flex items-center gap-2">
                      <Coins className="w-5 h-5 text-amber-500" />
                      <span>
                        {tx({
                          vi: 'Biến động Ví VNE Points Gần nhất',
                          en: 'Recent VNE Points Wallet Activity',
                          zh: '近期 VNE Points 钱包流水',
                        })}
                      </span>
                    </h2>
                    <Link to="/web3" className="text-xs font-bold text-[#146EBE] hover:underline inline-flex items-center gap-1">
                      <span>{tx({ vi: 'Mở Ví VNE & Đổi thưởng', en: 'Open VNE Wallet & Rewards', zh: '打开 VNE 钱包与兑换' })}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  {pointEvents.length === 0 ? (
                    <p className="text-xs text-ink-500">
                      {tx({
                        vi: 'Chưa có giao dịch VNE Points nào được ghi nhận.',
                        en: 'No VNE Points activity recorded yet.',
                        zh: '暂无 VNE Points 流水记录。',
                      })}
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                      {pointEvents.slice(0, 8).map((ev) => (
                        <div
                          key={ev.id}
                          className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between gap-3"
                        >
                          <span className="text-ink-700 font-medium truncate">{ev.reason}</span>
                          <span
                            className={`font-extrabold tabular-nums shrink-0 ${
                              ev.delta >= 0 ? 'text-emerald-600' : 'text-rose-600'
                            }`}
                          >
                            {ev.delta >= 0 ? `+${ev.delta}` : ev.delta} VNE
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
