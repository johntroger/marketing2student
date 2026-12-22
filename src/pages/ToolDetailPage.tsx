import React, { useMemo, useState } from 'react';
import { useParams, Link, useLocation, Navigate } from 'react-router-dom';
import {
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowLeft,
  Wrench,
  Bot,
  Tag,
  GraduationCap,
  HelpCircle,
  BookOpen,
  ListChecks,
  Copy,
  Check,
  GitCompare,
  Globe,
  Monitor,
  Users,
  Gift,
} from 'lucide-react';
import { marketingTools } from '../data/tools';
import { aiTools } from '../data/aiTools';
import { allPlatformTools } from '../services/platformTools';
import articles from 'virtual:m2s/article-list';
import { ToolCard } from '../components/ToolCard';
import { ArticleCard } from '../components/ArticleCard';
import { ReviewSection } from '../components/ReviewSection';
import { sanitizeHtml } from '../utils/sanitizeHtml';
import { VneUnlockGate } from '../components/VneUnlockGate';
import { getArticleCover } from '../utils/imageGenerator';
import { useSEO } from '../utils/useSEO';
import { normalizeVietnamese } from '../utils/search';
import {
  useTranslation,
  localizeTool,
  localizePricingLabel,
  localizeLevelLabel,
} from '../i18n';

export const ToolDetailPage: React.FC = () => {
  const { lang, isEn, tx } = useTranslation();
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const isAiRoute = location.pathname.startsWith('/ai-tools');
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const matchedMartech = useMemo(() => marketingTools.find((t) => t.slug === slug), [slug]);
  const matchedAi = useMemo(() => aiTools.find((t) => t.slug === slug), [slug]);

  const rawTool = isAiRoute ? (matchedAi || matchedMartech) : (matchedMartech || matchedAi);
  const tool = useMemo(() => (rawTool ? localizeTool(rawTool, lang) : undefined), [rawTool, lang]);

  const isAiHub = Boolean(rawTool?.isAiTool);
  const hubBasePath = isAiHub ? '/ai-tools' : '/cong-cu';
  const hubName = isAiHub
    ? tx({ vi: 'Sàn AI Tools', en: 'AI Tools Hub', zh: 'AI 工具库' })
    : tx({ vi: 'Sàn Công Cụ Marketing', en: 'Marketing Tools Hub', zh: '营销工具库' });

  const relatedTools = useMemo(() => {
    if (!rawTool) return [];
    const pool = rawTool.isAiTool ? aiTools : marketingTools;
    return pool
      .filter((t) => t.categorySlug === rawTool.categorySlug && t.id !== rawTool.id)
      .slice(0, 4);
  }, [rawTool]);

  const relatedAcademicArticles = useMemo(() => {
    if (!rawTool) return [];
    if (rawTool.relatedArticleSlugs && rawTool.relatedArticleSlugs.length > 0) {
      const explicit = articles.filter((a) => rawTool.relatedArticleSlugs?.includes(a.slug));
      if (explicit.length >= 4) return explicit.slice(0, 4);
    }

    const toolCatToArticleCat: Record<string, string> = {
      'vietnam-martech': 'quang-cao-b2b-tang-truong',
      'seo-keyword-research': 'seo-content-marketing',
      'analytics-tracking': 'do-luong-marketing',
      'design-video-ai': 'social-video-marketing',
      'social-ads-research': 'quang-cao-b2b-tang-truong',
      'crm-email-automation': 'ai-marketing',
      'ecommerce-landing-page': 'quang-cao-b2b-tang-truong',
      'market-research-academic': 'thuong-hieu-hanh-vi-khach-hang',
      'performance-ads-affiliate': 'quang-cao-b2b-tang-truong',
      'pr-event-influencer': 'social-video-marketing',
      'b2b-cdp-retention': 'quang-cao-b2b-tang-truong',
      'vietnam-ai-tools': 'ai-marketing',
      'llm-chatbots': 'ai-marketing',
      'ai-research-academic': 'do-luong-marketing',
      'ai-writing-content': 'seo-content-marketing',
      'ai-image-design': 'social-video-marketing',
      'ai-video-avatar': 'social-video-marketing',
      'ai-audio-music': 'social-video-marketing',
      'ai-slides-productivity': 'ai-marketing',
      'ai-coding-agents': 'ai-marketing',
    };

    const targetArticleCat = toolCatToArticleCat[rawTool.categorySlug] || 'ai-marketing';
    const normTokens = rawTool.tags.map((t) => normalizeVietnamese(t));

    const scored = articles.map((art) => {
      let score = 0;
      const hay = normalizeVietnamese(`${art.title} ${art.excerpt} ${art.topic} ${art.tags.join(' ')}`);
      for (const tk of normTokens) {
        if (tk.length >= 2 && hay.includes(tk)) score += 3;
      }
      if (art.categorySlug === targetArticleCat) score += 2;
      if (art.hasPracticalExercise) score += 1;
      return { art, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 4).map((s) => s.art);
  }, [rawTool]);

  const pricingText = rawTool ? localizePricingLabel(rawTool.pricing, lang) : '';
  const levelText = rawTool ? localizeLevelLabel(rawTool.level, lang) : '';

  const aeoDirectAnswer = useMemo(() => {
    if (!tool || !rawTool) return '';
    return (
      tool.whatIsIt ||
      tx({
        vi: `${tool.name} là ${tool.tagline.toLowerCase()}. ${tool.excerpt} Công cụ thuộc nhóm ${tool.category}, hoạt động theo mô hình ${tool.pricing} (${tool.pricingDetail}) với độ khó ở mức ${tool.level}.`,
        en: `${tool.name} (${tool.tagline}) belongs to ${tool.category}, operating on a ${pricingText} model (${tool.pricingDetail}) at a ${levelText} difficulty level.`,
        zh: `${tool.name}（${tool.tagline}）属于${tool.category}类别，采用${pricingText}模式（${tool.pricingDetail}），上手难度为${levelText}。`,
      })
    );
  }, [tool, rawTool, tx, pricingText, levelText]);

  const howToSteps = useMemo(() => {
    if (!tool) return [];
    if (tool.quickSteps && tool.quickSteps.length > 0) return tool.quickSteps;
    return [
      tx({
        vi: `Truy cập trang chủ chính thức của ${tool.name} tại ${tool.officialUrl} và khởi tạo tài khoản (${tool.pricing}).`,
        en: `Visit the official website of ${tool.name} at ${tool.officialUrl} and create an account (${pricingText}).`,
        zh: `访问 ${tool.name} 官方网站 ${tool.officialUrl} 并创建账户（${pricingText}）。`,
      }),
      tx({
        vi: `Thiết lập dự án đầu tiên theo mục tiêu nhóm: ${tool.useCases[0] || tool.tagline}.`,
        en: `Set up your first project around your goal: ${tool.useCases[0] || tool.tagline}.`,
        zh: `围绕目标创建首个项目：${tool.useCases[0] || tool.tagline}。`,
      }),
      tx({
        vi: `Áp dụng lời khuyên thực chiến: ${tool.studentTip}`,
        en: `Apply the practical student tip: ${tool.studentTip}`,
        zh: `参考实战建议：${tool.studentTip}`,
      }),
      tx({
        vi: `Trích xuất báo cáo hoặc kết quả đầu ra để đối chiếu KPI và trình bày trong đồ án / bài nghiên cứu.`,
        en: `Export reports or outputs to verify KPIs and present them in your project or research paper.`,
        zh: `导出报告或结果以对照 KPI，并用于课程项目或研究报告展示。`,
      }),
    ];
  }, [tool, tx, pricingText]);

  const faqList = useMemo(() => {
    if (!tool) return [];
    if (tool.faqs && tool.faqs.length > 0) return tool.faqs;
    return [
      {
        q: tx({
          vi: `${tool.name} là gì và sinh viên dùng vào việc gì?`,
          en: `What is ${tool.name} and how do students use it?`,
          zh: `${tool.name} 是什么？学生通常如何使用它？`,
        }),
        a: tx({
          vi: `${aeoDirectAnswer} Trong học tập và dự án thực tế, sinh viên thường dùng ${tool.name} để: ${tool.useCases.join(' ')}`,
          en: `${aeoDirectAnswer} In coursework and real projects, students typically use ${tool.name} for: ${tool.useCases.join(' ')}`,
          zh: `${aeoDirectAnswer} 在学习与实际项目中，学生通常用 ${tool.name} 来：${tool.useCases.join(' ')}`,
        }),
      },
      {
        q: tx({
          vi: `${tool.name} có miễn phí không? Chi phí và giới hạn bản miễn phí như thế nào?`,
          en: `Is ${tool.name} free? What are its pricing and free-tier limits?`,
          zh: `${tool.name} 免费吗？定价与免费版限制如何？`,
        }),
        a: tx({
          vi: `${tool.name} áp dụng mô hình ${tool.pricing} (${tool.pricingDetail}). Tuy nhiên cần lưu ý giới hạn: ${tool.limitations}`,
          en: `${tool.name} uses a ${pricingText} model (${tool.pricingDetail}). Note the following limits: ${tool.limitations}`,
          zh: `${tool.name} 采用${pricingText}模式（${tool.pricingDetail}）。需注意以下限制：${tool.limitations}`,
        }),
      },
      {
        q: tx({
          vi: `Mẹo sử dụng ${tool.name} hiệu quả nhất khi làm đồ án / nghiên cứu là gì?`,
          en: `What is the best tip for using ${tool.name} in projects or research?`,
          zh: `在课程项目或研究中使用 ${tool.name} 的最佳技巧是什么？`,
        }),
        a: `${tool.studentTip}`,
      },
    ];
  }, [tool, aeoDirectAnswer, tx, pricingText]);

  const coverUrl = tool
    ? getArticleCover({
        title: tool.name,
        category: tool.category,
        topic: tool.tagline,
        readTime: pricingText,
      })
    : '';

  const canonicalUrl = tool
    ? `https://marketing2student.com${hubBasePath}/${tool.slug}`
    : `https://marketing2student.com${isAiRoute ? '/ai-tools' : '/cong-cu'}`;

  const toolJsonLd = useMemo(() => {
    if (!tool || !rawTool) return [];
    const pageUrl = `https://marketing2student.com${hubBasePath}/${tool.slug}`;
    const hasFreeTier =
      rawTool.pricing === 'Miễn phí 100%' || rawTool.pricing === 'Mã nguồn mở' || rawTool.pricing === 'Freemium';
    const software: Record<string, any> = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: tool.name,
      description: aeoDirectAnswer || tool.excerpt,
      url: tool.officialUrl,
      applicationCategory: rawTool.isAiTool ? 'AI Application' : 'BusinessApplication',
      applicationSubCategory: tool.category,
      operatingSystem: tool.platforms || 'Web',
      keywords: tool.tags.join(', '),
      inLanguage: tool.vietnameseSupport ? ['vi', 'en'] : undefined,
      mainEntityOfPage: pageUrl,
      dateModified: rawTool.verifiedAt,
    };
    if (hasFreeTier) {
      software.offers = {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        description: tool.pricingDetail,
      };
    }
    const breadcrumb = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }), item: 'https://marketing2student.com/' },
        { '@type': 'ListItem', position: 2, name: hubName, item: `https://marketing2student.com${hubBasePath}` },
        {
          '@type': 'ListItem',
          position: 3,
          name: tool.category,
          item: `https://marketing2student.com${hubBasePath}?cat=${tool.categorySlug}`,
        },
        { '@type': 'ListItem', position: 4, name: tool.name, item: pageUrl },
      ],
    };
    // FAQ is rendered outside the VNE unlock gate, so it matches visible content.
    const faqPage = faqList.length
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqList.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }
      : null;
    return [software, breadcrumb, ...(faqPage ? [faqPage] : [])];
  }, [tool, rawTool, hubBasePath, hubName, tx, aeoDirectAnswer, faqList]);

  useSEO({
    title: tool
      ? tx({
          vi: `${tool.name} Là Gì? Đánh Giá, Chi Phí & Hướng Dẫn Thực Hành Cho Sinh Viên | Marketing2Student`,
          en: `${tool.name} Review, Pricing & Student Guide | Marketing2Student`,
          zh: `${tool.name} 评测、定价与学生实用指南 | Marketing2Student`,
        })
      : tx({
          vi: 'Chi tiết công cụ | Marketing2Student',
          en: 'Tool Details | Marketing2Student',
          zh: '工具详情 | Marketing2Student',
        }),
    description: tool
      ? tx({
          vi: `${tool.name}: ${tool.excerpt} Xem chi tiết bảng giá (${tool.pricing}), ưu nhược điểm, quy trình 4 bước thực hành và mẹo áp dụng.`,
          en: `${tool.name}: ${tool.excerpt} Explore pricing (${pricingText}), pros & limitations, 4-step workflow, and student tips.`,
          zh: `${tool.name}：${tool.excerpt} 查看定价（${pricingText}）、优缺点、四步实操流程与使用技巧。`,
        })
      : tx({
          vi: 'Thông số, chi phí và ứng dụng thực tế của công cụ.',
          en: 'Tool specifications, pricing, and practical marketing workflows.',
          zh: '工具规格、定价与实际营销工作流。',
        }),
    canonicalUrl,
    ogImage: coverUrl,
    ogType: 'article',
    publishedTime: tool?.verifiedAt,
    modifiedTime: tool?.verifiedAt,
    jsonLdSchemas: toolJsonLd,
  });

  if (slug && !isAiRoute && !matchedMartech && matchedAi) {
    return <Navigate to={`/ai-tools/${slug}`} replace />;
  }
  if (slug && isAiRoute && !matchedAi && matchedMartech) {
    return <Navigate to={`/cong-cu/${slug}`} replace />;
  }

  const handleCopyPrompt = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const resolveAlternativeLink = (altSlug?: string) => {
    if (!altSlug) return null;
    const found = allPlatformTools.find((item) => item.slug === altSlug);
    if (!found) return null;
    return found.isAiTool ? `/ai-tools/${found.slug}` : `/cong-cu/${found.slug}`;
  };

  if (!tool || !rawTool) {
    return (
      <div className="bg-surface-100 min-h-[70vh] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white p-12 rounded-2xl shadow-soft border border-slate-200">
            {isAiRoute ? (
              <Bot className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            ) : (
              <Wrench className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            )}
            <h2 className="text-xl font-bold text-ink-900">
              {tx({ vi: 'Không tìm thấy công cụ', en: 'Tool Not Found', zh: '未找到该工具' })}
            </h2>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/ai-tools"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-600 text-white text-xs font-bold uppercase"
              >
                <Bot className="w-4 h-4" />
                <span>{tx({ vi: 'Về Sàn AI Tools', en: 'Back to AI Tools Hub', zh: '返回 AI 工具库' })}</span>
              </Link>
              <Link
                to="/cong-cu"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-ink-900 text-xs font-bold uppercase"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{tx({ vi: 'Về Sàn Công Cụ Marketing', en: 'Back to Martech Hub', zh: '返回营销工具库' })}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-100 min-h-screen py-6 text-ink-900">
      <div className="w-full px-4 sm:px-6 lg:px-10 space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-ink-500 flex-wrap">
          <Link to="/" className="text-brand-600 hover:underline">
            {tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}
          </Link>
          <span>›</span>
          <Link to={hubBasePath} className="text-brand-600 hover:underline font-semibold">
            {hubName}
          </Link>
          <span>›</span>
          <Link to={`${hubBasePath}?cat=${tool.categorySlug}`} className="text-brand-600 hover:underline">
            {tool.category}
          </Link>
          <span>›</span>
          <span className="text-ink-900 font-bold">{tool.name}</span>
        </nav>

        {/* 1. Main Hero & Entity Datasheet Card */}
        <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <img src={coverUrl} alt={tool.name} className="w-full h-full object-cover" />
              </div>

              <div className="p-4 rounded-xl bg-brand-50/70 border border-brand-200 text-xs space-y-1.5">
                <div className="font-bold text-ink-900 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-brand-600 shrink-0" />
                  <span>{tx({ vi: 'Lời khuyên thực chiến cho Sinh viên (Student Tip):', en: 'Practical Student Pro-Tip:', zh: '学生实战建议（Student Tip）：' })}</span>
                </div>
                <p className="text-ink-700 leading-relaxed">{tool.studentTip}</p>
              </div>

              {tool.studentPerk && (
                <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs space-y-1.5">
                  <div className="font-bold text-emerald-950 flex items-center gap-1.5">
                    <Gift className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{tx({ vi: 'Đặc quyền Miễn phí & Ưu đãi Giáo dục (.edu.vn):', en: 'Free Tier & Education (.edu.vn) Perks:', zh: '免费版与教育（.edu.vn）权益：' })}</span>
                  </div>
                  <p className="text-emerald-900/90 leading-relaxed">{tool.studentPerk}</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-brand-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded flex items-center gap-1">
                  {isAiHub ? <Bot className="w-3.5 h-3.5" /> : <Wrench className="w-3.5 h-3.5" />}
                  <span>{tool.category}</span>
                </span>
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold px-2.5 py-0.5 rounded flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{tx({ vi: `Thẩm định EEAT • Cập nhật: ${tool.verifiedAt}`, en: `EEAT Verified • Updated: ${tool.verifiedAt}`, zh: `EEAT 已审核 • 更新于：${tool.verifiedAt}` })}</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">
                {tx({
                  vi: `${tool.name} — Đánh Giá, Chi Phí & Hướng Dẫn Thực Hành`,
                  en: `${tool.name} — Review, Pricing & Practical Guide`,
                  zh: `${tool.name} — 评测、定价与实用指南`,
                })}
              </h1>
              <p className="text-sm font-semibold text-brand-700">{tool.tagline}</p>

              <div className="bg-slate-50 border-l-4 border-brand-600 rounded-r-xl p-4 space-y-1">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-brand-700">
                  {tx({
                    vi: `Tóm tắt định nghĩa cốt lõi (${tool.name} là gì?)`,
                    en: `Core Definition (What is ${tool.name}?)`,
                    zh: `核心定义（${tool.name} 是什么？）`,
                  })}
                </div>
                <p className="text-xs sm:text-sm text-ink-800 leading-relaxed font-medium">{aeoDirectAnswer}</p>
              </div>

              <div className="bg-white border border-slate-200/90 rounded-xl divide-y divide-slate-100 text-xs">
                <div className="grid grid-cols-12 gap-2 p-3 items-center">
                  <span className="col-span-4 text-ink-500 font-medium flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                    <span>{tx({ vi: 'Mô hình chi phí:', en: 'Pricing Model:', zh: '定价模式：' })}</span>
                  </span>
                  <span className="col-span-8 font-bold text-ink-900">
                    {pricingText} — <span className="font-normal text-ink-700">{tool.pricingDetail}</span>
                  </span>
                </div>

                <div className="grid grid-cols-12 gap-2 p-3 items-center">
                  <span className="col-span-4 text-ink-500 font-medium flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                    <span>{tx({ vi: 'Độ khó tiếp cận:', en: 'Difficulty:', zh: '上手难度：' })}</span>
                  </span>
                  <span className="col-span-8 font-semibold text-ink-800">{levelText}</span>
                </div>

                <div className="grid grid-cols-12 gap-2 p-3 items-center">
                  <span className="col-span-4 text-ink-500 font-medium flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                    <span>{tx({ vi: 'Phù hợp nhất cho:', en: 'Best suited for:', zh: '最适合人群：' })}</span>
                  </span>
                  <span className="col-span-8 text-ink-800">
                    {tool.bestFor ||
                      tx({
                        vi: 'Sinh viên đại học, nhà nghiên cứu và chuyên viên Marketing thực chiến.',
                        en: 'University students, academic researchers, and marketing practitioners.',
                        zh: '大学生、学术研究者与实战营销人员。',
                      })}
                  </span>
                </div>

                <div className="grid grid-cols-12 gap-2 p-3 items-center">
                  <span className="col-span-4 text-ink-500 font-medium flex items-center gap-1.5">
                    <Monitor className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                    <span>{tx({ vi: 'Nền tảng hỗ trợ:', en: 'Platforms:', zh: '支持平台：' })}</span>
                  </span>
                  <span className="col-span-8 text-ink-800">{tool.platforms || 'Web Browser (Cloud SaaS)'}</span>
                </div>

                <div className="grid grid-cols-12 gap-2 p-3 items-center">
                  <span className="col-span-4 text-ink-500 font-medium flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                    <span>{tx({ vi: 'Hỗ trợ Tiếng Việt:', en: 'Language Support:', zh: '语言支持：' })}</span>
                  </span>
                  <span className="col-span-8 text-ink-800">
                    {tool.vietnameseSupport ||
                      tx({
                        vi: 'Hỗ trợ tốt dữ liệu và ký tự tiếng Việt.',
                        en: 'Supports UTF-8 multilingual prompts and datasets.',
                        zh: '支持 UTF-8 多语言提示词与数据集。',
                      })}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {tool.tags.map((tag) => (
                  <Link
                    key={tag}
                    to={`${hubBasePath}?q=${encodeURIComponent(tag)}`}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 hover:bg-brand-50 text-ink-700"
                  >
                    <Tag className="w-3 h-3 text-brand-600" />
                    <span>{tag}</span>
                  </Link>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={tool.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xs transition-colors"
                >
                  <span>{tx({ vi: `Mở Trang Chủ ${tool.name}`, en: `Visit ${tool.name}`, zh: `访问 ${tool.name} 官网` })}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <Link
                  to={`${hubBasePath}?cat=${tool.categorySlug}`}
                  className="px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-ink-800 font-semibold text-xs transition-colors"
                >
                  {tx({ vi: 'So sánh công cụ cùng nhóm', en: 'Compare similar tools', zh: '对比同类工具' })}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Unlockable Deep Guide */}
        <VneUnlockGate
          itemKey={`tool:${tool.slug}`}
          title={tool.name}
          description={tx({
            vi: `Sử dụng 10 VNE Points để mở khóa hướng dẫn thực hành ${howToSteps.length} bước, ưu/nhược điểm, mẫu câu lệnh Prompt thực chiến và so sánh đối thủ của ${tool.name}.`,
            en: `Spend 10 VNE Points to unlock the ${howToSteps.length}-step practical workflow, pros & limitations, sample prompts, and competitor comparisons for ${tool.name}.`,
            zh: `消耗 10 VNE Points 解锁 ${tool.name} 的 ${howToSteps.length} 步实操流程、优缺点分析、实用 Prompt 示例与竞品对比。`,
          })}
        >
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft space-y-3">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-600" />
                  <span>{tx({ vi: 'Ứng dụng thực tế vào Học tập & Đồ án', en: 'Practical Use Cases & Coursework', zh: '学习与课程项目应用场景' })}</span>
                </h2>
                <ul className="space-y-2.5 text-xs text-ink-700 leading-relaxed">
                  {tool.useCases.map((u, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft space-y-3">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{tx({ vi: 'Ưu điểm nổi bật', en: 'Key Strengths', zh: '核心优势' })}</span>
                </h2>
                <ul className="space-y-2.5 text-xs text-ink-700 leading-relaxed">
                  {tool.pros.map((p, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50/60 rounded-2xl border border-amber-200 p-6 shadow-soft space-y-3">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>{tx({ vi: 'Giới hạn cần biết trước', en: 'Known Limitations', zh: '已知局限性' })}</span>
                </h2>
                <p className="text-xs text-amber-900/90 leading-relaxed">{tool.limitations}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className={`${(!isEn && tool.samplePromptOrTask) || (!isEn && tool.alternatives && tool.alternatives.length > 0) ? 'lg:col-span-7' : 'lg:col-span-12'} bg-white rounded-2xl border border-slate-200 p-6 shadow-soft space-y-4`}>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
                    <ListChecks className="w-5 h-5 text-brand-600" />
                    <span>
                      {tx({
                        vi: `Quy Trình ${howToSteps.length} Bước Thực Hành Nhanh (${tool.name})`,
                        en: `${howToSteps.length}-Step Quick-Start Workflow (${tool.name})`,
                        zh: `${tool.name} 的 ${howToSteps.length} 步快速上手流程`,
                      })}
                    </span>
                  </h2>
                  <span className="text-[10px] font-bold uppercase bg-brand-50 text-brand-700 border border-brand-200 px-2 py-0.5 rounded">
                    HowTo Schema
                  </span>
                </div>

                <ol className="space-y-3">
                  {howToSteps.map((step, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 text-xs sm:text-sm text-ink-800 leading-relaxed"
                    >
                      <span className="w-6 h-6 rounded-lg bg-brand-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {!isEn && (tool.samplePromptOrTask || (tool.alternatives && tool.alternatives.length > 0)) && (
                <div className="lg:col-span-5 space-y-5">
                  {tool.samplePromptOrTask && (
                    <div className="bg-gradient-to-br from-[#1c244b] to-[#046bd2] text-white rounded-2xl p-6 shadow-soft space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-white/15 px-2.5 py-0.5 rounded">
                          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                          <span>BÀI TẬP / MẪU CÂU LỆNH THỰC HÀNH</span>
                        </span>
                        <button
                          onClick={() => handleCopyPrompt(tool.samplePromptOrTask!)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded-lg transition-colors"
                        >
                          {copiedPrompt ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedPrompt ? 'Đã chép' : 'Sao chép'}</span>
                        </button>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-100 leading-relaxed bg-black/20 p-4 rounded-xl border border-white/15 font-mono">
                        {tool.samplePromptOrTask}
                      </p>
                    </div>
                  )}

                  {tool.alternatives && tool.alternatives.length > 0 && (
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft space-y-3">
                      <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
                        <GitCompare className="w-4 h-4 text-brand-600" />
                        <span>Đặt Lên Bàn Cân So Sánh (Alternatives)</span>
                      </h2>
                      <div className="space-y-2.5">
                        {tool.alternatives.map((alt, idx) => {
                          const altUrl = resolveAlternativeLink(alt.slug);
                          return (
                            <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                              <div className="font-bold text-ink-900 flex items-center justify-between">
                                <span>So với {alt.name}</span>
                                {altUrl && (
                                  <Link to={altUrl} className="text-[11px] text-brand-600 hover:underline font-semibold">
                                    Xem công cụ ›
                                  </Link>
                                )}
                              </div>
                              <p className="text-ink-600 leading-relaxed">{alt.comparison}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {!isEn && tool.contentHtml && (
              <article className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 sm:p-8 lg:p-10">
                <div
                  className="article-prose text-sm sm:text-base text-ink-800 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(tool.contentHtml) }}
                />
              </article>
            )}
          </div>
        </VneUnlockGate>

        {/* 5. AEO FAQ */}
        <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between bg-slate-50 p-3 rounded border-l-4 border-brand-600">
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-ink-900">
              {tx({
                vi: `CÂU HỎI THƯỜNG GẶP VỀ ${tool.name.toUpperCase()} (AEO / GEO FAQ)`,
                en: `FREQUENTLY ASKED QUESTIONS ABOUT ${tool.name.toUpperCase()} (AEO / GEO FAQ)`,
                zh: `关于 ${tool.name.toUpperCase()} 的常见问题（AEO / GEO FAQ）`,
              })}
            </h2>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded hidden sm:inline">
              FAQPage JSON-LD
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {faqList.map((f, fIdx) => (
              <div key={fIdx} className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 text-xs">
                <h3 className="font-bold text-ink-900 flex items-start gap-2 text-xs sm:text-sm">
                  <HelpCircle className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>{f.q}</span>
                </h3>
                <p className="mt-2 text-ink-600 pl-6 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Related Articles */}
        {relatedAcademicArticles.length > 0 && (
          <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-brand-600" />
                <span>
                  {tx({
                    vi: 'BÀI VIẾT HỌC THUẬT & BÀI TẬP ỨNG DỤNG LIÊN QUAN',
                    en: 'RELATED APPLIED & ACADEMIC ARTICLES',
                    zh: '相关学术与实战文章',
                  })}
                </span>
              </h2>
              <Link to="/blog" className="text-xs text-brand-600 font-bold hover:underline">
                {tx({
                  vi: `Xem kho ${articles.length} bài viết ›`,
                  en: `Browse all ${articles.length} articles ›`,
                  zh: `浏览全部 ${articles.length} 篇文章 ›`,
                })}
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {relatedAcademicArticles.map((art) => (
                <ArticleCard key={art.id} article={art} />
              ))}
            </div>
          </div>
        )}

        {/* 7. Lecturer Bio Bar */}
        <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src="/logo.jpg"
              alt="Tung Tran, MBA"
              className="w-14 h-14 rounded-2xl object-cover border-2 border-brand-200 shadow-xs shrink-0"
            />
            <div>
              <h3 className="font-extrabold text-ink-900 text-sm sm:text-base flex items-center gap-1.5">
                <span>
                  {tx({
                    vi: 'Thẩm định chuyên môn: ThS. Trần Thanh Tùng (MBA)',
                    en: 'Reviewed by: Tung Tran, MBA',
                    zh: '专业审核：Tran Thanh Tung (MBA)',
                  })}
                </span>
                <CheckCircle2 className="w-4 h-4 text-brand-600" />
              </h3>
              <p className="text-xs text-ink-600 mt-0.5">
                {tx({
                  vi: 'Giảng viên Marketing • Trường Đại học Nguyễn Tất Thành (NTTU) • Chủ biên hệ sinh thái học thuật VNEconomics & Marketing2Student',
                  en: 'Marketing Lecturer • Nguyen Tat Thanh University (NTTU) • Founder of VNEconomics & Marketing2Student',
                  zh: '市场营销讲师 • 阮必成大学（NTTU）• VNEconomics 与 Marketing2Student 学术生态创始人',
                })}
              </p>
            </div>
          </div>
          <Link
            to="/gioi-thieu"
            className="px-4 py-2 rounded-xl border border-brand-600 text-brand-700 bg-brand-50 text-xs font-bold hover:bg-brand-100 transition-colors shrink-0 text-center"
          >
            {tx({ vi: 'Tiêu chuẩn thẩm định EEAT', en: 'EEAT Editorial Standards', zh: 'EEAT 审核标准' })}
          </Link>
        </div>

        {/* 8. Community Discussion */}
        <ReviewSection
          articleSlug={`tool_${tool.slug}`}
          articleTitle={tx({ vi: `Công cụ: ${tool.name}`, en: `Tool: ${tool.name}`, zh: `工具：${tool.name}` })}
        />

        {/* 9. Related Tools */}
        {relatedTools.length > 0 && (
          <div className="space-y-3 pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-ink-900">
                {tx({
                  vi: `CÔNG CỤ CÙNG NHÓM (${tool.category})`,
                  en: `MORE IN ${tool.category}`,
                  zh: `同类工具推荐（${tool.category}）`,
                })}
              </h3>
              <Link to={`${hubBasePath}?cat=${tool.categorySlug}`} className="text-xs text-brand-600 font-bold hover:underline">
                {tx({ vi: 'Xem tất cả ›', en: 'View all ›', zh: '查看全部 ›' })}
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {relatedTools.map((rel) => (
                <ToolCard key={rel.id} tool={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
