import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

type Options = {
  /** Mỗi lần đổi bộ lọc là một bước trong lịch sử trình duyệt, bấm Back để quay lại. */
  pushHistory?: boolean;
  searchDelayMs?: number;
  /** Việc làm thêm khi bấm Escape, ngoài đóng gợi ý tìm kiếm. */
  onEscape?: () => void;
};

/** Phần chung của các trang danh sách: bộ lọc lưu trên URL, ô tìm kiếm, phím tắt và nút sao chép link. */
export function useCatalogControls({ pushHistory = false, searchDelayMs = 250, onEscape }: Options = {}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchInput, setSearchInput] = useState(query);
  const [searchFocused, setSearchFocused] = useState(false);
  const [copied, setCopied] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const onEscapeRef = useRef(onEscape);
  onEscapeRef.current = onEscape;

  useEffect(() => {
    setSearchInput(query);
  }, [query]);

  // Phím '/' để tìm nhanh, Escape để đóng gợi ý.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping = target && (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable);
      if (e.key === '/' && !isTyping) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setSearchFocused(false);
        onEscapeRef.current?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) setSearchFocused(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const changeParams = useCallback(
    (mutate: (p: URLSearchParams) => void, keepPage: boolean, replace: boolean) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          mutate(next);
          if (!keepPage) next.delete('page');
          return next;
        },
        { replace },
      );
    },
    [setSearchParams],
  );

  const updateParams = useCallback(
    (mutate: (p: URLSearchParams) => void, keepPage = false) => changeParams(mutate, keepPage, !pushHistory),
    [changeParams, pushHistory],
  );

  // Chờ người dùng ngừng gõ rồi mới cập nhật URL; không tạo bước lịch sử cho từng ký tự.
  useEffect(() => {
    if (searchInput === query) return;
    const id = window.setTimeout(() => {
      changeParams(
        (p) => {
          if (searchInput.trim()) p.set('q', searchInput.trim());
          else p.delete('q');
        },
        false,
        true,
      );
    }, searchDelayMs);
    return () => window.clearTimeout(id);
  }, [searchInput, query, changeParams, searchDelayMs]);

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Trình duyệt không cho dùng clipboard.
    }
  }, []);

  return {
    searchParams,
    setSearchParams,
    updateParams,
    searchInput,
    setSearchInput,
    searchFocused,
    setSearchFocused,
    searchInputRef,
    searchBoxRef,
    copied,
    copyLink,
  };
}
