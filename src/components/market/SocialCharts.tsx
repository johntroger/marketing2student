import React from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { Bar } from './MarketShell';
import { DIGITAL_KPIS, PLATFORM_REACH, PLATFORM_USE } from '../../services/market/social';
import type { ChartApp, ChartVideo, PlatformChartsState } from '../../services/market/platformCharts';
import { formatChange, formatMillions, formatNumber } from '../../services/market/format';

const headClass = 'py-2 text-left text-xs font-semibold text-ink-500';

export const ChartsPlaceholder: React.FC<{ status: Exclude<PlatformChartsState['status'], 'ready'> }> = ({ status }) => {
  const { tx } = useTranslation();
  return (
    <p role="status" className="py-10 text-center text-sm text-ink-500">
      {status === 'loading'
        ? tx({ vi: 'Đang tải số liệu...', en: 'Loading data...', zh: '正在加载数据...' })
        : tx({
            vi: 'Chưa tải được bảng xếp hạng ứng dụng. Bạn thử tải lại trang sau ít phút.',
            en: 'The app chart is not available right now. Please reload the page in a few minutes.',
            zh: '暂时无法获取应用排行榜，请几分钟后刷新页面。',
          })}
    </p>
  );
};

const RankChange: React.FC<{ rank: number; before: number }> = ({ rank, before }) => {
  const { tx } = useTranslation();
  if (before === 0) return <span className="text-brand-700">{tx({ vi: 'Mới', en: 'New', zh: '新上榜' })}</span>;
  if (before === rank) return <span className="text-ink-500">{tx({ vi: 'Giữ hạng', en: 'Same', zh: '持平' })}</span>;
  const up = rank < before;
  const steps = Math.abs(before - rank);
  const Icon = up ? ArrowUp : ArrowDown;
  return (
    <span className={`inline-flex items-center gap-1 ${up ? 'text-emerald-700' : 'text-rose-700'}`}>
      <Icon className="w-3.5 h-3.5" aria-hidden />
      {up
        ? tx({ vi: `Lên ${steps}`, en: `Up ${steps}`, zh: `上升 ${steps}` })
        : tx({ vi: `Xuống ${steps}`, en: `Down ${steps}`, zh: `下降 ${steps}` })}
    </span>
  );
};

export const TopAppsTable: React.FC<{ apps: ChartApp[]; limit?: number }> = ({ apps, limit }) => {
  const { tx } = useTranslation();
  const comparable = apps.some((a) => a.previousRank !== null);
  return (
    <table className="w-full text-sm">
      <thead>
        <tr>
          <th scope="col" className={`${headClass} w-8`}>#</th>
          <th scope="col" className={headClass}>{tx({ vi: 'Ứng dụng', en: 'App', zh: '应用' })}</th>
          {comparable && (
            <th scope="col" className={`${headClass} text-right pl-3 whitespace-nowrap`}>
              {tx({ vi: 'So với hôm trước', en: 'vs previous day', zh: '较前一日' })}
            </th>
          )}
        </tr>
      </thead>
      <tbody>
        {apps.slice(0, limit).map((app) => (
          <tr key={app.id} className="border-t border-slate-100 align-top">
            <td className="py-2.5 text-ink-500 tabular-nums">{app.rank}</td>
            <td className="py-2.5" lang="vi">
              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="font-bold text-ink-900 hover:text-brand-600 break-words"
              >
                {app.name}
              </a>
              <span className="block text-xs text-ink-500 break-words">{app.artist}</span>
            </td>
            {comparable && (
              <td className="py-2.5 pl-3 text-right text-xs font-semibold whitespace-nowrap">
                {app.previousRank !== null && <RankChange rank={app.rank} before={app.previousRank} />}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export const PopularVideosTable: React.FC<{ videos: ChartVideo[] }> = ({ videos }) => {
  const { lang, tx } = useTranslation();
  return (
    <table className="w-full text-sm">
      <thead>
        <tr>
          <th scope="col" className={`${headClass} w-8`}>#</th>
          <th scope="col" className={headClass}>Video</th>
          <th scope="col" className={`${headClass} text-right pl-3 whitespace-nowrap`}>
            {tx({ vi: 'Lượt xem', en: 'Views', zh: '观看次数' })}
          </th>
        </tr>
      </thead>
      <tbody>
        {videos.map((video, i) => (
          <tr key={video.id} className="border-t border-slate-100 align-top">
            <td className="py-2.5 text-ink-500 tabular-nums">{i + 1}</td>
            <td className="py-2.5" lang="vi">
              <a
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-ink-900 hover:text-brand-600 break-words"
              >
                {video.title}
              </a>
              <span className="block text-xs text-ink-500 break-words">{video.channel}</span>
            </td>
            <td className="py-2.5 pl-3 text-right font-semibold text-ink-900 tabular-nums whitespace-nowrap">
              {video.views > 0 ? formatNumber(video.views, lang, 0) : '–'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export const DigitalKpis: React.FC = () => {
  const { lang, tx } = useTranslation();
  const tiles = [
    { ...DIGITAL_KPIS.internet, label: tx({ vi: 'Người dùng internet', en: 'Internet users', zh: '互联网用户' }) },
    { ...DIGITAL_KPIS.social, label: tx({ vi: 'Tài khoản mạng xã hội', en: 'Social media user identities', zh: '社交媒体用户身份' }) },
    { ...DIGITAL_KPIS.mobile, label: tx({ vi: 'Kết nối di động', en: 'Mobile connections', zh: '移动连接数' }) },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {tiles.map((tile) => (
        <div key={tile.label} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1">
          <div className="text-xs font-semibold text-ink-600">{tile.label}</div>
          <div className="text-2xl font-black text-ink-900">{formatMillions(tile.value, lang)}</div>
          <div className="text-xs font-medium text-ink-500">
            {tx({
              vi: `bằng ${formatNumber(tile.share, lang)}% dân số`,
              en: `equal to ${formatNumber(tile.share, lang)}% of the population`,
              zh: `相当于人口的 ${formatNumber(tile.share, lang)}%`,
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export const PlatformUseChart: React.FC = () => {
  const { lang } = useTranslation();
  return (
    <ul className="space-y-2.5">
      {PLATFORM_USE.map((p) => (
        <li key={p.name} className="flex items-center gap-3">
          <span className="w-20 shrink-0 text-sm font-semibold text-ink-900">{p.name}</span>
          <Bar width={p.share} />
          <span className="w-12 text-right text-xs font-semibold text-ink-700 tabular-nums">{formatNumber(p.share, lang, 1, 1)}%</span>
        </li>
      ))}
    </ul>
  );
};

export const PlatformReachTable: React.FC = () => {
  const { lang, tx } = useTranslation();
  return (
    <table className="w-full text-sm">
      <thead>
        <tr>
          <th scope="col" className={headClass}>{tx({ vi: 'Nền tảng', en: 'Platform', zh: '平台' })}</th>
          <th scope="col" className={`${headClass} text-right pl-3`}>{tx({ vi: 'Quy mô', en: 'Size', zh: '规模' })}</th>
          <th scope="col" className={`${headClass} text-right pl-3`}>{tx({ vi: 'Sau 1 năm', en: 'Yearly change', zh: '同比' })}</th>
        </tr>
      </thead>
      <tbody>
        {PLATFORM_REACH.map((p) => (
          <tr key={p.name} className="border-t border-slate-100 align-top">
            <td className="py-2.5">
              <span className="font-semibold text-ink-900">{p.name}</span>
              <span className="block text-xs text-ink-500">{tx(p.measure)}</span>
            </td>
            <td className="py-2.5 pl-3 text-right font-semibold text-ink-900 tabular-nums whitespace-nowrap">{formatMillions(p.value, lang)}</td>
            <td
              className={`py-2.5 pl-3 text-right font-semibold tabular-nums whitespace-nowrap ${p.change < 0 ? 'text-rose-700' : 'text-emerald-700'}`}
            >
              {formatChange(p.change, lang)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
