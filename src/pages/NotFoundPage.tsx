import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, BookOpen, Wrench, Compass } from 'lucide-react';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';

export const NotFoundPage: React.FC = () => {
  const { tx } = useTranslation();

  useSEO({
    title: tx({
      vi: '404 — Không tìm thấy trang | Marketing2Student',
      en: '404 — Page Not Found | Marketing2Student',
      zh: '404 — 未找到页面 | Marketing2Student',
    }),
    description: tx({
      vi: 'Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển.',
      en: 'The page you are looking for does not exist or has been moved.',
      zh: '您访问的页面不存在或已被移动。',
    }),
  });

  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    const existed = Boolean(meta);
    const prevContent = meta?.content || '';
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
    }
    meta.content = 'noindex, nofollow';

    return () => {
      if (!meta) return;
      if (existed) {
        meta.content = prevContent;
      } else {
        meta.remove();
      }
    };
  }, []);

  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-xl w-full bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-soft text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-100">
          <Compass className="w-8 h-8" />
        </div>
        <div className="text-5xl font-black tracking-tight text-brand-600 leading-none">
          404
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-ink-900">
          {tx({
            vi: 'Không tìm thấy trang bạn cần',
            en: 'We could not find that page',
            zh: '未找到您要访问的页面',
          })}
        </h1>
        <p className="text-xs sm:text-sm text-ink-600 leading-relaxed max-w-md mx-auto">
          {tx({
            vi: 'Đường dẫn này có thể đã thay đổi hoặc không còn tồn tại. Bạn có thể quay về trang chủ hoặc khám phá các thư viện chính bên dưới.',
            en: 'This URL may have changed or no longer exists. Head back home or explore our main libraries below.',
            zh: '该链接可能已更改或不再存在。您可以返回首页，或浏览以下主要资源库。',
          })}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}</span>
          </Link>
          <Link
            to="/blog"
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-ink-800 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{tx({ vi: 'Blog Marketing', en: 'Marketing Blog', zh: '营销博客' })}</span>
          </Link>
          <Link
            to="/cong-cu"
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-ink-800 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>{tx({ vi: 'Sàn Công Cụ', en: 'Tools Hub', zh: '工具库' })}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
