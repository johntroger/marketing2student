import React, { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Eye,
  FileText,
  Globe2,
  GraduationCap,
  Layers,
  Lightbulb,
  MapPin,
  MessageSquareQuote,
  Scale,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  RefreshCw,
  CalendarRange,
} from 'lucide-react';
import {
  CASE_STUDY_CATEGORIES,
  CASE_STUDY_ERAS,
  caseStudies,
  getCaseStudyCategoryById,
  getCaseStudyEraId,
} from '../data/caseStudies';
import { sanitizeHtml } from '../utils/sanitizeHtml';
import { articles } from '../data/articles';
import { allPlatformTools } from '../services/platformTools';
import { CmoDilemmaBox } from '../components/CmoDilemmaBox';
import { VneUnlockGate } from '../components/VneUnlockGate';
import { ArticleAiCompanion } from '../components/ArticleAiCompanion';
import { ReviewSection } from '../components/ReviewSection';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import { getCaseStudyOverride } from '../i18n/staticContentOverrides';

export const CaseStudyDetailPage: React.FC = () => {
  const { lang, tx } = useTranslation();
  const { slug } = useParams<{ slug: string }>();

  const rawItem = useMemo(() => caseStudies.find((c) => c.slug === slug), [slug]);
  const caseOverride = useMemo(() => getCaseStudyOverride(slug, lang), [slug, lang]);
  const activeOverride = useMemo(
    () =>
      caseOverride ??
      (lang === 'en' || lang === 'zh' ? rawItem?.localizedBody?.[lang] : undefined),
    [caseOverride, lang, rawItem],
  );
  const item = useMemo(() => {
    if (!rawItem) return undefined;
    if (!activeOverride) {
      return {
        ...rawItem,
        title:
          lang === 'zh'
            ? rawItem.titleZh || rawItem.titleEn || rawItem.title
            : lang === 'en'
              ? rawItem.titleEn || rawItem.title
              : rawItem.title,
        executiveSummary:
          lang === 'zh'
            ? rawItem.executiveSummaryZh || rawItem.executiveSummaryEn || rawItem.executiveSummary
            : lang === 'en'
              ? rawItem.executiveSummaryEn || rawItem.executiveSummary
              : rawItem.executiveSummary,
        industry:
          lang === 'zh'
            ? rawItem.industryZh || rawItem.industryEn || rawItem.industry
            : lang === 'en'
              ? rawItem.industryEn || rawItem.industry
              : rawItem.industry,
        countryOrRegion:
          lang === 'zh'
            ? rawItem.countryOrRegionZh || rawItem.countryOrRegionEn || rawItem.countryOrRegion
            : lang === 'en'
              ? rawItem.countryOrRegionEn || rawItem.countryOrRegion
              : rawItem.countryOrRegion,
      };
    }
    return {
      ...rawItem,
      title: activeOverride.title,
      executiveSummary: activeOverride.executiveSummary,
      industry: activeOverride.industry,
      countryOrRegion: activeOverride.countryOrRegion,
      frameworksUsed: activeOverride.frameworksUsed,
      keyMetrics: activeOverride.keyMetrics,
      contextHtml: activeOverride.contextHtml,
      insightAnatomy: activeOverride.insightAnatomy,
      cmoDilemma: activeOverride.cmoDilemma,
      strategyAndExecutionHtml: activeOverride.strategyAndExecutionHtml,
      resultsAndImpactHtml: activeOverride.resultsAndImpactHtml,
      criticalReviewHtml: activeOverride.criticalReviewHtml,
      studentToolkit: activeOverride.studentToolkit,
    };
  }, [rawItem, activeOverride, lang]);

  const relatedCases = useMemo(() => {
    if (!item) return [];
    return caseStudies
      .filter((c) => c.slug !== item.slug)
      .sort((a, b) => {
        const scoreA =
          (a.academicCategorySlug === item.academicCategorySlug ? 2 : 0) +
          (a.scope === item.scope ? 1 : 0);
        const scoreB =
          (b.academicCategorySlug === item.academicCategorySlug ? 2 : 0) +
          (b.scope === item.scope ? 1 : 0);
        return scoreB - scoreA;
      })
      .slice(0, 3);
  }, [item]);

  const relatedArticles = useMemo(() => {
    if (!item?.relatedArticleSlugs?.length) return [];
    return articles.filter((a) => item.relatedArticleSlugs?.includes(a.slug)).slice(0, 3);
  }, [item]);

  const relatedTools = useMemo(() => {
    if (!item?.relatedToolSlugs?.length) return [];
    return allPlatformTools.filter((t) => item.relatedToolSlugs?.includes(t.slug)).slice(0, 3);
  }, [item]);

  const category = item ? getCaseStudyCategoryById(item.academicCategorySlug) : undefined;

  useSEO({
    title: item
      ? lang === 'zh'
        ? `${item.title} | 经典营销案例`
        : lang === 'en'
          ? `${item.title} | Case Study`
          : `${item.title} | Case Study Marketing`
      : 'Case Study Marketing',
    description: item ? item.executiveSummary : '',
    keywords: item ? [item.brand, ...item.frameworksUsed, 'case study marketing'] : [],
    canonicalUrl: item
      ? `https://marketing2student.com/case-study/${item.slug}`
      : 'https://marketing2student.com/case-study',
    ogType: 'article',
    modifiedTime: item?.verifiedAt,
    jsonLdSchemas: item
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: item.title,
            description: item.executiveSummary,
            dateModified: item.verifiedAt,
            author: {
              '@type': 'Person',
              name: tx({ vi: 'ThS. Trần Thanh Tùng', en: 'Tung Tran, MBA', zh: 'Tran Thanh Tung (MBA)' }),
            },
            publisher: {
              '@type': 'Organization',
              name: 'Marketing2Student',
              url: 'https://marketing2student.com',
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }), item: 'https://marketing2student.com/' },
              { '@type': 'ListItem', position: 2, name: tx({ vi: 'Case Study', en: 'Case Studies', zh: '经典案例' }), item: 'https://marketing2student.com/case-study' },
              {
                '@type': 'ListItem',
                position: 3,
                name: item.brand,
                item: `https://marketing2student.com/case-study/${item.slug}`,
              },
            ],
          },
        ]
      : [],
  });

  if (!item) {
    return <Navigate to="/case-study" replace />;
  }

  const outcomeBadge = {
    iconic_success: {
      label: tx({ vi: 'Thành công biểu tượng', en: 'Iconic Success', zh: '标杆成功' }),
      cls: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      Icon: Award,
    },
    turnaround: {
      label: tx({ vi: 'Lội ngược dòng', en: 'Turnaround', zh: '逆转翻盘' }),
      cls: 'bg-violet-50 text-violet-700 border-violet-200',
      Icon: RefreshCw,
    },
    classic_failure: {
      label: tx({ vi: 'Thất bại / Tái cấu trúc', en: 'Failure / Restructuring', zh: '失败 / 重组' }),
      cls: 'bg-amber-50 text-amber-800 border-amber-200',
      Icon: AlertTriangle,
    },
  }[item.outcome];
  const OutcomeIcon = outcomeBadge.Icon;

  const displayTitle = item.title;
  const displaySummary = item.executiveSummary;
  const displayMetrics = activeOverride
    ? activeOverride.keyMetrics
    : lang === 'zh'
      ? item.keyMetricsZh || item.keyMetricsEn || item.keyMetrics
      : lang === 'en'
        ? item.keyMetricsEn || item.keyMetrics
        : item.keyMetrics;

  const combinedBodyForAi = `
    ${item.executiveSummary}
    ${item.contextHtml}
    Observation: ${item.insightAnatomy.observation}
    Tension: ${item.insightAnatomy.tension}
    Truth: ${item.insightAnatomy.consumerTruth}
    ${item.strategyAndExecutionHtml}
    ${item.resultsAndImpactHtml}
    ${item.criticalReviewHtml}
  `;

  return (
    <div className="min-h-screen bg-slate-50/70 pb-16">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-ink-500">
            <Link to="/case-study" className="inline-flex items-center gap-1 font-bold text-brand-600 hover:underline">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{tx({ vi: 'Thư viện Case Study', en: 'Case Study Library', zh: '案例库' })}</span>
            </Link>
            <span>/</span>
            {category && (
              <>
                <Link
                  to={`/case-study?cat=${category.id}`}
                  className="hover:text-brand-600 font-semibold truncate max-w-[200px]"
                >
                  {tx({ vi: category.shortName, en: category.shortNameEn, zh: category.shortNameZh || category.shortNameEn })}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="font-bold text-ink-900 truncate">{item.brand}</span>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>
              {tx({
                vi: `Đã kiểm chứng nguồn: ${item.verifiedAt}`,
                en: `Source Verified: ${item.verifiedAt}`,
                zh: `来源已核实：${item.verifiedAt}`,
              })}
            </span>
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main 8-Column Case Anatomy */}
          <article className="lg:col-span-8 space-y-6">
            {/* 1. Header & Executive Scorecard */}
            <header className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-ink-900 text-white text-xs font-black tracking-tight">
                  {item.brand}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-ink-700 text-xs font-semibold">
                  {item.scope === 'vietnam-asia' ? (
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  ) : (
                    <Globe2 className="w-3.5 h-3.5 text-brand-600" />
                  )}
                  <span>{item.countryOrRegion} • {item.eraOrYear}</span>
                </span>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-bold ${outcomeBadge.cls}`}>
                  <OutcomeIcon className="w-3.5 h-3.5" />
                  <span>{outcomeBadge.label}</span>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-ink-600 text-xs font-semibold">
                  {item.industry}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-ink-900 leading-tight">
                {displayTitle}
              </h1>

              {/* AEO Executive Summary */}
              <div className="rounded-xl bg-brand-50/70 border border-brand-200/80 p-4 text-sm text-ink-800 leading-relaxed">
                <div className="text-[11px] font-black uppercase tracking-wider text-brand-700 mb-1">
                  {tx({ vi: 'Tóm tắt Cốt lõi (Executive Summary)', en: 'Executive Summary', zh: '核心摘要（Executive Summary）' })}
                </div>
                <p>{displaySummary}</p>
              </div>

              {(lang === 'en' || lang === 'zh') && !activeOverride && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs text-amber-900 font-medium">
                  {tx({
                    vi: '',
                    en: 'Note: Detailed case dissection, CMO dilemma options, and Vietnamese market citations below are presented alongside original English Marketing frameworks. Use the AI Companion on the right for instant English summaries.',
                    zh: '提示：本案例的深度拆解、CMO 决策选项及越南市场引用保留原文，界面与核心营销模型以中文 / 英文呈现。可使用右侧 AI 助手快速生成简体中文摘要。',
                  })}
                </div>
              )}

              {/* 3 Key Metrics Scorecard */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {displayMetrics.map((m) => (
                  <div key={m.label} className="rounded-xl bg-slate-50 border border-slate-200/90 p-3.5">
                    <div className="text-[11px] font-bold uppercase tracking-wide text-ink-500">
                      {m.label}
                    </div>
                    <div className="text-lg font-black text-brand-700 mt-0.5">{m.value}</div>
                    {m.note && <div className="text-[11px] text-ink-600 mt-1 leading-snug">{m.note}</div>}
                  </div>
                ))}
              </div>

              {/* Frameworks Tags */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
                <span className="text-[11px] font-bold text-ink-500 mr-1">
                  {tx({ vi: 'Mô hình áp dụng:', en: 'Frameworks:', zh: '应用模型：' })}
                </span>
                {item.frameworksUsed.map((fw) => (
                  <span
                    key={fw}
                    className="px-2.5 py-0.5 rounded-full bg-slate-100 text-ink-800 text-[11px] font-semibold"
                  >
                    {fw}
                  </span>
                ))}
              </div>
            </header>

            {/* 2. Context & Business Problem */}
            <section id="sec-context" className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-3">
              <h2 className="text-lg sm:text-xl font-black text-ink-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-brand-600" />
                <span>{tx({ vi: '1. Bối cảnh & Bài toán Kinh doanh', en: '1. Context & Business Problem', zh: '1. 背景与商业挑战' })}</span>
              </h2>
              <div
                className="prose prose-sm sm:prose-base max-w-none text-ink-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(item.contextHtml) }}
              />
            </section>

            {/* 3. 3-Layer Insight Anatomy */}
            <section id="sec-insight" className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
              <h2 className="text-lg sm:text-xl font-black text-ink-900 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-500" />
                <span>{tx({ vi: '2. Giải phẫu Consumer Insight (3 Lớp)', en: '2. 3-Layer Consumer Insight Anatomy', zh: '2. 三层消费者洞察拆解' })}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase text-ink-700">
                    <Eye className="w-3.5 h-3.5 text-sky-600" />
                    <span>{tx({ vi: 'Observation (Quan sát)', en: 'Observation', zh: '观察（Observation）' })}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                    {item.insightAnatomy.observation}
                  </p>
                </div>

                <div className="rounded-xl bg-amber-50/60 border border-amber-200 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase text-amber-900">
                    <Scale className="w-3.5 h-3.5 text-amber-600" />
                    <span>{tx({ vi: 'Tension (Mâu thuẫn)', en: 'Tension', zh: '冲突（Tension）' })}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-800 leading-relaxed">
                    {item.insightAnatomy.tension}
                  </p>
                </div>

                <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase text-emerald-900">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{tx({ vi: 'Consumer Truth (Insight)', en: 'Consumer Truth (Insight)', zh: '消费者真相（Insight）' })}</span>
                  </div>
                  <p
                    className="text-xs sm:text-sm text-ink-900 font-medium leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(item.insightAnatomy.consumerTruth) }}
                  />
                </div>
              </div>
            </section>

            {/* 4. Interactive CMO Dilemma (+10 VNE Points) */}
            <div id="sec-dilemma">
              <CmoDilemmaBox
                caseSlug={item.slug}
                caseTitle={item.brand}
                situationPrompt={item.cmoDilemma.situationPrompt}
                options={item.cmoDilemma.options}
              />
            </div>

            {/* 5. Strategy & Execution */}
            <section id="sec-strategy" className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-3">
              <h2 className="text-lg sm:text-xl font-black text-ink-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-brand-600" />
                <span>{tx({ vi: '3. Chiến lược & Triển khai Thực thi', en: '3. Strategy & Execution', zh: '3. 战略制定与执行落地' })}</span>
              </h2>
              <div
                className="prose prose-sm sm:prose-base max-w-none text-ink-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(item.strategyAndExecutionHtml) }}
              />
            </section>

            {/* 6. Quantitative Results & Impact */}
            <section id="sec-results" className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-3">
              <h2 className="text-lg sm:text-xl font-black text-ink-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <span>{tx({ vi: '4. Kết quả Định lượng & Tác động', en: '4. Quantitative Results & Impact', zh: '4. 量化成果与影响' })}</span>
              </h2>
              <div
                className="prose prose-sm sm:prose-base max-w-none text-ink-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(item.resultsAndImpactHtml) }}
              />
            </section>

            {/* 7. Critical Review */}
            <section id="sec-critical" className="bg-white rounded-2xl border border-amber-200/80 p-6 sm:p-7 shadow-xs space-y-3">
              <h2 className="text-lg sm:text-xl font-black text-ink-900 flex items-center gap-2">
                <MessageSquareQuote className="w-5 h-5 text-amber-600" />
                <span>{tx({ vi: '5. Góc nhìn Phản biện & Bài học Hiện đại', en: '5. Critical Review & Modern Lessons', zh: '5. 批判性视角与现代启示' })}</span>
              </h2>
              <div
                className="prose prose-sm sm:prose-base max-w-none text-ink-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(item.criticalReviewHtml) }}
              />
            </section>

            {/* 8. Student Project Toolkit (Gated by 10 VNE Points) */}
            <div id="sec-toolkit">
              <VneUnlockGate
                itemKey={`case-toolkit-${item.slug}`}
                title={tx({
                  vi: `Gói Tư liệu Đồ án & Thuyết trình: ${item.brand}`,
                  en: `Student Assignment Kit: ${item.brand}`,
                  zh: `学生作业与演示工具包：${item.brand}`,
                })}
                description={tx({
                  vi: 'Mở khóa Gợi ý cấu trúc 5 Slide thuyết trình, Bộ câu hỏi phản biện nhóm và Mẫu trích dẫn APA 7 chuẩn học thuật (tốn 10 VNE Points miễn phí).',
                  en: 'Unlock the 5-slide presentation outline, lecturer discussion questions, and APA 7th citation format for this case study.',
                  zh: '解锁 5 页 PPT 演示大纲、课堂讨论题与 APA 7 标准引用格式（消耗 10 免费 VNE Points）。',
                })}
                cost={10}
              >
                <section className="bg-white rounded-2xl border-2 border-emerald-200 p-6 sm:p-7 shadow-xs space-y-5">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <h2 className="text-lg font-black text-ink-900 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-emerald-600" />
                      <span>{tx({ vi: 'Gói Tư liệu Đồ án & Thuyết trình Nhóm', en: 'Student Assignment & Pitch Kit', zh: '作业与小组演示工具包' })}</span>
                    </h2>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                      {tx({ vi: 'Đã mở khóa', en: 'Unlocked', zh: '已解锁' })}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-extrabold text-ink-900">
                      {tx({ vi: 'Gợi ý Cấu trúc 5 Slide Thuyết trình', en: '5-Slide Presentation Outline', zh: '5 页演示文稿大纲建议' })}
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-ink-700">
                      {item.studentToolkit.slideOutline.map((slide) => (
                        <li key={slide} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{slide}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <h3 className="text-sm font-extrabold text-ink-900">
                      {tx({ vi: 'Câu hỏi Thảo luận & Phản biện trên Lớp', en: 'Class Discussion Questions', zh: '课堂讨论与辩论题' })}
                    </h3>
                    <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-ink-700">
                      {item.studentToolkit.discussionQuestions.map((q) => (
                        <li key={q}>{q}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
                    <div className="text-[11px] font-bold uppercase text-ink-500">
                      {tx({ vi: 'Mẫu trích dẫn tham khảo (APA Style)', en: 'Citation Format (APA 7th)', zh: '参考文献引用格式（APA）' })}
                    </div>
                    <p className="text-xs font-mono text-ink-800 select-all">
                      {item.studentToolkit.apaReference}
                    </p>
                  </div>
                </section>
              </VneUnlockGate>
            </div>

            {/* 9. Verified Sources */}
            <section id="sec-sources" className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <h2 className="text-base font-black text-ink-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{tx({ vi: 'Nguồn Kiểm chứng & Báo chí Tham khảo', en: 'Verified Sources & Press References', zh: '已核实来源与参考资料' })}</span>
              </h2>
              <ul className="space-y-2 text-xs text-ink-700">
                {item.sources.map((src, idx) => (
                  <li key={idx} className="flex items-start justify-between gap-2 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                    <div>
                      <span className="font-bold text-ink-900">{src.title}</span>
                      <span className="text-ink-500">
                        {' '}
                        — {src.publisher}
                        {src.year ? ` (${src.year})` : ''}
                      </span>
                    </div>
                    {src.url && (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-brand-600 font-bold hover:underline shrink-0"
                      >
                        <span>{tx({ vi: 'Nguồn', en: 'Source', zh: '来源' })}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            {/* Discussion / Reviews */}
            <ReviewSection articleSlug={`case-${item.slug}`} articleTitle={item.title} />
          </article>

          {/* Right 4-Column Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            {/* Table of Contents */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
              <div className="text-xs font-black uppercase tracking-wider text-ink-900 pb-2 border-b border-slate-100">
                {tx({ vi: 'Cấu trúc Giải phẫu', en: 'Case Navigation', zh: '案例目录' })}
              </div>
              <nav className="space-y-1.5 text-xs font-semibold text-ink-700">
                <a href="#sec-context" className="block py-1 hover:text-brand-600">
                  {tx({ vi: '1. Bối cảnh & Bài toán Kinh doanh', en: '1. Context & Problem', zh: '1. 背景与挑战' })}
                </a>
                <a href="#sec-insight" className="block py-1 hover:text-brand-600">
                  {tx({ vi: '2. Giải phẫu Insight 3 lớp', en: '2. 3-Layer Insight', zh: '2. 三层洞察' })}
                </a>
                <a href="#sec-dilemma" className="block py-1 text-brand-700 font-bold hover:underline">
                  {tx({ vi: '★ Ghế nóng CMO (+10 VNE)', en: '★ CMO Dilemma (+10 VNE)', zh: '★ CMO 决策模拟（+10 VNE）' })}
                </a>
                <a href="#sec-strategy" className="block py-1 hover:text-brand-600">
                  {tx({ vi: '3. Chiến lược & Thực thi', en: '3. Strategy & Execution', zh: '3. 战略与执行' })}
                </a>
                <a href="#sec-results" className="block py-1 hover:text-brand-600">
                  {tx({ vi: '4. Kết quả Định lượng', en: '4. Results & Impact', zh: '4. 量化成果' })}
                </a>
                <a href="#sec-critical" className="block py-1 hover:text-brand-600">
                  {tx({ vi: '5. Góc nhìn Phản biện', en: '5. Critical Review', zh: '5. 批判性视角' })}
                </a>
                <a href="#sec-toolkit" className="block py-1 hover:text-brand-600">
                  {tx({ vi: '6. Gói Tư liệu Đồ án', en: '6. Assignment Kit', zh: '6. 作业工具包' })}
                </a>
                <a href="#sec-sources" className="block py-1 hover:text-brand-600">
                  {tx({ vi: '7. Nguồn kiểm chứng', en: '7. Verified Sources', zh: '7. 核实来源' })}
                </a>
              </nav>
            </div>

            {/* AI Reading Copilot */}
            <ArticleAiCompanion
              title={item.title}
              excerpt={item.executiveSummary}
              contentHtml={combinedBodyForAi}
            />

            {/* Ecosystem Links */}
            {(relatedArticles.length > 0 || relatedTools.length > 0) && (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
                <div className="text-xs font-black uppercase tracking-wider text-ink-900 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-brand-600" />
                  <span>{tx({ vi: 'Học liệu & Công cụ Liên quan', en: 'Related Learning Resources', zh: '相关学习资料与工具' })}</span>
                </div>

                {relatedArticles.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-ink-500">
                      {tx({ vi: 'Bài viết lý thuyết', en: 'Related Articles', zh: '理论文章' })}
                    </div>
                    {relatedArticles.map((art) => (
                      <Link
                        key={art.id}
                        to={`/${art.slug}`}
                        className="block p-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-100 text-xs font-bold text-ink-800 hover:text-brand-700 transition-colors"
                      >
                        {art.title}
                      </Link>
                    ))}
                  </div>
                )}

                {relatedTools.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-ink-500">
                      {tx({ vi: 'Công cụ thực hành', en: 'Practice Tools', zh: '实操工具' })}
                    </div>
                    {relatedTools.map((tl) => (
                      <Link
                        key={tl.id}
                        to={tl.isAiTool ? `/ai-tools/${tl.slug}` : `/cong-cu/${tl.slug}`}
                        className="block p-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-100 text-xs font-bold text-ink-800 hover:text-brand-700 transition-colors"
                      >
                        {tl.name} — <span className="font-normal text-ink-500">{tl.tagline}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Quick Timeline / Era Filter */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2.5">
              <div className="text-xs font-black uppercase tracking-wider text-ink-900 flex items-center gap-1.5">
                <CalendarRange className="w-3.5 h-3.5 text-amber-600" />
                <span>{tx({ vi: 'Xem theo Thời gian', en: 'Browse by Era', zh: '按年代浏览' })}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CASE_STUDY_ERAS.map((era) => {
                  const isCurrentEra = getCaseStudyEraId(item) === era.id;
                  return (
                    <Link
                      key={era.id}
                      to={`/case-study?era=${era.id}`}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                        isCurrentEra
                          ? 'bg-amber-100 text-amber-900 border border-amber-300 font-bold'
                          : 'bg-slate-100 hover:bg-amber-50 text-ink-700 hover:text-amber-900'
                      }`}
                    >
                      {tx({ vi: era.label, en: era.labelEn, zh: era.labelZh || era.labelEn })}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Quick Course Categories */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2.5">
              <div className="text-xs font-black uppercase tracking-wider text-ink-900">
                {tx({ vi: 'Xem theo Học phần', en: 'Browse by Course', zh: '按课程浏览' })}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CASE_STUDY_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/case-study?cat=${cat.id}`}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-brand-50 text-[11px] font-semibold text-ink-700 hover:text-brand-700 transition-colors"
                  >
                    {tx({ vi: cat.shortName, en: cat.shortNameEn, zh: cat.shortNameZh || cat.shortNameEn })}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Related Case Studies */}
        {relatedCases.length > 0 && (
          <section className="mt-12 pt-8 border-t border-slate-200 space-y-4">
            <h2 className="text-lg sm:text-xl font-black text-ink-900">
              {tx({ vi: 'Case Study Liên quan Khác', en: 'Related Case Studies', zh: '相关案例推荐' })}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedCases.map((rel) => (
                <CaseStudyCard key={rel.id} item={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
