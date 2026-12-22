import { marketingTools } from '../data/tools';
import { aiTools } from '../data/aiTools';
import type { MarketingTool } from '../types';

// Tách khỏi data/aiTools để trang chỉ cần một sàn không phải tải dữ liệu của sàn kia.
export const allPlatformTools: MarketingTool[] = [...marketingTools, ...aiTools];
