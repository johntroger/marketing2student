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
  const { tx } = useTranslation();

  const pillars: Pillar[] = [
    {
      to: '/cong-cu',
      icon: <Wrench className="w-5 h-5 text-brand-700" />,
      iconBg: 'bg-brand-50 border-brand-200',
      title: tx({ vi: 'Sàn Công Cụ Martech', en: 'Martech Hub', zh: 'Martech 工具库' }),
      desc: tx({
        vi: 'Công cụ SEO, đo lường, social, CRM, TMĐT kèm bản miễn phí và ưu đãi sinh viên.',
        en: 'SEO, analytics, social, CRM and e-commerce tools with free tiers and student perks.',
        zh: 'SEO、数据分析、社媒、CRM 与电商工具，附带免费版与学生优惠。',
      }),
      badge: `${stats.tools}+`,
    },
    {
      to: '/ai-tools',
      icon: <Bot className="w-5 h-5 text-indigo-700" />,
      iconBg: 'bg-indigo-50 border-indigo-200',
      title: tx({ vi: 'Sàn AI Tools', en: 'AI Tools Hub', zh: 'AI 工具库' }),
      desc: tx({
        vi: 'Chatbot, AI nghiên cứu, tạo ảnh, video và AI agent chọn lọc cho việc học Marketing.',
        en: 'Chatbots, research AI, image, video and agent tools picked for marketing coursework.',
        zh: '精选聊天助手、学术研究、图像、视频与 AI 智能体工具。',
      }),
      badge: `${stats.aiTools}+`,
    },
    {
      to: '/san-agency',
      icon: <Building2 className="w-5 h-5 text-slate-700" />,
      iconBg: 'bg-slate-100 border-slate-300',
      title: tx({ vi: 'Sàn Agency', en: 'Agency Directory', zh: '代理商目录' }),
      desc: tx({
        vi: 'Agency Việt Nam theo dịch vụ, thành phố, quy mô; lọc nơi đang nhận thực tập sinh.',
        en: 'Vietnamese agencies by service, city and size; filter those hiring interns.',
        zh: '按服务、城市与规模查找越南代理商，可筛选正在招聘实习生的公司。',
      }),
      badge: `${agencies}+`,
    },
    {
      to: '/mo-phong-marketing',
      icon: <FlaskConical className="w-5 h-5 text-amber-700" />,
      iconBg: 'bg-amber-50 border-amber-200',
      title: tx({ vi: 'Lab Mô phỏng Marketing', en: 'Marketing Simulation Labs', zh: '营销模拟实验室' }),
      desc: tx({
        vi: 'Đóng vai CMO: ngân sách, đấu thầu từ khóa, livestream, CRM, STP và định giá với số liệu 2026.',
        en: 'Play the CMO: budget, search ads, livestream sales, CRM, STP and pricing with real 2026 numbers.',
        zh: '扮演 CMO：预算分配、搜索竞价、直播电商、CRM、STP 与定价模拟。',
      }),
      badge: tx({ vi: `${stats.labs} lab`, en: `${stats.labs} labs`, zh: `${stats.labs} 个` }),
    },
    {
      to: '/category/nghien-cuu-thi-truong',
      icon: <Compass className="w-5 h-5 text-teal-700" />,
      iconBg: 'bg-teal-50 border-teal-200',
      title: tx({ vi: 'Market & Customer Research', en: 'Market & Customer Research', zh: '市场与客户研究' }),
      desc: tx({
        vi: 'Bản đồ 6 nhánh từ quy mô thị trường đến phương pháp nghiên cứu, kèm bài và công cụ.',
        en: 'A six-branch topic map from market sizing to research methods, with articles and tools.',
        zh: '6 大分支主题地图，覆盖市场规模测算到研究方法，附文章与工具。',
      }),
      badge: tx({ vi: 'Bản đồ', en: 'Topic map', zh: '主题地图' }),
    },
    {
      to: '/case-study',
      icon: <Briefcase className="w-5 h-5 text-rose-700" />,
      iconBg: 'bg-rose-50 border-rose-200',
      title: tx({ vi: 'Case Study', en: 'Case Study', zh: '经典案例库' }),
      desc: tx({
        vi: 'Chiến dịch Việt Nam, châu Á và thế giới: insight, tình huống CMO, kết quả và câu hỏi thảo luận.',
        en: 'Vietnamese, Asian and global campaigns: insight, CMO dilemma, results and discussion questions.',
        zh: '越南、亚洲与全球经典营销战役：洞察、CMO 决策、成果与讨论题。',
      }),
      badge: `${stats.caseStudies}`,
    },
    {
      to: '/blog',
      icon: <Layers className="w-5 h-5 text-sky-700" />,
      iconBg: 'bg-sky-50 border-sky-200',
      title: tx({ vi: 'Thư viện Kiến thức', en: 'Knowledge Library', zh: '知识文章库' }),
      desc: tx({
        vi: 'Bài viết chuẩn EEAT trong 10 chuyên mục, nhiều bài có bài tập thực hành.',
        en: 'EEAT-edited articles across 10 marketing categories, many with hands-on exercises.',
        zh: '10 大专栏符合 EEAT 标准的深度文章，多篇配备实战练习。',
      }),
      badge: `${stats.articles}`,
    },
    {
      to: '/ai-lab',
      icon: <Sparkles className="w-5 h-5 text-violet-700" />,
      iconBg: 'bg-violet-50 border-violet-200',
      title: 'AI Lab',
      desc: tx({
        vi: 'Dùng Gemini key miễn phí: hỏi đáp kho tri thức có nguồn, chấm kế hoạch theo rubric, thư viện prompt.',
        en: 'Bring your free Gemini key: library Q&A with sources, rubric feedback on plans and a prompt library.',
        zh: '接入免费 Gemini 密钥：带引用的知识库问答、按评分标准评审方案与提示词库。',
      }),
    },
    {
      to: '/luyen-tap',
      icon: <GraduationCap className="w-5 h-5 text-emerald-700" />,
      iconBg: 'bg-emerald-50 border-emerald-200',
      title: tx({ vi: 'Luyện tập', en: 'Practice Arena', zh: '实战竞技场' }),
      desc: tx({
        vi: 'Trắc nghiệm Arena, Blitz 60 giây, flashcard SM-2 và kho lỗi sai cho GA4, SEO, Ads, AI.',
        en: 'Quiz arena, 60-second blitz, SM-2 flashcards and a mistake vault for GA4, SEO, ads and AI.',
        zh: 'GA4、SEO、Ads 与 AI 的测验竞技场、60 秒快答、SM-2 闪卡与错题本。',
      }),
    },
  ];

  const secondary = [
    { to: '/tin-tuc-marketing', label: tx({ vi: 'Tin tức Marketing', en: 'Marketing News', zh: '营销资讯' }), icon: <Newspaper className="w-4 h-4 text-brand-600" /> },
    { to: '/thu-vien-sach', label: tx({ vi: `Sách Marketing (${stats.books}+)`, en: `Books (${stats.books}+)`, zh: `营销图书（${stats.books}+）` }), icon: <BookOpen className="w-4 h-4 text-amber-600" /> },
    { to: '/tu-sach-cong-cong', label: tx({ vi: 'Tủ sách NFT 1/1', en: '1/1 NFT Shelf', zh: '1/1 NFT 书架' }), icon: <Award className="w-4 h-4 text-brand-600" /> },
  ];

  return (
    <section aria-labelledby="home-pillars" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 id="home-pillars" className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight">
            {tx({ vi: 'Bạn muốn bắt đầu từ đâu?', en: 'Where do you want to start?', zh: '您想从哪里开始？' })}
          </h2>
          <p className="text-sm text-ink-600 mt-0.5">
            {tx({
              vi: 'Mọi mục đều miễn phí, thiết kế cho sinh viên và người mới làm Marketing.',
              en: 'Every section is free and built for marketing students and junior marketers.',
              zh: '所有栏目均免费开放，专为市场营销学生与初学者打造。',
            })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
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
          <span>{tx({ vi: 'Khóa học YouTube', en: 'YouTube course', zh: 'YouTube 课程' })}</span>
        </a>
        <Link
          to="/gioi-thieu"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-brand-700 hover:underline"
        >
          <span>{tx({ vi: 'Về giảng viên', en: 'About the editor', zh: '关于主编' })}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
};
