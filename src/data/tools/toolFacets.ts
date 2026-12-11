import type { MarketingTool } from '../../types';

/**
 * Bộ lọc nâng cao cho Sàn Công Cụ Martech (/cong-cu).
 * Các facet được suy ra từ dữ liệu công cụ (platforms, vietnameseSupport)
 * hoặc từ danh sách slug đã rà soát thủ công (ưu đãi giáo dục, khóa học/chứng chỉ).
 * Khi thêm công cụ mới: cập nhật hai danh sách slug bên dưới nếu công cụ có ưu đãi/chứng chỉ chính thức.
 */

export type PlatformKey = 'web' | 'extension' | 'mobile' | 'desktop' | 'wordpress' | 'api';

export const PLATFORM_OPTIONS: { key: PlatformKey; vi: string; en: string; test: RegExp }[] = [
  { key: 'web', vi: 'Web / Cloud', en: 'Web / Cloud', test: /web|cloud|browser|trình duyệt|portal|online|saas/i },
  { key: 'extension', vi: 'Tiện ích trình duyệt', en: 'Browser extension', test: /extension|add-on|addon|tiện ích/i },
  { key: 'mobile', vi: 'Ứng dụng di động', en: 'Mobile app', test: /ios|android|mobile|di động/i },
  { key: 'desktop', vi: 'Phần mềm máy tính', en: 'Desktop app', test: /windows|macos|mac os|linux|desktop/i },
  { key: 'wordpress', vi: 'Plugin WordPress', en: 'WordPress plugin', test: /wordpress/i },
  { key: 'api', vi: 'Có API / tích hợp', en: 'API / integrations', test: /\bapi\b|sdk/i },
];

/** Công cụ có ưu đãi chính thức cho sinh viên / giáo dục (email trường, gói Education, giá sinh viên, sandbox miễn phí). Rà soát 2026-12-11. */
export const EDU_PERK_SLUGS = new Set<string>([
  'figma', 'notion-ai', 'power-bi-desktop', 'tableau-public', 'piktochart', 'framer', 'jotform', 'shopify',
  'webflow', 'smartpls', 'qualtrics', 'misa-amis-crm', 'miro', 'kahoot', 'vnpay-merchant', 'clipchamp',
  'adobe-creative-cloud-pro', 'envato', 'salesforce-trailhead', 'kobotoolbox', 'zoom-workplace',
  'google-sheets', 'microsoft-excel', 'prolific', 'stata',
]);

/** Công cụ có học viện / khóa học / chứng chỉ miễn phí chính chủ. Rà soát 2026-12-11. */
export const FREE_CERT_SLUGS = new Set<string>([
  'semrush', 'hubspot-crm', 'amplitude', 'hootsuite', 'tiktok-shop-seller-center', 'meta-ads-manager',
  'google-ads-manager', 'tiktok-ads-manager', 'brightlocal', 'braze', 'brandcamp-vn', 'tiki-seller-center',
  'salesforce-trailhead', 'google-skillshop', 'zendesk', 'google-analytics-4',
]);

export function getToolPlatforms(tool: MarketingTool): PlatformKey[] {
  const src = tool.platforms || '';
  return PLATFORM_OPTIONS.filter((p) => p.test.test(src)).map((p) => p.key);
}

/** Giao diện hoặc nội dung dùng được bằng tiếng Việt (công cụ Make-in-VN, hoặc mô tả ghi rõ giao diện tiếng Việt). */
export function hasVietnameseUI(tool: MarketingTool): boolean {
  const s = (tool.vietnameseSupport || '').toLowerCase();
  if (/giao diện[^.;]{0,25}(tiếng anh|english)/.test(s) && !/giao diện[^.;]{0,25}tiếng việt/.test(s)) return false;
  return (
    tool.categorySlug === 'vietnam-martech' ||
    /(100\s*%\s*tiếng việt|giao diện[^.;]{0,40}tiếng việt|việt hóa|tiếng việt (đầy đủ|hoàn toàn))/.test(s)
  );
}

export const hasEduPerk = (tool: MarketingTool) => EDU_PERK_SLUGS.has(tool.slug);
export const hasFreeCert = (tool: MarketingTool) => FREE_CERT_SLUGS.has(tool.slug);
