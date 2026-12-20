import React, { useMemo } from 'react';
import { articles } from '../data/articles';
import { marketingTools } from '../data/tools';
import { aiTools } from '../data/aiTools';
import { caseStudies } from '../data/caseStudies';
import { agencies } from '../data/agencies';
import { useSEO } from '../utils/useSEO';
import { getPublishedArticles, sortArticles } from '../utils/blog';
import { getMarketingBooks } from '../services/booksCatalogService';
import { SIM_LAB_CATALOG } from '../services/simEconomyService';
import { useTranslation } from '../i18n';
import { HomeHero, type HomeStats } from '../components/home/HomeHero';
import { HomePillars } from '../components/home/HomePillars';
import { HomeMarketingNews } from '../components/home/HomeMarketingNews';
import { HomeSimLabs } from '../components/home/HomeSimLabs';
import { HomeResearchMaps } from '../components/home/HomeResearchMaps';
import { HomeToolsShowcase } from '../components/home/HomeToolsShowcase';
import { HomeCaseStudies } from '../components/home/HomeCaseStudies';
import { HomeLatestArticles } from '../components/home/HomeLatestArticles';
import { HomeBooks } from '../components/home/HomeBooks';
import { HomeEcosystem } from '../components/home/HomeEcosystem';

const SITE = 'https://marketing2student.com';

export const HomePage: React.FC = () => {
  const { isEn, isZh, tx } = useTranslation();
  const publishedArticles = useMemo(
    () => sortArticles(getPublishedArticles(articles), 'latest'),
    [],
  );
  const stats: HomeStats = useMemo(
    () => ({
      tools: marketingTools.length,
      aiTools: aiTools.length,
      labs: SIM_LAB_CATALOG.length,
      articles: publishedArticles.length,
      caseStudies: caseStudies.length,
      books: getMarketingBooks().length,
    }),
    [publishedArticles],
  );

  useSEO({
    title: tx({
      vi: 'Marketing2Student: Học Marketing thực chiến với Công cụ, Mô phỏng & Nghiên cứu',
      en: 'Marketing2Student: Learn Marketing with Tools, Simulations & Research',
      zh: 'Marketing2Student：用工具、模拟实验与研究学习实战市场营销',
    }),
    description: tx({
      vi: `Nền tảng học Marketing thực chiến miễn phí: ${stats.tools}+ công cụ Martech, ${stats.aiTools}+ AI tools, ${stats.labs} lab mô phỏng CMO, ${stats.caseStudies} case study và ${stats.articles} bài viết chuẩn EEAT do ThS. Trần Thanh Tùng biên tập.`,
      en: `Free applied marketing platform for students: ${stats.tools}+ Martech tools, ${stats.aiTools}+ AI tools, ${stats.labs} CMO simulation labs, ${stats.caseStudies} case studies and ${stats.articles} EEAT-edited articles by Tung Tran, MBA.`,
      zh: `面向学生的免费实战市场营销平台：${stats.tools}+ Martech 工具、${stats.aiTools}+ AI Tools、${stats.labs} 个 CMO 模拟实验室、${stats.caseStudies} 个经典案例及 ${stats.articles} 篇符合 EEAT 标准的文章。`,
    }),
    canonicalUrl: `${SITE}/`,
    ogImage: `${SITE}/og-cover.png`,
    keywords: [
      'marketing2student',
      'học marketing',
      'mô phỏng marketing',
      'công cụ marketing',
      'AI marketing',
      'case study marketing',
      'market research',
      'Tung Tran MBA',
      'vneconomics',
    ],
    jsonLdSchemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Marketing2Student',
        url: `${SITE}/`,
        inLanguage: isZh ? 'zh-CN' : isEn ? 'en' : 'vi',
        description: isEn
          ? 'Applied marketing learning platform: tool hubs, simulation labs, case studies and a research library'
          : 'Nền tảng học Marketing thực chiến: sàn công cụ, lab mô phỏng, case study và thư viện nghiên cứu',
        publisher: { '@id': `${SITE}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE}/blog?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'EducationalOrganization',
        '@id': `${SITE}/#organization`,
        name: 'Marketing2Student',
        url: `${SITE}/`,
        logo: `${SITE}/logo-vneconomics.png`,
        founder: { '@id': `${SITE}/gioi-thieu#person` },
        parentOrganization: { '@type': 'Organization', name: 'VNEconomics', url: 'https://vneconomics.com/' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': `${SITE}/gioi-thieu#person`,
        name: isEn ? 'Tung Tran, MBA' : 'ThS. Trần Thanh Tùng',
        jobTitle: isEn ? 'Marketing Lecturer' : 'Giảng viên Marketing',
        affiliation: {
          '@type': 'CollegeOrUniversity',
          name: 'Nguyen Tat Thanh University (NTTU)',
        },
        url: `${SITE}/gioi-thieu`,
        sameAs: [
          'https://www.linkedin.com/in/tranthanhtung37/',
          'https://www.facebook.com/tungvneconomics',
          'https://www.youtube.com/@vn-economics',
          'https://vneconomics.com/',
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: isEn ? 'Main sections' : 'Các mục chính',
        itemListElement: [
          ['/cong-cu', isEn ? 'Martech Hub' : 'Sàn Công Cụ Martech'],
          ['/ai-tools', isEn ? 'AI Tools Hub' : 'Sàn AI Tools'],
          ['/mo-phong-marketing', isEn ? 'Marketing Simulation Labs' : 'Lab Mô phỏng Marketing'],
          ['/category/nghien-cuu-thi-truong', 'Market & Customer Research'],
          ['/case-study', 'Case Study'],
          ['/blog', isEn ? 'Knowledge Library' : 'Thư viện Kiến thức'],
          ['/tin-tuc-marketing', isEn ? 'Marketing News' : 'Tin tức Marketing'],
          ['/thu-vien-sach', isEn ? 'Book Library' : 'Thư viện Sách'],
        ].map(([path, name], i) => ({
          '@type': 'SiteNavigationElement',
          position: i + 1,
          name,
          url: `${SITE}${path}`,
        })),
      },
    ],
  });

  return (
    <div className="bg-surface-100 min-h-screen pb-16 text-ink-900">
      <HomeHero stats={stats} />

      <div className="w-full px-4 sm:px-6 lg:px-10 space-y-8 pt-6">
        <HomePillars stats={stats} agencies={agencies.length} />
        <HomeMarketingNews />
        <HomeSimLabs />
        <HomeResearchMaps />
        <HomeToolsShowcase />
        <HomeCaseStudies />
        <HomeLatestArticles articles={publishedArticles} />
        <HomeBooks />
        <HomeEcosystem />
      </div>
    </div>
  );
};
