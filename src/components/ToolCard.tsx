import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowUpRight, Flag, GraduationCap, Award, Signal } from 'lucide-react';
import { MarketingTool, ToolListItem } from '../types';
import { hasEduPerk, hasFreeCert } from '../data/tools/toolFacets';
import { useTranslation, localizeToolListItem, localizePricingLabel, localizeLevelLabel } from '../i18n';

interface ToolCardProps {
  tool: ToolListItem;
}

const pricingBadgeColors: Record<MarketingTool['pricing'], string> = {
  'Miễn phí 100%': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Mã nguồn mở': 'bg-teal-50 text-teal-700 border-teal-200',
  'Freemium': 'bg-brand-50 text-brand-700 border-brand-200',
  'Dùng thử / Trả phí': 'bg-amber-50 text-amber-800 border-amber-200',
};

/** Màu nền chữ cái đại diện, cố định theo slug để mỗi công cụ luôn cùng một màu. */
const monogramColors = [
  'bg-brand-600',
  'bg-emerald-600',
  'bg-indigo-600',
  'bg-rose-600',
  'bg-amber-600',
  'bg-teal-600',
  'bg-violet-600',
  'bg-sky-700',
];

const hashSlug = (s: string) => s.split('').reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

const getHost = (url: string) => {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
};

export const ToolLogo: React.FC<{ name: string; slug: string; url: string; size?: 'sm' | 'md' }> = ({
  name,
  slug,
  url,
  size = 'md',
}) => {
  const [failed, setFailed] = useState(false);
  const host = getHost(url);
  const initials = name
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  const boxCls = size === 'sm' ? 'w-8 h-8 rounded-md text-xs' : 'w-10 h-10 rounded-lg text-sm';
  const imgCls = size === 'sm' ? 'w-5 h-5' : 'w-6 h-6';

  if (!host || failed) {
    return (
      <span
        aria-hidden="true"
        className={`${boxCls} shrink-0 ${monogramColors[hashSlug(slug) % monogramColors.length]} text-white font-black flex items-center justify-center`}
      >
        {initials || '•'}
      </span>
    );
  }
  return (
    <span className={`${boxCls} shrink-0 bg-white border border-slate-200 flex items-center justify-center overflow-hidden`}>
      <img
        src={`https://www.google.com/s2/favicons?domain=${host}&sz=64`}
        alt=""
        width={size === 'sm' ? 20 : 24}
        height={size === 'sm' ? 20 : 24}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={`${imgCls} object-contain`}
      />
    </span>
  );
};

export const ToolCard: React.FC<ToolCardProps> = ({ tool: rawTool }) => {
  const { lang, isEn, tx } = useTranslation();
  const tool = isEn ? localizeToolListItem(rawTool, lang) : rawTool;
  const pricingText = localizePricingLabel(rawTool.pricing, lang);
  const levelText = localizeLevelLabel(rawTool.level, lang);
  const detailPath = tool.isAiTool ? `/ai-tools/${tool.slug}` : `/cong-cu/${tool.slug}`;
  const isVn = tool.categorySlug === 'vietnam-martech' || tool.categorySlug === 'vietnam-ai-tools';
  const edu = hasEduPerk(rawTool);
  const cert = hasFreeCert(rawTool);

  return (
    <article className="group relative bg-white border border-slate-200/90 hover:border-brand-600 focus-within:border-brand-600 rounded-xl shadow-soft hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-150 flex flex-col p-3.5 gap-2.5">
      {/* Header: logo + name */}
      <div className="flex items-start gap-2.5">
        <ToolLogo name={tool.name} slug={tool.slug} url={tool.officialUrl} />
        <div className="min-w-0 flex-1">
          <h3 className="text-xs sm:text-sm font-extrabold text-ink-900 leading-snug line-clamp-2 group-hover:text-brand-600 transition-colors">
            {/* Liên kết phủ toàn thẻ: bấm vào bất kỳ đâu trên thẻ đều mở trang chi tiết */}
            <Link to={detailPath} className="after:absolute after:inset-0 after:rounded-xl focus:outline-none" title={tool.name}>
              {tool.name}
            </Link>
          </h3>
          <p className="text-[10px] font-semibold text-brand-600 truncate mt-0.5" title={tool.category}>
            {tool.category}
          </p>
        </div>
        <ArrowUpRight className="hidden sm:block w-4 h-4 shrink-0 text-slate-300 group-hover:text-brand-600 transition-colors" />
      </div>

      <p className="text-[11px] text-ink-500 line-clamp-3 leading-relaxed flex-1">{tool.excerpt}</p>

      {/* Signals for students */}
      {(tool.featured || isVn || edu || cert) && (
        <div className="flex flex-wrap gap-1 text-[9px] font-bold uppercase tracking-wide">
          {tool.featured && (
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-brand-600 text-white">
              <Sparkles className="w-2.5 h-2.5" />
              {tx({ vi: 'Khuyên dùng', en: 'Pick', zh: '精选推荐' })}
            </span>
          )}
          {edu && (
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
              <GraduationCap className="w-2.5 h-2.5" />
              {tx({ vi: 'Ưu đãi SV', en: 'Student perk', zh: '学生优惠' })}
            </span>
          )}
          {cert && (
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
              <Award className="w-2.5 h-2.5" />
              {tx({ vi: 'Chứng chỉ', en: 'Free cert', zh: '免费证书' })}
            </span>
          )}
          {isVn && (
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
              <Flag className="w-2.5 h-2.5" />
              {tx({ vi: 'Make-in-VN', en: 'Make-in-VN', zh: '越南本土' })}
            </span>
          )}
        </div>
      )}

      {/* Footer meta */}
      <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-1.5 text-[10px]">
        <span className={`font-bold px-2 py-0.5 rounded border whitespace-nowrap ${pricingBadgeColors[rawTool.pricing]}`}>
          {pricingText}
        </span>
        <span className="inline-flex items-center gap-1 text-ink-500 font-medium whitespace-nowrap">
          <Signal className="w-3 h-3 text-ink-400" />
          {levelText}
        </span>
      </div>
    </article>
  );
};
