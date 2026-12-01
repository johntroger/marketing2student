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
import { articles } from '../data/articles';
import { allPlatformTools } from '../data/aiTools';
import { CmoDilemmaBox } from '../components/CmoDilemmaBox';
import { VneUnlockGate } from '../components/VneUnlockGate';
import { ArticleAiCompanion } from '../components/ArticleAiCompanion';
import { ReviewSection } from '../components/ReviewSection';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';

export const CaseStudyDetailPage: React.FC = () => {
  const { isEn } = useTranslation();
  const { slug } = useParams<{ slug: string }>();

  const item = useMemo(() => caseStudies.find((c) => c.slug === slug), [slug]);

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
      ? isEn && item.titleEn
        ? `${item.titleEn} | Case Study`
        : `${item.title} | Case Study Marketing`
      : 'Case Study Marketing',
    description: item
      ? isEn && item.executiveSummaryEn
        ? item.executiveSummaryEn
        : item.executiveSummary
      : '',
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
              name: 'ThS. Trần Thanh Tùng',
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
              { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: 'https://marketing2student.com/' },
              { '@type': 'ListItem', position: 2, name: 'Case Study', item: 'https://marketing2student.com/case-study' },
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
      label: isEn ? 'Iconic Success' : 'Thành công biểu tượng',
      cls: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      Icon: Award,
    },
    turnaround: {
      label: isEn ? 'Turnaround' : 'Lội ngược dòng',
      cls: 'bg-violet-50 text-violet-700 border-violet-200',
      Icon: RefreshCw,
    },
    classic_failure: {
      label: isEn ? 'Failure / Restructuring' : 'Thất bại / Tái cấu trúc',
      cls: 'bg-amber-50 text-amber-800 border-amber-200',
      Icon: AlertTriangle,
    },
  }[item.outcome];
  const OutcomeIcon = outcomeBadge.Icon;

  const displayTitle = isEn && item.titleEn ? item.titleEn : item.title;
  const displaySummary = isEn && item.executiveSummaryEn ? item.executiveSummaryEn : item.executiveSummary;
  const displayMetrics = isEn && item.keyMetricsEn ? item.keyMetricsEn : item.keyMetrics;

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
              <span>{isEn ? 'Case Study Library' : 'Thư viện Case Study'}</span>
            </Link>
            <span>/</span>
            {category && (
              <>
                <Link
                  to={`/case-study?cat=${category.id}`}
                  className="hover:text-brand-600 font-semibold truncate max-w-[200px]"
                >
                  {isEn ? category.shortNameEn : category.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="font-bold text-ink-900 truncate">{item.brand}</span>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>
              {isEn ? `Source Verified: ${item.verifiedAt}` : `Đã kiểm chứng nguồn: ${item.verifiedAt}`}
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
                  {isEn ? 'Executive Summary' : 'Tóm tắt Cốt lõi (Executive Summary)'}
                </div>
                <p>{displaySummary}</p>
              </div>

              {isEn && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs text-amber-900 font-medium">
                  Note: Detailed case dissection, CMO dilemma options, and Vietnamese market citations below are presented in academic Vietnamese alongside original English Marketing frameworks.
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
                  {isEn ? 'Frameworks:' : 'Mô hình áp dụng:'}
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
                <span>1. Bối cảnh & Bài toán Kinh doanh</span>
              </h2>
              <div
                className="prose prose-sm sm:prose-base max-w-none text-ink-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: item.contextHtml }}
              />
            </section>

            {/* 3. 3-Layer Insight Anatomy */}
            <section id="sec-insight" className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
              <h2 className="text-lg sm:text-xl font-black text-ink-900 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-500" />
                <span>2. Giải phẫu Consumer Insight (3 Lớp)</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase text-ink-700">
                    <Eye className="w-3.5 h-3.5 text-sky-600" />
                    <span>Observation (Quan sát)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                    {item.insightAnatomy.observation}
                  </p>
                </div>

                <div className="rounded-xl bg-amber-50/60 border border-amber-200 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase text-amber-900">
                    <Scale className="w-3.5 h-3.5 text-amber-600" />
                    <span>Tension (Mâu thuẫn)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-800 leading-relaxed">
                    {item.insightAnatomy.tension}
                  </p>
                </div>

                <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase text-emerald-900">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Consumer Truth (Insight)</span>
                  </div>
                  <p
                    className="text-xs sm:text-sm text-ink-900 font-medium leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: item.insightAnatomy.consumerTruth }}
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
                <span>3. Chiến lược & Triển khai Thực thi</span>
              </h2>
              <div
                className="prose prose-sm sm:prose-base max-w-none text-ink-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: item.strategyAndExecutionHtml }}
              />
            </section>

            {/* 6. Quantitative Results & Impact */}
            <section id="sec-results" className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-3">
              <h2 className="text-lg sm:text-xl font-black text-ink-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <span>4. Kết quả Định lượng & Tác động</span>
              </h2>
              <div
                className="prose prose-sm sm:prose-base max-w-none text-ink-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: item.resultsAndImpactHtml }}
              />
            </section>

            {/* 7. Critical Review */}
            <section id="sec-critical" className="bg-white rounded-2xl border border-amber-200/80 p-6 sm:p-7 shadow-xs space-y-3">
              <h2 className="text-lg sm:text-xl font-black text-ink-900 flex items-center gap-2">
                <MessageSquareQuote className="w-5 h-5 text-amber-600" />
                <span>5. Góc nhìn Phản biện & Bài học Hiện đại</span>
              </h2>
              <div
                className="prose prose-sm sm:prose-base max-w-none text-ink-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: item.criticalReviewHtml }}
              />
            </section>

            {/* 8. Student Project Toolkit (Gated by 10 VNE Points) */}
            <div id="sec-toolkit">
              <VneUnlockGate
                itemKey={`case-toolkit-${item.slug}`}
                title={
                  isEn
                    ? `Student Assignment Kit: ${item.brand}`
                    : `Gói Tư liệu Đồ án & Thuyết trình: ${item.brand}`
                }
                description={
                  isEn
                    ? 'Unlock the 5-slide presentation outline, lecturer discussion questions, and APA 7th citation format for this case study.'
                    : 'Mở khóa Gợi ý cấu trúc 5 Slide thuyết trình, Bộ câu hỏi phản biện nhóm và Mẫu trích dẫn APA 7 chuẩn học thuật (tốn 10 VNE Points miễn phí).'
                }
                cost={10}
              >
                <section className="bg-white rounded-2xl border-2 border-emerald-200 p-6 sm:p-7 shadow-xs space-y-5">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <h2 className="text-lg font-black text-ink-900 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-emerald-600" />
                      <span>Gói Tư liệu Đồ án & Thuyết trình Nhóm</span>
                    </h2>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                      Đã mở khóa
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-extrabold text-ink-900">
                      Gợi ý Cấu trúc 5 Slide Thuyết trình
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
                      Câu hỏi Thảo luận & Phản biện trên Lớp
                    </h3>
                    <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-ink-700">
                      {item.studentToolkit.discussionQuestions.map((q) => (
                        <li key={q}>{q}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
                    <div className="text-[11px] font-bold uppercase text-ink-500">
                      Mẫu trích dẫn tham khảo (APA Style)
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
                <span>Nguồn Kiểm chứng & Báo chí Tham khảo</span>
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
                        <span>Nguồn</span>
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
                {isEn ? 'Case Navigation' : 'Cấu trúc Giải phẫu'}
              </div>
              <nav className="space-y-1.5 text-xs font-semibold text-ink-700">
                <a href="#sec-context" className="block py-1 hover:text-brand-600">
                  1. Bối cảnh & Bài toán Kinh doanh
                </a>
                <a href="#sec-insight" className="block py-1 hover:text-brand-600">
                  2. Giải phẫu Insight 3 lớp
                </a>
                <a href="#sec-dilemma" className="block py-1 text-brand-700 font-bold hover:underline">
                  ★ Ghế nóng CMO (+10 VNE)
                </a>
                <a href="#sec-strategy" className="block py-1 hover:text-brand-600">
                  3. Chiến lược & Thực thi
                </a>
                <a href="#sec-results" className="block py-1 hover:text-brand-600">
                  4. Kết quả Định lượng
                </a>
                <a href="#sec-critical" className="block py-1 hover:text-brand-600">
                  5. Góc nhìn Phản biện
                </a>
                <a href="#sec-toolkit" className="block py-1 hover:text-brand-600">
                  6. Gói Tư liệu Đồ án
                </a>
                <a href="#sec-sources" className="block py-1 hover:text-brand-600">
                  7. Nguồn kiểm chứng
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
                  <span>{isEn ? 'Related Learning Resources' : 'Học liệu & Công cụ Liên quan'}</span>
                </div>

                {relatedArticles.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-ink-500">Bài viết lý thuyết</div>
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
                    <div className="text-[11px] font-bold text-ink-500">Công cụ thực hành</div>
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
                <span>{isEn ? 'Browse by Era' : 'Xem theo Thời gian'}</span>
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
                      {isEn ? era.labelEn : era.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Quick Course Categories */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2.5">
              <div className="text-xs font-black uppercase tracking-wider text-ink-900">
                {isEn ? 'Browse by Course' : 'Xem theo Học phần'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CASE_STUDY_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/case-study?cat=${cat.id}`}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-brand-50 text-[11px] font-semibold text-ink-700 hover:text-brand-700 transition-colors"
                  >
                    {isEn ? cat.shortNameEn : cat.shortName}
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
              {isEn ? 'Related Case Studies' : 'Case Study Liên quan Khác'}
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
