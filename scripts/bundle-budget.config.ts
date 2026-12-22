/**
 * Ngưỡng JS (gzip, KB) phải tải ngay khi mở một trang, tính cả phần khung. Chừa khoảng 30% so với tháng 12/2026.
 * Kho dữ liệu nằm trong danh sách nhẹ sẽ lớn dần theo nội dung; nâng ngưỡng khi mức tăng là hợp lý.
 */
export const ENTRY_BUDGET_KB = 210;

/** Áp dụng cho trang không có tên trong danh sách dưới, gồm cả trang mới. */
export const PAGE_BUDGET_KB = 290;

export const PAGE_BUDGET_OVERRIDES_KB: Record<string, number> = {
  // Trang chủ không tải Firebase ngay (118 KB); ngưỡng này sẽ báo nếu Firebase lọt vào.
  HomePage: 330,

  // Trang danh sách: kèm danh sách nhẹ của cả kho.
  CaseStudiesCatalogPage: 460,
  AiToolsCatalogPage: 460,
  ToolsCatalogPage: 460,
  AgencyCatalogPage: 390,

  // Trang có đăng nhập, đánh giá hoặc sách: kèm Firebase.
  AdminPage: 470,
  ArticleDetailPage: 470,
  LibraryPage: 450,
  MyBookshelfPage: 450,
  PublicNftBookshelfPage: 430,
  CaseStudyDetailPage: 430,
  ToolDetailPage: 420,
  VerifyNftPage: 410,
  AgencyDetailPage: 410,
  Web3HubPage: 390,
};
