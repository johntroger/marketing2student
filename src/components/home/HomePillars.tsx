import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  ChevronRight,
  Compass,
  FlaskConical,
  GraduationCap,
  Layers,
  Newspaper,
  Sparkles,
  Wrench,
  Youtube,
} from 'lucide-react';
import { useTranslation } from '../../i18n';
import type { HomeStats } from './HomeHero';

interface Pillar {
  to: string;
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  desc: string;
  badge?: string;
}

/** Lưới "Bắt đầu từ đâu": giới thiệu đủ các mục lớn của website. */
export const HomePillars: React.FC<{ stats: HomeStats; agencies: number }> = ({ stats, agencies }) => {
  const { isEn } = useTranslation();

  const pillars: Pillar[] = [
    {
      to: '/cong-cu',
      icon: <Wrench className="w-5 h-5 text-brand-700" />,
      iconBg: 'bg-brand-50 border-brand-200',
      title: isEn ? 'Martech Hub' : 'Sàn Công Cụ Martech',
      desc: isEn
        ? 'SEO, analytics, social, CRM and e-commerce tools with free tiers and student perks.'
        : 'Công cụ SEO, đo lường, social, CRM, TMĐT kèm bản miễn phí và ưu đãi sinh viên.',
      badge: `${stats.tools}+`,
    },
    {
      to: '/ai-tools',
      icon: <Bot className="w-5 h-5 text-indigo-700" />,
      iconBg: 'bg-indigo-50 border-indigo-200',
      title: isEn ? 'AI Tools Hub' : 'Sàn AI Tools',
      desc: isEn
        ? 'Chatbots, research AI, image, video and agent tools picked for marketing coursework.'
        : 'Chatbot, AI nghiên cứu, tạo ảnh, video và AI agent chọn lọc cho việc học Marketing.',
      badge: `${stats.aiTools}+`,
    },
    {
      to: '/mo-phong-marketing',
      icon: <FlaskConical className="w-5 h-5 text-amber-700" />,
      iconBg: 'bg-amber-50 border-amber-200',
      title: isEn ? 'Marketing Simulation Labs' : 'Lab Mô phỏng Marketing',
      desc: isEn
        ? 'Play the CMO: budget, search ads, livestream sales, CRM, STP and pricing with real 2026 numbers.'
        : 'Đóng vai CMO: ngân sách, đấu thầu từ khóa, livestream, CRM, STP và định giá với số liệu 2026.',
      badge: `${stats.labs} lab`,
    },
    {
      to: '/category/nghien-cuu-thi-truong',
      icon: <Compass className="w-5 h-5 text-teal-700" />,
      iconBg: 'bg-teal-50 border-teal-200',
      title: 'Market & Customer Research',
      desc: isEn
        ? 'A six-branch topic map from market sizing to research methods, with articles and tools.'
        : 'Bản đồ 6 nhánh từ quy mô thị trường đến phương pháp nghiên cứu, kèm bài và công cụ.',
      badge: isEn ? 'Topic map' : 'Bản đồ',
    },
    {
      to: '/case-study',
      icon: <Briefcase className="w-5 h-5 text-rose-700" />,
      iconBg: 'bg-rose-50 border-rose-200',
      title: 'Case Study',
      desc: isEn
        ? 'Vietnamese, Asian and global campaigns: insight, CMO dilemma, results and discussion questions.'
        : 'Chiến dịch Việt Nam, châu Á và thế giới: insight, tình huống CMO, kết quả và câu hỏi thảo luận.',
      badge: `${stats.caseStudies}`,
    },
    {
      to: '/blog',
      icon: <Layers className="w-5 h-5 text-sky-700" />,
      iconBg: 'bg-sky-50 border-sky-200',
      title: isEn ? 'Knowledge Library' : 'Thư viện Kiến thức',
      desc: isEn
        ? 'EEAT-edited articles across 10 marketing categories, many with hands-on exercises.'
        : 'Bài viết chuẩn EEAT trong 10 chuyên mục, nhiều bài có bài tập thực hành.',
      badge: `${stats.articles}`,
    },
    {
      to: '/ai-lab',
      icon: <Sparkles className="w-5 h-5 text-violet-700" />,
      iconBg: 'bg-violet-50 border-violet-200',
      title: 'AI Lab',
      desc: isEn
        ? 'Bring your free Gemini key: library Q&A with sources, rubric feedback on plans and a prompt library.'
        : 'Dùng Gemini key miễn phí: hỏi đáp kho tri thức có nguồn, chấm kế hoạch theo rubric, thư viện prompt.',
    },
    {
      to: '/luyen-tap',
      icon: <GraduationCap className="w-5 h-5 text-emerald-700" />,
      iconBg: 'bg-emerald-50 border-emerald-200',
      title: isEn ? 'Practice Arena' : 'Luyện tập',
      desc: isEn
        ? 'Quiz arena, 60-second blitz, SM-2 flashcards and a mistake vault for GA4, SEO, ads and AI.'
        : 'Trắc nghiệm Arena, Blitz 60 giây, flashcard SM-2 và kho lỗi sai cho GA4, SEO, Ads, AI.',
    },
  ];

  const secondary = [
    { to: '/tin-tuc-marketing', label: isEn ? 'Marketing News' : 'Tin tức Marketing', icon: <Newspaper className="w-4 h-4 text-brand-600" /> },
    { to: '/thu-vien-sach', label: isEn ? `Books (${stats.books}+)` : `Sách Marketing (${stats.books}+)`, icon: <BookOpen className="w-4 h-4 text-amber-600" /> },
    { to: '/tu-sach-cong-cong', label: isEn ? '1/1 NFT Shelf' : 'Tủ sách NFT 1/1', icon: <Award className="w-4 h-4 text-brand-600" /> },
    { to: '/san-agency', label: isEn ? `Agency Directory (${agencies}+)` : `Sàn Agency (${agencies}+)`, icon: <Building2 className="w-4 h-4 text-slate-600" /> },
  ];

  return (
    <section aria-labelledby="home-pillars" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 id="home-pillars" className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight">
            {isEn ? 'Where do you want to start?' : 'Bạn muốn bắt đầu từ đâu?'}
          </h2>
          <p className="text-sm text-ink-600 mt-0.5">
            {isEn
              ? 'Every section is free and built for marketing students and junior marketers.'
              : 'Mọi mục đều miễn phí, thiết kế cho sinh viên và người mới làm Marketing.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {pillars.map((p) => (
          <Link
            key={p.to}
            to={p.to}
            className="group bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:border-brand-400 hover:shadow-soft transition-all flex gap-3.5"
          >
            <div className={`w-11 h-11 shrink-0 rounded-xl border flex items-center justify-center ${p.iconBg}`}>
              {p.icon}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-ink-900 group-hover:text-brand-700 transition-colors">
                  {p.title}
                </h3>
                {p.badge && (
                  <span className="text-[10px] font-bold text-ink-700 bg-slate-100 border border-slate-200 rounded-full px-2 py-0.5 shrink-0 tabular-nums">
                    {p.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-ink-600 mt-1 leading-relaxed line-clamp-2">{p.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {secondary.map((s) => (
          <Link
            key={s.to}
            to={s.to}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-ink-700 hover:border-brand-400 hover:text-brand-700 transition-colors"
          >
            {s.icon}
            <span>{s.label}</span>
          </Link>
        ))}
        <a
          href="https://www.youtube.com/watch?v=-FFQdJ3918M&list=PLKmW2URrf3HjXe1Xv5nUlyBtuPmyE8lSt"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-ink-700 hover:border-brand-400 hover:text-brand-700 transition-colors"
        >
          <Youtube className="w-4 h-4 text-rose-600" />
          <span>{isEn ? 'YouTube course' : 'Khóa học YouTube'}</span>
        </a>
        <Link
          to="/gioi-thieu"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-brand-700 hover:underline"
        >
          <span>{isEn ? 'About the editor' : 'Về giảng viên'}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
};
