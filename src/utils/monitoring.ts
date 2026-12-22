import { firstRender } from './firstRender';

/**
 * Gửi lỗi JavaScript và tốc độ tải thật của người đọc về Google Analytics (thẻ gtag có sẵn trong index.html).
 * Không gửi email, tham số trên URL hay nội dung người dùng nhập. Cách đọc số liệu: docs/MONITORING.md.
 */
const MAX_ERRORS_PER_LOAD = 10;
const MAX_PARAM_LENGTH = 100; // GA4 cắt giá trị dài hơn 100 ký tự.

const IGNORED_ERRORS = [
  /^script error\.?$/i, // lỗi của script ngoài, trình duyệt giấu chi tiết
  /resizeobserver loop/i,
  /aborterror|the operation was aborted|signal is aborted/i,
];
const EXTENSION_SOURCE = /(chrome|moz|safari-web|safari|ms-browser)-extension:\/\//i;

type Gtag = (command: 'event', name: string, params: Record<string, unknown>) => void;

function sendEvent(name: string, params: Record<string, unknown>) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === 'function') gtag('event', name, params);
}

const currentPage = () => window.location.origin + window.location.pathname;

/** Bỏ email, tham số URL, tên miền của web và cắt ngắn. */
export function cleanErrorText(text: string): string {
  return text
    .replace(/[^\s@"'<>()]+@[^\s@"'<>()]+\.[a-z]{2,}/gi, '[email]')
    .replace(/(https?:\/\/[^\s?#"')]+)[?#][^\s"')]*/gi, '$1')
    .replace(/https?:\/\/(www\.)?marketing2student\.com/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_PARAM_LENGTH);
}

const seen = new Set<string>();

export function reportError(error: unknown, options: { fatal?: boolean; source?: string } = {}) {
  try {
    const isError = error instanceof Error;
    const rawMessage = isError ? `${error.name}: ${error.message}` : typeof error === 'string' ? error : 'Unknown error';
    const stack = isError ? (error.stack || '').replace(error.message, '') : '';
    const source = options.source || stack.match(/https?:\/\/[^\s)]+/)?.[0] || '';
    if (IGNORED_ERRORS.some((re) => re.test(rawMessage)) || EXTENSION_SOURCE.test(source + stack)) return;

    const description = cleanErrorText(rawMessage);
    const errorSource = cleanErrorText(source);
    const key = `${description}|${errorSource}`;
    if (seen.has(key) || seen.size >= MAX_ERRORS_PER_LOAD) return;
    seen.add(key);

    sendEvent('exception', {
      description,
      error_source: errorSource,
      fatal: Boolean(options.fatal),
      page_location: currentPage(),
    });
  } catch {
    // Việc theo dõi không bao giờ được làm hỏng trang.
  }
}

export function startMonitoring() {
  // Số đo tốc độ thuộc về trang người đọc mở đầu tiên, dù sau đó họ đã chuyển trang.
  const landingPage = currentPage();

  window.addEventListener('error', (event) => {
    if (!event.message) return;
    reportError(event.error ?? event.message, {
      source: event.filename ? `${event.filename}:${event.lineno}:${event.colno}` : undefined,
    });
  });
  window.addEventListener('unhandledrejection', (event) => reportError(event.reason));

  void firstRender
    .then(() => import('web-vitals'))
    .then(({ onCLS, onINP, onLCP, onTTFB }) => {
      const report = (metric: { name: string; delta: number; value: number; rating: string; id: string }) => {
        // CLS là số rất nhỏ nên nhân 1000 để GA4 cộng và tính trung bình được.
        const scale = metric.name === 'CLS' ? 1000 : 1;
        sendEvent(`web_vitals_${metric.name.toLowerCase()}`, {
          value: Math.round(metric.delta * scale),
          metric_value: Math.round(metric.value * scale),
          metric_rating: metric.rating,
          metric_id: metric.id,
          page_location: landingPage,
        });
      };
      onLCP(report);
      onINP(report);
      onCLS(report);
      onTTFB(report);
    })
    .catch(() => undefined);
}
