import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { sanitizeHtml } from '../utils/sanitizeHtml';

interface InternalLinkedHtmlProps {
  html: string;
  className?: string;
  as?: 'div' | 'p';
}

/**
 * Render HTML đã gắn liên kết nội bộ Tầng 1 và ủy quyền click cho React Router (SPA)
 * mà vẫn giữ nguyên hành vi mở tab mới (Ctrl/Cmd/Shift/Alt hoặc chuột giữa)
 * và tương thích với BrowserRouter basename (/en, /zh).
 */
export const InternalLinkedHtml: React.FC<InternalLinkedHtmlProps> = ({
  html,
  className,
  as = 'div',
}) => {
  const navigate = useNavigate();

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//')) return;
      if (target.getAttribute('target') === '_blank') return;

      e.preventDefault();
      // BrowserRouter đã dùng basename ('/', '/en', '/zh'), nên strip prefix ngôn ngữ trước khi navigate.
      const stripped = href.replace(/^\/(en|zh)(?=\/|$)/, '') || '/';
      navigate(stripped);
    },
    [navigate],
  );

  const safe = sanitizeHtml(html);

  if (as === 'p') {
    return (
      <p
        className={className}
        onClick={handleClick}
        dangerouslySetInnerHTML={{ __html: safe }}
      />
    );
  }

  return (
    <div
      className={className}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: safe }}
    />
  );
};
