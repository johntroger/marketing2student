import React from 'react';
import { RefreshCw, Home, AlertTriangle } from 'lucide-react';
import { reportError } from '../utils/monitoring';

interface ErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
  errorMessage: string;
}

const CHUNK_RELOAD_KEY = 'm2s_chunk_reload_at';

function isChunkLoadError(error: Error): boolean {
  const msg = `${error.name} ${error.message}`.toLowerCase();
  return (
    msg.includes('loading chunk') ||
    msg.includes('failed to fetch dynamically imported module') ||
    msg.includes('importing a module script failed') ||
    msg.includes('error loading dynamically imported module') ||
    msg.includes('chunkloaderror')
  );
}

function getLang(): 'vi' | 'en' | 'zh' {
  if (typeof window === 'undefined') return 'vi';
  const path = window.location.pathname;
  if (path === '/zh' || path.startsWith('/zh/')) return 'zh';
  if (path === '/en' || path.startsWith('/en/')) return 'en';
  return 'vi';
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = {
      hasError: false,
      isChunkError: false,
      errorMessage: '',
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      isChunkError: isChunkLoadError(error),
      errorMessage: error.message || '',
    };
  }

  componentDidCatch(error: Error): void {
    reportError(error, { fatal: true });
    if (isChunkLoadError(error) && typeof window !== 'undefined') {
      try {
        const lastReload = Number(sessionStorage.getItem(CHUNK_RELOAD_KEY) || '0');
        const now = Date.now();
        // Auto-reload at most once per 30 seconds to pick up freshly deployed chunks
        if (now - lastReload > 30_000) {
          sessionStorage.setItem(CHUNK_RELOAD_KEY, String(now));
          window.location.reload();
        }
      } catch {
        // Ignore sessionStorage restrictions
      }
    }
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const lang = getLang();
    const copy =
      lang === 'en'
        ? {
            badge: this.state.isChunkError ? 'New Version Available' : 'Unexpected Error',
            title: this.state.isChunkError
              ? 'The site was just updated'
              : 'Something went wrong while loading this page',
            desc: this.state.isChunkError
              ? 'A newer version of Marketing2Student has been deployed. Please reload the page to load the latest files.'
              : 'Please try reloading the page or return to the homepage.',
            reload: 'Reload Page',
            home: 'Back to Home',
            homeHref: '/en',
          }
        : lang === 'zh'
          ? {
              badge: this.state.isChunkError ? '发现新版本' : '页面加载异常',
              title: this.state.isChunkError
                ? '网站刚刚发布了新版本'
                : '加载此页面时出现意外错误',
              desc: this.state.isChunkError
                ? 'Marketing2Student 已更新至最新版本，请刷新页面以加载最新资源。'
                : '请尝试刷新页面，或返回首页继续浏览。',
              reload: '刷新页面',
              home: '返回首页',
              homeHref: '/zh',
            }
          : {
              badge: this.state.isChunkError ? 'Phiên bản mới' : 'Sự cố hiển thị',
              title: this.state.isChunkError
                ? 'Website vừa được cập nhật phiên bản mới'
                : 'Đã xảy ra lỗi khi tải trang này',
              desc: this.state.isChunkError
                ? 'Một bản cập nhật mới của Marketing2Student vừa được triển khai. Vui lòng tải lại trang để lấy tài nguyên mới nhất.'
                : 'Vui lòng thử tải lại trang hoặc quay về trang chủ để tiếp tục học tập.',
              reload: 'Tải lại trang',
              home: 'Về trang chủ',
              homeHref: '/',
            };

    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 shadow-soft text-center space-y-5">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-ink-600 text-[11px] font-bold uppercase tracking-wider">
            {copy.badge}
          </span>
          <h1 className="text-xl font-extrabold text-ink-900 leading-snug">
            {copy.title}
          </h1>
          <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
            {copy.desc}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={this.handleReload}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{copy.reload}</span>
            </button>
            <a
              href={copy.homeHref}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-ink-800 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{copy.home}</span>
            </a>
          </div>
        </div>
      </div>
    );
  }
}
