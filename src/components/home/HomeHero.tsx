import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bot,
  ChevronRight,
  ExternalLink,
  FlaskConical,
  Search,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useTranslation } from '../../i18n';

export interface HomeStats {
  tools: number;
  aiTools: number;
  labs: number;
  articles: number;
  caseStudies: number;
  books: number;
}

/** Hero trang chủ: định vị "học bằng làm thật", ô tìm kiếm, CTA và dải số liệu. */
export const HomeHero: React.FC<{ stats: HomeStats }> = ({ stats }) => {
  const { tx } = useTranslation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/blog?q=${encodeURIComponent(q)}` : '/blog');
  };

  const statItems = [
    { value: `${stats.tools}+`, label: tx({ vi: 'công cụ Martech', en: 'Martech tools', zh: 'Martech 工具' }), to: '/cong-cu' },
    { value: `${stats.aiTools}+`, label: tx({ vi: 'công cụ AI', en: 'AI tools', zh: 'AI 工具' }), to: '/ai-tools' },
    { value: `${stats.labs}`, label: tx({ vi: 'lab mô phỏng', en: 'simulation labs', zh: '模拟实验室' }), to: '/mo-phong-marketing' },
    { value: `${stats.articles}`, label: tx({ vi: 'bài viết', en: 'articles', zh: '精选文章' }), to: '/blog' },
    { value: `${stats.caseStudies}`, label: tx({ vi: 'case study', en: 'case study', zh: '经典案例' }), to: '/case-study' },
  ];

  return (
    <section className="bg-white border-b border-slate-200/80">
      <div className="w-full px-4 sm:px-6 lg:px-10 pt-4 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Banner chính */}
          <div className="lg:col-span-2 relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#1c244b] via-[#172859] to-[#046bd2] text-white p-6 sm:p-9 shadow-soft">
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-white/5 blur-2xl pointer-events-none"
            />
            <div className="relative space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-brand-100 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {tx({
                    vi: 'Nền tảng học Marketing thực chiến cho sinh viên',
                    en: 'Applied marketing learning platform for students',
                    zh: '面向学生的实战市场营销学习平台',
                  })}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl xl:text-[2.35rem] font-extrabold leading-tight tracking-tight">
                {tx({
                  vi: (
                    <>
                      Học Marketing bằng cách làm thật.
                      <span className="block text-brand-100">Công cụ, mô phỏng và nghiên cứu ở cùng một nơi.</span>
                    </>
                  ),
                  en: (
                    <>
                      Learn marketing by doing.
                      <span className="block text-brand-100">Tools, simulations and research in one place.</span>
                    </>
                  ),
                  zh: (
                    <>
                      在实战中学习市场营销。
                      <span className="block text-brand-100">工具、模拟实验与学术研究一站集成。</span>
                    </>
                  ),
                })}
              </h1>

              <p className="text-sm text-slate-200 max-w-2xl leading-relaxed">
                {tx({
                  vi: `Chọn công cụ trong ${stats.tools}+ Martech và ${stats.aiTools}+ AI tools (đã kiểm tra bản miễn phí, ưu đãi sinh viên), ra quyết định trong ${stats.labs} lab mô phỏng, đọc ${stats.articles} bài viết và ${stats.caseStudies} case study biên tập theo chuẩn EEAT.`,
                  en: `Pick the right stack from ${stats.tools}+ Martech and ${stats.aiTools}+ AI tools (free tiers and student perks checked), make decisions in ${stats.labs} marketing simulation labs, and read ${stats.articles} articles and ${stats.caseStudies} case studies edited to EEAT standards.`,
                  zh: `从 ${stats.tools}+ Martech 与 ${stats.aiTools}+ AI Tools 中挑选合适工具（已核查免费版与学生优惠），在 ${stats.labs} 个模拟实验室中练习 CMO 决策，并研读 ${stats.articles} 篇文章与 ${stats.caseStudies} 个 EEAT 标准案例。`,
                })}
              </p>

              <form onSubmit={onSearch} role="search" className="flex max-w-xl rounded-xl bg-white p-1 shadow-sm">
                <label htmlFor="home-search" className="sr-only">
                  {tx({ vi: 'Tìm bài viết', en: 'Search articles', zh: '搜索文章' })}
                </label>
                <div className="flex items-center pl-3 text-ink-500">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  id="home-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={tx({
                    vi: 'Tìm: GA4, STP, AIDA, TikTok Shop…',
                    en: 'Search: GA4, STP, AIDA, TikTok Shop…',
                    zh: '搜索：GA4、STP、AIDA、TikTok Shop…',
                  })}
                  className="flex-1 min-w-0 bg-transparent px-2.5 py-2 text-sm text-ink-900 placeholder:text-ink-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  {tx({ vi: 'Tìm', en: 'Search', zh: '搜索' })}
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Link
                  to="/mo-phong-marketing"
                  className="px-4 py-2.5 rounded-lg bg-amber-300 hover:bg-amber-200 text-ink-900 text-xs font-extrabold uppercase tracking-wider shadow-sm transition-colors flex items-center gap-1.5"
                >
                  <FlaskConical className="w-4 h-4" />
                  <span>{tx({ vi: 'Vào Lab mô phỏng', en: 'Try a simulation lab', zh: '进入模拟实验室' })}</span>
                </Link>
                <Link
                  to="/cong-cu"
                  className="px-4 py-2.5 rounded-lg bg-white text-ink-900 text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-brand-50 transition-colors flex items-center gap-1.5"
                >
                  <Wrench className="w-4 h-4 text-brand-600" />
                  <span>{tx({ vi: 'Sàn Công Cụ', en: 'Martech Hub', zh: '营销工具库' })}</span>
                </Link>
                <Link
                  to="/ai-tools"
                  className="px-4 py-2.5 rounded-lg bg-white/10 border border-white/25 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/20 transition-colors flex items-center gap-1.5"
                >
                  <Bot className="w-4 h-4 text-brand-100" />
                  <span>{tx({ vi: 'Sàn AI Tools', en: 'AI Tools Hub', zh: 'AI Tools 库' })}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Cột phải: giảng viên + kiểm tra năng lực */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <div className="bg-brand-50/70 border border-brand-200 rounded-2xl p-5 flex flex-col justify-between gap-3 hover:border-brand-400 transition-colors">
              <div className="flex items-start gap-3.5">
                <img
                  src="/logo.jpg"
                  alt={tx({ vi: 'ThS. Trần Thanh Tùng', en: 'Tung Tran, MBA', zh: 'Tung Tran, MBA' })}
                  width={56}
                  height={56}
                  className="w-14 h-14 rounded-xl object-cover border-2 border-white shadow-xs shrink-0"
                />
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider bg-brand-600 text-white px-2 py-0.5 rounded">
                    {tx({ vi: 'Giảng viên biên tập', en: 'Faculty advisor', zh: '主编辑讲师' })}
                  </span>
                  <h2 className="text-base font-extrabold text-ink-900 mt-1.5">
                    {tx({ vi: 'ThS. Trần Thanh Tùng (MBA)', en: 'Tung Tran, MBA', zh: 'Tung Tran, MBA' })}
                  </h2>
                  <p className="text-xs text-ink-700 mt-0.5 leading-snug">
                    {tx({
                      vi: 'Giảng viên Marketing, Đại học Nguyễn Tất Thành (NTTU). Sáng lập hệ sinh thái VNEconomics.',
                      en: 'Marketing lecturer, Nguyen Tat Thanh University (NTTU). Founder of the VNEconomics ecosystem.',
                      zh: '阮必成大学 (NTTU) 市场营销讲师，VNEconomics 生态系统创始人。',
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-brand-200/60">
                <Link to="/gioi-thieu" className="text-xs font-bold flex items-center gap-1 text-brand-600 hover:underline">
                  <span>{tx({ vi: 'Hồ sơ & phương pháp biên tập', en: 'Profile & editorial method', zh: '简介与编辑方法' })}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://www.linkedin.com/in/tranthanhtung37/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-ink-700 hover:text-brand-600 flex items-center gap-1"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-3 hover:border-brand-300 transition-colors">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded">
                  {tx({ vi: 'Tự đánh giá', en: 'Self-assessment', zh: '能力自测' })}
                </span>
                <h2 className="text-base font-bold text-ink-900 mt-2">
                  {tx({
                    vi: 'Kiểm tra năng lực Digital Marketing',
                    en: 'Digital Marketing competency check',
                    zh: 'Digital Marketing 能力测评',
                  })}
                </h2>
                <p className="text-xs text-ink-600 mt-0.5">
                  {tx({
                    vi: 'Bài trắc nghiệm miễn phí về Digital Marketing, E-Marcomme và chuyên khảo trên VNEconomics.com.',
                    en: 'Free quizzes on Digital Marketing and E-Marcomme, plus research monographs on VNEconomics.com.',
                    zh: '提供 Digital Marketing 与 E-Marcomme 免费测验，以及 VNEconomics.com 专题研究。',
                  })}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a
                  href="https://vneconomics.com/kiem-tra-kien-thuc-digital-marketing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold flex items-center gap-1 text-brand-600 hover:underline"
                >
                  <span>{tx({ vi: 'Làm bài kiểm tra', en: 'Take the quiz', zh: '开始测验' })}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/luyen-tap"
                  className="text-xs font-semibold flex items-center gap-1 text-ink-700 hover:text-brand-600"
                >
                  <span>{tx({ vi: 'Luyện tập flashcard', en: 'Flashcard practice', zh: '闪卡练习' })}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Dải số liệu */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {statItems.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="rounded-xl border border-slate-200 bg-surface-100/60 px-4 py-3 hover:border-brand-300 hover:bg-brand-50/50 transition-colors last:col-span-2 sm:last:col-span-1"
            >
              <span className="flex items-baseline gap-1.5">
                <span className="text-xl font-extrabold text-ink-900 tabular-nums">{s.value}</span>
                <span className="text-xs text-ink-600">{s.label}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
