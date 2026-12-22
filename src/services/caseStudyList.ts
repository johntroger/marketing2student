import { useEffect, useSyncExternalStore } from 'react';
import baseList from 'virtual:m2s/case-list';
import { useTranslation } from '../i18n';
import type { CaseStudyListItem } from '../types';

/** Danh sách case study rút gọn, tiếng Việt. Nội dung đầy đủ lấy qua `useContentDetail('case-study', slug)`. */
export const caseStudyList: CaseStudyListItem[] = baseList;

let current = baseList;
let settled = false;
let pending: Promise<CaseStudyListItem[]> | null = null;
const listeners = new Set<() => void>();

/** Bổ sung tên và tóm tắt Anh, Trung. Tải lỗi thì trả bản tiếng Việt và lần gọi sau thử lại. */
export function loadCaseStudyTranslations(): Promise<CaseStudyListItem[]> {
  pending ??= import('virtual:m2s/case-translations')
    .then((mod) => {
      current = baseList.map((item) => ({ ...item, ...mod.default[item.slug] }));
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

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
};

/** `searching`: cũng cần tên Anh, Trung để tìm được bằng ngôn ngữ khác ngôn ngữ đang xem. */
export function useCaseStudyList(searching: boolean): CaseStudyListItem[] {
  const { lang } = useTranslation();
  const items = useSyncExternalStore(subscribe, () => current);
  const translated = lang !== 'vi';
  useEffect(() => {
    if (translated || searching) void loadCaseStudyTranslations();
  }, [translated, searching]);
  // Chờ trong Suspense của trang để người đọc EN/ZH không thấy bản tiếng Việt chớp qua.
  if (translated && !settled) throw loadCaseStudyTranslations();
  return items;
}
