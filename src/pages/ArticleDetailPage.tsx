import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Clock, 
  Calendar, 
  CheckCircle2, 
  HelpCircle, 
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Heart,
  BookOpen,
  Sparkles,
  Wrench,
  Tag,
  ExternalLink,
  Globe
} from 'lucide-react';
import articles from 'virtual:m2s/article-list';
import { getCategoryDisplayName, resolveCategoryBySlugOrName } from '../data/categories';
import { getArticleCover } from '../utils/imageGenerator';
import { ContentDetailStatus } from '../components/ContentDetailStatus';
import { useContentDetail } from '../services/contentDetail';
import { ArticleCard } from '../components/ArticleCard';
import { useSEO } from '../utils/useSEO';
import { ReviewSection } from '../components/ReviewSection';
import { ArticleQuizBox } from '../components/ArticleQuizBox';
import { ArticleAiCompanion } from '../components/ArticleAiCompanion';
import { InternalLinkedHtml } from '../components/InternalLinkedHtml';
import { VneUnlockGate } from '../components/VneUnlockGate';
import { getPublishedArticles, getRelatedArticles, sortArticles } from '../utils/blog';
import { sanitizeHtml } from '../utils/sanitizeHtml';
import { callUserAI } from '../services/userAIService';
import { getArticleBodyOverride } from '../i18n/staticContentOverrides';
import {
  useTranslation,
  localizeArticle,
  localizeCategory,
  localizeCategoryName,
  localizeCategoryShortName,
  localizeArticleFormatLabel,
} from '../i18n';

const VN_CHAR_RE =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;

export const ArticleDetailPage: React.FC = () => {
  const { lang, isEn, isZh, setLanguage, tx } = useTranslation();
  const { slug } = useParams<{ slug: string }>();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [enBodyHtml, setEnBodyHtml] = useState<string | null>(null);
  const [translatingFull, setTranslatingFull] = useState(false);
  const [translateError, setTranslateError] = useState('');

  const sortedPublishedArticles = useMemo(
    () => sortArticles(getPublishedArticles(articles), 'latest'),
    []
  );

  const rawArticle = useMemo(() => {
    if (!slug) return undefined;
    return sortedPublishedArticles.find((a) => a.slug === slug);
  }, [slug, sortedPublishedArticles]);

  const body = useContentDetail('blog', rawArticle?.slug);
  const bodyHtml = body.status === 'ready' ? body.data.content : '';

  const article = useMemo(() => {
    if (!rawArticle) return undefined;
    const base = localizeArticle(rawArticle, lang);
    const ov = getArticleBodyOverride(slug, lang);
    return ov ? { ...base, title: ov.title, excerpt: ov.excerpt } : base;
  }, [rawArticle, slug, lang]);

  const staticBodyOverride = useMemo(() => getArticleBodyOverride(slug, lang), [slug, lang]);

  useEffect(() => {
    setTranslateError('');
    if (!slug || !isEn) {
      setEnBodyHtml(null);
      return;
    }
    if (staticBodyOverride?.content) {
      setEnBodyHtml(sanitizeHtml(staticBodyOverride.content));
      return;
    }
    try {
      const cacheKey = isZh ? `m2s_post_html_zh_${slug}` : `m2s_post_html_en_${slug}`;
      const cached = localStorage.getItem(cacheKey);
      if (cached && !VN_CHAR_RE.test(cached) && (!isZh || /[\u4e00-\u9fff]/.test(cached))) {
        setEnBodyHtml(sanitizeHtml(cached));
        return;
      }
    } catch {
      // Ignore storage read issues
    }
    setEnBodyHtml(null);
  }, [slug, isEn, isZh, staticBodyOverride]);

  const rawCategoryObj = useMemo(() => {
    if (!rawArticle) return null;
    return resolveCategoryBySlugOrName(rawArticle.categorySlug || rawArticle.category) || null;
  }, [rawArticle]);

  const categoryObj = useMemo(
    () => (rawCategoryObj ? localizeCategory(rawCategoryObj, lang) : null),
    [rawCategoryObj, lang],
  );

  const categoryDisplayName = useMemo(() => {
    if (!rawArticle) return '';
    const viName = getCategoryDisplayName(rawArticle.categorySlug, rawArticle.category);
    return isEn ? localizeCategoryName(rawArticle.categorySlug, viName, lang) : viName;
  }, [rawArticle, isEn, lang]);

  const categoryShortBadge = useMemo(() => {
    if (!rawArticle) return '';
    const viName = getCategoryDisplayName(rawArticle.categorySlug, rawArticle.category);
    return isEn
      ? localizeCategoryShortName(rawArticle.categorySlug, viName, lang)
      : viName.split('&')[0].trim();
  }, [rawArticle, isEn, lang]);

  const relatedArticles = useMemo(() => {
    if (!rawArticle) return [];
    const graphSlugs = body.status === 'ready' ? body.data.relatedArticleSlugs : undefined;
    if (graphSlugs && graphSlugs.length > 0) {
      const bySlug = new Map(sortedPublishedArticles.map((a) => [a.slug, a]));
      const resolved = graphSlugs
        .map((s) => bySlug.get(s))
        .filter((a): a is (typeof sortedPublishedArticles)[number] => Boolean(a));
      if (resolved.length > 0) return resolved;
    }
    return getRelatedArticles(rawArticle, sortedPublishedArticles, 6);
  }, [rawArticle, sortedPublishedArticles, body]);

  const relatedCases = body.status === 'ready' ? body.data.relatedCases ?? [] : [];
  const relatedTools = body.status === 'ready' ? body.data.relatedTools ?? [] : [];

  const latestSidebarArticles = useMemo(
    () => sortedPublishedArticles.slice(0, 5).map((a) => localizeArticle(a, lang)),
    [sortedPublishedArticles, lang],
  );

  const popularSidebarArticles = useMemo(
    () =>
      sortedPublishedArticles
        .filter((a) => a.hasPracticalExercise || a.hasAcademicCitation)
        .slice(0, 6)
        .map((a) => localizeArticle(a, lang)),
    [sortedPublishedArticles, lang],
  );

  const { prevArticle, nextArticle } = useMemo(() => {
    if (!rawArticle) return { prevArticle: null, nextArticle: null };
    const idx = sortedPublishedArticles.findIndex((a) => a.id === rawArticle.id);
    const prev = idx > 0 ? sortedPublishedArticles[idx - 1] : null;
    const next = idx >= 0 && idx < sortedPublishedArticles.length - 1 ? sortedPublishedArticles[idx + 1] : null;
    return {
      prevArticle: prev ? localizeArticle(prev, lang) : null,
      nextArticle: next ? localizeArticle(next, lang) : null,
    };
  }, [rawArticle, sortedPublishedArticles, lang]);

  const coverUrl = article && rawArticle
    ? getArticleCover({
        title: article.title,
        category: categoryDisplayName,
        topic: article.topic,
        readTime: article.readTime,
        featuredImage: rawArticle.featuredImage,
      })
    : '';

  const faqItems = useMemo(() => {
    if (!article) return [];
    if (isZh) {
      return [
        {
          q: `《${article.title}》的核心重点是什么？`,
          a: `${article.excerpt} 本文归属于“${categoryDisplayName}”栏目（主题：${article.topic}）。`,
        },
        {
          q: '这篇文章适合哪些读者？',
          a: '适合市场营销与工商管理专业学生、增长营销从业者以及希望基于数据与科学证据做决策的企业主。',
        },
        {
          q: '如何将文章知识应用到实际项目中？',
          a: article.hasPracticalExercise
            ? '文末已附分步“实战练习”。请按指引完成并在下方讨论区分享结果以供交流。'
            : '可将文中分析框架对照您当前的营销活动，并结合 GA4 数据追踪与 A/B 测试进行验证。',
        },
      ];
    }
    if (isEn) {
      return [
        {
          q: `What is the core focus of "${article.title}"?`,
          a: `${article.excerpt} Published under ${categoryDisplayName} (${article.topic}).`,
        },
        {
          q: 'Who is this article designed for?',
          a: 'Tailored for Marketing & Business students, growth marketers, and founders making data-backed and evidence-based marketing decisions.',
        },
        {
          q: 'How can I apply this framework in practice?',
          a: article.hasPracticalExercise
            ? 'This entry includes a structured hands-on exercise. Follow the steps and share your findings in the Academic Discussion section below.'
            : 'Map the analytical criteria in this breakdown against your active campaigns alongside GA4 tracking and controlled A/B tests.',
        },
      ];
    }
    return [
      {
        q: `Trọng tâm cốt lõi của bài viết "${article.title}" là gì?`,
        a: `${article.excerpt} Bài viết thuộc chuyên mục ${article.category}, tập trung vào chủ đề "${rawArticle?.topic || article.topic}".`,
      },
      {
        q: 'Bài viết này dành cho đối tượng người đọc nào?',
        a: 'Phù hợp cho sinh viên chuyên ngành Marketing, Quản trị kinh doanh, Marketer thực chiến và chủ doanh nghiệp muốn ra quyết định dựa trên dữ liệu và bằng chứng khoa học.',
      },
      {
        q: 'Làm thế nào để áp dụng kiến thức trong bài vào thực tế?',
        a: article.hasPracticalExercise
          ? 'Bài viết có sẵn phần "Bài tập thực hành" từng bước. Bạn hãy thực hiện theo hướng dẫn trong bài và gửi kết quả xuống khung Thảo luận bên dưới để cùng trao đổi.'
          : 'Bạn có thể đối chiếu khung lý thuyết trong bài với chiến dịch hiện tại của thương hiệu, đồng thời kết hợp công cụ đo lường GA4 và thử nghiệm A/B.',
      },
    ];
  }, [article, rawArticle, categoryDisplayName, isEn, isZh]);

  useSEO({
    title: article
      ? `${article.title} | Marketing2Student`
      : tx({ vi: 'Bài viết Marketing2Student', en: 'Marketing Article | Marketing2Student', zh: '市场营销文章 | Marketing2Student' }),
    description:
      article?.excerpt ||
      tx({
        vi: 'Thư viện kiến thức Marketing thực chiến chuẩn EEAT.',
        en: 'EEAT-verified practical Marketing knowledge library.',
        zh: '符合 EEAT 标准的实战市场营销知识库。',
      }),
    canonicalUrl: article ? `https://marketing2student.com/${article.slug}` : 'https://marketing2student.com/blog',
    ogImage: coverUrl || 'https://marketing2student.com/og-cover.png',
    ogType: 'article',
    publishedTime: article?.publishedAt,
    modifiedTime: article?.modifiedAt,
    keywords: article ? [article.title, categoryDisplayName, article.topic, ...article.tags, 'marketing2student'] : [],
  });

  const handleTranslateFullArticle = async () => {
    if (!rawArticle || !article || !slug || !bodyHtml) return;
    setTranslatingFull(true);
    setTranslateError('');
    try {
      const sourcePlain = bodyHtml
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 9500);
      const reply = await callUserAI({
        prompt: isZh
          ? `请将以下越南语市场营销文章忠实翻译为流畅、学术级的简体中文 HTML（仅使用 <p>, <h2>, <h3>, <ul>, <li>, <strong> 标签）。允许保留必要的专业英文术语（如 GA4、SEO、STP、CAC、ROAS、AI 等），严禁输出任何越南语词汇或变音符号：\n\n标题: ${article.title}\n\n原文:\n${sourcePlain}`
          : `Translate the following Vietnamese marketing article faithfully into clean, publication-grade English HTML using semantic tags (<p>, <h2>, <h3>, <ul>, <li>, <strong>). Output ONLY pure English HTML with ZERO Vietnamese words or diacritical characters:\n\nEnglish Title: ${article.title}\n\nVietnamese Source:\n${sourcePlain}`,
      });
      const cleaned = reply.replace(/^```html\s*/i, '').replace(/```\s*$/, '').trim();
      if (VN_CHAR_RE.test(cleaned)) {
        throw new Error(
          isZh
            ? '翻译结果中仍包含越南语字符，请重试。'
            : 'Translation contained residual Vietnamese characters. Please retry.',
        );
      }
      setEnBodyHtml(cleaned);
      try {
        localStorage.setItem(isZh ? `m2s_post_html_zh_${slug}` : `m2s_post_html_en_${slug}`, cleaned);
      } catch {
        // Ignore storage quota
      }
    } catch (err) {
      setTranslateError(
        err instanceof Error
          ? err.message
          : tx({
              vi: 'Vui lòng cấu hình API Key AI cá nhân miễn phí tại AI Lab trước.',
              en: 'Please configure your free personal AI API Key in AI Lab first.',
              zh: '请先在 AI Lab 中配置您的免费个人 AI API Key。',
            }),
      );
    } finally {
      setTranslatingFull(false);
    }
  };

  if (!article || !rawArticle) {
    return (
      <div className="bg-surface-100 min-h-[70vh] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white p-12 rounded-2xl shadow-soft border border-slate-200">
            <BookOpen className="w-14 h-14 text-slate-300 mx-auto mb-3" />
            <h2 className="text-xl font-bold text-ink-900">
              {tx({ vi: 'Không tìm thấy bài viết', en: 'Article Not Found', zh: '未找到文章' })}
            </h2>
            <p className="mt-2 text-sm text-ink-500">
              {tx({
                vi: 'Bài viết bạn đang tìm kiếm không tồn tại hoặc đã được cập nhật đường dẫn.',
                en: 'The article you requested does not exist or its URL has changed.',
                zh: '您请求的文章不存在或链接已更新。',
              })}
            </p>
            <Link
              to="/blog"
              className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-brand-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-700 transition-colors shadow-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{tx({ vi: 'Về Thư Viện Bài Viết Marketing2Student', en: 'Back to Articles Library', zh: '返回文章知识库' })}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const formatLabel = localizeArticleFormatLabel(rawArticle.articleFormat, lang);

  return (
    <div className="bg-surface-100 min-h-screen py-6 text-ink-900">
      <div className="w-full px-4 sm:px-6 lg:px-10 space-y-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-ink-500 flex-wrap">
          <Link to="/" className="text-brand-600 hover:underline">{tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}</Link>
          <span>›</span>
          <Link to="/blog" className="text-brand-600 hover:underline">Blog</Link>
          <span>›</span>
          <Link to={`/category/${article.categorySlug}`} className="text-brand-600 hover:underline">
            {categoryDisplayName}
          </Link>
          <span>›</span>
          <span className="text-ink-900 font-semibold truncate max-w-md">{article.title}</span>
        </nav>

        {/* Top Summary Card */}
        <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 group">
                <img
                  src={coverUrl}
                  alt={article.coverAlt || article.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span className="bg-brand-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded shadow-xs">
                    {categoryShortBadge}
                  </span>
                  {formatLabel && (
                    <span className="bg-ink-900/90 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">
                      {formatLabel}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <Link
                  to={`/category/${article.categorySlug}`}
                  className="px-2.5 py-1 rounded-md bg-brand-50 text-brand-700 border border-brand-200 font-bold hover:bg-brand-100 transition-colors"
                >
                  {categoryDisplayName}
                </Link>
                {article.hasPracticalExercise && (
                  <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 font-bold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>{tx({ vi: 'Có Bài Tập Thực Hành', en: 'Hands-on Exercise', zh: '含实操练习' })}</span>
                  </span>
                )}
                {article.hasAcademicCitation && (
                  <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{tx({ vi: 'Có Trích Dẫn Nghiên Cứu (DOI)', en: 'Cited Research (DOI)', zh: '含学术引用（DOI）' })}</span>
                  </span>
                )}
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-ink-900 leading-snug">
                {article.title}
              </h1>

              <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                {article.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-slate-100 text-xs text-ink-500">
                <Link to="/gioi-thieu" className="flex items-center gap-2 group">
                  <img
                    src="/logo.jpg"
                    alt={article.author}
                    className="w-7 h-7 rounded-full object-cover border border-brand-200"
                  />
                  <span className="font-bold text-ink-900 group-hover:text-brand-600 transition-colors">
                    {article.author}
                  </span>
                </Link>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-brand-600" />
                  <span>
                    {tx({
                      vi: `Đăng ngày: ${article.publishedAt}`,
                      en: `Published: ${article.publishedAt}`,
                      zh: `发布于：${article.publishedAt}`,
                    })}
                  </span>
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-brand-600" />
                  <span>{article.readTime}</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {article.tags.map((tg, i) => (
                    <Link
                      key={i}
                      to={`/blog?q=${encodeURIComponent(tg)}`}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 hover:bg-brand-50 hover:text-brand-700 text-ink-700 transition-colors"
                    >
                      <Tag className="w-3 h-3 text-brand-600" />
                      <span>{tg}</span>
                    </Link>
                  ))}
                </div>

                <button
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  className="px-4 py-1.5 rounded-lg border border-slate-300 bg-white text-ink-800 hover:text-brand-600 hover:border-brand-400 font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-2xs"
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-brand-600 text-brand-600' : ''}`} />
                  <span>
                    {isBookmarked
                      ? tx({ vi: 'Đã lưu bài học', en: 'Saved Lesson', zh: '已收藏课程' })
                      : tx({ vi: 'Lưu bài học', en: 'Save Lesson', zh: '收藏课程' })}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main 2-Column Reading Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <VneUnlockGate
              itemKey={`article:${article.slug}`}
              title={article.title}
              description={tx({
                vi: 'Sử dụng 10 VNE Points để mở khóa toàn bộ nội dung chuyên sâu, ví dụ thực chiến và bài kiểm tra tóm tắt nhận lại +10 VNE Points ở cuối bài.',
                en: 'Spend 10 VNE Points to unlock the full analysis, practical exercises, and reading comprehension quiz (earn +10 VNE Points back upon completion).',
                zh: '使用 10 VNE Points 解锁全文分析、实战案例与阅读测验（完成后可赚回 +10 VNE Points）。',
              })}
            >
              <article className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 sm:p-8 lg:p-10 space-y-5">
                {isEn ? (
                  <>
                    <div className="rounded-xl border border-brand-200 bg-brand-50/60 p-5 space-y-1.5">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-brand-700">
                        {isZh ? '核心摘要（Executive Summary）' : 'Executive Summary (AEO Answer Box)'}
                      </div>
                      <p className="text-sm text-ink-800 leading-relaxed">{article.excerpt}</p>
                    </div>

                    {enBodyHtml ? (
                      <InternalLinkedHtml
                        html={enBodyHtml}
                        className="article-prose text-sm sm:text-base text-ink-800 leading-relaxed"
                      />
                    ) : (
                      <div className="rounded-xl border border-brand-200 bg-slate-50 p-5 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-extrabold text-brand-700 uppercase tracking-wider">
                          <Globe className="w-4 h-4" />
                          <span>
                            {isZh ? '简体中文全文版（保留专业英文术语）' : 'Full English Article Edition'}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                          {isZh
                            ? '为确保阅读体验清晰纯净，中文模式下不会直接显示越南语长文。您可以使用个人 AI Key (BYOK) 一键生成并缓存高质量简体中文译文（保留必要英文术语），或切换至越南语原版阅读。'
                            : 'Under our clean English-only reading policy, the original Vietnamese long-form body is hidden in English mode. Generate a complete, cached English translation instantly using your personal AI key (BYOK), or switch to the original Vietnamese edition below.'}
                        </p>
                        {translateError && (
                          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
                            {translateError}{' '}
                            <Link to="/ai-lab" className="font-bold underline">
                              {isZh ? '前往 AI Lab 配置 API Key →' : 'Configure API Key in AI Lab →'}
                            </Link>
                          </div>
                        )}
                        <div className="flex flex-wrap gap-2.5">
                          <button
                            type="button"
                            disabled={translatingFull || !bodyHtml}
                            onClick={handleTranslateFullArticle}
                            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>
                              {translatingFull
                                ? isZh
                                  ? '正在翻译全文...'
                                  : 'Translating full article...'
                                : isZh
                                  ? '使用个人 AI 翻译全文'
                                  : 'Translate Full Article with Personal AI'}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setLanguage('vi')}
                            className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:border-brand-600 text-ink-800 text-xs font-semibold cursor-pointer"
                          >
                            {isZh ? '阅读越南语原版' : 'Read Original Vietnamese Edition'}
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : bodyHtml ? (
                  <InternalLinkedHtml
                    html={bodyHtml}
                    className="article-prose text-sm sm:text-base text-ink-800 leading-relaxed"
                  />
                ) : (
                  <ContentDetailStatus onRetry={body.status === 'error' ? body.retry : undefined} />
                )}

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-bold text-ink-700 mr-1">
                      {tx({ vi: 'Chủ đề liên quan:', en: 'Related tags:', zh: '相关标签：' })}
                    </span>
                    {article.tags.map((tg, idx) => (
                      <Link
                        key={idx}
                        to={`/blog?q=${encodeURIComponent(tg)}`}
                        className="text-xs font-semibold px-3 py-1 rounded-lg bg-brand-50 text-brand-700 border border-brand-200/70 hover:bg-brand-100 transition-colors"
                      >
                        #{tg}
                      </Link>
                    ))}
                  </div>

                  <button
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-600 hover:text-rose-600 transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-rose-500 text-rose-500' : ''}`} />
                    <span>{tx({ vi: 'Bài viết hữu ích', en: 'Helpful article', zh: '有帮助' })}</span>
                  </button>
                </div>
              </article>

              <div className="mt-6">
                <ArticleQuizBox articleSlug={article.slug} articleTitle={article.title} />
              </div>
            </VneUnlockGate>

            {/* Prev / Next */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevArticle ? (
                <Link
                  to={`/${prevArticle.slug}`}
                  className="bg-white p-4 rounded-xl border border-slate-200 hover:border-brand-600 shadow-soft transition-all group flex flex-col justify-between"
                >
                  <span className="text-[11px] font-bold text-ink-400 uppercase flex items-center gap-1">
                    <ArrowLeft className="w-3.5 h-3.5 text-brand-600" />
                    <span>{tx({ vi: 'Bài viết trước', en: 'Previous Article', zh: '上一篇' })}</span>
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-ink-900 group-hover:text-brand-600 transition-colors line-clamp-2 mt-1.5">
                    {prevArticle.title}
                  </h4>
                </Link>
              ) : <div />}

              {nextArticle && (
                <Link
                  to={`/${nextArticle.slug}`}
                  className="bg-white p-4 rounded-xl border border-slate-200 hover:border-brand-600 shadow-soft transition-all group flex flex-col justify-between text-right"
                >
                  <span className="text-[11px] font-bold text-ink-400 uppercase flex items-center justify-end gap-1">
                    <span>{tx({ vi: 'Bài viết tiếp theo', en: 'Next Article', zh: '下一篇' })}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-brand-600" />
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-ink-900 group-hover:text-brand-600 transition-colors line-clamp-2 mt-1.5">
                    {nextArticle.title}
                  </h4>
                </Link>
              )}
            </div>

            {/* Lecturer Bio Bar */}
            <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <img
                  src="/logo.jpg"
                  alt="Tung Tran, MBA"
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-brand-200 shadow-xs shrink-0"
                />
                <div>
                  <h3 className="font-extrabold text-ink-900 text-sm sm:text-base flex items-center gap-1.5">
                    <span>{tx({ vi: 'ThS. Trần Thanh Tùng (MBA)', en: 'Tung Tran, MBA', zh: 'Tung Tran, MBA' })}</span>
                    <CheckCircle2 className="w-4 h-4 text-brand-600" />
                  </h3>
                  <p className="text-xs text-ink-600 mt-0.5">
                    {tx({
                      vi: 'Giảng viên Marketing • Trường Đại học Nguyễn Tất Thành (NTTU)',
                      en: 'Marketing Lecturer • Nguyen Tat Thanh University (NTTU)',
                      zh: '市场营销讲师 • 阮必成大学（NTTU）',
                    })}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-2.5">
                    <Link
                      to="/gioi-thieu"
                      className="px-3 py-1 rounded-lg border border-brand-600 text-brand-700 bg-brand-50 text-[11px] font-bold hover:bg-brand-100 transition-colors"
                    >
                      {tx({ vi: 'Phương pháp giảng dạy', en: 'Teaching Methodology', zh: '教学理念' })}
                    </Link>
                    <a
                      href="https://vneconomics.com/kiem-tra-kien-thuc-digital-marketing/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 rounded-lg border border-slate-300 text-ink-700 bg-white text-[11px] font-semibold flex items-center gap-1 hover:bg-slate-50 transition-colors"
                    >
                      <span>{tx({ vi: 'Thi thử Digital Marketing', en: 'Digital Marketing Quiz', zh: '数字营销自测' })}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs text-ink-600 border-t sm:border-t-0 sm:border-l border-slate-200 pt-4 sm:pt-0 sm:pl-6 shrink-0">
                <div>
                  <span className="text-ink-400 block text-[11px]">{tx({ vi: 'Dạng bài', en: 'Format', zh: '体裁' })}</span>
                  <span className="font-bold text-brand-600 text-sm">
                    {formatLabel || tx({ vi: 'Bài phân tích', en: 'Analysis', zh: '深度解析' })}
                  </span>
                </div>
                <div>
                  <span className="text-ink-400 block text-[11px]">{tx({ vi: 'Kho học liệu', en: 'Library', zh: '知识库' })}</span>
                  <span className="font-bold text-ink-900 text-sm">
                    {tx({
                      vi: `${sortedPublishedArticles.length}+ bài viết`,
                      en: `${sortedPublishedArticles.length}+ articles`,
                      zh: `${sortedPublishedArticles.length}+ 篇文章`,
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* AEO FAQ */}
            <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider bg-slate-50 p-3 rounded text-ink-900 border-l-4 border-brand-600">
                {tx({
                  vi: 'TÓM TẮT HỎI ĐÁP NHANH (AEO / GEO & THẨM ĐỊNH EEAT)',
                  en: 'QUICK Q&A SUMMARY (AEO / GEO & EEAT REVIEW)',
                  zh: '快速问答摘要（AEO / GEO 与 EEAT 审核）',
                })}
              </h2>
              <div className="space-y-3">
                {faqItems.map((f, fIdx) => (
                  <div key={fIdx} className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 text-xs">
                    <h4 className="font-bold text-ink-900 flex items-center gap-2 text-xs sm:text-sm">
                      <HelpCircle className="w-4 h-4 text-brand-600 shrink-0" />
                      <span>{f.q}</span>
                    </h4>
                    <p className="mt-2 text-ink-600 pl-6 leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <ReviewSection articleSlug={article.slug} articleTitle={article.title} />
          </div>

          {/* RIGHT Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
            <ArticleAiCompanion
              title={article.title}
              excerpt={article.excerpt}
              contentHtml={enBodyHtml || bodyHtml}
            />

            {(relatedCases.length > 0 || relatedTools.length > 0) && (
              <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 pb-2.5 border-b border-slate-100 flex items-center justify-between">
                  <span>
                    {tx({
                      vi: 'CASE STUDY & CÔNG CỤ LIÊN QUAN',
                      en: 'RELATED CASE STUDIES & TOOLS',
                      zh: '相关经典案例与工具',
                    })}
                  </span>
                  <Wrench className="w-3.5 h-3.5 text-brand-600" />
                </h3>

                {relatedCases.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-ink-500">
                      {tx({ vi: 'Case Study thực chiến', en: 'Case Studies', zh: '实战案例' })}
                    </div>
                    {relatedCases.map((cs) => (
                      <Link
                        key={cs.slug}
                        to={`/case-study/${cs.slug}`}
                        className="block p-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-100 transition-colors"
                      >
                        <div className="text-[10px] font-extrabold text-brand-700 uppercase">
                          {cs.brand} {cs.eraOrYear ? `• ${cs.eraOrYear}` : ''}
                        </div>
                        <div className="text-xs font-bold text-ink-900 line-clamp-2 mt-0.5">
                          {isZh ? cs.titleZh || cs.titleEn || cs.title : isEn ? cs.titleEn || cs.title : cs.title}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {relatedTools.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-ink-500">
                      {tx({ vi: 'Công cụ ứng dụng', en: 'Recommended Tools', zh: '推荐工具' })}
                    </div>
                    {relatedTools.map((tl) => (
                      <Link
                        key={`${tl.isAiTool ? 'ai' : 'm'}-${tl.slug}`}
                        to={tl.isAiTool ? `/ai-tools/${tl.slug}` : `/cong-cu/${tl.slug}`}
                        className="block p-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-100 transition-colors"
                      >
                        <div className="text-xs font-bold text-ink-900">{tl.name}</div>
                        <div className="text-[11px] text-ink-500 line-clamp-1 mt-0.5">
                          {isZh ? tl.taglineZh || tl.taglineEn || tl.tagline : isEn ? tl.taglineEn || tl.tagline : tl.tagline}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 pb-3 border-b border-slate-100 mb-4 flex items-center justify-between">
                <span>{tx({ vi: 'BÀI VIẾT MỚI NHẤT', en: 'LATEST ARTICLES', zh: '最新文章' })}</span>
                <span className="text-[10px] text-brand-600 bg-brand-50 px-2 py-0.5 rounded">2026</span>
              </h3>
              <div className="space-y-3.5">
                {latestSidebarArticles.map((item) => (
                  <Link
                    key={item.id}
                    to={`/${item.slug}`}
                    className="group flex items-start gap-3 pb-3 border-b border-slate-100 last:border-0 last:pb-0"
                  >
                    <img
                      src={getArticleCover({
                        title: item.title,
                        category: item.category,
                        featuredImage: item.featuredImage,
                      })}
                      alt={item.title}
                      className="w-16 h-11 rounded-lg object-cover shrink-0 border border-slate-200"
                    />
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-ink-900 group-hover:text-brand-600 transition-colors line-clamp-2 leading-snug">
                        {item.title}
                      </h4>
                      <span className="text-[10px] text-ink-400 mt-1 block">
                        {item.publishedAt} • {item.readTime}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 pb-3 border-b border-slate-100 mb-4 flex items-center justify-between">
                <span>{tx({ vi: 'BÀI VIẾT TIÊU ĐIỂM & THỰC HÀNH', en: 'SPOTLIGHT & HANDS-ON LABS', zh: '精选与实操练习' })}</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              </h3>
              <div className="space-y-3">
                {popularSidebarArticles.map((item, idx) => (
                  <Link
                    key={item.id}
                    to={`/${item.slug}`}
                    className="group flex items-start gap-3 pb-2.5 border-b border-slate-100 last:border-0 last:pb-0"
                  >
                    <span className="w-6 h-6 rounded-lg bg-brand-50 text-brand-700 border border-brand-200 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-ink-900 group-hover:text-brand-600 transition-colors line-clamp-2 leading-snug">
                        {item.title}
                      </h4>
                      <span className="text-[10px] text-brand-600 font-semibold mt-0.5 block">
                        {item.topic}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1c244b] to-[#046bd2] text-white rounded-2xl p-5 shadow-soft space-y-3">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-white/15 px-2.5 py-0.5 rounded">
                <Wrench className="w-3.5 h-3.5 text-brand-100" />
                <span>{tx({ vi: 'SÀN CÔNG CỤ MARKETING', en: 'MARTECH & AI HUB', zh: '营销与 AI 工具库' })}</span>
              </div>
              <h3 className="text-sm sm:text-base font-extrabold leading-snug">
                {tx({
                  vi: 'Khám phá 500+ Công cụ Digital Marketing & AI Tuyển Chọn',
                  en: 'Explore 500+ Curated Digital Marketing & AI Tools',
                  zh: '探索 500+ 精选数字营销与 AI 工具',
                })}
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                {tx({
                  vi: 'Tra cứu nhanh GA4, GTM, Microsoft Clarity, ChatGPT, Claude, Meta Ad Library, Semrush kèm ưu đãi và mẹo dùng cho sinh viên.',
                  en: 'Quickly look up GA4, GTM, Microsoft Clarity, ChatGPT, Claude, Meta Ad Library, and Semrush with student perks and practical tips.',
                  zh: '快速检索 GA4、GTM、Microsoft Clarity、ChatGPT、Claude、Meta Ad Library 与 Semrush，附学生优惠与实战技巧。',
                })}
              </p>
              <Link
                to="/cong-cu"
                className="block w-full text-center py-2.5 px-4 rounded-xl bg-white text-ink-900 font-bold text-xs uppercase tracking-wider hover:bg-brand-50 transition-colors"
              >
                {tx({ vi: 'Mở Sàn Công Cụ Marketing', en: 'Open Marketing Tools Hub', zh: '打开营销工具库' })}
              </Link>
            </div>
          </aside>
        </div>

        {/* Related Articles Grid */}
        {relatedArticles.length > 0 && (
          <div className="space-y-3 pt-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-ink-900">
                {tx({
                  vi: `BÀI VIẾT CÙNG CHUYÊN MỤC (${categoryObj?.name || article.category})`,
                  en: `MORE IN ${categoryObj?.name || categoryDisplayName}`,
                  zh: `「${categoryObj?.name || categoryDisplayName}」更多文章`,
                })}
              </h3>
              <Link
                to={`/category/${article.categorySlug}`}
                className="text-xs text-brand-600 font-bold hover:underline"
              >
                {tx({ vi: 'Xem Tất Cả ›', en: 'View All ›', zh: '查看全部 ›' })}
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {relatedArticles.map((rel) => (
                <ArticleCard key={rel.id} article={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
