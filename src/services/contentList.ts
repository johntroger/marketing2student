import { useEffect, useSyncExternalStore } from 'react';
import { useTranslation } from '../i18n';

/**
 * Danh sách nhẹ tiếng Việt có ngay khi mở trang; phần bổ sung (bản dịch, nội dung để tìm kiếm)
 * chỉ tải khi xem bằng EN/ZH hoặc khi tìm kiếm.
 */
export function createContentList<T extends { slug: string }>(
  base: T[],
  importExtra: () => Promise<{ default: Record<string, Partial<T>> }>,
) {
  let current = base;
  let settled = false;
  let pending: Promise<T[]> | null = null;
  const listeners = new Set<() => void>();
  const subscribe = (notify: () => void) => {
    listeners.add(notify);
    return () => {
      listeners.delete(notify);
    };
  };

  /** Tải lỗi thì trả danh sách tiếng Việt và lần gọi sau thử lại. */
  function load(): Promise<T[]> {
    pending ??= importExtra()
      .then((mod) => {
        current = base.map((item) => ({ ...item, ...mod.default[item.slug] }));
      })
      .catch(() => {
        pending = null;
      })
      .then(() => {
        settled = true;
        listeners.forEach((notify) => notify());
        return current;
      });
    return pending;
  }

  /** Gọi được khi đang vẽ: tải trước nếu chưa thử lần nào. */
  function preload(): void {
    if (!settled) void load();
  }

  /** `searching`: cần thêm bản dịch và nội dung phụ để tìm kiếm khớp đủ. */
  function useList(searching: boolean): T[] {
    const { lang } = useTranslation();
    const items = useSyncExternalStore(subscribe, () => current);
    const translated = lang !== 'vi';
    useEffect(() => {
      if (translated || searching) void load();
    }, [translated, searching]);
    // Chờ trong Suspense của trang để người đọc EN/ZH không thấy bản tiếng Việt chớp qua.
    if (translated && !settled) throw load();
    return items;
  }

  return { base, load, preload, useList };
}
