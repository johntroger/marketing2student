import baseList from 'virtual:m2s/martech-list';
import { createContentList } from './contentList';

/** Danh sách công cụ Martech rút gọn. Hồ sơ đầy đủ lấy qua `useContentDetail('tool', slug)`. */
export const {
  base: martechToolList,
  load: loadMartechToolExtras,
  preload: preloadMartechToolExtras,
  useList: useMartechToolList,
} = createContentList(baseList, () => import('virtual:m2s/martech-extra'));
