import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ExternalLink,
  ArrowLeft,
  Building2,
  MapPin,
  Users,
  Calendar,
  Globe2,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  Tag,
  Briefcase,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import catalogStats from '../data/catalogStats.json';
import { useContentDetail, type ContentDetail } from '../services/contentDetail';
import { ContentDetailStatus } from '../components/ContentDetailStatus';
import { AgencyCard, AgencyLogo } from '../components/AgencyCard';
import { ReviewSection } from '../components/ReviewSection';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import { getAgencyZhOverride } from '../i18n/staticContentOverrides';

export const AgencyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const detail = useContentDetail('agency', slug);

  if (detail.status === 'ready') return <AgencyDetailView data={detail.data} />;
  if (detail.status === 'missing') return <AgencyDetailView />;
  return (
    <div className="bg-surface-100 min-h-[60vh] py-16">
      <div className="max-w-4xl mx-auto px-4">
        <ContentDetailStatus onRetry={detail.status === 'error' ? detail.retry : undefined} />
      </div>
    </div>
  );
};

type AgencyDetailData = Extract<ContentDetail<'agency'>, { status: 'ready' }>['data'];

/** Không có `data` nghĩa là không tìm thấy agency. */
const AgencyDetailView: React.FC<{ data?: AgencyDetailData }> = ({ data }) => {
  const { isEn, isZh, tx } = useTranslation();
  const agency = data?.item;
  const relatedAgencies = data?.relatedAgencies ?? [];
  const relatedArticles = data?.relatedArticles ?? [];
  const relatedCases = data?.relatedCases ?? [];

  const canonicalUrl = agency
    ? `https://marketing2student.com/san-agency/${agency.slug}`
    : 'https://marketing2student.com/san-agency';

  const jsonLd = useMemo(() => {
    if (!agency) return [];
    const org: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: agency.name,
      description: isEn ? agency.descriptionEn : agency.description,
      url: agency.officialUrl,
      mainEntityOfPage: canonicalUrl,
      foundingDate: agency.foundedYear ? String(agency.foundedYear) : undefined,
      areaServed: 'VN',
      address: {
        '@type': 'PostalAddress',
        addressLocality: isEn ? agency.headquartersEn : agency.headquarters,
        addressCountry: 'VN',
      },
      knowsAbout: isEn ? agency.servicesEn : agency.services,
    };

    const breadcrumb = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }), item: 'https://marketing2student.com/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: tx({ vi: 'Sàn Agency Việt Nam', en: 'Vietnam Agency Directory', zh: '越南 Agency 名录' }),
          item: 'https://marketing2student.com/san-agency',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: isEn ? agency.categoryEn : agency.category,
          item: `https://marketing2student.com/san-agency?cat=${agency.categorySlug}`,
        },
        { '@type': 'ListItem', position: 4, name: agency.name, item: canonicalUrl },
      ],
    };

    return [org, breadcrumb];
  }, [agency, canonicalUrl, isEn]);

  useSEO({
    title: agency
      ? tx({
          vi: `${agency.name} — Giới Thiệu, Dịch Vụ, Thực Tập & Link Website | Sàn Agency Marketing2Student`,
          en: `${agency.name} — ${agency.categoryEn} Agency in Vietnam | Marketing2Student`,
          zh: `${agency.name} — 越南 ${agency.categoryEn} 代理商 | Marketing2Student`,
        })
      : tx({
          vi: 'Không tìm thấy Agency | Sàn Agency Marketing2Student',
          en: 'Agency Not Found | Marketing2Student',
          zh: '未找到该 Agency | Marketing2Student',
        }),
    description: agency
      ? tx({
          vi: `${agency.name}: ${agency.excerpt} Xem chi tiết dịch vụ thế mạnh, khách hàng tiêu biểu, cơ hội thực tập cho sinh viên và link website chính thức.`,
          en: `${agency.name}: ${agency.excerptEn} Explore services, notable clients, internship opportunities, and visit the official website.`,
          zh: `${agency.name}：${agency.excerptZh || agency.excerptEn} 查看核心服务、代表客户、实习机会与官网链接。`,
        })
      : tx({
          vi: 'Khám phá các công ty Agency truyền thông, quảng cáo và marketing hàng đầu Việt Nam.',
          en: 'Explore Vietnam’s leading marketing and advertising agencies.',
          zh: '探索越南领先的市场营销与广告代理商。',
        }),
    canonicalUrl,
    jsonLdSchemas: jsonLd,
  });

  if (!agency) {
    return (
      <div className="bg-surface-100 min-h-[60vh] flex items-center justify-center px-4 py-16">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 max-w-md w-full text-center space-y-4 shadow-soft">
          <Building2 className="w-12 h-12 text-slate-300 mx-auto" />
          <h1 className="text-xl font-black text-ink-900">
            {tx({ vi: 'Không tìm thấy Agency này', en: 'Agency Not Found', zh: '未找到该 Agency' })}
          </h1>
          <p className="text-xs text-ink-600 leading-relaxed">
            {tx({
              vi: 'Hồ sơ agency bạn tìm có thể chưa tồn tại hoặc đã thay đổi đường dẫn. Hãy quay lại Sàn Agency để tra cứu.',
              en: 'The agency profile may have been moved or removed. Browse all verified agencies in our directory.',
              zh: '该 Agency 档案可能已迁移或删除，请返回 Agency 目录浏览全部机构。',
            })}
          </p>
          <Link
            to="/san-agency"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{tx({ vi: 'Quay lại Sàn Agency', en: 'Back to Agency Directory', zh: '返回 Agency 目录' })}</span>
          </Link>
        </div>
      </div>
    );
  }

  const zhOv = isZh && agency ? getAgencyZhOverride(agency.slug) : undefined;
  const categoryLabel = isZh
    ? zhOv?.category || agency.categoryZh || agency.categoryEn
    : isEn
      ? agency.categoryEn
      : agency.category;
  const tagline = isZh
    ? zhOv?.tagline || agency.taglineZh || agency.taglineEn
    : isEn
      ? agency.taglineEn
      : agency.tagline;
  const description = isZh
    ? zhOv?.description || agency.descriptionZh || agency.descriptionEn
    : isEn
      ? agency.descriptionEn
      : agency.description;
  const services = isZh
    ? zhOv?.services || agency.servicesZh || agency.servicesEn
    : isEn
      ? agency.servicesEn
      : agency.services;
  const strengths = isZh
    ? zhOv?.strengths || agency.strengthsZh || agency.strengthsEn
    : isEn
      ? agency.strengthsEn
      : agency.strengths;
  const studentOpportunity = isZh
    ? zhOv?.studentOpportunity || agency.studentOpportunityZh || agency.studentOpportunityEn
    : isEn
      ? agency.studentOpportunityEn
      : agency.studentOpportunity;
  const hq = isZh
    ? zhOv?.headquarters || agency.headquartersZh || agency.headquartersEn
    : isEn
      ? agency.headquartersEn
      : agency.headquarters;
  const agencyTypeLabel = zhOv ? zhOv.agencyType : agency.agencyType;

  let displayHost = agency.officialUrl;
  try {
    displayHost = new URL(agency.officialUrl).hostname.replace(/^www\./, '');
  } catch {
    /* keep raw url */
  }

  return (
    <div className="bg-surface-100 min-h-screen pb-16 text-ink-900">
      {/* Top Hero Header */}
      <div className="bg-white border-b border-slate-200/90 py-6 sm:py-8 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-ink-500 mb-4" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-brand-600 transition-colors">
              {tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link to="/san-agency" className="hover:text-brand-600 transition-colors">
              {tx({ vi: 'Sàn Agency', en: 'Agency Directory', zh: 'Agency 目录' })}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link
              to={`/san-agency?cat=${agency.categorySlug}`}
              className="hover:text-brand-600 transition-colors"
            >
              {categoryLabel}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-ink-900">{agency.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
            <div className="flex items-start gap-4">
              <AgencyLogo name={agency.name} slug={agency.slug} url={agency.officialUrl} size="lg" />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Link
                    to={`/san-agency?cat=${agency.categorySlug}`}
                    className="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-[11px] font-bold hover:bg-brand-100 transition-colors"
                  >
                    {categoryLabel}
                  </Link>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-ink-700 text-[11px] font-bold">
                    {agencyTypeLabel}
                  </span>
                  {agency.featured && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-600 text-white text-[11px] font-bold">
                      <Sparkles className="w-3 h-3" />
                      {tx({ vi: 'Nổi bật', en: 'Featured', zh: '精选' })}
                    </span>
                  )}
                  {agency.hiringInterns && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 text-[11px] font-bold">
                      <GraduationCap className="w-3 h-3" />
                      {tx({ vi: 'Có tuyển Thực tập', en: 'Hiring Interns', zh: '招收实习生' })}
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-ink-900 tracking-tight">
                  {agency.name}
                </h1>
                <p className="text-sm text-ink-600 leading-relaxed max-w-2xl">{tagline}</p>
              </div>
            </div>

            {/* Primary CTA: Official Website */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
              <a
                href={agency.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors"
              >
                <Globe2 className="w-4 h-4" />
                <span>{tx({ vi: 'Truy cập Website Chính thức', en: 'Visit Official Website', zh: '访问官方网站' })}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <span className="text-[11px] text-ink-500 text-center flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>{displayHost}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left 2 Columns: Overview, Services, Strengths, Student Career Guide */}
          <div className="lg:col-span-2 space-y-5">
            {/* Overview */}
            <section className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-soft space-y-3">
              <h2 className="text-base sm:text-lg font-extrabold text-ink-900 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-brand-600" />
                <span>
                  {tx({
                    vi: `Giới thiệu tổng quan về ${agency.name}`,
                    en: `About ${agency.name}`,
                    zh: `关于 ${agency.name}`,
                  })}
                </span>
              </h2>
              <p className="text-sm text-ink-700 leading-relaxed">{description}</p>
            </section>

            {/* Core Services */}
            <section className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-soft space-y-3.5">
              <h2 className="text-base sm:text-lg font-extrabold text-ink-900 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-brand-600" />
                <span>{tx({ vi: 'Dịch vụ & Năng lực Cốt lõi', en: 'Core Services & Capabilities', zh: '核心服务与能力' })}</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {services.map((srv) => (
                  <span
                    key={srv}
                    className="px-3 py-1.5 rounded-xl bg-brand-50/80 text-brand-800 border border-brand-200/80 text-xs font-bold"
                  >
                    {srv}
                  </span>
                ))}
              </div>
            </section>

            {/* Key Strengths */}
            <section className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-soft space-y-3.5">
              <h2 className="text-base sm:text-lg font-extrabold text-ink-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>{tx({ vi: 'Thế mạnh Nổi bật & Dấu ấn Thị trường', en: 'Key Strengths & Market Reputation', zh: '核心优势与市场口碑' })}</span>
              </h2>
              <ul className="space-y-2.5">
                {strengths.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Student Internship & Career Tip */}
            <section className="bg-gradient-to-br from-brand-50 via-white to-teal-50/60 border border-brand-200/90 rounded-2xl p-5 sm:p-6 shadow-soft space-y-2.5">
              <h2 className="text-base sm:text-lg font-extrabold text-ink-900 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-teal-600" />
                <span>
                  {tx({
                    vi: 'Góc Sinh Viên: Cơ hội Thực tập & Định hướng Nghề nghiệp',
                    en: 'Internship & Career Tips for Students',
                    zh: '学生专栏：实习机会与职业发展建议',
                  })}
                </span>
              </h2>
              <p className="text-sm text-ink-700 leading-relaxed">{studentOpportunity}</p>
            </section>

            {/* Community Reviews & Discussion */}
            <ReviewSection articleSlug={`agency-${agency.slug}`} articleTitle={agency.name} variant="agency" />
          </div>

          {/* Right Sidebar: Quick Facts Card */}
          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-soft space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 pb-2.5 border-b border-slate-100">
                {tx({ vi: 'Thông Tin Nhanh Agency', en: 'Agency Profile Summary', zh: '机构速览' })}
              </h3>

              <dl className="space-y-3 text-xs">
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-ink-500 flex items-center gap-1.5 shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    <span>{tx({ vi: 'Trụ sở chính', en: 'Headquarters', zh: '总部' })}</span>
                  </dt>
                  <dd className="font-bold text-ink-900 text-right">{hq}</dd>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <dt className="text-ink-500 flex items-center gap-1.5 shrink-0">
                    <Globe2 className="w-3.5 h-3.5 text-sky-600" />
                    <span>{tx({ vi: 'Khu vực', en: 'Operating Cities', zh: '业务城市' })}</span>
                  </dt>
                  <dd className="font-bold text-ink-900 text-right">{agency.cities.join(', ')}</dd>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <dt className="text-ink-500 flex items-center gap-1.5 shrink-0">
                    <Users className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{tx({ vi: 'Quy mô', en: 'Company Size', zh: '公司规模' })}</span>
                  </dt>
                  <dd className="font-bold text-ink-900 text-right">{agency.companySize}</dd>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <dt className="text-ink-500 flex items-center gap-1.5 shrink-0">
                    <Building2 className="w-3.5 h-3.5 text-brand-600" />
                    <span>{tx({ vi: 'Loại hình', en: 'Agency Type', zh: '机构类型' })}</span>
                  </dt>
                  <dd className="font-bold text-ink-900 text-right">{agency.agencyType}</dd>
                </div>

                {agency.parentGroup && (
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-ink-500 shrink-0">{tx({ vi: 'Tập đoàn mẹ', en: 'Parent Group', zh: '母集团' })}</dt>
                    <dd className="font-bold text-ink-900 text-right">{agency.parentGroup}</dd>
                  </div>
                )}

                {agency.foundedYear && (
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-ink-500 flex items-center gap-1.5 shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-amber-600" />
                      <span>{tx({ vi: 'Thành lập', en: 'Founded', zh: '创立年份' })}</span>
                    </dt>
                    <dd className="font-bold text-ink-900 text-right">{agency.foundedYear}</dd>
                  </div>
                )}
              </dl>

              {/* Notable Clients */}
              {agency.notableClients.length > 0 && (
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-700">
                    {tx({ vi: 'Khách hàng / Ngành tiêu biểu', en: 'Notable Clients & Sectors', zh: '代表客户 / 行业' })}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {agency.notableClients.map((client) => (
                      <span
                        key={client}
                        className="px-2 py-0.5 rounded-md bg-slate-100 text-ink-700 text-[11px] font-semibold"
                      >
                        {client}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags */}
              {agency.tags.length > 0 && (
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-700 flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    <span>Tags</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {agency.tags.map((tag) => (
                      <Link
                        key={tag}
                        to={`/san-agency?q=${encodeURIComponent(tag)}`}
                        className="px-2 py-0.5 rounded-full bg-slate-50 hover:bg-brand-50 text-ink-600 hover:text-brand-700 border border-slate-200 text-[10px] font-semibold transition-colors"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100">
                <a
                  href={agency.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-ink-900 hover:bg-brand-600 text-white text-xs font-bold transition-colors"
                >
                  <span>{tx({ vi: 'Mở Website Chính thức', en: 'Open Official Website', zh: '打开官方网站' })}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {(relatedArticles.length > 0 || relatedCases.length > 0) && (
              <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-soft space-y-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 pb-2.5 border-b border-slate-100">
                  {tx({
                    vi: 'Kiến Thức & Case Study Liên Quan',
                    en: 'Related Articles & Case Studies',
                    zh: '相关文章与经典案例',
                  })}
                </h3>

                {relatedArticles.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-ink-500">
                      {tx({ vi: 'Bài viết chuyên sâu', en: 'In-Depth Articles', zh: '深度文章' })}
                    </div>
                    {relatedArticles.map((art) => (
                      <Link
                        key={art.slug}
                        to={`/${art.slug}`}
                        className="block p-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-100 text-xs font-bold text-ink-800 hover:text-brand-700 transition-colors"
                      >
                        {art.title}
                      </Link>
                    ))}
                  </div>
                )}

                {relatedCases.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-ink-500">
                      {tx({ vi: 'Case Study tiêu biểu', en: 'Featured Case Studies', zh: '精选案例' })}
                    </div>
                    {relatedCases.map((cs) => (
                      <Link
                        key={cs.slug}
                        to={`/case-study/${cs.slug}`}
                        className="block p-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-100 transition-colors"
                      >
                        <div className="text-[10px] font-extrabold text-brand-700 uppercase">
                          {cs.brand}
                        </div>
                        <div className="text-xs font-bold text-ink-800 hover:text-brand-700 line-clamp-2 mt-0.5">
                          {isZh ? cs.titleZh || cs.titleEn || cs.title : isEn ? cs.titleEn || cs.title : cs.title}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            <Link
              to="/san-agency"
              className="flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-xl bg-white border border-slate-200 hover:border-brand-400 text-xs font-bold text-ink-700 hover:text-brand-700 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {tx({
                  vi: `Xem toàn bộ ${catalogStats.agencies} Agency`,
                  en: `Back to all ${catalogStats.agencies} Agencies`,
                  zh: `返回全部 ${catalogStats.agencies} 家 Agency`,
                })}
              </span>
            </Link>
          </aside>
        </div>

        {/* Related Agencies */}
        {relatedAgencies.length > 0 && (
          <section className="mt-10 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-ink-900">
                {tx({
                  vi: `Các Agency cùng chuyên môn ${categoryLabel}`,
                  en: `More ${categoryLabel} Agencies`,
                  zh: `更多 ${categoryLabel} 代理商`,
                })}
              </h2>
              <Link
                to={`/san-agency?cat=${agency.categorySlug}`}
                className="text-xs font-bold text-brand-600 hover:underline flex items-center gap-1"
              >
                <span>{tx({ vi: 'Xem tất cả', en: 'View all', zh: '查看全部' })}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {relatedAgencies.map((rel) => (
                <AgencyCard key={rel.id} agency={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
