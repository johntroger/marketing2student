import baseList from 'virtual:m2s/ai-tool-list';
import { createContentList } from './contentList';

/** Danh sách công cụ AI rút gọn. Hồ sơ đầy đủ lấy qua `useContentDetail('ai-tool', slug)`. */
export const {
  base: aiToolList,
  load: loadAiToolExtras,
  preload: preloadAiToolExtras,
  useList: useAiToolList,
} = createContentList(baseList, () => import('virtual:m2s/ai-tool-extra'));
