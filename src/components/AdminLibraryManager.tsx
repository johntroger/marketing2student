import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import {
  fetchBookDescriptionHtml,
  getBookCategories,
  getMarketingBooks,
  handleBookCoverError,
  resetBookOverrideInFirestore,
  slugifyVi,
  syncBooksOverridesFromFirestore,
  uploadBookCoverAsset,
  upsertMarketingBookInFirestore,
  type MarketingBook,
} from '../services/booksCatalogService';
import { useTranslation } from '../i18n';

interface EditorFormState {
  isNew: boolean;
  inFirestore: boolean;
  slug: string;
  title: string;
  author: string;
  publisher: string;
  year: string;
  isbn: string;
  category_slug: string;
  category_name: string;
  points_cost: number;
  cover_image: string;
  clear_cover: boolean;
  external_url: string;
  short_description: string;
  description_html: string;
  status: 'published' | 'draft';
}

export const AdminLibraryManager: React.FC = () => {
  const { tx } = useTranslation();
  const categories = useMemo(() => getBookCategories(), []);
  const [items, setItems] = useState<MarketingBook[]>(() =>
    getMarketingBooks({ includeDrafts: true }),
  );
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [quickFilter, setQuickFilter] = useState<'all' | 'missing_cover' | 'cloud_edited' | 'draft'>('all');

  const [editor, setEditor] = useState<EditorFormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [loadingDesc, setLoadingDesc] = useState(false);

  const [mediaOpen, setMediaOpen] = useState(false);
  const [mediaQuery, setMediaQuery] = useState('');

  const refreshCatalog = useCallback(async () => {
    setLoading(true);
    try {
      await syncBooksOverridesFromFirestore();
      setItems(getMarketingBooks({ includeDrafts: true }));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCatalog();
  }, [refreshCatalog]);

  const missingCoverCount = useMemo(
    () => items.filter((i) => !i.cover_image).length,
    [items],
  );
  const cloudEditedCount = useMemo(
    () => items.filter((i) => i.inFirestore).length,
    [items],
  );
  const draftCount = useMemo(
    () => items.filter((i) => i.status === 'draft').length,
    [items],
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (catFilter !== 'all' && item.category_slug !== catFilter) return false;
      if (quickFilter === 'missing_cover' && item.cover_image) return false;
      if (quickFilter === 'cloud_edited' && !item.inFirestore) return false;
      if (quickFilter === 'draft' && item.status !== 'draft') return false;
      if (q) {
        const hay = `${item.title} ${item.author} ${item.slug} ${item.category_name}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, catFilter, quickFilter, query]);

  const mediaLibrary = useMemo(() => {
    const map = new Map<string, { url: string; name: string }>();
    for (const item of items) {
      if (item.cover_image && !map.has(item.cover_image)) {
        const cleanName = item.cover_image.startsWith('data:')
          ? `${item.slug} (Uploaded WebP)`
          : item.cover_image.split('/').pop() || item.slug;
        map.set(item.cover_image, { url: item.cover_image, name: cleanName });
      }
    }
    const q = mediaQuery.trim().toLowerCase();
    const list = Array.from(map.values());
    return q ? list.filter((m) => m.name.toLowerCase().includes(q)) : list;
  }, [items, mediaQuery]);

  const openEditModal = async (item: MarketingBook) => {
    setNotice(null);
    setEditor({
      isNew: false,
      inFirestore: Boolean(item.inFirestore),
      slug: item.slug,
      title: item.title,
      author: item.author || '',
      publisher: item.publisher || '',
      year: item.year || '',
      isbn: item.isbn || '',
      category_slug: item.category_slug,
      category_name: item.category_name,
      points_cost: item.points_cost,
      cover_image: item.cover_image || '',
      clear_cover: false,
      external_url: item.external_url || '',
      short_description: item.short_description || '',
      description_html: item.description_html || '',
      status: item.status || 'published',
    });

    if (!item.description_html) {
      setLoadingDesc(true);
      try {
        const html = await fetchBookDescriptionHtml(item);
        setEditor((prev) =>
          prev && prev.slug === item.slug && !prev.description_html
            ? { ...prev, description_html: html }
            : prev,
        );
      } finally {
        setLoadingDesc(false);
      }
    }
  };

  const openNewModal = () => {
    setNotice(null);
    const defaultCat = categories[0] || {
      slug: 'marketing-can-ban-chien-luoc',
      name: 'Marketing Căn bản & Chiến lược',
    };
    setEditor({
      isNew: true,
      inFirestore: false,
      slug: '',
      title: '',
      author: '',
      publisher: '',
      year: String(new Date().getFullYear()),
      isbn: '',
      category_slug: defaultCat.slug,
      category_name: defaultCat.name,
      points_cost: 10,
      cover_image: '',
      clear_cover: false,
      external_url: '',
      short_description: '',
      description_html: '',
      status: 'published',
    });
  };

  const handleUploadCoverFile = async (file: File) => {
    if (!editor) return;
    setUploadingCover(true);
    setNotice(null);
    try {
      const uploadedUrl = await uploadBookCoverAsset(
        editor.slug || slugifyVi(editor.title) || 'marketing-book',
        file,
      );
      setEditor((prev) =>
        prev
          ? {
              ...prev,
              cover_image: uploadedUrl,
              clear_cover: false,
            }
          : prev,
      );
      setNotice({
        ok: true,
        text: tx({
          vi: 'Đã tải và tối ưu ảnh bìa thành công! Bấm "Lưu thay đổi" để áp dụng lên Thư viện.',
          en: 'Cover uploaded and optimized! Click "Save to Cloud" to publish to the library.',
          zh: '封面上传并优化成功！点击“保存至云端”以应用到图书库。',
        }),
      });
    } catch (err) {
      setNotice({
        ok: false,
        text: err instanceof Error ? err.message : tx({ vi: 'Không thể tải ảnh bìa lên.', en: 'Failed to upload cover.', zh: '封面上传失败。' }),
      });
    } finally {
      setUploadingCover(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editor) return;
    setSaving(true);
    setNotice(null);
    try {
      await upsertMarketingBookInFirestore({
        slug: editor.slug || slugifyVi(editor.title),
        title: editor.title,
        author: editor.author,
        publisher: editor.publisher,
        year: editor.year,
        isbn: editor.isbn,
        category_slug: editor.category_slug,
        category_name: editor.category_name,
        points_cost: editor.points_cost,
        cover_image: editor.cover_image,
        clear_cover: editor.clear_cover,
        external_url: editor.external_url,
        short_description: editor.short_description,
        description_html: editor.description_html,
        status: editor.status,
      });
      setItems(getMarketingBooks({ includeDrafts: true }));
      setNotice({
        ok: true,
        text: tx({
          vi: `Đã lưu "${editor.title}" lên Cloud Firestore và cập nhật tức thì trên /thu-vien-sach!`,
          en: `Saved "${editor.title}" to Cloud Firestore and updated /thu-vien-sach immediately!`,
          zh: `已将《${editor.title}》保存至 Cloud Firestore 并即时同步至 /thu-vien-sach！`,
        }),
      });
      setEditor(null);
    } catch (err) {
      setNotice({
        ok: false,
        text: err instanceof Error ? err.message : tx({ vi: 'Lỗi khi lưu sách lên Firestore.', en: 'Error saving book to Firestore.', zh: '保存至 Firestore 时出错。' }),
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResetCloudOverride = async (slug: string) => {
    setSaving(true);
    try {
      await resetBookOverrideInFirestore(slug);
      setItems(getMarketingBooks({ includeDrafts: true }));
      setEditor(null);
      setNotice({
        ok: true,
        text: tx({
          vi: `Đã khôi phục sách "${slug}" về dữ liệu gốc của danh mục tĩnh.`,
          en: `Restored "${slug}" to static catalog defaults.`,
          zh: `已将“${slug}”恢复为静态目录默认数据。`,
        }),
      });
    } catch (err) {
      setNotice({
        ok: false,
        text: err instanceof Error ? err.message : tx({ vi: 'Không thể khôi phục dữ liệu gốc.', en: 'Could not restore static defaults.', zh: '无法恢复默认数据。' }),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-soft">
        <div>
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-600">
            <BookOpen className="w-4 h-4" />
            <span>{tx({ vi: 'Quản lý Thư viện Sách Marketing (/thu-vien-sach)', en: 'Book Library Manager (/thu-vien-sach)', zh: '营销图书库管理 (/thu-vien-sach)' })}</span>
          </div>
          <h2 className="text-xl font-extrabold text-ink-900 mt-1">
            {tx({
              vi: `Chỉnh sửa Đầu sách, Ảnh bìa & Học liệu (${items.length} mục)`,
              en: `Manage Books, Covers & Resources (${items.length} items)`,
              zh: `管理图书、封面与资料（${items.length} 项）`,
            })}
          </h2>
          <p className="text-xs text-ink-500 mt-1">
            {tx({
              vi: 'Thêm sách mới, tải ảnh bìa từ máy tính, sửa điểm VNE Points hoặc ẩn bản nháp. Mọi thay đổi được đồng bộ realtime qua Cloud Firestore mà không cần build lại code.',
              en: 'Add books, upload covers, edit VNE Points cost, or toggle drafts. Changes sync in real time via Cloud Firestore without rebuilding.',
              zh: '新增图书、上传封面、调整 VNE 积分或隐藏草稿。所有修改通过 Cloud Firestore 实时同步，无需重新构建。',
            })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            to="/thu-vien-sach"
            target="_blank"
            className="px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold text-ink-800 inline-flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5 text-brand-600" />
            <span>{tx({ vi: 'Mở /thu-vien-sach', en: 'Open /thu-vien-sach', zh: '打开图书库' })}</span>
          </Link>
          <button
            type="button"
            onClick={() => void refreshCatalog()}
            disabled={loading}
            className="px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold text-ink-800 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{tx({ vi: 'Đồng bộ Cloud', en: 'Sync Cloud', zh: '同步云端' })}</span>
          </button>
          <button
            type="button"
            onClick={openNewModal}
            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{tx({ vi: 'Thêm sách mới', en: 'Add Book', zh: '新增图书' })}</span>
          </button>
        </div>
      </div>

      {notice && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs font-semibold flex items-center justify-between gap-2 ${
            notice.ok
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
              : 'border-rose-300 bg-rose-50 text-rose-800'
          }`}
        >
          <div className="flex items-center gap-2">
            {notice.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
            <span>{notice.text}</span>
          </div>
          <button type="button" onClick={() => setNotice(null)} className="text-ink-400 hover:text-ink-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Search & Quick Filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-soft">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tx({ vi: 'Tìm theo tên sách, tác giả hoặc slug...', en: 'Search by title, author, or slug...', zh: '按书名、作者或 slug 搜索...' })}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-ink-900 focus:outline-none focus:border-brand-600"
            />
          </div>
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-ink-800 min-w-[230px]"
          >
            <option value="all">{tx({ vi: 'Tất cả 6 chuyên đề Marketing', en: 'All 6 Marketing Topics', zh: '全部 6 大营销专题' })}</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {(
            [
              ['all', tx({ vi: `Tất cả (${items.length})`, en: `All (${items.length})`, zh: `全部 (${items.length})` })],
              ['missing_cover', tx({ vi: `Thiếu ảnh bìa (${missingCoverCount})`, en: `Missing Cover (${missingCoverCount})`, zh: `缺少封面 (${missingCoverCount})` })],
              ['cloud_edited', tx({ vi: `Đã chỉnh sửa trên Cloud (${cloudEditedCount})`, en: `Cloud Edited (${cloudEditedCount})`, zh: `云端已修改 (${cloudEditedCount})` })],
              ['draft', tx({ vi: `Bản nháp đang ẩn (${draftCount})`, en: `Hidden Drafts (${draftCount})`, zh: `隐藏草稿 (${draftCount})` })],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setQuickFilter(id)}
              className={`px-3 py-1.5 rounded-full font-bold cursor-pointer transition-colors ${
                quickFilter === id
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-ink-700 hover:bg-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* CMS Table */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-ink-600 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4 w-16">{tx({ vi: 'Ảnh bìa', en: 'Cover', zh: '封面' })}</th>
                <th className="py-3 px-4">{tx({ vi: 'Tiêu đề, Tác giả & Đường dẫn', en: 'Title, Author & Slug', zh: '书名、作者与路径' })}</th>
                <th className="py-3 px-4">{tx({ vi: 'Chuyên đề', en: 'Category', zh: '专题' })}</th>
                <th className="py-3 px-4 w-28">{tx({ vi: 'Mở khóa', en: 'Unlock', zh: '解锁' })}</th>
                <th className="py-3 px-4 w-32">{tx({ vi: 'Trạng thái', en: 'Status', zh: '状态' })}</th>
                <th className="py-3 px-4 w-28 text-right">{tx({ vi: 'Thao tác', en: 'Actions', zh: '操作' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.map((item) => (
                <tr key={item.slug} className="hover:bg-brand-50/30 transition-colors">
                  <td className="py-2.5 px-4">
                    {item.cover_image ? (
                      <img
                        src={item.cover_image}
                        alt={item.title}
                        onError={handleBookCoverError}
                        className="w-11 h-15 object-cover rounded-lg border border-slate-200 bg-slate-50"
                      />
                    ) : (
                      <div className="w-11 h-15 rounded-lg border border-dashed border-amber-400 bg-amber-50 flex flex-col items-center justify-center text-[9px] text-amber-700 font-bold text-center px-0.5">
                        <ImageIcon className="w-3.5 h-3.5 mb-0.5" />
                        <span>{tx({ vi: 'Thiếu', en: 'Missing', zh: '缺少' })}</span>
                      </div>
                    )}
                  </td>
                  <td className="py-2.5 px-4 max-w-md">
                    <div className="font-extrabold text-ink-900 line-clamp-2">{item.title}</div>
                    <div className="text-[11px] text-ink-500 mt-0.5 line-clamp-1">{item.author}</div>
                    <div className="flex items-center gap-2 mt-1 text-[11px]">
                      <code className="bg-slate-100 text-ink-600 px-1.5 py-0.5 rounded">{item.slug}</code>
                      <Link
                        to={`/sach/${item.slug}`}
                        target="_blank"
                        className="text-brand-600 hover:underline font-semibold inline-flex items-center gap-0.5"
                      >
                        <span>{tx({ vi: 'Xem', en: 'View', zh: '查看' })}</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 font-medium text-ink-700">{item.category_name}</td>
                  <td className="py-2.5 px-4 font-bold">
                    {item.points_cost > 0 ? (
                      <span className="text-amber-700">{item.points_cost} VNE</span>
                    ) : (
                      <span className="text-emerald-700">{tx({ vi: 'Miễn phí 0đ', en: 'Free', zh: '免费' })}</span>
                    )}
                  </td>
                  <td className="py-2.5 px-4">
                    <div className="flex flex-col gap-1 items-start">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.status === 'draft'
                            ? 'bg-slate-200 text-ink-600'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {item.status === 'draft'
                          ? tx({ vi: 'Bản nháp (Ẩn)', en: 'Draft (Hidden)', zh: '草稿（隐藏）' })
                          : tx({ vi: 'Đang hiển thị', en: 'Published', zh: '已发布' })}
                      </span>
                      {item.inFirestore && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-brand-100 text-brand-700">
                          Cloud Override
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => void openEditModal(item)}
                      className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:border-brand-600 text-xs font-bold text-ink-800 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5 text-brand-600" />
                      <span>{tx({ vi: 'Sửa', en: 'Edit', zh: '编辑' })}</span>
                    </button>
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-ink-500">
                    {tx({
                      vi: 'Không tìm thấy đầu sách Marketing nào khớp điều kiện lọc.',
                      en: 'No marketing books match the current filters.',
                      zh: '未找到符合筛选条件的营销图书。',
                    })}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* EDIT / CREATE MODAL */}
      {editor && (
        <div className="fixed inset-0 z-50 bg-ink-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-brand-600">
                  {editor.isNew
                    ? tx({ vi: 'Thêm Sách Marketing Mới', en: 'Add New Marketing Book', zh: '新增营销图书' })
                    : tx({ vi: 'Chỉnh sửa Hồ sơ Sách Marketing', en: 'Edit Marketing Book Record', zh: '编辑营销图书档案' })}
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-ink-900 truncate">
                  {editor.title || tx({ vi: 'Chưa đặt tiêu đề sách', en: 'Untitled Book', zh: '未命名图书' })}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditor(null)}
                className="p-1.5 rounded-xl hover:bg-slate-200 text-ink-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => void handleSave(e)} className="flex-1 overflow-y-auto p-6 space-y-5 text-xs">
              {notice && (
                <div
                  className={`rounded-xl border px-4 py-3 text-xs font-semibold flex items-center justify-between gap-2 ${
                    notice.ok
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-rose-300 bg-rose-50 text-rose-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {notice.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
                    <span>{notice.text}</span>
                  </div>
                </div>
              )}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left 2 Cols */}
                <div className="lg:col-span-2 space-y-4">
                  <div>
                    <label className="block font-bold text-ink-800 mb-1">{tx({ vi: 'Tiêu đề Sách Marketing *', en: 'Book Title *', zh: '图书标题 *' })}</label>
                    <input
                      type="text"
                      required
                      value={editor.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEditor((prev) =>
                          prev
                            ? {
                                ...prev,
                                title: val,
                                slug: prev.isNew ? slugifyVi(val) : prev.slug,
                              }
                            : prev,
                        );
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-ink-900"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-ink-800 mb-1">Slug (URL) *</label>
                      <input
                        type="text"
                        required
                        readOnly={!editor.isNew}
                        value={editor.slug}
                        onChange={(e) =>
                          setEditor((prev) => (prev ? { ...prev, slug: slugifyVi(e.target.value) } : prev))
                        }
                        className={`w-full px-3.5 py-2 rounded-xl border border-slate-200 font-mono ${
                          editor.isNew ? 'bg-slate-50' : 'bg-slate-100 text-ink-500 cursor-not-allowed'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-ink-800 mb-1">{tx({ vi: 'Tác giả / Người dịch *', en: 'Author / Translator *', zh: '作者 / 译者 *' })}</label>
                      <input
                        type="text"
                        required
                        value={editor.author}
                        onChange={(e) => setEditor((prev) => (prev ? { ...prev, author: e.target.value } : prev))}
                        placeholder="VD: Philip Kotler, Hermawan Kartajaya"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-bold text-ink-800 mb-1">{tx({ vi: 'Nhà xuất bản', en: 'Publisher', zh: '出版社' })}</label>
                      <input
                        type="text"
                        value={editor.publisher}
                        onChange={(e) =>
                          setEditor((prev) => (prev ? { ...prev, publisher: e.target.value } : prev))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-ink-800 mb-1">{tx({ vi: 'Năm xuất bản', en: 'Year', zh: '出版年份' })}</label>
                      <input
                        type="text"
                        value={editor.year}
                        onChange={(e) => setEditor((prev) => (prev ? { ...prev, year: e.target.value } : prev))}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-ink-800 mb-1">{tx({ vi: 'Mã ISBN', en: 'ISBN', zh: 'ISBN 编号' })}</label>
                      <input
                        type="text"
                        value={editor.isbn}
                        onChange={(e) => setEditor((prev) => (prev ? { ...prev, isbn: e.target.value } : prev))}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-ink-800 mb-1">{tx({ vi: 'Chuyên đề Sách Marketing', en: 'Book Topic', zh: '图书专题' })}</label>
                      <select
                        value={editor.category_slug}
                        onChange={(e) => {
                          const found = categories.find((c) => c.slug === e.target.value);
                          setEditor((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  category_slug: e.target.value,
                                  category_name: found?.name || prev.category_name,
                                }
                              : prev,
                          );
                        }}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"
                      >
                        {categories.map((c) => (
                          <option key={c.slug} value={c.slug}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-ink-800 mb-1">
                        {tx({ vi: 'Điểm mở khóa (0 = Miễn phí Open Access)', en: 'Unlock Cost (0 = Free Open Access)', zh: '解锁积分（0 = 免费开放获取）' })}
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={500}
                        value={editor.points_cost}
                        onChange={(e) =>
                          setEditor((prev) =>
                            prev ? { ...prev, points_cost: Math.max(0, Number(e.target.value) || 0) } : prev,
                          )
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-ink-800 mb-1">
                      {tx({ vi: 'Liên kết Biểu ghi Thư viện / Link tải PDF Mở', en: 'Library Record / Open PDF URL', zh: '馆藏链接 / 开放 PDF 下载地址' })}
                    </label>
                    <input
                      type="url"
                      value={editor.external_url}
                      onChange={(e) =>
                        setEditor((prev) => (prev ? { ...prev, external_url: e.target.value } : prev))
                      }
                      placeholder="https://phucvu.thuvientphcm.gov.vn/Item/ItemDetail/..."
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-ink-800 mb-1">{tx({ vi: 'Mô tả ngắn (150–220 ký tự)', en: 'Short Summary (150–220 chars)', zh: '简短介绍（150–220 字）' })}</label>
                    <textarea
                      rows={2}
                      value={editor.short_description}
                      onChange={(e) =>
                        setEditor((prev) => (prev ? { ...prev, short_description: e.target.value } : prev))
                      }
                      className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block font-bold text-ink-800">
                        {tx({ vi: 'Nội dung Điểm sách Học thuật & Câu hỏi Thảo luận (HTML)', en: 'Academic Review & Discussion Questions (HTML)', zh: '学术书评与讨论问题（HTML）' })}
                      </label>
                      {loadingDesc && (
                        <span className="text-[11px] text-brand-600 inline-flex items-center gap-1">
                          <Loader2 className="w-3 h-3 animate-spin" />
                          {tx({ vi: 'Đang tải nội dung...', en: 'Loading content...', zh: '正在加载内容...' })}
                        </span>
                      )}
                    </div>
                    <textarea
                      rows={7}
                      value={editor.description_html}
                      onChange={(e) =>
                        setEditor((prev) => (prev ? { ...prev, description_html: e.target.value } : prev))
                      }
                      className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono text-[11px]"
                    />
                  </div>
                </div>

                {/* Right 1 Col: Cover Upload & Publication Status */}
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
                    <label className="block font-extrabold text-ink-900">{tx({ vi: 'Trạng thái Xuất bản', en: 'Publication Status', zh: '发布状态' })}</label>
                    <select
                      value={editor.status}
                      onChange={(e) =>
                        setEditor((prev) =>
                          prev ? { ...prev, status: e.target.value as 'published' | 'draft' } : prev,
                        )
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-bold"
                    >
                      <option value="published">{tx({ vi: 'Hiển thị công khai (Published)', en: 'Public (Published)', zh: '公开发布（Published）' })}</option>
                      <option value="draft">{tx({ vi: 'Bản nháp ẩn (Draft)', en: 'Hidden Draft (Draft)', zh: '隐藏草稿（Draft）' })}</option>
                    </select>
                  </div>

                  <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
                    <label className="block font-extrabold text-ink-900">{tx({ vi: 'Ảnh bìa Sách (Tỉ lệ 3:4)', en: 'Book Cover (3:4 Ratio)', zh: '图书封面（3:4 比例）' })}</label>

                    <div className="aspect-[3/4] w-40 mx-auto rounded-xl border border-slate-200 bg-white overflow-hidden flex items-center justify-center p-2">
                      {editor.cover_image && !editor.clear_cover ? (
                        <img
                          src={editor.cover_image}
                          alt="Preview"
                          onError={handleBookCoverError}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <div className="text-center text-ink-400 text-[11px] space-y-1">
                          <ImageIcon className="w-6 h-6 mx-auto" />
                          <span>{tx({ vi: 'Chưa có ảnh bìa', en: 'No cover image', zh: '暂无封面' })}</span>
                        </div>
                      )}
                    </div>

                    <input
                      type="text"
                      value={editor.clear_cover ? '' : editor.cover_image}
                      onChange={(e) =>
                        setEditor((prev) =>
                          prev ? { ...prev, cover_image: e.target.value, clear_cover: false } : prev,
                        )
                      }
                      placeholder={tx({ vi: 'Dán URL ảnh hoặc /book-covers/...', en: 'Paste image URL or /book-covers/...', zh: '粘贴图片 URL 或 /book-covers/...' })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[11px]"
                    />

                    <div className="grid grid-cols-1 gap-2">
                      <label className="w-full py-2 px-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-center inline-flex items-center justify-center gap-1.5 cursor-pointer">
                        {uploadingCover ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Upload className="w-3.5 h-3.5" />
                        )}
                        <span>{uploadingCover ? tx({ vi: 'Đang xử lý ảnh...', en: 'Processing image...', zh: '处理图片中...' }) : tx({ vi: 'Tải ảnh bìa từ máy', en: 'Upload cover file', zh: '从本地上传封面' })}</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) void handleUploadCoverFile(f);
                            e.target.value = '';
                          }}
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => setMediaOpen(true)}
                        className="w-full py-2 px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 font-bold text-ink-800 cursor-pointer"
                      >
                        {tx({
                          vi: `Chọn từ Kho ảnh Thư viện (${mediaLibrary.length})`,
                          en: `Choose from Cover Library (${mediaLibrary.length})`,
                          zh: `从封面图库选择 (${mediaLibrary.length})`,
                        })}
                      </button>

                      {editor.cover_image && (
                        <button
                          type="button"
                          onClick={() =>
                            setEditor((prev) =>
                              prev ? { ...prev, cover_image: '', clear_cover: true } : prev,
                            )
                          }
                          className="w-full py-1.5 px-3 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{tx({ vi: 'Gỡ ảnh bìa', en: 'Remove cover', zh: '移除封面' })}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  {editor.inFirestore && !editor.isNew && (
                    <button
                      type="button"
                      onClick={() => void handleResetCloudOverride(editor.slug)}
                      className="px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{tx({ vi: 'Khôi phục bản gốc tĩnh', en: 'Restore static default', zh: '恢复静态默认' })}</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setEditor(null)}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 font-bold text-ink-700 cursor-pointer"
                  >
                    {tx({ vi: 'Hủy', en: 'Cancel', zh: '取消' })}
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{tx({ vi: 'Lưu thay đổi lên Cloud', en: 'Save to Cloud', zh: '保存至云端' })}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MEDIA PICKER MODAL */}
      {mediaOpen && (
        <div className="fixed inset-0 z-50 bg-ink-900/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-3">
              <h4 className="text-sm font-extrabold text-ink-900">
                {tx({
                  vi: `Kho Ảnh Bìa Sách Hiện Có (${mediaLibrary.length})`,
                  en: `Available Book Covers (${mediaLibrary.length})`,
                  zh: `现有封面图库 (${mediaLibrary.length})`,
                })}
              </h4>
              <button type="button" onClick={() => setMediaOpen(false)} className="text-ink-400 hover:text-ink-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 border-b border-slate-100">
              <input
                type="text"
                value={mediaQuery}
                onChange={(e) => setMediaQuery(e.target.value)}
                placeholder={tx({ vi: 'Tìm tên tệp ảnh bìa...', en: 'Search cover filename...', zh: '搜索封面文件名...' })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs"
              />
            </div>
            <div className="flex-1 overflow-y-auto p-4 grid grid-cols-3 sm:grid-cols-5 gap-3">
              {mediaLibrary.map((m) => (
                <button
                  key={m.url}
                  type="button"
                  onClick={() => {
                    setEditor((prev) =>
                      prev ? { ...prev, cover_image: m.url, clear_cover: false } : prev,
                    );
                    setMediaOpen(false);
                  }}
                  className="p-2 rounded-xl border border-slate-200 hover:border-brand-600 bg-slate-50 flex flex-col items-center gap-1.5 cursor-pointer"
                >
                  <img src={m.url} alt={m.name} className="h-24 object-contain rounded" />
                  <span className="text-[10px] text-ink-600 truncate w-full text-center">{m.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
