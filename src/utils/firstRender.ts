let resolveFirstRender = () => {};

/** Hoàn tất khi trang đầu tiên đã hiện nội dung; dùng để lùi các gói JS chưa cần ngay. */
export const firstRender = new Promise<void>((resolve) => {
  resolveFirstRender = resolve;
});

export const markFirstRender = () => resolveFirstRender();
