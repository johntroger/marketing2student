import baseList from 'virtual:m2s/agency-list';
import { createContentList } from './contentList';

/** Danh sách agency rút gọn. Hồ sơ đầy đủ lấy qua `useContentDetail('agency', slug)`. */
export const {
  base: agencyList,
  load: loadAgencyExtras,
  preload: preloadAgencyExtras,
  useList: useAgencyList,
} = createContentList(baseList, () => import('virtual:m2s/agency-extra'));
