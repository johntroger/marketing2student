import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, ChevronRight, Clock, LayoutDashboard, Search, ShoppingBasket, ShoppingCart, Smartphone, type LucideIcon } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { useSEO } from '../../utils/useSEO';
import type { LocalText } from '../../services/market/ecommerce';

type MarketPageId = 'overview' | 'search' | 'social' | 'ecommerce' | 'consumer' | 'analysis';

export const MARKET_PAGES: { id: MarketPageId; path: string; icon: LucideIcon; label: LocalText; cadence?: LocalText }[] = [
  { id: 'overview', path: '/thi-truong', icon: LayoutDashboard, label: { vi: 'Tổng quan', en: 'Overview', zh: '总览' } },
  {
    id: 'search',
    path: '/thi-truong/xu-huong-tim-kiem',
    icon: Search,
    label: { vi: 'Xu hướng tìm kiếm', en: 'Search trends', zh: '搜索趋势' },
    cadence: { vi: 'Ngày, tuần', en: 'Daily, weekly', zh: '每日、每周' },
  },
  {
    id: 'social',
    path: '/thi-truong/mang-xa-hoi',
    icon: Smartphone,
    label: { vi: 'Mạng xã hội & ứng dụng', en: 'Social & apps', zh: '社交与应用' },
    cadence: { vi: 'Ngày, năm', en: 'Daily, yearly', zh: '每日、每年' },
  },
  {
    id: 'ecommerce',
    path: '/thi-truong/thuong-mai-dien-tu',
    icon: ShoppingCart,
    label: { vi: 'Thương mại điện tử', en: 'E-commerce', zh: '电子商务' },
    cadence: { vi: 'Quý', en: 'Quarterly', zh: '每季度' },
  },
  {
    id: 'consumer',
    path: '/thi-truong/nguoi-tieu-dung',
    icon: ShoppingBasket,
    label: { vi: 'Người tiêu dùng', en: 'Consumers', zh: '消费者' },
    cadence: { vi: 'Tháng', en: 'Monthly', zh: '每月' },
  },
  {
    id: 'analysis',
    path: '/thi-truong/phan-tich',
    icon: Calculator,
    label: { vi: 'Công cụ phân tích', en: 'Analysis tool', zh: '分析工具' },
  },
];

interface MarketShellProps {
  page: MarketPageId;
  title: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  children: React.ReactNode;
}

const schemaCache = new Map<string, Record<string, unknown>[]>();

/** Giữ nguyên tham chiếu giữa các lần render để useSEO không chạy lại. */
function schemasFor(url: string, name: string, description: string, home: string, section: string, lang: string) {
  const key = `${lang}|${url}`;
  const found = schemaCache.get(key);
  if (found) return found;
  const crumbs = [
    { name: home, item: 'https://marketing2student.com/' },
    { name: section, item: 'https://marketing2student.com/thi-truong' },
    ...(url.endsWith('/thi-truong') ? [] : [{ name, item: url }]),
  ];
  const made = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name,
      description,
      url,
      inLanguage: lang === 'zh' ? 'zh-CN' : lang,
      publisher: { '@type': 'Organization', name: 'Marketing2Student' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })),
    },
  ];
  schemaCache.set(key, made);
  return made;
}

/** Màn hình hẹp: cuộn thanh trang để thấy trang đang mở. */
function showInNav(link: HTMLAnchorElement | null) {
  const nav = link?.parentElement;
  if (link && nav) nav.scrollLeft = link.getBoundingClientRect().left - nav.getBoundingClientRect().left + nav.scrollLeft - 24;
}

export const MarketShell: React.FC<MarketShellProps> = ({
  page,
  title,
  intro,
  seoTitle,
  seoDescription,
  keywords,
  children,
}) => {
  const { lang, tx } = useTranslation();
  const current = MARKET_PAGES.find((p) => p.id === page);
  const url = `https://marketing2student.com${current?.path ?? '/thi-truong'}`;
  const home = tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' });
  const section = tx({ vi: 'Thị trường', en: 'Market data', zh: '市场数据' });

  useSEO({
    title: seoTitle,
    description: seoDescription,
    canonicalUrl: url,
    keywords,
    jsonLdSchemas: schemasFor(url, title, seoDescription, home, section, lang),
  });

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 py-6 space-y-6">
      <header className="space-y-4">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-ink-500">
          <Link to="/" className="hover:text-brand-600">{home}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          {page === 'overview' ? (
            <span className="font-semibold text-ink-900">{section}</span>
          ) : (
            <>
              <Link to="/thi-truong" className="hover:text-brand-600">{section}</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-semibold text-ink-900">{current && tx(current.label)}</span>
            </>
          )}
        </nav>
        <div className="max-w-3xl space-y-2">
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-ink-900 leading-tight">{title}</h1>
          <p className="text-sm text-ink-600 leading-relaxed">{intro}</p>
        </div>
        <nav
          aria-label={tx({ vi: 'Các trang số liệu thị trường', en: 'Market data pages', zh: '市场数据页面' })}
          className="flex gap-1 overflow-x-auto overflow-y-hidden border-b border-slate-200"
        >
          {MARKET_PAGES.map(({ id, path, icon: Icon, label, cadence }) => (
            <Link
              key={id}
              to={path}
              aria-current={id === page ? 'page' : undefined}
              ref={id === page ? showInNav : undefined}
              className={`flex items-center gap-2 px-3 py-2.5 border-b-2 text-sm whitespace-nowrap transition-colors ${
                id === page
                  ? 'border-brand-600 text-brand-700 font-bold'
                  : 'border-transparent text-ink-600 hover:text-brand-600 font-semibold'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tx(label)}
              {cadence && <span className="hidden min-[1360px]:inline text-xs font-medium text-ink-500">{tx(cadence)}</span>}
            </Link>
          ))}
        </nav>
      </header>
      {children}
    </div>
  );
};

/** Dòng cho biết số liệu thuộc kỳ nào, cập nhật khi nào. */
export const DataStamp: React.FC<{ items: { label: string; value: string }[] }> = ({ items }) => (
  <dl className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-ink-600">
    <Clock className="w-3.5 h-3.5 text-ink-500" aria-hidden />
    {items.map((item) => (
      <div key={item.label} className="flex gap-1.5">
        <dt>{item.label}</dt>
        <dd className="font-semibold text-ink-900">{item.value}</dd>
      </div>
    ))}
  </dl>
);

export const Panel: React.FC<{ title: string; note?: string; children: React.ReactNode; className?: string }> = ({
  title,
  note,
  children,
  className = '',
}) => (
  <section className={`rounded-2xl border border-slate-200 bg-white p-5 space-y-4 ${className}`}>
    <div className="space-y-1">
      <h2 className="text-base font-extrabold text-ink-900">{title}</h2>
      {note && <p className="text-xs text-ink-500 leading-relaxed">{note}</p>}
    </div>
    {children}
  </section>
);

export const Bar: React.FC<{ width: number; muted?: boolean }> = ({ width, muted }) => (
  <div className="h-3 flex-1">
    <div className={`h-full rounded-r ${muted ? 'bg-slate-400' : 'bg-brand-600'}`} style={{ width: `${width}%` }} />
  </div>
);
