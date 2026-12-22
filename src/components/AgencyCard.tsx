import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ExternalLink,
  MapPin,
  GraduationCap,
  Users,
  Globe2,
  Building2,
} from 'lucide-react';
import { AgencyListItem, AgencyType } from '../types';
import { useTranslation } from '../i18n';

interface AgencyCardProps {
  agency: AgencyListItem;
  variant?: 'grid' | 'list';
}

const typeBadgeColors: Record<AgencyType, string> = {
  'Global Network': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Regional Network': 'bg-sky-50 text-sky-700 border-sky-200',
  'Holding Group': 'bg-amber-50 text-amber-800 border-amber-200',
  'Local Independent': 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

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

export const AgencyLogo: React.FC<{ name: string; slug: string; url: string; size?: 'sm' | 'lg' }> = ({
  name,
  slug,
  url,
  size = 'sm',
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

  const boxClass = size === 'lg' ? 'w-14 h-14 rounded-2xl text-lg' : 'w-10 h-10 rounded-lg text-sm';
  const imgClass = size === 'lg' ? 'w-8 h-8' : 'w-6 h-6';

  if (!host || failed) {
    return (
      <span
        aria-hidden="true"
        className={`${boxClass} shrink-0 ${monogramColors[hashSlug(slug) % monogramColors.length]} text-white font-black flex items-center justify-center shadow-2xs`}
      >
        {initials || 'AG'}
      </span>
    );
  }
  return (
    <span className={`${boxClass} shrink-0 bg-white border border-slate-200 flex items-center justify-center overflow-hidden shadow-2xs`}>
      <img
        src={`https://www.google.com/s2/favicons?domain=${host}&sz=64`}
        alt=""
        width={size === 'lg' ? 32 : 24}
        height={size === 'lg' ? 32 : 24}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={`${imgClass} object-contain`}
      />
    </span>
  );
};

export const AgencyCard: React.FC<AgencyCardProps> = ({ agency, variant = 'grid' }) => {
  const { isEn, isZh, tx } = useTranslation();
  const detailPath = `/san-agency/${agency.slug}`;
  const categoryLabel = isZh
    ? agency.categoryZh || agency.categoryEn || agency.category
    : isEn
      ? agency.categoryEn || agency.category
      : agency.category;
  const excerptText = isZh
    ? agency.excerptZh || agency.excerptEn || agency.excerpt
    : isEn
      ? agency.excerptEn || agency.excerpt
      : agency.excerpt;
  const servicesList = isZh
    ? agency.servicesZh || agency.servicesEn || agency.services
    : isEn
      ? agency.servicesEn || agency.services
      : agency.services;
  const host = getHost(agency.officialUrl).replace(/^www\./, '');

  const typeLabel =
    agency.agencyType === 'Global Network'
      ? tx({ vi: 'Global Network', en: 'Global Network', zh: 'Global Network' })
      : agency.agencyType === 'Regional Network'
        ? tx({ vi: 'Mạng lưới Khu vực', en: 'Regional Network', zh: '区域网络' })
        : agency.agencyType === 'Holding Group'
          ? tx({ vi: 'Tập đoàn VN', en: 'Holding Group', zh: '本土集团' })
          : tx({ vi: 'Local Independent', en: 'Local Independent', zh: '独立代理商' });

  if (variant === 'list') {
    return (
      <article className="group relative bg-white border border-slate-200/90 hover:border-brand-600 focus-within:border-brand-600 rounded-xl shadow-2xs hover:shadow-card-hover transition-all duration-150 px-3.5 py-3 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
          <AgencyLogo name={agency.name} slug={agency.slug} url={agency.officialUrl} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <h3 className="text-sm font-extrabold text-ink-900 leading-snug group-hover:text-brand-600 transition-colors truncate">
                <Link
                  to={detailPath}
                  className="after:absolute after:inset-0 after:rounded-xl focus:outline-none"
                  title={agency.name}
                >
                  {agency.name}
                </Link>
              </h3>
              {agency.featured && (
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-brand-600 text-white text-[9px] font-bold uppercase tracking-wide shrink-0">
                  <Sparkles className="w-2.5 h-2.5" />
                  {tx({ vi: 'Nổi bật', en: 'Featured', zh: '精选' })}
                </span>
              )}
              <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase tracking-wide shrink-0 ${typeBadgeColors[agency.agencyType]}`}>
                {typeLabel}
              </span>
            </div>
            <p className="text-[11px] text-ink-600 line-clamp-1 mt-0.5">{excerptText}</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-[10px] text-ink-500">
              <span className="font-semibold text-brand-600 truncate max-w-[200px]">{categoryLabel}</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-rose-500 shrink-0" />
                {agency.cities.slice(0, 2).join(', ')}
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="w-3 h-3 text-ink-400 shrink-0" />
                {agency.companySize}
              </span>
              {agency.foundedYear && (
                <span className="text-ink-400 tabular-nums">
                  {tx({ vi: `Từ ${agency.foundedYear}`, en: `Est. ${agency.foundedYear}`, zh: `始于 ${agency.foundedYear}` })}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
          <div className="hidden xl:flex flex-wrap gap-1 max-w-[230px] justify-end">
            {servicesList.slice(0, 2).map((srv) => (
              <span
                key={srv}
                className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 text-ink-700 truncate max-w-[110px]"
              >
                {srv}
              </span>
            ))}
          </div>
          <a
            href={agency.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-brand-50 hover:bg-brand-600 text-brand-700 hover:text-white border border-brand-200 hover:border-brand-600 text-[11px] font-bold transition-colors shrink-0"
            title={`${tx({ vi: 'Truy cập website chính thức', en: 'Visit official website', zh: '访问官方网站' })}: ${host}`}
          >
            <span>Website</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative bg-white border border-slate-200/90 hover:border-brand-600 focus-within:border-brand-600 rounded-xl shadow-soft hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-150 flex flex-col p-3.5 gap-2.5">
      {/* Header: logo + name */}
      <div className="flex items-start gap-2.5">
        <AgencyLogo name={agency.name} slug={agency.slug} url={agency.officialUrl} />
        <div className="min-w-0 flex-1">
          <h3 className="text-xs sm:text-sm font-extrabold text-ink-900 leading-snug line-clamp-2 group-hover:text-brand-600 transition-colors">
            <Link
              to={detailPath}
              className="after:absolute after:inset-0 after:rounded-xl focus:outline-none"
              title={agency.name}
            >
              {agency.name}
            </Link>
          </h3>
          <p className="text-[10px] font-semibold text-brand-600 truncate mt-0.5" title={categoryLabel}>
            {categoryLabel}
          </p>
        </div>
      </div>

      {/* Concise introduction */}
      <p className="text-[11px] text-ink-600 line-clamp-3 leading-relaxed flex-1">{excerptText}</p>

      {/* Top services pills (2 max) */}
      <div className="flex flex-wrap gap-1">
        {servicesList.slice(0, 2).map((srv) => (
          <span
            key={srv}
            className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 text-ink-700 truncate max-w-[140px]"
          >
            {srv}
          </span>
        ))}
        {servicesList.length > 2 && (
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-50 text-ink-500">
            +{servicesList.length - 2}
          </span>
        )}
      </div>

      {/* Signals / Badges */}
      <div className="flex flex-wrap gap-1 text-[9px] font-bold uppercase tracking-wide">
        {agency.featured && (
          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-brand-600 text-white">
            <Sparkles className="w-2.5 h-2.5" />
            {tx({ vi: 'Nổi bật', en: 'Featured', zh: '精选' })}
          </span>
        )}
        <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border ${typeBadgeColors[agency.agencyType]}`}>
          {agency.agencyType === 'Global Network' ? (
            <Globe2 className="w-2.5 h-2.5" />
          ) : (
            <Building2 className="w-2.5 h-2.5" />
          )}
          {typeLabel}
        </span>
        {agency.hiringInterns && (
          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
            <GraduationCap className="w-2.5 h-2.5" />
            {tx({ vi: 'Thực tập', en: 'Internships', zh: '实习机会' })}
          </span>
        )}
      </div>

      {/* Footer: City + Direct Official Website Link */}
      <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-[10px]">
        <div className="flex items-center gap-2 min-w-0 text-ink-500 font-medium">
          <span className="inline-flex items-center gap-1 truncate" title={agency.cities.join(', ')}>
            <MapPin className="w-3 h-3 text-rose-500 shrink-0" />
            <span className="truncate">{agency.cities.slice(0, 2).join(', ')}</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-0.5 text-ink-400 shrink-0">
            <Users className="w-3 h-3" />
            <span>{agency.companySize.split(' ')[0]}</span>
          </span>
        </div>

        <a
          href={agency.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="relative z-10 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-brand-50 hover:bg-brand-600 text-brand-700 hover:text-white border border-brand-200 hover:border-brand-600 font-bold transition-colors shrink-0"
          title={`${tx({ vi: 'Truy cập website chính thức', en: 'Visit official website', zh: '访问官方网站' })}: ${host}`}
        >
          <span>Website</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </article>
  );
};
