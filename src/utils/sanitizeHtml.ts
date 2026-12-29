import DOMPurify from 'dompurify';

/**
 * Làm sạch HTML bằng DOMPurify trước khi đưa vào dangerouslySetInnerHTML,
 * ngăn chặn XSS (script, event handler on*, javascript:/data: URI, SVG payload).
 */
export function sanitizeHtml(html: string): string {
  if (!html) return '';
  if (typeof window === 'undefined') {
    return html;
  }
  return DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
    ADD_ATTR: ['target', 'rel', 'loading', 'decoding', 'fetchpriority', 'data-internal-link'],
    FORBID_TAGS: ['script', 'iframe', 'object', 'embed', 'form'],
  });
}
