import React from 'react';
import { BookMarked, ClipboardCheck, ExternalLink, Globe, Languages, Sprout, Store } from 'lucide-react';
import { useTranslation } from '../../i18n';

/** Hệ sinh thái VNEconomics, dạng ô gọn. */
export const HomeEcosystem: React.FC = () => {
  const { tx } = useTranslation();
  const ecosystemSites = [
    {
      name: 'VNEconomics',
      domain: 'vneconomics.com',
      url: 'https://vneconomics.com/',
      tag: tx({ vi: 'Kinh tế số & AI', en: 'Digital Economy & AI', zh: '数字经济与 AI' }),
      description: tx({
        vi: 'Chuyên trang Kinh tế số, Tài sản số, Trí tuệ nhân tạo, Digital Marketing và nghiên cứu học thuật.',
        en: 'Research portal covering the Digital Economy, Digital Assets, Artificial Intelligence, Digital Marketing, and Academic Methodology.',
        zh: '数字经济、数字资产、人工智能、数字营销与学术研究门户。',
      }),
      icon: <Globe className="w-4 h-4 text-brand-600" />,
      badgeClass: 'bg-brand-50 text-brand-700 border-brand-200',
    },
    {
      name: 'VNEconomics Store',
      domain: 'store.vneconomics.com',
      url: 'https://store.vneconomics.com/',
      tag: tx({ vi: 'Kho tài nguyên số', en: 'Digital Resource Hub', zh: '数字资源库' }),
      description: tx({
        vi: 'Thư viện công cụ số, AI tools, phần mềm mã nguồn mở tuyển chọn và giải pháp thực chiến.',
        en: 'Curated marketplace of digital workflows, AI agent skills, open-source software, and applied templates.',
        zh: '精选数字工作流、AI Agent 技能、开源软件与实战模板平台。',
      }),
      icon: <Store className="w-4 h-4 text-indigo-600" />,
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
    {
      name: 'VNEconomics Testing',
      domain: 'staging-store.vneconomics.com',
      url: 'https://staging-store.vneconomics.com/',
      tag: tx({ vi: 'Khảo thí trực tuyến', en: 'Online Assessment', zh: '在线测评' }),
      description: tx({
        vi: 'Hệ thống kiểm tra và đánh giá học phần trực tuyến tối ưu trên di động với 8 lớp bảo vệ.',
        en: 'Mobile-first online examination and course competency assessment portal featuring 8-layer integrity protection.',
        zh: '移动端优先的在线课程考试与能力评估系统，具备 8 层诚信防护。',
      }),
      icon: <ClipboardCheck className="w-4 h-4 text-emerald-600" />,
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      name: 'VNResearch Dictionary',
      domain: 'vnresearch-dictionary.vercel.app',
      url: 'https://vnresearch-dictionary.vercel.app/',
      tag: tx({ vi: 'Từ điển NCKH', en: 'Research Lexicon', zh: '科研术语词典' }),
      description: tx({
        vi: 'Từ điển thuật ngữ Phương pháp Nghiên cứu Khoa học song ngữ Anh - Việt, trích dẫn APA & chỉ số thực nghiệm.',
        en: 'Bilingual English–Vietnamese dictionary of Research Methodology terms, APA citations, empirical metrics, and common pitfalls.',
        zh: '英越双语科研方法论词典，涵盖 APA 引用、实证指标与常见误区。',
      }),
      icon: <BookMarked className="w-4 h-4 text-amber-600" />,
      badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      name: 'IELTS Practice Vietnamese',
      domain: 'ielts-practice-vietnamese.vercel.app',
      url: 'https://ielts-practice-vietnamese.vercel.app/',
      tag: tx({ vi: 'Luyện thi IELTS & AI', en: 'IELTS & AI Engine', zh: 'IELTS 与 AI 引擎' }),
      description: tx({
        vi: 'Nền tảng luyện tập IELTS chuyên sâu cho người Việt tích hợp Multi-Model AI Engine.',
        en: 'Interactive IELTS preparation platform tailored for Vietnamese learners powered by a Multi-Model AI Engine.',
        zh: '基于多模型 AI 引擎的交互式雅思备考平台。',
      }),
      icon: <Languages className="w-4 h-4 text-rose-600" />,
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    },
    {
      name: 'Yêu Trồng Cây',
      domain: 'yeutrongcay.com',
      url: 'https://yeutrongcay.com/',
      tag: tx({ vi: 'Cộng đồng xanh', en: 'Green Community', zh: '绿色社区' }),
      description: tx({
        vi: 'Nền tảng thực vật bản địa, cẩm nang làm vườn đô thị, lịch nông vụ và nông nghiệp tuần hoàn.',
        en: 'Native Vietnamese flora encyclopedia, urban balcony gardening guides, seasonal calendars, and circular sustainability.',
        zh: '越南本土植物百科、城市阳台园艺指南、农事历与循环可持续社区。',
      }),
      icon: <Sprout className="w-4 h-4 text-teal-600" />,
      badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
    },
  ];


  return (
    <section aria-labelledby="home-ecosystem" className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
        <div>
          <h2 id="home-ecosystem" className="text-base sm:text-lg font-extrabold text-ink-900 tracking-tight">
            {tx({ vi: 'Hệ sinh thái VNEconomics', en: 'The VNEconomics ecosystem', zh: 'VNEconomics 生态系统' })}
          </h2>
          <p className="text-xs text-ink-600 mt-0.5">
            {tx({
              vi: 'Các nền tảng nghiên cứu, tài nguyên số, khảo thí và cộng đồng cùng một người biên tập.',
              en: 'Research, digital resources, online assessment and community sites by the same editor.',
              zh: '同一主编旗下的学术研究、数字资源、在线测评与社区平台。',
            })}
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
