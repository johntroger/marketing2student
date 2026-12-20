import './MarketingNewsDetailPage.css';
import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  HelpCircle,
  Newspaper,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { useTranslation } from '../i18n';
import { useSEO } from '../utils/useSEO';
import { sanitizeHtml } from '../utils/sanitizeHtml';
import { claimArticleReadReward } from '../services/vnePointsService';
import type { LocalizedArticleChartSpec, MarketingNewsBodyLocale, NewsCadence } from '../types/news';
import {
  CADENCE_META,
  MARKETING_FOCUS_TAGS,
  fetchMarketingNewsBody,
  getCadenceLabel,
  getMarketingNewsBySlug,
  getMarketingNewsList,
} from '../services/marketingNewsService';
import { NewsArticleChart } from '../components/news/NewsArticleChart';

function renderHtmlWithCharts(html: string, charts: LocalizedArticleChartSpec[]): React.ReactNode {
  if (!html) return null;
  const chartMap = new Map(charts.map((c) => [c.id, c]));
  const anchorRe = /<figure[^>]*data-(?:m2s|vne)-chart="([^"]+)"[^>]*>[\s\S]*?<\/figure>/gi;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  while ((match = anchorRe.exec(html)) !== null) {
    const before = html.slice(lastIndex, match.index).trim();
    if (before) {
      nodes.push(
        <div
          key={`html-${partIdx++}`}
          className="article-prose news-copy"
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(before) }}
        />,
      );
    }
    const chartId = match[1];
    const spec = chartMap.get(chartId);
    if (spec) {
      nodes.push(<NewsArticleChart key={`chart-${chartId}-${partIdx++}`} chart={spec} />);
    }
    lastIndex = match.index + match[0].length;
  }

  const tail = html.slice(lastIndex).trim();
  if (tail) {
    nodes.push(
      <div
        key={`html-${partIdx++}`}
        className="article-prose news-copy"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(tail) }}
      />,
    );
  }

  return nodes;
}

export const MarketingNewsDetailPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const { lang, isEn, tx } = useTranslation();
  const dateLocale = lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-GB' : 'vi-VN';

  const post = useMemo(() => getMarketingNewsBySlug(slug, lang), [slug, lang]);
  const allPosts = useMemo(() => getMarketingNewsList(lang), [lang]);

  const [bodyData, setBodyData] = useState<MarketingNewsBodyLocale | null>(null);
  const [loadingBody, setLoadingBody] = useState(true);
  const [progress, setProgress] = useState(0);
  const [copiedApa, setCopiedApa] = useState(false);

  // Quiz state
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizClaimed, setQuizClaimed] = useState(false);
  const [rewardMsg, setRewardMsg] = useState('');
  const [quizCooldownSec, setQuizCooldownSec] = useState(0);

  useEffect(() => {
    let active = true;
    setLoadingBody(true);
    setQuizSelected(null);
    setQuizClaimed(false);
    setRewardMsg('');
    setQuizCooldownSec(0);

    if (!slug) {
      setBodyData(null);
      setLoadingBody(false);
      return;
    }

    fetchMarketingNewsBody(slug, lang).then((data) => {
      if (!active) return;
      setBodyData(data);
      setLoadingBody(false);
    });

    return () => {
      active = false;
    };
  }, [slug, lang]);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      if (total <= 0) return setProgress(0);
      setProgress(Math.min(100, Math.max(0, (el.scrollTop / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (quizCooldownSec <= 0) return;
    const timer = window.setTimeout(() => {
      setQuizCooldownSec((s) => {
        if (s <= 1) setQuizSelected(null);
        return Math.max(0, s - 1);
      });
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [quizCooldownSec]);

  const periodSiblings = useMemo(() => {
    if (!post) return { prev: undefined, next: undefined };
    const sameCadence = allPosts
      .filter((p) => p.cadence === post.cadence)
      .sort((a, b) => (a.period_key || a.published_at).localeCompare(b.period_key || b.published_at));
    const idx = sameCadence.findIndex((p) => p.slug === post.slug);
    if (idx < 0) return { prev: undefined, next: undefined };
    return { prev: sameCadence[idx - 1], next: sameCadence[idx + 1] };
  }, [allPosts, post]);

  const related = useMemo(
    () => allPosts.filter((p) => p.slug !== slug).slice(0, 4),
    [allPosts, slug],
  );

  const canonicalUrl = post
    ? `https://marketing2student.com/tin-tuc-marketing/${post.slug}`
    : 'https://marketing2student.com/tin-tuc-marketing';

  const jsonLdSchemas = useMemo(() => {
    if (!post) return [];
    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: post.seo_title || post.title,
        description: post.seo_description || post.excerpt,
        datePublished: post.published_at,
        dateModified: post.published_at,
        author: { '@type': 'Organization', name: post.author_name },
        publisher: {
          '@type': 'Organization',
          name: 'Marketing2Student',
          url: 'https://marketing2student.com',
        },
        mainEntityOfPage: canonicalUrl,
      },
    ];
    if (bodyData?.faq && bodyData.faq.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: bodyData.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    }
    return schemas;
  }, [post, bodyData, canonicalUrl]);

  useSEO({
    title: post
      ? `${post.seo_title || post.title} | Marketing2Student`
      : tx({ vi: 'Tin tức Marketing | Marketing2Student', en: 'Marketing News | Marketing2Student', zh: '营销资讯 | Marketing2Student' }),
    description:
      post?.seo_description ||
      post?.excerpt ||
      tx({
        vi: 'Bản tin tổng hợp Tin tức Marketing tại Marketing2Student.',
        en: 'Curated Marketing News briefings at Marketing2Student.',
        zh: 'Marketing2Student 精选营销资讯简报。',
      }),
    canonicalUrl,
    ogType: 'article',
    publishedTime: post?.published_at,
    ogImage: post?.featured_image
      ? `https://marketing2student.com${post.featured_image}`
      : 'https://marketing2student.com/og-cover.png',
    jsonLdSchemas,
  });

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <Newspaper className="w-10 h-10 text-[#146EBE] mx-auto" />
        <h1 className="text-2xl font-black text-ink-900">
          {tx({ vi: 'Không tìm thấy bản tin', en: 'Briefing Not Found', zh: '未找到该简报' })}
        </h1>
        <p className="text-sm text-ink-600">
          {tx({
            vi: 'Bản tin bạn tìm kiếm có thể chưa được xuất bản hoặc đã thay đổi đường dẫn.',
            en: 'The marketing briefing you requested may have been moved or is not published yet.',
            zh: '您访问的营销简报可能尚未发布或链接已变更。',
          })}
        </p>
        <Link
          to="/tin-tuc-marketing"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#146EBE] text-white text-xs font-bold hover:bg-[#0f5ba0] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {tx({ vi: 'Quay lại Tin tức Marketing', en: 'Back to Marketing News', zh: '返回营销资讯' })}
        </Link>
      </div>
    );
  }

  const cadMeta = CADENCE_META[post.cadence];
  const apaCitation = `${post.author_name} (${post.published_at.slice(0, 4)}). ${post.title}. Marketing2Student. ${canonicalUrl}`;

  const handleSelectQuizOption = (idx: number) => {
    const q = bodyData?.quiz;
    if (!q || quizSelected !== null || quizCooldownSec > 0) return;
    setQuizSelected(idx);
    if (idx === q.correctIndex) {
      if (!quizClaimed) {
        const res = claimArticleReadReward(`news:${post.slug}`, post.title);
        setQuizClaimed(true);
        setRewardMsg(
          res.ok
            ? tx({
                vi: res.message,
                en: '+10 VNE Points credited to your learning wallet!',
                zh: '+10 VNE Points 已发放至您的学习钱包！',
              })
            : tx({
                vi: res.message,
                en: 'You have already claimed points for this briefing.',
                zh: '您已领取过本篇简报的积分。',
              }),
        );
      }
    } else {
      setQuizCooldownSec(10);
    }
  };

  const handleCopyApa = () => {
    navigator.clipboard?.writeText(apaCitation).catch(() => {});
    setCopiedApa(true);
    window.setTimeout(() => setCopiedApa(false), 2000);
  };

  return (
    <>
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-200/70 z-50 pointer-events-none">
        <div className="h-full bg-[#146EBE] transition-all duration-150" style={{ width: `${progress}%` }} />
      </div>

      <div className="mx-auto w-full max-w-[1240px] sm:px-6 py-3 sm:py-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_350px] gap-6 items-start">
        <article className="min-w-0 space-y-5 sm:space-y-6 sm:rounded-2xl sm:border border-slate-200 bg-white px-5 py-6 sm:p-8 lg:px-9">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-ink-500">
            <Link to="/" className="hover:text-[#146EBE]">
              {tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/tin-tuc-marketing" className="hover:text-[#146EBE]">
              {tx({ vi: 'Tin tức Marketing', en: 'Marketing News', zh: '营销资讯' })}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to={cadMeta.path} className="text-[#146EBE] font-semibold hover:underline">
              {getCadenceLabel(post.cadence, lang)}
            </Link>
          </nav>

          {/* Header */}
          <header className="space-y-4">
            <h1 className="text-[1.7rem] sm:text-[2.15rem] xl:text-[2.4rem] font-extrabold text-ink-900 leading-[1.2] tracking-[-0.025em] text-balance">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 pb-4 text-[13px] text-slate-600">
              <strong className="text-ink-800">{post.author_name}</strong>
              <time dateTime={post.published_at}>
                {new Date(post.published_at).toLocaleDateString(dateLocale, {
                  day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh',
                })}
              </time>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.reading_minutes} {tx({ vi: 'phút đọc', en: 'min read', zh: '分钟阅读' })}
              </span>
            </div>
          </header>

          {post.featured_image && (
            <figure className="space-y-1.5">
              <img
                src={post.featured_image}
                alt={post.featured_image_alt || post.title}
                className="w-full rounded-xl border border-slate-200"
              />
              {post.featured_image_caption && (
                <figcaption className="text-[11px] text-ink-500 italic">{post.featured_image_caption}</figcaption>
              )}
            </figure>
          )}

          {/* Body Content + Inline Interactive Charts */}
          {loadingBody ? (
            <div className="space-y-3 animate-pulse py-4">
              <div className="h-4 bg-slate-200 rounded w-full" />
              <div className="h-4 bg-slate-200 rounded w-5/6" />
              <div className="h-4 bg-slate-200 rounded w-4/6" />
            </div>
          ) : bodyData ? (
            <div className="news-story">{renderHtmlWithCharts(bodyData.body_html, bodyData.charts || [])}</div>
          ) : (
            <p className="text-sm text-ink-500">
              {tx({
                vi: 'Không thể tải nội dung chi tiết bản tin.',
                en: 'Unable to load briefing content.',
                zh: '无法加载简报详细内容。',
              })}
            </p>
          )}

          <div className="flex flex-wrap gap-2">
              {post.focus_tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full bg-slate-100 text-ink-700 text-[11px] font-semibold"
                >
                  {MARKETING_FOCUS_TAGS[tag] ? tx(MARKETING_FOCUS_TAGS[tag]) : tag}
                </span>
              ))}
          </div>

          {/* Previous / Next Period Navigation */}
          {(periodSiblings.prev || periodSiblings.next) && (
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-slate-100">
              {periodSiblings.prev ? (
                <Link
                  to={`/tin-tuc-marketing/${periodSiblings.prev.slug}`}
                  className="p-3.5 rounded-xl border border-slate-200 hover:border-[#146EBE] transition-colors flex items-center gap-2.5 text-xs"
                >
                  <ArrowLeft className="w-4 h-4 text-[#146EBE] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase text-ink-500">
                      {tx({ vi: 'Kỳ trước', en: 'Previous Period', zh: '上一期' })}
                    </div>
                    <div className="font-bold text-ink-900 truncate">{periodSiblings.prev.title}</div>
                  </div>
                </Link>
              ) : (
                <div />
              )}
              {periodSiblings.next && (
                <Link
                  to={`/tin-tuc-marketing/${periodSiblings.next.slug}`}
                  className="p-3.5 rounded-xl border border-slate-200 hover:border-[#146EBE] transition-colors flex items-center justify-end gap-2.5 text-xs text-right"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase text-ink-500">
                      {tx({ vi: 'Kỳ tiếp theo', en: 'Next Period', zh: '下一期' })}
                    </div>
                    <div className="font-bold text-ink-900 truncate">{periodSiblings.next.title}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#146EBE] shrink-0" />
                </Link>
              )}
            </nav>
          )}

          {/* Reading Check Quiz (+10 VNE Points) */}
          {bodyData?.quiz && (
            <section className="rounded-2xl border border-brand-200 bg-brand-50/50 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-700">
                  <Award className="w-4 h-4 text-amber-500" />
                  {tx({
                    vi: 'Câu hỏi kiểm tra nhanh (+10 VNE Points)',
                    en: 'Briefing Quick Quiz (+10 VNE Points)',
                    zh: '简报速测（+10 VNE Points）',
                  })}
                </div>
                {quizCooldownSec > 0 && (
                  <span className="text-xs font-semibold text-rose-600 tabular-nums">
                    {tx({
                      vi: `Thử lại sau ${quizCooldownSec}s`,
                      en: `Retry in ${quizCooldownSec}s`,
                      zh: `${quizCooldownSec} 秒后重试`,
                    })}
                  </span>
                )}
              </div>

              <p className="text-sm font-bold text-ink-900">{bodyData.quiz.prompt}</p>

              <div className="space-y-2">
                {bodyData.quiz.options.map((opt, idx) => {
                  const isPicked = quizSelected === idx;
                  const isCorrect = idx === bodyData.quiz!.correctIndex;
                  let cls = 'border-slate-200 bg-white hover:border-[#146EBE] text-ink-800';
                  if (quizSelected !== null) {
                    if (isPicked && isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                    else if (isPicked && !isCorrect) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                    else if (isCorrect && quizClaimed) cls = 'border-emerald-300 bg-emerald-50/50 text-emerald-900';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={quizSelected !== null || quizCooldownSec > 0}
                      onClick={() => handleSelectQuizOption(idx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                    >
                      <span className="font-mono font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {quizSelected !== null && (
                <div
                  className={`p-3 rounded-xl text-xs space-y-1 ${
                    quizSelected === bodyData.quiz.correctIndex
                      ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                      : 'bg-rose-50 border border-rose-200 text-rose-900'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1.5">
                    {quizSelected === bodyData.quiz.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>{rewardMsg || tx({ vi: 'Chính xác!', en: 'Correct!', zh: '回答正确！' })}</span>
                      </>
                    ) : (
                      <span>
                        {tx({
                          vi: 'Chưa chính xác. Bạn hãy xem lại số liệu và thử lại sau 10 giây.',
                          en: 'Not quite right. Review the briefing and try again in 10 seconds.',
                          zh: '回答不正确，请查阅简报数据并在 10 秒后重试。',
                        })}
                      </span>
                    )}
                  </div>
                  {quizSelected === bodyData.quiz.correctIndex && <p>{bodyData.quiz.explanation}</p>}
                </div>
              )}
            </section>
          )}

          {/* FAQ Section */}
          {bodyData?.faq && bodyData.faq.length > 0 && (
            <section className="space-y-3 pt-4 border-t border-slate-100">
              <h2 className="text-base font-extrabold text-ink-900 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#146EBE]" />
                {tx({ vi: 'Câu hỏi thường gặp (FAQ)', en: 'Frequently Asked Questions', zh: '常见问题（FAQ）' })}
              </h2>
              <div className="space-y-2.5">
                {bodyData.faq.map((item) => (
                  <div key={item.q} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1">
                    <h3 className="text-xs sm:text-sm font-bold text-ink-900">{item.q}</h3>
                    <p className="text-xs text-ink-600 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Citations / Sources */}
          {bodyData?.citations && bodyData.citations.length > 0 && (
            <section className="space-y-2.5 pt-4 border-t border-slate-100">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-700">
                {tx({ vi: 'Nguồn dữ liệu & Tham chiếu', en: 'Sources & References', zh: '数据来源与参考文献' })}
              </h2>
              <ol className="space-y-1.5 text-xs text-ink-600 list-decimal pl-5">
                {bodyData.citations.map((cit) => (
                  <li key={`${cit.url}-${cit.title}`}>
                    <a
                      href={cit.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#146EBE] hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      <span>{cit.title}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>{' '}
                    — <span>{cit.publisher}</span>
                    {cit.published_at && <span className="text-ink-400"> ({cit.published_at})</span>}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* APA Citation Box */}
          <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-ink-600">
                {tx({ vi: 'Trích dẫn bản tin (APA 7)', en: 'Cite this briefing (APA 7th)', zh: '引用本简报（APA 7）' })}
              </span>
              <button
                type="button"
                onClick={handleCopyApa}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#146EBE] hover:underline cursor-pointer"
              >
                <Copy className="w-3 h-3" />
                {copiedApa
                  ? tx({ vi: 'Đã sao chép!', en: 'Copied!', zh: '已复制！' })
                  : tx({ vi: 'Sao chép', en: 'Copy', zh: '复制' })}
              </button>
            </div>
            <p className="text-xs font-mono text-ink-700 break-words">{apaCitation}</p>
          </section>
        </article>

        {/* Right Sidebar */}
        <aside className="min-w-0 space-y-5 px-4 sm:px-0">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-ink-900">
              <BarChart3 className="w-5 h-5 text-[#146EBE]" />
              {tx({ vi: 'Điểm tin nhanh', en: 'At a glance', zh: '核心速览' })}
            </h2>
            <p className="mt-3 text-[15px] text-slate-700 leading-[1.7]">{post.tldr || post.excerpt}</p>
            {post.kpi_strip.map((kpi) => (
              <div key={kpi.label} className="mt-4 border-t border-slate-200 pt-4">
                <div className="text-sm font-semibold text-slate-700">{kpi.label}</div>
                <div className="flex items-center gap-2 my-1 text-2xl font-extrabold tabular-nums text-ink-900">
                  {isEn ? kpi.value : kpi.value.replace(/^(.*\d)\.(\d+%)$/, '$1,$2')}
                  {kpi.trend === 'up' && <TrendingUp className="w-5 h-5 text-emerald-700" />}
                  {kpi.trend === 'down' && <TrendingDown className="w-5 h-5 text-rose-700" />}
                </div>
                {kpi.change && <div className="text-xs text-slate-600">{kpi.change}</div>}
              </div>
            ))}
          </section>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-ink-500">
              {tx({ vi: 'Xem bản tin theo kỳ', en: 'Browse editions', zh: '按周期浏览' })}
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {(['daily', 'weekly', 'monthly', 'yearly'] as NewsCadence[]).map((cad) => (
                <Link
                  key={cad}
                  to={CADENCE_META[cad].path}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold text-center transition-colors ${
                    post.cadence === cad
                      ? 'border-[#146EBE] bg-[#146EBE]/10 text-[#146EBE]'
                      : 'border-slate-200 bg-slate-50 text-ink-700 hover:border-[#146EBE]'
                  }`}
                >
                  {getCadenceLabel(cad, lang)}
                </Link>
              ))}
            </div>
          </div>

          {related.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-ink-500">
                {tx({ vi: 'Bản tin Marketing khác', en: 'Other Briefings', zh: '其他营销简报' })}
              </h2>
              <div className="space-y-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/tin-tuc-marketing/${item.slug}`}
                    className="block p-3 rounded-xl border border-slate-100 hover:border-[#146EBE] transition-colors space-y-1"
                  >
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-bold ${CADENCE_META[item.cadence].badgeClass}`}
                    >
                      {getCadenceLabel(item.cadence, lang, true)} • {item.period_key}
                    </span>
                    <div className="text-xs font-bold text-ink-900 line-clamp-2 leading-snug">{item.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl bg-gradient-to-br from-[#1c244b] to-[#146EBE] text-white p-5 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              {tx({ vi: 'Thực chiến ngay', en: 'Applied Practice', zh: '立即实战' })}
            </div>
            <h3 className="text-base font-extrabold leading-snug">
              {tx({
                vi: 'Biến số liệu bản tin thành kế hoạch chiến dịch trong AI Lab & Mô phỏng',
                en: 'Turn market news into campaign plans with AI Lab & Sim Labs',
                zh: '在 AI 实验室与模拟沙盘中将资讯数据转化为营销方案',
              })}
            </h3>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                to="/mo-phong-marketing"
                className="px-3 py-2 rounded-xl bg-white text-[#1c244b] text-xs font-bold hover:bg-sky-50 transition-colors"
              >
                {tx({ vi: 'Mô phỏng Marketing', en: 'Marketing Sim', zh: '营销模拟' })}
              </Link>
              <Link
                to="/ai-lab"
                className="px-3 py-2 rounded-xl bg-white/15 border border-white/25 text-white text-xs font-bold hover:bg-white/25 transition-colors"
              >
                AI Lab
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};
