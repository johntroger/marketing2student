import baseList from 'virtual:m2s/case-list';
import { createContentList } from './contentList';

/** Danh sách case study rút gọn. Nội dung đầy đủ lấy qua `useContentDetail('case-study', slug)`. */
export const {
  base: caseStudyList,
  load: loadCaseStudyTranslations,
  preload: preloadCaseStudyTranslations,
  useList: useCaseStudyList,
} = createContentList(baseList, () => import('virtual:m2s/case-translations'));
