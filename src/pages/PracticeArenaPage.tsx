import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  BarChart3,
  CheckCircle2,
  Clock,
  Coins,
  Flame,
  Layers,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Swords,
  Target,
  XCircle,
} from 'lucide-react';
import { categories } from '../data/categories';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import { claimPracticePoints, getPointsState, POINTS_UPDATED_EVENT } from '../services/vnePointsService';
import {
  buildBalancedQuizSession,
  claimDailyQuestReward,
  CORE_FLASHCARDS,
  CORE_PRACTICE_QUESTIONS,
  getDiagnosticTagLabel,
  localizeFlashcard,
  localizePracticeQuestion,
  fetchArticlePracticeQuestions,
  getDailyQuests,
  getMistakeVault,
  getPracticeHistory,
  getSrsMap,
  isSrsDue,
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
  useSEO({
    title: tx({
      vi: 'Đấu trường Luyện tập Digital Marketing & AI | Marketing2Student',
      en: 'Digital Marketing & AI Practice Arena | Marketing2Student',
      zh: '数字营销与 AI 练习竞技场 | Marketing2Student',
    }),
    description: tx({
      vi: 'Luyện tập kiến thức Digital Marketing, GA4, SEO, Ads & AI Marketing bằng Trắc nghiệm Arena, Blitz 60s, Flashcard SM-2 và Kho Lỗi sai.',
      en: 'Practice Digital Marketing, GA4, SEO, Paid Ads & AI Marketing with Quiz Arena, 60s Blitz, SM-2 Flashcards, and Mistake Vault.',
      zh: '通过测验竞技场、60 秒闪电战、SM-2 抽认卡和错题库练习数字营销、GA4、SEO、付费广告与 AI 营销。',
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
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    const syncPts = () => setPointsState(getPointsState());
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
    () => [...CORE_PRACTICE_QUESTIONS, ...articleQuestions].map((q) => localizePracticeQuestion(q)),
    [articleQuestions, lang],
  );

  const questions = useMemo(
    () => buildBalancedQuizSession(allQuestions, domainFilter, sourceFilter, shuffleSeed, 10),
    [allQuestions, domainFilter, sourceFilter, shuffleSeed],
  );

  const currentQuestion: PracticeQuestion | undefined = questions[quizIndex];
  const questState = useMemo(() => getDailyQuests(), [questVersion]);
  const practiceHistory = useMemo(() => getPracticeHistory(), [questVersion, quizFinished]);

  const srsMap = useMemo(() => getSrsMap(), [srsVersion]);
  const flashcards = useMemo(() => {
    const localized = CORE_FLASHCARDS.map((c) => localizeFlashcard(c));
    const filtered =
      domainFilter === 'all'
        ? localized
        : localized.filter((c) => c.domain === domainFilter);
    const list = filtered.length > 0 ? filtered : localized;
    return [...list].sort(
      (a, b) => Number(isSrsDue(srsMap[b.slug])) - Number(isSrsDue(srsMap[a.slug])),
    );
  }, [domainFilter, srsMap, lang]);

  const currentCard = flashcards[cardIndex % Math.max(1, flashcards.length)];

  const mistakes = useMemo(() => {
    const map = new Map(allQuestions.map((q) => [q.id, q]));
    return getMistakeVault()
      .filter((m) => !m.resolved)
      .map((m) => ({ ...m, question: map.get(m.id) || m.question }));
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

  useEffect(() => {
    if (arenaMode !== 'blitz60' || !blitzActive || quizFinished) return;
    if (blitzSecondsLeft <= 0) {
      setBlitzActive(false);
      setQuizFinished(true);
      const earned = score * 6 + (score >= 5 ? 25 : 0);
      savePracticeSession(domainFilter, score, Math.max(1, quizIndex + 1), earned);
      if (earned > 0) {
        const res = claimPracticePoints(earned, `Blitz 60s (${score} câu đúng)`);
        setToastMsg(res.message);
      }
      setQuestVersion((v) => v + 1);
      return;
    }
    const id = setTimeout(() => setBlitzSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [arenaMode, blitzActive, blitzSecondsLeft, domainFilter, quizFinished, quizIndex, score]);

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
        const res = claimPracticePoints(earned, `Đấu trường Arena (${score}/${questions.length})`);
        setToastMsg(res.message);
      }
      setQuestVersion((v) => v + 1);
    }
  };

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
    const res = claimPracticePoints(grade >= 4 ? 5 : 2, `Ôn tập Flashcard: ${currentCard.term}`);
    setToastMsg(res.message);
    setSrsVersion((v) => v + 1);
    setQuestVersion((v) => v + 1);
    setCardFlipped(false);
    setCardIndex((i) => i + 1);
  };

  return (
    <div className="bg-surface-100 min-h-screen py-8 text-ink-900">
      <div className="w-full px-4 sm:px-6 lg:px-10 space-y-6">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold">
              <Swords className="w-3.5 h-3.5" />
              <span>
                {tx({
                  vi: `Đấu trường Luyện tập • ${allQuestions.length} câu hỏi`,
                  en: `Practice Arena • ${allQuestions.length} questions`,
                  zh: `练习竞技场 • ${allQuestions.length} 道题目`,
                })}
              </span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">
              {tx({
                vi: 'Luyện tập Digital Marketing, GA4 & AI',
                en: 'Digital Marketing, GA4 & AI Practice Arena',
                zh: '数字营销、GA4 与 AI 实战练习',
              })}
            </h1>
            <p className="text-xs sm:text-sm text-ink-600 max-w-2xl">
              {tx({
                vi: <>Rèn phản xạ qua Trắc nghiệm Arena, Blitz 60s, Flashcard SM-2 và Kho Lỗi sai để tích lũy <strong>VNE Points</strong> và mở khóa bộ Prompt / Template đồ án.</>,
                en: <>Sharpen retention via Quiz Arena, 60s Blitz, SM-2 Spaced Repetition Flashcards, and the Mistake Vault to earn <strong>VNE Points</strong> and unlock Prompt Packs.</>,
                zh: <>通过测验竞技场、60 秒闪电战、SM-2 间隔重复抽认卡与错题库强化记忆，赚取 <strong>VNE Points</strong> 并解锁提示词包与模板。</>,
              })}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/web3"
              className="px-4 py-2.5 rounded-xl bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold flex items-center gap-2 hover:bg-brand-100 transition-colors"
            >
              <Coins className="w-4 h-4 text-amber-500" />
              <span>{pointsState.totalPoints} VNE Points</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white border border-brand-200">
                Lv.{pointsState.tierLevel}
              </span>
            </Link>
            <div className="px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-500" />
              <span>Best Combo: {bestCombo}</span>
            </div>
          </div>
        </div>

        {toastMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              {toastMsg}
            </span>
            <button type="button" onClick={() => setToastMsg('')} className="text-emerald-700 underline">
              {tx({ vi: 'Đóng', en: 'Close', zh: '关闭' })}
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'arena', label: tx({ vi: 'Đấu trường Trắc nghiệm', en: 'Quiz Arena', zh: '测验竞技场' }), icon: Swords },
              { id: 'flashcards', label: tx({ vi: `SM-2 Flashcards (${flashcards.length})`, en: `SM-2 Flashcards (${flashcards.length})`, zh: `SM-2 抽认卡（${flashcards.length}）` }), icon: Layers },
              { id: 'mistakes', label: tx({ vi: `Kho Lỗi sai (${mistakes.length})`, en: `Mistake Vault (${mistakes.length})`, zh: `错题库（${mistakes.length}）` }), icon: AlertTriangle },
              { id: 'quests', label: tx({ vi: 'Nhiệm vụ Ngày', en: 'Daily Quests', zh: '每日任务' }), icon: Target },
              { id: 'analytics', label: tx({ vi: 'Phân tích Lỗ hổng', en: 'Skill Gap Diagnostics', zh: '薄弱点诊断' }), icon: BarChart3 },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 border transition-colors ${
                  active
                    ? 'bg-brand-600 text-white border-brand-600 shadow-xs'
                    : 'bg-white text-ink-700 border-slate-200 hover:border-brand-400'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: ARENA */}
        {activeTab === 'arena' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
                {tx({ vi: 'Cấu hình Đề thi', en: 'Quiz Settings', zh: '测验配置' })}
              </h2>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-ink-600">
                  {tx({ vi: 'Chế độ chơi', en: 'Game Mode', zh: '模式' })}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => resetQuiz(undefined, 'classic')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border ${
                      arenaMode === 'classic'
                        ? 'bg-brand-50 border-brand-600 text-brand-700'
                        : 'border-slate-200 text-ink-700'
                    }`}
                  >
                    {tx({ vi: 'Chuẩn (10 câu)', en: 'Classic (10 Qs)', zh: '经典（10 题）' })}
                  </button>
                  <button
                    type="button"
                    onClick={() => resetQuiz(undefined, 'blitz60')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border ${
                      arenaMode === 'blitz60'
                        ? 'bg-amber-50 border-amber-500 text-amber-800'
                        : 'border-slate-200 text-ink-700'
                    }`}
                  >
                    {tx({ vi: '⚡ Blitz 60 giây', en: '⚡ 60s Blitz', zh: '⚡ 60 秒闪电战' })}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-ink-600">
                  {tx({ vi: 'Nguồn câu hỏi', en: 'Question Source', zh: '题目来源' })}
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'all', label: tx({ vi: 'Tất cả', en: 'All', zh: '全部' }) },
                      { id: 'core', label: tx({ vi: 'Nền tảng', en: 'Core', zh: '核心基础' }) },
                      { id: 'article', label: tx({ vi: 'Từ Bài viết', en: 'Articles', zh: '来自文章' }) },
                    ] as const
                  ).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => resetQuiz(undefined, undefined, s.id)}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border ${
                        sourceFilter === s.id
                          ? 'bg-ink-900 text-white border-ink-900'
                          : 'border-slate-200 text-ink-700'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-ink-600">
                  {tx({ vi: 'Chuyên mục', en: 'Category', zh: '专题分类' })}
                </label>
                <select
                  value={domainFilter}
                  onChange={(e) => resetQuiz(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50"
                >
                  <option value="all">{tx({ vi: 'Tất cả chuyên mục (Trộn cân bằng)', en: 'All Categories (Balanced Mix)', zh: '全部专题（均衡随机）' })}</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.shortName}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShuffleSeed((s) => s + 1);
                  resetQuiz();
                }}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-300 hover:border-brand-600 text-xs font-bold inline-flex items-center justify-center gap-2"
              >
                <Shuffle className="w-3.5 h-3.5 text-brand-600" />
                <span>{tx({ vi: 'Xáo trộn bộ đề mới', en: 'Shuffle New Quiz Set', zh: '随机生成新题组' })}</span>
              </button>
            </div>

            <div className="lg:col-span-8 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 sm:p-8">
              {quizFinished ? (
                <div className="text-center space-y-4 py-6">
                  <Award className="w-12 h-12 text-amber-500 mx-auto" />
                  <h2 className="text-2xl font-extrabold text-ink-900">
                    {tx({ vi: 'Hoàn thành lượt luyện tập!', en: 'Practice Session Complete!', zh: '本轮练习已完成！' })}
                  </h2>
                  <p className="text-sm text-ink-600">
                    {tx({
                      vi: <>Kết quả: <strong className="text-brand-600">{score}/{questions.length}</strong> câu đúng • Combo hiện tại: {combo}</>,
                      en: <>Result: <strong className="text-brand-600">{score}/{questions.length}</strong> correct • Current combo: {combo}</>,
                      zh: <>得分：<strong className="text-brand-600">{score}/{questions.length}</strong> 题正确 • 当前连击：{combo}</>,
                    })}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShuffleSeed((s) => s + 1);
                        resetQuiz();
                      }}
                      className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{tx({ vi: 'Chơi lượt mới', en: 'Play Again', zh: '再来一局' })}</span>
                    </button>
                    {mistakes.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setActiveTab('mistakes')}
                        className="px-5 py-2.5 rounded-xl border border-rose-300 bg-rose-50 text-rose-700 text-xs font-bold"
                      >
                        {tx({
                          vi: `Xem ${mistakes.length} câu lỗi sai`,
                          en: `Review ${mistakes.length} Mistakes`,
                          zh: `查看 ${mistakes.length} 道错题`,
                        })}
                      </button>
                    )}
                  </div>
                </div>
              ) : currentQuestion ? (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 font-bold border border-brand-200">
                        {tx({
                          vi: `Câu ${quizIndex + 1}/${questions.length}`,
                          en: `Q${quizIndex + 1}/${questions.length}`,
                          zh: `第 ${quizIndex + 1}/${questions.length} 题`,
                        })}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 text-ink-700 font-semibold">
                        {currentQuestion.domainLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 font-bold">
                      {arenaMode === 'blitz60' && (
                        <span className="inline-flex items-center gap-1 text-rose-600">
                          <Clock className="w-4 h-4" />
                          {blitzSecondsLeft}s
                        </span>
                      )}
                      <span className="text-amber-600">Combo: {combo}x</span>
                      <span className="text-emerald-600">
                        {tx({ vi: `Điểm: ${score}`, en: `Score: ${score}`, zh: `得分：${score}` })}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-ink-900 leading-snug">
                    {currentQuestion.prompt}
                  </h3>

                  {currentQuestion.articleSlug && (
                    <Link
                      to={`/${currentQuestion.articleSlug}`}
                      className="inline-block text-[11px] font-semibold text-brand-600 hover:underline"
                    >
                      {tx({ vi: 'Nguồn bài viết:', en: 'Source article:', zh: '来源文章：' })} {currentQuestion.articleTitle} →
                    </Link>
                  )}

                  <div className="space-y-2.5">
                    {currentQuestion.options.map((opt, idx) => {
                      const isAnswered = selectedOption !== null;
                      const isCorrect = idx === currentQuestion.correctIndex;
                      const isChosen = idx === selectedOption;
                      let cls = 'border-slate-200 bg-slate-50/60 hover:border-brand-500';
                      if (isAnswered) {
                        if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                        else if (isChosen) cls = 'border-rose-500 bg-rose-50 text-rose-900';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(idx)}
                          className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors flex items-start gap-3 ${cls}`}
                        >
                          <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold shrink-0">
                            {idx + 1}
                          </span>
                          <span className="flex-1 pt-0.5">{opt}</span>
                          {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                          {isAnswered && isChosen && !isCorrect && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {selectedOption !== null && (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                      <p className="text-xs text-ink-700 leading-relaxed">
                        <strong>{tx({ vi: 'Giải thích:', en: 'Explanation:', zh: '解析：' })}</strong> {currentQuestion.explanation}
                      </p>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={handleNextQuestion}
                          className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold"
                        >
                          {quizIndex + 1 < questions.length
                            ? tx({ vi: 'Câu tiếp theo (Enter) →', en: 'Next Question (Enter) →', zh: '下一题（Enter）→' })
                            : tx({ vi: 'Hoàn thành & Nhận VNE Points', en: 'Finish & Claim VNE Points', zh: '完成并领取 VNE Points' })}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-ink-500 text-center py-8">
                  {tx({
                    vi: 'Chưa có câu hỏi nào cho bộ lọc này. Hãy chọn "Tất cả chuyên mục".',
                    en: 'No questions match this filter. Try selecting "All Categories".',
                    zh: '当前筛选条件下暂无题目，请选择“全部专题”。',
                  })}
                </p>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: SM-2 FLASHCARDS */}
        {activeTab === 'flashcards' && currentCard && (
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-soft border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between text-xs">
              <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-700 font-bold border border-brand-200">
                {currentCard.domainLabel}
              </span>
              <span className="font-semibold text-ink-500">
                {tx({ vi: 'Thẻ', en: 'Card', zh: '卡片' })} {(cardIndex % flashcards.length) + 1} / {flashcards.length}
              </span>
            </div>

            <div
              onClick={() => setCardFlipped((f) => !f)}
              className="min-h-[220px] rounded-2xl border-2 border-dashed border-brand-300 bg-slate-50/70 p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-brand-50/30 transition-colors space-y-3"
            >
              {!cardFlipped ? (
                <>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
                    {tx({
                      vi: 'Bấm vào thẻ để lật xem định nghĩa & công thức',
                      en: 'Tap card to flip for definition & formula',
                      zh: '点击卡片翻面查看定义与公式',
                    })}
                  </span>
                  <h2 className="text-2xl font-extrabold text-ink-900">{currentCard.term}</h2>
                  <p className="text-xs text-ink-500">{currentCard.englishName}</p>
                </>
              ) : (
                <>
                  <h3 className="text-base font-extrabold text-brand-700">{currentCard.term}</h3>
                  <p className="text-sm text-ink-800 leading-relaxed max-w-xl">{currentCard.definition}</p>
                  <div className="p-3 rounded-xl bg-white border border-slate-200 text-xs font-mono text-ink-700 max-w-xl">
                    {currentCard.formulaOrExample}
                  </div>
                </>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(
                [
                  { grade: 1, label: tx({ vi: 'Quên (Lặp lại)', en: 'Again', zh: '忘记（重学）' }), cls: 'border-rose-300 bg-rose-50 text-rose-800' },
                  { grade: 3, label: tx({ vi: 'Khó', en: 'Hard', zh: '较难' }), cls: 'border-amber-300 bg-amber-50 text-amber-800' },
                  { grade: 4, label: tx({ vi: 'Nhớ tốt', en: 'Good', zh: '记得' }), cls: 'border-brand-300 bg-brand-50 text-brand-800' },
                  { grade: 5, label: tx({ vi: 'Rất dễ', en: 'Easy', zh: '很简单' }), cls: 'border-emerald-300 bg-emerald-50 text-emerald-800' },
                ] as const
              ).map((g) => (
                <button
                  key={g.grade}
                  type="button"
                  onClick={() => handleSrsGrade(g.grade)}
                  className={`p-3 rounded-xl border text-xs font-bold text-center transition-transform active:scale-95 ${g.cls}`}
                >
                  <div>{g.label}</div>
                  <div className="text-[10px] font-normal opacity-80 mt-0.5">
                    {tx({
                      vi: `Ôn lại sau ${previewSrsInterval(srsMap[currentCard.slug], g.grade)}`,
                      en: `Review in ${previewSrsInterval(srsMap[currentCard.slug], g.grade)}`,
                      zh: `${previewSrsInterval(srsMap[currentCard.slug], g.grade)} 后复习`,
                    })}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: MISTAKE VAULT */}
        {activeTab === 'mistakes' && (
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-soft border border-slate-200 p-6 sm:p-8 space-y-5">
            {mistakes.length === 0 ? (
              <div className="text-center py-8 space-y-2">
                <ShieldCheck className="w-12 h-12 text-emerald-500 mx-auto" />
                <h3 className="text-lg font-extrabold text-ink-900">
                  {tx({ vi: 'Kho Lỗi sai đang trống!', en: 'Mistake Vault is empty!', zh: '错题库为空！' })}
                </h3>
                <p className="text-xs text-ink-500">
                  {tx({
                    vi: 'Mọi câu trả lời sai trong Đấu trường Arena sẽ được lưu tại đây để bạn ôn lại.',
                    en: 'Any missed question from Quiz Arena is saved here for targeted review.',
                    zh: '测验竞技场中的每道错题都会自动保存于此供您复习。',
                  })}
                </p>
              </div>
            ) : currentMistake ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 font-bold border border-rose-200">
                    {tx({
                      vi: `Sai ${currentMistake.mistakeCount} lần`,
                      en: `Missed ${currentMistake.mistakeCount}x`,
                      zh: `错 ${currentMistake.mistakeCount} 次`,
                    })} • {getDiagnosticTagLabel(currentMistake.question.diagnosticTag)}
                  </span>
                  <span className="text-ink-500 font-semibold">
                    {(revengeIndex % mistakes.length) + 1} / {mistakes.length}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-ink-900">{currentMistake.question.prompt}</h3>
                <div className="space-y-2">
                  {currentMistake.question.options.map((opt, idx) => {
                    const isCorrect = idx === currentMistake.question.correctIndex;
                    const isChosen = idx === revengeSelected;
                    let cls = 'border-slate-200 bg-slate-50 hover:border-brand-500';
                    if (revengeSelected !== null) {
                      if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                      else if (isChosen) cls = 'border-rose-500 bg-rose-50 text-rose-900';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={revengeSelected !== null}
                        onClick={() => {
                          setRevengeSelected(idx);
                          if (idx === currentMistake.question.correctIndex) {
                            resolvePracticeMistake(currentMistake.id);
                            const res = claimPracticePoints(8, 'Phục thù câu hỏi trong Kho Lỗi sai');
                            setToastMsg(res.message);
                            setQuestVersion((v) => v + 1);
                          }
                        }}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-medium ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {revengeSelected !== null && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setRevengeSelected(null);
                        setMistakeVersion((v) => v + 1);
                        setRevengeIndex((i) => i + 1);
                      }}
                      className="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold"
                    >
                      {tx({ vi: 'Câu tiếp theo →', en: 'Next Question →', zh: '下一题 →' })}
                    </button>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        )}

        {/* TAB 4: DAILY QUESTS */}
        {activeTab === 'quests' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {questState.quests.map((q) => (
              <div key={q.id} className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full border border-brand-200">
                      +{q.rewardVne} VNE
                    </span>
                    <span className="text-xs font-bold text-ink-500">
                      {q.current}/{q.target}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-ink-900">{q.title}</h3>
                  <p className="text-xs text-ink-600">{q.desc}</p>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-brand-600 transition-all"
                      style={{ width: `${Math.min(100, (q.current / q.target) * 100)}%` }}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!q.completed || q.claimed}
                  onClick={() => {
                    const res = claimDailyQuestReward(q.id);
                    setToastMsg(res.message);
                    setQuestVersion((v) => v + 1);
                  }}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold ${
                    q.claimed
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : q.completed
                        ? 'bg-brand-600 hover:bg-brand-700 text-white'
                        : 'bg-slate-100 text-ink-400 cursor-not-allowed'
                  }`}
                >
                  {q.claimed
                    ? tx({ vi: 'Đã nhận thưởng', en: 'Claimed', zh: '已领取' })
                    : q.completed
                      ? tx({ vi: `Nhận +${q.rewardVne} VNE`, en: `Claim +${q.rewardVne} VNE`, zh: `领取 +${q.rewardVne} VNE` })
                      : tx({ vi: 'Chưa hoàn thành', en: 'In Progress', zh: '未完成' })}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-ink-900">
                {tx({ vi: 'Thống kê Luyện tập', en: 'Practice Stats', zh: '练习统计' })}
              </h3>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xl font-black text-brand-600">{analyticsStats.totalAnswered}</div>
                  <div className="text-[11px] text-ink-500">{tx({ vi: 'Tổng câu đã làm', en: 'Total Answered', zh: '累计答题' })}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xl font-black text-emerald-600">{analyticsStats.accuracyPct}%</div>
                  <div className="text-[11px] text-ink-500">{tx({ vi: 'Độ chính xác', en: 'Accuracy', zh: '正确率' })}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xl font-black text-amber-600">{bestCombo}x</div>
                  <div className="text-[11px] text-ink-500">Best Combo</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-ink-900">
                {tx({ vi: 'Chẩn đoán 4 Nhóm Lỗ hổng Marketing', en: '4 Marketing Skill Gap Groups', zh: '4 大营销能力薄弱点诊断' })}
              </h3>
              {(Object.keys(analyticsStats.tagCounts) as DiagnosticTag[]).map((tag) => (
                <div key={tag} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <span className="font-semibold text-ink-800">{getDiagnosticTagLabel(tag)}</span>
                  <span className="font-black text-rose-600">
                    {analyticsStats.tagCounts[tag]} {tx({ vi: 'lỗi', en: 'misses', zh: '次错误' })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
