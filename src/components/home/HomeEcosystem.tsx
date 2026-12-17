import React from 'react';
import { BookMarked, ClipboardCheck, ExternalLink, Globe, Languages, Sprout, Store } from 'lucide-react';
import { useTranslation } from '../../i18n';

/** Hệ sinh thái VNEconomics, dạng ô gọn. */
export const HomeEcosystem: React.FC = () => {
  const { isEn } = useTranslation();
  const ecosystemSites = [
    {
      name: 'VNEconomics',
      domain: 'vneconomics.com',
      url: 'https://vneconomics.com/',
      tag: isEn ? 'Digital Economy & AI' : 'Kinh tế số & AI',
      description: isEn
        ? 'Research portal covering the Digital Economy, Digital Assets, Artificial Intelligence, Digital Marketing, and Academic Methodology.'
        : 'Chuyên trang Kinh tế số, Tài sản số, Trí tuệ nhân tạo, Digital Marketing và nghiên cứu học thuật.',
      icon: <Globe className="w-4 h-4 text-brand-600" />,
      badgeClass: 'bg-brand-50 text-brand-700 border-brand-200',
    },
    {
      name: 'VNEconomics Store',
      domain: 'store.vneconomics.com',
      url: 'https://store.vneconomics.com/',
      tag: isEn ? 'Digital Resource Hub' : 'Kho tài nguyên số',
      description: isEn
        ? 'Curated marketplace of digital workflows, AI agent skills, open-source software, and applied templates.'
        : 'Thư viện công cụ số, AI tools, phần mềm mã nguồn mở tuyển chọn và giải pháp thực chiến.',
      icon: <Store className="w-4 h-4 text-indigo-600" />,
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
    {
      name: 'VNEconomics Testing',
      domain: 'staging-store.vneconomics.com',
      url: 'https://staging-store.vneconomics.com/',
      tag: isEn ? 'Online Assessment' : 'Khảo thí trực tuyến',
      description: isEn
        ? 'Mobile-first online examination and course competency assessment portal featuring 8-layer integrity protection.'
        : 'Hệ thống kiểm tra và đánh giá học phần trực tuyến tối ưu trên di động với 8 lớp bảo vệ.',
      icon: <ClipboardCheck className="w-4 h-4 text-emerald-600" />,
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      name: 'VNResearch Dictionary',
      domain: 'vnresearch-dictionary.vercel.app',
      url: 'https://vnresearch-dictionary.vercel.app/',
      tag: isEn ? 'Research Lexicon' : 'Từ điển NCKH',
      description: isEn
        ? 'Bilingual English–Vietnamese dictionary of Research Methodology terms, APA citations, empirical metrics, and common pitfalls.'
        : 'Từ điển thuật ngữ Phương pháp Nghiên cứu Khoa học song ngữ Anh - Việt, trích dẫn APA & chỉ số thực nghiệm.',
      icon: <BookMarked className="w-4 h-4 text-amber-600" />,
      badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      name: 'IELTS Practice Vietnamese',
      domain: 'ielts-practice-vietnamese.vercel.app',
      url: 'https://ielts-practice-vietnamese.vercel.app/',
      tag: isEn ? 'IELTS & AI Engine' : 'Luyện thi IELTS & AI',
      description: isEn
        ? 'Interactive IELTS preparation platform tailored for Vietnamese learners powered by a Multi-Model AI Engine.'
        : 'Nền tảng luyện tập IELTS chuyên sâu cho người Việt tích hợp Multi-Model AI Engine.',
      icon: <Languages className="w-4 h-4 text-rose-600" />,
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    },
    {
      name: 'Yêu Trồng Cây',
      domain: 'yeutrongcay.com',
      url: 'https://yeutrongcay.com/',
      tag: isEn ? 'Green Community' : 'Cộng đồng xanh',
      description: isEn
        ? 'Native Vietnamese flora encyclopedia, urban balcony gardening guides, seasonal calendars, and circular sustainability.'
        : 'Nền tảng thực vật bản địa, cẩm nang làm vườn đô thị, lịch nông vụ và nông nghiệp tuần hoàn.',
      icon: <Sprout className="w-4 h-4 text-teal-600" />,
      badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
    },
  ];


  return (
    <section aria-labelledby="home-ecosystem" className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
        <div>
          <h2 id="home-ecosystem" className="text-base sm:text-lg font-extrabold text-ink-900 tracking-tight">
            {isEn ? 'The VNEconomics ecosystem' : 'Hệ sinh thái VNEconomics'}
          </h2>
          <p className="text-xs text-ink-600 mt-0.5">
            {isEn
              ? 'Research, digital resources, online assessment and community sites by the same editor.'
              : 'Các nền tảng nghiên cứu, tài nguyên số, khảo thí và cộng đồng cùng một người biên tập.'}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-2.5">
        {ecosystemSites.map((site) => (
          <a
            key={site.url}
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            title={site.description}
            className="group rounded-lg border border-slate-200 p-3 hover:border-brand-400 hover:bg-brand-50/30 transition-colors flex items-start gap-2.5"
          >
            <div className="w-8 h-8 shrink-0 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center">
              {site.icon}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1">
                <span className="text-xs font-extrabold text-ink-900 truncate group-hover:text-brand-700">{site.name}</span>
                <ExternalLink className="w-3 h-3 text-ink-500 shrink-0" />
              </div>
              <span className={`inline-block mt-1 text-[10px] font-semibold border rounded px-1.5 py-0.5 ${site.badgeClass}`}>
                {site.tag}
              </span>
              <p className="text-[11px] text-ink-500 mt-1 truncate">{site.domain}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
