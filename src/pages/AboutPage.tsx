import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  BookOpen,
  Bot,
  ExternalLink,
  Award,
  Youtube,
  Linkedin,
  Facebook,
  Briefcase,
  FileText,
  ShieldCheck,
  Building2,
  Sparkles,
  Globe,
} from 'lucide-react';
import { useSEO } from '../utils/useSEO';
import { articles } from '../data/articles';
import { marketingTools } from '../data/tools';
import { useTranslation } from '../i18n';

interface CareerItem {
  roleVi: string;
  roleEn: string;
  roleZh: string;
  orgVi: string;
  orgEn: string;
  orgZh: string;
  deptVi: string;
  deptEn: string;
  deptZh: string;
  periodVi: string;
  periodEn: string;
  periodZh: string;
  type: 'academic' | 'industry';
  url?: string;
}

const CAREER_TIMELINE: CareerItem[] = [
  {
    roleVi: 'Phó Trưởng Bộ môn Kinh tế số',
    roleEn: 'Deputy Head of Department — Digital Economics',
    roleZh: '数字经济系副主任',
    orgVi: 'Trường Đại học Nguyễn Tất Thành (NTTU)',
    orgEn: 'Nguyen Tat Thanh University (NTTU)',
    orgZh: '阮必成大学（NTTU）',
    deptVi: 'Khoa Quản trị Kinh doanh • TP. Hồ Chí Minh',
    deptEn: 'Faculty of Business Administration • Ho Chi Minh City',
    deptZh: '工商管理学院 • 胡志明市',
    periodVi: '10/2025 – Hiện tại',
    periodEn: '10/2025 – Present',
    periodZh: '2025/10 – 至今',
    type: 'academic',
    url: 'https://fba.ntt.edu.vn/kinh-te-so/',
  },
  {
    roleVi: 'Giảng viên cơ hữu Digital Marketing',
    roleEn: 'Full-time Lecturer in Digital Marketing',
    roleZh: '数字营销全职讲师',
    orgVi: 'Trường Đại học Nguyễn Tất Thành (NTTU)',
    orgEn: 'Nguyen Tat Thanh University (NTTU)',
    orgZh: '阮必成大学（NTTU）',
    deptVi: 'Khoa Quản trị Kinh doanh • TP. Hồ Chí Minh',
    deptEn: 'Faculty of Business Administration • Ho Chi Minh City',
    deptZh: '工商管理学院 • 胡志明市',
    periodVi: '08/2022 – Hiện tại',
    periodEn: '08/2022 – Present',
    periodZh: '2022/08 – 至今',
    type: 'academic',
  },
  {
    roleVi: 'Nhà sáng lập & Chủ biên (Founder & Editor)',
    roleEn: 'Founder & Editor',
    roleZh: '创始人与主编（Founder & Editor）',
    orgVi: 'VNEconomics & Marketing2Student',
    orgEn: 'VNEconomics & Marketing2Student',
    orgZh: 'VNEconomics & Marketing2Student',
    deptVi: 'Nền tảng nghiên cứu & giáo dục mở về Kinh tế số & Marketing',
    deptEn: 'Open Research & Educational Platform on Digital Economics & Marketing',
    deptZh: '数字经济与市场营销开放研究及教育平台',
    periodVi: '02/2021 – Hiện tại',
    periodEn: '02/2021 – Present',
    periodZh: '2021/02 – 至今',
    type: 'academic',
    url: 'https://vneconomics.com',
  },
  {
    roleVi: 'Senior Digital Marketing Specialist',
    roleEn: 'Senior Digital Marketing Specialist',
    roleZh: '资深数字营销专员（Senior Digital Marketing Specialist）',
    orgVi: 'KPMG Vietnam',
    orgEn: 'KPMG Vietnam',
    orgZh: 'KPMG Vietnam',
    deptVi: 'Phòng Marketing & Truyền thông',
    deptEn: 'Marketing & Communications',
    deptZh: '市场与传播部',
    periodVi: '11/2021 – 06/2022',
    periodEn: '11/2021 – 06/2022',
    periodZh: '2021/11 – 2022/06',
    type: 'industry',
  },
  {
    roleVi: 'Digital Marketing & Association Specialist',
    roleEn: 'Digital Marketing & Association Specialist',
    roleZh: '数字营销与合作专员（Digital Marketing & Association Specialist）',
    orgVi: 'VeXeRe Joint Stock Company',
    orgEn: 'VeXeRe Joint Stock Company',
    orgZh: 'VeXeRe Joint Stock Company',
    deptVi: 'Phòng Marketing (SaaS & Platform)',
    deptEn: 'Marketing Department (SaaS & Platform)',
    deptZh: '市场部（SaaS 与平台）',
    periodVi: '11/2020 – 11/2021',
    periodEn: '11/2020 – 11/2021',
    periodZh: '2020/11 – 2021/11',
    type: 'industry',
  },
  {
    roleVi: 'Senior Digital Planning Officer',
    roleEn: 'Senior Digital Planning Officer',
    roleZh: '资深数字策划专员（Senior Digital Planning Officer）',
    orgVi: 'Chailease International Leasing Co., Ltd.',
    orgEn: 'Chailease International Leasing Co., Ltd.',
    orgZh: 'Chailease International Leasing Co., Ltd.',
    deptVi: 'Phòng Marketing & Kế hoạch',
    deptEn: 'Marketing & Planning Department',
    deptZh: '市场与企划部',
    periodVi: '10/2017 – 04/2020',
    periodEn: '10/2017 – 04/2020',
    periodZh: '2017/10 – 2020/04',
    type: 'industry',
  },
  {
    roleVi: 'Marketing Executive',
    roleEn: 'Marketing Executive',
    roleZh: '市场营销执行专员（Marketing Executive）',
    orgVi: 'Prime Group',
    orgEn: 'Prime Group',
    orgZh: 'Prime Group',
    deptVi: 'Phòng Marketing',
    deptEn: 'Marketing Department',
    deptZh: '市场部',
    periodVi: '12/2016 – 09/2017',
    periodEn: '12/2016 – 09/2017',
    periodZh: '2016/12 – 2017/09',
    type: 'industry',
  },
];

const RESEARCH_KEYWORDS = [
  'Digital Marketing',
  'Digital Economy',
  'E-Commerce',
  'Consumer Behavior',
  'Social Media Marketing',
  'Search Engine Optimization (SEO)',
  'Blockchain & Digital Assets',
  'AI & Marketing Automation',
  'Higher Education Accreditation',
];

const PUBLICATIONS = [
  {
    year: '2026',
    typeVi: 'Sách chuyên khảo',
    typeEn: 'Book',
    typeZh: '专著',
    titleVi: 'Thập kỷ Tài sản số Việt Nam: Pháp lý, Quản trị, Giáo dục, Marketing',
    titleEn: 'Vietnam’s Digital Asset Decade: Law, Governance, Education & Marketing',
    titleZh: '越南数字资产十年：法律、治理、教育与市场营销',
    venueVi: 'Nhà xuất bản / Nền tảng VNEconomics',
    venueEn: 'VNEconomics',
    venueZh: 'VNEconomics 平台出版',
    url: 'https://vneconomics.com/product/thap-ky-tai-san-so-viet-nam-phap-ly-quan-tri-giao-duc-marketing/',
    identifier: 'VNEconomics',
  },
  {
    year: '2023',
    typeVi: 'Chương sách / Giáo trình',
    typeEn: 'Book Chapter',
    typeZh: '教材章节',
    titleVi: 'Chapter 9: Digital Marketing',
    titleEn: 'Chapter 9: Digital Marketing',
    titleZh: 'Chapter 9: Digital Marketing（营销学原理教材）',
    venueVi: 'Principles of Marketing (Giáo trình Nguyên lý Marketing)',
    venueEn: 'Principles of Marketing Textbook',
    venueZh: '《Principles of Marketing》教材',
    url: null,
    identifier: null,
  },
  {
    year: '2022',
    typeVi: 'Bài báo khoa học',
    typeEn: 'Journal Article',
    typeZh: '期刊论文',
    titleVi: 'Ứng dụng mạng xã hội trong việc định hướng dư luận sinh viên tại các trường đại học ở Việt Nam',
    titleEn: 'Applying Social Media to Guide Student Public Opinion at Vietnamese Universities',
    titleZh: '社交媒体在引导越南高校学生舆论中的应用研究',
    venueVi: 'Tạp chí Khoa học và Công nghệ - Trường Đại học Nguyễn Tất Thành (ISSN: 2615-9015)',
    venueEn: 'NTTU Journal of Science and Technology (ISSN: 2615-9015)',
    venueZh: '阮必成大学《科技期刊》（ISSN: 2615-9015）',
    url: 'https://jst.ntt.edu.vn/index.php/jst/article/view/80',
    identifier: 'DOI: 10.55401/75z0j675',
  },
];

export const AboutPage: React.FC = () => {
  const { isEn, isZh, tx } = useTranslation();

  useSEO({
    title: tx({
      vi: 'Admin & Founder: ThS. Trần Thanh Tùng (ORCID) — Marketing2Student',
      en: 'Admin & Founder: Tran Thanh Tung, MBA (ORCID) — Marketing2Student',
      zh: '创始人与主理人：Tran Thanh Tung, MBA (ORCID) — Marketing2Student',
    }),
    description: tx({
      vi: 'Hồ sơ ThS. Trần Thanh Tùng (MBA) — Phó Trưởng Bộ môn Kinh tế số, Giảng viên Marketing tại ĐH Nguyễn Tất Thành (NTTU), Nhà sáng lập Marketing2Student & VNEconomics, định danh học thuật ORCID 0009-0003-9206-916X.',
      en: 'Profile of Tran Thanh Tung, MBA — Deputy Head of Digital Economics Department & Lecturer at Nguyen Tat Thanh University (NTTU), Founder of Marketing2Student & VNEconomics, verified on ORCID (0009-0003-9206-916X).',
      zh: 'Tran Thanh Tung, MBA 简介——阮必成大学（NTTU）数字经济系副主任及市场营销讲师，Marketing2Student 与 VNEconomics 创始人（ORCID: 0009-0003-9206-916X）。',
    }),
    canonicalUrl: 'https://marketing2student.com/gioi-thieu',
    ogImage: 'https://marketing2student.com/images/founder-tran-thanh-tung.jpg',
    keywords: [
      'Tran Thanh Tung MBA',
      'ThS Trần Thanh Tùng',
      'ORCID 0009-0003-9206-916X',
      'Nguyen Tat Thanh University',
      'marketing2student founder',
      'vneconomics',
    ],
    jsonLdSchemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        mainEntity: {
          '@type': 'Person',
          name: 'Tran Thanh Tung',
          alternateName: 'ThS. Trần Thanh Tùng',
          honorificPrefix: 'MBA',
          jobTitle: 'Deputy Head of Digital Economics Department & Lecturer in Digital Marketing',
          worksFor: {
            '@type': 'CollegeOrUniversity',
            name: 'Nguyen Tat Thanh University (NTTU)',
            url: 'https://fba.ntt.edu.vn/kinh-te-so/',
          },
          alumniOf: {
            '@type': 'CollegeOrUniversity',
            name: 'University of Economics Ho Chi Minh City (UEH)',
          },
          image: 'https://marketing2student.com/images/founder-tran-thanh-tung.jpg',
          url: 'https://marketing2student.com/gioi-thieu',
          sameAs: [
            'https://orcid.org/0009-0003-9206-916X',
            'https://scholar.google.com/citations?user=e-69HSYAAAAJ&hl=en',
            'https://www.linkedin.com/in/tranthanhtung37/',
            'https://vneconomics.com',
            'https://fba.ntt.edu.vn/kinh-te-so/',
            'https://www.youtube.com/@vn-economics',
            'https://www.facebook.com/tungvneconomics',
          ],
          knowsAbout: RESEARCH_KEYWORDS,
        },
      },
    ],
  });

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 py-10 space-y-8">
      {/* Founder & Admin Profile Hero Card */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-soft">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Portrait & Verified IDs */}
          <div className="lg:col-span-4 flex flex-col items-center text-center">
            <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden border-4 border-brand-100 shadow-lg bg-slate-50">
              <img
                src="/images/founder-tran-thanh-tung.jpg"
                alt="ThS. Trần Thanh Tùng (Tran Thanh Tung, MBA) - Admin & Founder Marketing2Student"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="px-3 py-1 rounded-full bg-brand-600 text-white text-xs font-bold">
                {isEn ? 'Admin & Founder' : 'Admin & Founder'}
              </span>
              <a
                href="https://orcid.org/0009-0003-9206-916X"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold hover:bg-emerald-100 transition-colors"
              >
                <span className="w-4 h-4 rounded-full bg-[#A6CE39] text-white font-black text-[10px] flex items-center justify-center">
                  iD
                </span>
                <span>0009-0003-9206-916X</span>
              </a>
            </div>

            {/* Verified Academic & Social Links */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
              <a
                href="https://scholar.google.com/citations?user=e-69HSYAAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-600 hover:text-white text-ink-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Google Scholar</span>
              </a>
              <a
                href="https://www.linkedin.com/in/tranthanhtung37/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-600 hover:text-white text-ink-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://www.youtube.com/@vn-economics"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-rose-600 hover:text-white text-ink-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Youtube className="w-3.5 h-3.5" />
                <span>YouTube</span>
              </a>
              <a
                href="https://www.facebook.com/tungvneconomics"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-600 hover:text-white text-ink-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
                <span>Facebook</span>
              </a>
              <a
                href="https://fba.ntt.edu.vn/kinh-te-so/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-600 hover:text-white text-ink-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>{tx({ vi: 'Bộ môn KTS - NTTU', en: 'NTTU Dept.', zh: 'NTTU 数字经济系' })}</span>
              </a>
            </div>
          </div>

          {/* Bio & Credentials */}
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>
                {tx({
                  vi: 'HỒ SƠ ADMIN, FOUNDER & GIẢNG VIÊN',
                  en: 'FOUNDER, ADMIN & ACADEMIC PROFILE',
                  zh: '创始人、主理人与学术档案',
                })}
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink-900">
                {tx({
                  vi: 'ThS. Trần Thanh Tùng (Tran Thanh Tung, MBA)',
                  en: 'Tran Thanh Tung, MBA',
                  zh: 'Tran Thanh Tung, MBA',
                })}
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-brand-700 font-semibold">
                {tx({
                  vi: 'Phó Trưởng Bộ môn Kinh tế số & Giảng viên cơ hữu Khoa Quản trị Kinh doanh — Trường Đại học Nguyễn Tất Thành (NTTU)',
                  en: 'Deputy Head of Digital Economics Department & Full-time Lecturer, Faculty of Business Administration — Nguyen Tat Thanh University (NTTU)',
                  zh: '数字经济系副主任、工商管理学院全职讲师 — 阮必成大学（NTTU）',
                })}
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-ink-700 leading-relaxed">
              {isZh ? (
                <>
                  <p>
                    Tran Thanh Tung, MBA 现任越南胡志明市<strong>阮必成大学（NTTU）</strong>工商管理学院数字经济系副主任及全职讲师。本科（BBA）与工商管理硕士（MBA）均毕业于<strong>胡志明市经济大学（UEH）</strong>。
                  </p>
                  <p>
                    在投身高校教学与科研之前，他拥有逾十年企业实战管理经验，曾任职于 <strong>KPMG Vietnam</strong>、<strong>Chailease International Leasing</strong>、<strong>VeXeRe</strong> 与 <strong>Prime Group</strong> 等跨国及科技企业，负责数字营销、营销战略与 CRM/Analytics。
                  </p>
                  <p>
                    在 NTTU，他主导数字经济专业课程体系建设，并参与高等教育质量保障与专业认证工作。同时他是开放学术平台 <strong>VNEconomics</strong>（<a href="https://vneconomics.com" target="_blank" rel="noopener noreferrer" className="text-brand-600 underline font-semibold">vneconomics.com</a>）与 <strong>Marketing2Student</strong> 的创始人。
                  </p>
                </>
              ) : isEn ? (
                <>
                  <p>
                    Tran Thanh Tung, MBA, serves as the Deputy Head of the Digital Economics Department and a full-time Lecturer in the Faculty of Business Administration at <strong>Nguyen Tat Thanh University (NTTU)</strong>, Ho Chi Minh City, Vietnam. He holds both a Master of Business Administration (MBA) and a Bachelor of Business Administration from the <strong>University of Economics Ho Chi Minh City (UEH)</strong>.
                  </p>
                  <p>
                    Prior to transitioning into academia, he accumulated over a decade of industry leadership in digital marketing, marketing strategy, and CRM/analytics at leading multinational and technology enterprises including <strong>KPMG Vietnam</strong>, <strong>Chailease International Leasing</strong>, <strong>VeXeRe</strong>, and <strong>Prime Group</strong>.
                  </p>
                  <p>
                    At NTTU, he leads curriculum design for the Digital Economy program and actively contributes to higher education quality assurance and program accreditations (MOET Circulars 04 &amp; 17, and UPM standards). He is the Founder of <strong>VNEconomics</strong> (<a href="https://vneconomics.com" target="_blank" rel="noopener noreferrer" className="text-brand-600 underline font-semibold">vneconomics.com</a>) and <strong>Marketing2Student</strong>.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    ThS. Trần Thanh Tùng hiện là <strong>Phó Trưởng Bộ môn Kinh tế số</strong> và <strong>Giảng viên cơ hữu ngành Digital Marketing</strong> tại Khoa Quản trị Kinh doanh, Trường Đại học Nguyễn Tất Thành (NTTU), TP. Hồ Chí Minh. Thầy tốt nghiệp Cử nhân (BBA) và Thạc sĩ Quản trị Kinh doanh (MBA) tại <strong>Trường Đại học Kinh tế TP. Hồ Chí Minh (UEH)</strong>.
                  </p>
                  <p>
                    Trước khi gắn bó toàn thời gian với sự nghiệp giảng dạy và nghiên cứu, thầy có hơn một thập kỷ kinh nghiệm thực chiến ở các vị trí quản lý và chuyên gia Digital Marketing, chiến lược tiếp thị và CRM/Analytics tại các doanh nghiệp đa quốc gia và công nghệ hàng đầu như <strong>KPMG Vietnam</strong>, <strong>Chailease International Leasing</strong>, <strong>VeXeRe</strong> và <strong>Prime Group</strong>.
                  </p>
                  <p>
                    Tại NTTU, thầy trực tiếp chủ trì thiết kế chương trình đào tạo ngành Kinh tế số và tham gia công tác đảm bảo chất lượng, kiểm định chương trình đào tạo theo chuẩn Bộ GD&amp;ĐT (Thông tư 04 &amp; 17) và chuẩn UPM. Thầy đồng thời là Nhà sáng lập hệ sinh thái học thuật mở <strong>VNEconomics</strong> (<a href="https://vneconomics.com" target="_blank" rel="noopener noreferrer" className="text-brand-600 underline font-semibold">vneconomics.com</a>) và <strong>Marketing2Student.com</strong>.
                  </p>
                </>
              )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
              <div>
                <div className="text-xl font-black text-brand-600">{tx({ vi: '10+ Năm', en: '10+ Yrs', zh: '10+ 年' })}</div>
                <div className="text-xs text-ink-500">
                  {tx({ vi: 'Thực chiến & Giảng dạy', en: 'Industry & Academic Exp.', zh: '实战与教学经验' })}
                </div>
              </div>
              <div>
                <div className="text-xl font-black text-ink-900">{marketingTools.length}+</div>
                <div className="text-xs text-ink-500">
                  {tx({ vi: 'Công cụ Marketing & AI', en: 'Martech & AI Tools', zh: '营销与 AI 工具' })}
                </div>
              </div>
              <div>
                <div className="text-xl font-black text-ink-900">{articles.length}+</div>
                <div className="text-xs text-ink-500">
                  {tx({ vi: 'Chuyên đề & Bài phân tích', en: 'Applied Analyses', zh: '深度分析专题' })}
                </div>
              </div>
              <div>
                <div className="text-xl font-black text-emerald-600">ORCID</div>
                <div className="text-xs text-ink-500">
                  {tx({ vi: 'Định danh học thuật', en: 'Verified Researcher', zh: '学术身份认证' })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Interests & Education */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Research Focus / Keywords */}
        <section className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 shadow-soft space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-ink-900">
                {tx({ vi: 'Lĩnh vực Giảng dạy & Nghiên cứu', en: 'Teaching & Research Interests', zh: '教学与研究方向' })}
              </h2>
              <p className="text-xs text-ink-500">
                {tx({
                  vi: 'Đồng bộ từ hồ sơ khoa học ORCID 0009-0003-9206-916X',
                  en: 'Synced from ORCID record 0009-0003-9206-916X',
                  zh: '同步自 ORCID 学术档案 0009-0003-9206-916X',
                })}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {RESEARCH_KEYWORDS.map((kw) => (
              <span
                key={kw}
                className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-ink-700"
              >
                {kw}
              </span>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="lg:col-span-5 bg-white border border-slate-200/90 rounded-2xl p-6 shadow-soft space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-ink-900">
                {tx({ vi: 'Quá trình Đào tạo', en: 'Education', zh: '教育背景' })}
              </h2>
              <p className="text-xs text-ink-500">University of Economics Ho Chi Minh City (UEH)</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-brand-700">2014 – 2017</span>
                <span className="text-[11px] font-semibold text-ink-500">UEH</span>
              </div>
              <h3 className="text-sm font-bold text-ink-900 mt-1">
                Master of Business Administration (MBA)
              </h3>
              <p className="text-xs text-ink-600 mt-0.5">
                {tx({
                  vi: 'Quản trị Kinh doanh — Khoa Quản trị, ĐH Kinh tế TP.HCM',
                  en: 'Business Administration & Management — School of Business Administration',
                  zh: '工商管理 — 胡志明市经济大学商学院',
                })}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-brand-700">2010 – 2014</span>
                <span className="text-[11px] font-semibold text-ink-500">UEH</span>
              </div>
              <h3 className="text-sm font-bold text-ink-900 mt-1">
                Bachelor of Business Administration (BBA)
              </h3>
              <p className="text-xs text-ink-600 mt-0.5">
                {tx({
                  vi: 'Quản trị Kinh doanh — Khoa Quản trị, ĐH Kinh tế TP.HCM',
                  en: 'Business Administration & Management — School of Business Administration',
                  zh: '工商管理 — 胡志明市经济大学商学院',
                })}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Career Timeline (Academic & Industry) */}
      <section className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-soft space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-ink-900">
                {tx({ vi: 'Kinh nghiệm Học thuật & Doanh nghiệp', en: 'Academic Leadership & Industry Experience', zh: '学术与行业经历' })}
              </h2>
              <p className="text-xs text-ink-500">
                {tx({
                  vi: 'Lộ trình công tác kết nối thực tiễn doanh nghiệp với giảng dạy đại học',
                  en: 'Verified employment history bridging enterprise Martech and university education',
                  zh: '连接企业 Martech 实战与高校教学的职业履历',
                })}
              </p>
            </div>
          </div>
          <a
            href="https://orcid.org/0009-0003-9206-916X"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:text-brand-700"
          >
            <span>{tx({ vi: 'Xem trên ORCID', en: 'View on ORCID', zh: '在 ORCID 查看' })}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CAREER_TIMELINE.map((item) => (
            <div
              key={`${item.orgEn}-${item.periodEn}`}
              className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 hover:bg-white hover:border-brand-200 transition-colors space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    item.type === 'academic'
                      ? 'bg-brand-100 text-brand-700'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {item.type === 'academic'
                    ? tx({ vi: 'Học thuật / Sáng lập', en: 'Academic / Founder', zh: '学术 / 创始人' })
                    : tx({ vi: 'Doanh nghiệp', en: 'Industry', zh: '企业实战' })}
                </span>
                <span className="text-xs font-mono font-semibold text-ink-500">
                  {tx({ vi: item.periodVi, en: item.periodEn, zh: item.periodZh })}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-ink-900">
                {tx({ vi: item.roleVi, en: item.roleEn, zh: item.roleZh })}
              </h3>
              <div className="text-xs sm:text-sm font-semibold text-brand-700 flex items-center gap-1.5">
                <span>{tx({ vi: item.orgVi, en: item.orgEn, zh: item.orgZh })}</span>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={tx({ vi: item.orgVi, en: item.orgEn, zh: item.orgZh })}
                    className="text-brand-600 hover:text-brand-800"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
              <p className="text-xs text-ink-600">{tx({ vi: item.deptVi, en: item.deptEn, zh: item.deptZh })}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Publications */}
      <section className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-soft space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-ink-900">
              {tx({ vi: 'Công trình Công bố & Giáo trình', en: 'Selected Publications & Textbooks', zh: '代表性出版物与教材' })}
            </h2>
            <p className="text-xs text-ink-500">
              {tx({
                vi: 'Sách chuyên khảo, chương giáo trình và bài báo khoa học',
                en: 'Books, textbook chapters, and peer-reviewed journal articles',
                zh: '专著、教材章节及同行评审期刊论文',
              })}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {PUBLICATIONS.map((pub) => (
            <article
              key={pub.titleEn}
              className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-600 text-white text-[11px] font-bold">
                    {pub.year}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-200 text-ink-800 text-[11px] font-semibold">
                    {tx({ vi: pub.typeVi, en: pub.typeEn, zh: pub.typeZh })}
                  </span>
                  {pub.identifier && (
                    <span className="text-[11px] font-mono font-semibold text-emerald-700">
                      {pub.identifier}
                    </span>
                  )}
                </div>
                <h3 className="text-sm sm:text-base font-bold text-ink-900 leading-snug">
                  {tx({ vi: pub.titleVi, en: pub.titleEn, zh: pub.titleZh })}
                </h3>
                <p className="text-xs text-ink-600">{tx({ vi: pub.venueVi, en: pub.venueEn, zh: pub.venueZh })}</p>
              </div>
              {pub.url && (
                <a
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-brand-500 text-xs font-bold text-brand-600 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{tx({ vi: 'Xem nguồn', en: 'Read Source', zh: '查看来源' })}</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 3 Core EEAT Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-soft space-y-3">
          <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono font-bold text-brand-600">
            {tx({ vi: 'Trụ cột 1', en: 'Pillar 1', zh: '支柱 1' })}
          </span>
          <h2 className="text-base sm:text-lg font-bold text-ink-900">
            {tx({
              vi: 'Khoa học Marketing có Bằng chứng (Evidence-Based)',
              en: 'Evidence-Based Marketing Science',
              zh: '循证市场营销科学（Evidence-Based）',
            })}
          </h2>
          <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
            {tx({
              vi: 'Không truyền đạt những mẹo vặt cảm tính. Mỗi bài viết trên Marketing2Student đều chỉ rõ cơ chế tâm lý học khách hàng, điều kiện áp dụng và trích dẫn trực tiếp các bài báo khoa học quốc tế có mã định danh DOI.',
              en: 'No anecdotal growth hacks. Every breakdown clarifies behavioral mechanisms, boundary conditions, and cites peer-reviewed international studies with verifiable DOIs.',
              zh: '拒绝空泛的经验之谈。每篇内容都阐明消费者行为机制、适用边界，并直接引用带 DOI 编号的国际学术期刊论文。',
            })}
          </p>
        </section>

        <section className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-soft space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono font-bold text-amber-600">
            {tx({ vi: 'Trụ cột 2', en: 'Pillar 2', zh: '支柱 2' })}
          </span>
          <h2 className="text-base sm:text-lg font-bold text-ink-900">
            {tx({
              vi: 'Làm chủ AI Marketing & Đo lường GA4/A-B Testing',
              en: 'Mastering AI Marketing & GA4 / A-B Testing',
              zh: '掌握 AI 营销与 GA4 / A-B 测试分析',
            })}
          </h2>
          <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
            {tx({
              vi: 'Hướng dẫn sinh viên sử dụng AI như một trợ lý phân tích dữ liệu, kiểm tra mã UTM, đọc báo cáo quảng cáo tìm kiếm, xây dựng chân dung khách hàng từ phỏng vấn và biên tập nội dung giữ trọn chất riêng của thương hiệu.',
              en: 'Guides students to orchestrate AI as a data co-pilot — auditing UTM parameters, diagnosing search ad reports, extracting interview insights, and preserving authentic brand voice.',
              zh: '指导学生将 AI 作为数据分析副驾驶——核验 UTM 参数、诊断搜索广告报表、提炼访谈洞察并保持品牌调性。',
            })}
          </p>
        </section>

        <section className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-soft space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono font-bold text-emerald-600">
            {tx({ vi: 'Trụ cột 3', en: 'Pillar 3', zh: '支柱 3' })}
          </span>
          <h2 className="text-base sm:text-lg font-bold text-ink-900">
            {tx({
              vi: 'Sàn Công Cụ Marketing & AI Tuyển Chọn',
              en: 'Curated Martech & AI Tools Directory',
              zh: '精选 Martech 与 AI 工具库',
            })}
          </h2>
          <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
            {tx({
              vi: 'Thẩm định và phân loại chi tiết các phần mềm Digital Marketing, AI tạo sinh, SEO và Analytics phổ biến nhất — nói rõ bản miễn phí, giới hạn và mẹo ứng dụng ngay vào bài tập thực hành.',
              en: 'Evaluates and categorizes leading Digital Marketing, Generative AI, SEO, and Analytics software — documenting free plans, quotas, .edu.vn perks, and project playbooks.',
              zh: '系统评测并分类主流数字营销、生成式 AI、SEO 与数据分析软件——明确免费方案、限额、学生优惠及实战技巧。',
            })}
          </p>
        </section>
      </div>

      {/* Connected Ecosystem */}
      <section className="bg-gradient-to-r from-[#1c244b] to-[#046bd2] text-white rounded-3xl p-6 sm:p-8 shadow-soft flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-100">
            <Award className="w-4 h-4" />
            <span>{tx({ vi: 'HỆ SINH THÁI HỌC TẬP TOÀN DIỆN', en: 'INTEGRATED LEARNING ECOSYSTEM', zh: '一体化学习生态系统' })}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold">
            {tx({
              vi: 'Khám phá toàn bộ tài nguyên học tập cùng ThS. Trần Thanh Tùng',
              en: 'Explore the Full Learning Ecosystem with Tran Thanh Tung, MBA',
              zh: '与 Tran Thanh Tung, MBA 一起探索完整学习生态',
            })}
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {tx({
              vi: 'Bên cạnh thư viện Marketing2Student, bạn có thể luyện thi trắc nghiệm trực tuyến trên VNEconomics.com hoặc tra cứu hơn 100+ công cụ phần mềm mã nguồn mở tại Vneconomics Store.',
              en: 'Alongside Marketing2Student, take interactive diagnostic assessments on VNEconomics.com or explore 100+ open-source digital workflows at VNEconomics Store.',
              zh: '除了 Marketing2Student 知识库外，您还可以在 VNEconomics.com 进行在线自测，或在 VNEconomics Store 探索 100+ 开源数字工作流。',
            })}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/blog"
            className="px-5 py-2.5 rounded-xl bg-white text-ink-900 font-bold text-xs uppercase tracking-wider hover:bg-brand-50 transition-colors"
          >
            {tx({ vi: 'Đọc Bài Viết', en: 'Read Articles', zh: '浏览文章' })}
          </Link>
          <a
            href="https://vneconomics.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-brand-900/60 border border-white/25 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-brand-900/90 transition-colors"
          >
            <span>VNEconomics.com</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
};
