import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, ExternalLink, Youtube, Linkedin, Facebook, Wrench, Bot, BookOpen, Award, BookMarked, Newspaper, Building2, LineChart } from 'lucide-react';
import catalogStats from '../data/catalogStats.json';
import { categories } from '../data/categories';
import { useTranslation, localizeCategory } from '../i18n';

export const Footer: React.FC = () => {
  const { lang, t, tx } = useTranslation();
  const footerCategories = categories
    .filter((c) => c.featuredInFooter)
    .map((c) => localizeCategory(c, lang));

  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      {/* Signature Pastel Sky-Blue Top Banner (#D1EFFF) matching Marketing2Student brand */}
      <div className="bg-brand-100 border-b border-brand-200/80 py-6">
        <div className="w-full px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider bg-ink-900 text-white px-2.5 py-0.5 rounded">
              {t('footer.bannerBadge')}
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-ink-900 mt-1">
              {t('footer.bannerTitle')}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://vneconomics.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-ink-900 hover:bg-ink-800 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <span>VNEconomics.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://store.vneconomics.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <span>{t('footer.vibelabBtn')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-10 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white border-2 border-brand-200 flex items-center justify-center p-0.5 shadow-sm overflow-hidden">
                <img src="/logo-vneconomics.png" alt="Marketing2Student - vneconomics" className="w-full h-full object-contain rounded-lg" />
              </div>
              <div>
                <span className="text-lg font-black tracking-tight text-ink-900 block leading-none">
                  Marketing2Student
                </span>
                <span className="text-[11px] text-brand-600 font-semibold">
                  {t('footer.lecturerSubtitle')}
                </span>
              </div>
            </Link>
            <Link
              to="/gioi-thieu"
              className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-200 hover:border-brand-300 transition-colors group"
            >
              <img
                src="/images/founder-tran-thanh-tung.jpg"
                alt="ThS. Trần Thanh Tùng (Tran Thanh Tung, MBA)"
                className="w-8 h-8 rounded-lg object-cover object-top border border-brand-200 shrink-0"
              />
              <div className="leading-tight">
                <span className="text-xs font-bold text-ink-900 group-hover:text-brand-700 block">
                  {tx({
                    vi: 'Admin & Founder: ThS. Trần Thanh Tùng',
                    en: 'Admin & Founder: Tran Thanh Tung, MBA',
                    zh: '主编与创始人：Tran Thanh Tung, MBA',
                  })}
                </span>
                <span className="text-[11px] text-ink-500 block">
                  {tx({
                    vi: 'Giảng viên ĐH Nguyễn Tất Thành • Hồ sơ ORCID',
                    en: 'Lecturer at NTTU • ORCID 0009-0003-9206-916X',
                    zh: '阮必成大学 (NTTU) 讲师 • ORCID 0009-0003-9206-916X',
                  })}
                </span>
              </div>
            </Link>
            <p className="text-sm text-ink-600 max-w-md leading-relaxed">
              {t('footer.brandDesc')}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com/tungvneconomics"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-brand-600 hover:text-white text-ink-700 flex items-center justify-center transition-colors"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/tranthanhtung37/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-brand-600 hover:text-white text-ink-700 flex items-center justify-center transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@vn-economics"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-rose-600 hover:text-white text-ink-700 flex items-center justify-center transition-colors"
                title="YouTube Channel"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <span className="text-slate-300">•</span>
              <Link
                to="/gioi-thieu"
                className="inline-flex items-center gap-1 text-xs font-semibold text-ink-700 hover:text-brand-600 transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{t('footer.eeatLink')}</span>
              </Link>
            </div>
          </div>

          {/* Chuyên mục */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink-900 mb-4">
              {t('footer.coreCategoriesHeading')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerCategories.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/category/${cat.slug}`} className="text-ink-600 hover:text-brand-600 transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/tin-tuc-marketing" className="text-sky-700 font-bold hover:underline flex items-center gap-1.5">
                  <Newspaper className="w-4 h-4 shrink-0" />
                  <span>{tx({ vi: 'Tin tức Marketing (4 Chu kỳ)', en: 'Marketing News (Daily–Annual)', zh: '营销资讯（日 / 周 / 月 / 年）' })}</span>
                </Link>
              </li>
              <li>
                <Link to="/thi-truong" className="text-emerald-700 font-bold hover:underline flex items-center gap-1.5">
                  <LineChart className="w-4 h-4 shrink-0" />
                  <span>{tx({ vi: 'Số liệu thị trường marketing', en: 'Marketing Market Data', zh: '营销市场数据' })}</span>
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-ink-700 font-semibold hover:text-brand-600 transition-colors">
                  {t('footer.viewAllCategories', { count: categories.length })}
                </Link>
              </li>
              <li>
                <Link to="/cong-cu" className="text-brand-600 font-semibold hover:underline flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 shrink-0" />
                  <span>
                    {tx({
                      vi: `Sàn Công Cụ Marketing (${catalogStats.marketingTools}+)`,
                      en: `Marketing Tools Hub (${catalogStats.marketingTools}+)`,
                      zh: `营销工具库（${catalogStats.marketingTools}+）`,
                    })}
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/san-agency" className="text-indigo-700 font-semibold hover:underline flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 shrink-0" />
                  <span>
                    {tx({
                      vi: `Sàn Agency Việt Nam (${catalogStats.agencies}+)`,
                      en: `Vietnam Agency Hub (${catalogStats.agencies}+)`,
                      zh: `越南 Agency 名录（${catalogStats.agencies}+）`,
                    })}
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/ai-tools" className="text-brand-700 font-bold hover:underline flex items-center gap-1.5">
                  <Bot className="w-4 h-4 shrink-0" />
                  <span>
                    {tx({
                      vi: `Sàn AI Tools (${catalogStats.aiTools}+)`,
                      en: `AI Tools Hub (${catalogStats.aiTools}+)`,
                      zh: `AI 工具库（${catalogStats.aiTools}+）`,
                    })}
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Học liệu & Tủ sách Marketing */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink-900 mb-4">
              {t('footer.booksHeading')}
            </h3>
            <ul className="space-y-2.5 text-xs text-ink-600 leading-normal">
              <li>
                <Link
                  to="/thu-vien-sach"
                  className="text-brand-700 font-bold hover:underline flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0 text-brand-600" />
                  <span>{t('footer.bookLibraryLink', { count: catalogStats.books })}</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/tu-sach-cong-cong"
                  className="text-ink-800 font-semibold hover:text-brand-600 flex items-center gap-1.5"
                >
                  <Award className="w-3.5 h-3.5 shrink-0 text-amber-500" />
                  <span>{t('footer.publicShelfLink')}</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/tu-sach-cua-toi"
                  className="text-ink-800 font-semibold hover:text-brand-600 flex items-center gap-1.5"
                >
                  <BookMarked className="w-3.5 h-3.5 shrink-0 text-brand-600" />
                  <span>{t('footer.myShelfLink')}</span>
                </Link>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=-FFQdJ3918M&list=PLKmW2URrf3HjXe1Xv5nUlyBtuPmyE8lSt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-600 transition-colors flex items-center gap-1"
                >
                  <span>{t('footer.youtubeCourseLink')}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://vneconomics.com/kiem-tra-kien-thuc-digital-marketing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-600 transition-colors flex items-center gap-1"
                >
                  <span>{t('footer.dmQuizLink')}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://vneconomics.com/kiem-tra-kien-thuc-e-marcomme/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-600 transition-colors flex items-center gap-1"
                >
                  <span>{tx({ vi: '• Kiểm tra kiến thức E-Marcomme', en: '• E-Marcomme Assessment', zh: '• E-Marcomme 能力测验' })}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://vneconomics.com/kinh-te-ky-thuat-so/digital-marketing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-600 transition-colors flex items-center gap-1"
                >
                  <span>{t('footer.vneResearchLink')}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-100 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-500">
          <div className="space-y-1.5 text-center sm:text-left">
            <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
            <p className="text-[11px] text-ink-500">
              {tx({
                vi: (
                  <>
                    Nội dung trên website được phát hành theo giấy phép{' '}
                    <a
                      href="https://creativecommons.org/licenses/by/4.0/deed.vi"
                      target="_blank"
                      rel="license noopener noreferrer"
                      className="font-semibold text-brand-700 hover:underline inline-flex items-center gap-0.5"
                    >
                      CC BY 4.0 (Ghi công 4.0 Quốc tế)
                      <ExternalLink className="w-3 h-3 inline shrink-0" />
                    </a>
                    .
                  </>
                ),
                en: (
                  <>
                    Website content is licensed under{' '}
                    <a
                      href="https://creativecommons.org/licenses/by/4.0/"
                      target="_blank"
                      rel="license noopener noreferrer"
                      className="font-semibold text-brand-700 hover:underline inline-flex items-center gap-0.5"
                    >
                      CC BY 4.0 (Attribution 4.0 International)
                      <ExternalLink className="w-3 h-3 inline shrink-0" />
                    </a>
                    .
                  </>
                ),
                zh: (
                  <>
                    本站内容采用{' '}
                    <a
                      href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans"
                      target="_blank"
                      rel="license noopener noreferrer"
                      className="font-semibold text-brand-700 hover:underline inline-flex items-center gap-0.5"
                    >
                      CC BY 4.0（署名 4.0 国际许可协议）
                      <ExternalLink className="w-3 h-3 inline shrink-0" />
                    </a>{' '}
                    发布。
                  </>
                ),
              })}
            </p>
          </div>
          <p className="flex items-center gap-1">
            {tx({
              vi: (
                <>
                  Nền tảng thế hệ mới xây dựng với <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> trên kiến trúc VneconomicsStore (Vite + React + Tailwind CSS).
                </>
              ),
              en: (
                <>
                  Built with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> on the VNEconomics Ecosystem (Vite + React + Tailwind CSS).
                </>
              ),
              zh: (
                <>
                  基于 VNEconomics 生态构建（Vite + React + Tailwind CSS）<Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                </>
              ),
            })}
          </p>
        </div>
      </div>
    </footer>
  );
};
