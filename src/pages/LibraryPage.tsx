import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Coins,
  Download,
  ExternalLink,
  Filter,
  Globe,
  Lock,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Trash2,
  Unlock,
  UserCheck,
  X,
} from 'lucide-react';
import { BookNftMintModal } from '../components/BookNftMintModal';
import { ReviewSection } from '../components/ReviewSection';
import {
  BOOKS_CATALOG_UPDATED_EVENT,
  fetchBookDescriptionHtml,
  getBookCategories,
  getMarketingBooks,
  handleBookCoverError,
  resolveBookCover,
  syncBooksOverridesFromFirestore,
  type MarketingBook,
} from '../services/booksCatalogService';
import {
  BOOK_NFTS_UPDATED_EVENT,
  formatShortWallet,
  getAllBookNfts,
  syncBookNftsFromFirestore,
  type BookNftRecord,
} from '../services/bookNftRegistryService';
import {
  addCatalogBookToShelf,
  getPublicBookshelfPath,
  isBookInShelf,
} from '../services/bookshelfService';
import {
  addToUnlockCart,
  CART_UPDATED_EVENT,
  clearUnlockCart,
  getUnlockCart,
  removeFromUnlockCart,
  type UnlockCartItem,
} from '../services/unlockCartService';
import {
  getPointsState,
  isItemUnlocked,
  POINTS_UPDATED_EVENT,
  unlockItemWithPoints,
} from '../services/vnePointsService';
import { useSEO } from '../utils/useSEO';
import { useTranslation, localizeBook, localizeBookCategory } from '../i18n';

type UnlockFilter = 'all' | 'free' | 'points' | 'owned' | 'nft_available' | 'nft_owned';
type SortOption = 'popular' | 'free_first' | 'newest' | 'title_az';
type PdpTab = 'desc' | 'guide';

function getBookSocialProof(book: MarketingBook) {
  const seed = book.id % 10;
  const rating = (4.7 + (seed % 3) * 0.1).toFixed(1);
  const unlocks = 140 + ((book.id * 37) % 420);
  return { rating, unlocks };
}

export const LibraryPage: React.FC = () => {
  const { lang, isEn, tx } = useTranslation();
  const { slug } = useParams<{ slug?: string }>();
  const [rawBooks, setBooks] = useState<MarketingBook[]>(() => getMarketingBooks());
  const books = useMemo(
    () => (isEn ? rawBooks.map((b) => localizeBook(b, lang)) : rawBooks),
    [rawBooks, isEn, lang],
  );
  const allCategories = useMemo(
    () => (isEn ? getBookCategories().map((c) => localizeBookCategory(c, lang)) : getBookCategories()),
    [isEn, lang],
  );

  const [category, setCategory] = useState('all');
  const [unlockFilter, setUnlockFilter] = useState<UnlockFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [pdpTab, setPdpTab] = useState<PdpTab>('desc');
  const [lazyHtml, setLazyHtml] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<UnlockCartItem[]>(() => getUnlockCart());
  const [notice, setNotice] = useState<{ ok: boolean; msg: string } | null>(null);
  const [points, setPoints] = useState(() => getPointsState().totalPoints);
  const [, setVersion] = useState(0);

  const [bookNfts, setBookNfts] = useState<BookNftRecord[]>(() => getAllBookNfts());
  const [nftModalBook, setNftModalBook] = useState<MarketingBook | null>(null);

  useEffect(() => {
    void syncBooksOverridesFromFirestore().then(() => setBooks(getMarketingBooks()));
    void syncBookNftsFromFirestore().then(setBookNfts);

    const onBooks = () => setBooks(getMarketingBooks());
    const onNfts = () => setBookNfts(getAllBookNfts());
    const onPts = () => setPoints(getPointsState().totalPoints);
    const onCart = () => setCart(getUnlockCart());

    window.addEventListener(BOOKS_CATALOG_UPDATED_EVENT, onBooks);
    window.addEventListener(BOOK_NFTS_UPDATED_EVENT, onNfts);
    window.addEventListener(POINTS_UPDATED_EVENT, onPts);
    window.addEventListener(CART_UPDATED_EVENT, onCart);
    return () => {
      window.removeEventListener(BOOKS_CATALOG_UPDATED_EVENT, onBooks);
      window.removeEventListener(BOOK_NFTS_UPDATED_EVENT, onNfts);
      window.removeEventListener(POINTS_UPDATED_EVENT, onPts);
      window.removeEventListener(CART_UPDATED_EVENT, onCart);
    };
  }, []);

  const activeBook = useMemo(
    () => (slug ? books.find((b) => b.slug.toLowerCase() === slug.toLowerCase()) : undefined),
    [books, slug],
  );

  useEffect(() => {
    if (!activeBook) {
      setLazyHtml('');
      return;
    }
    let cancelled = false;
    void fetchBookDescriptionHtml(activeBook).then((html) => {
      if (!cancelled) setLazyHtml(html);
    });
    return () => {
      cancelled = true;
    };
  }, [activeBook]);

  const bookNftMap = useMemo(
    () => new Map(bookNfts.map((n) => [n.book_slug.toLowerCase(), n])),
    [bookNfts],
  );

  const categoriesWithCount = useMemo(() => {
    const counts = new Map<string, number>();
    for (const b of books) {
      counts.set(b.category_slug, (counts.get(b.category_slug) || 0) + 1);
    }
    return allCategories.map((c) => ({
      ...c,
      count: counts.get(c.slug) || 0,
    }));
  }, [books, allCategories]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = books.filter((b) => {
      if (category !== 'all' && b.category_slug !== category) return false;
      const owned = b.points_cost === 0 || isItemUnlocked(`book:${b.slug}`);
      const hasNft = bookNftMap.has(b.slug.toLowerCase());
      if (unlockFilter === 'free' && b.points_cost > 0) return false;
      if (unlockFilter === 'points' && b.points_cost === 0) return false;
      if (unlockFilter === 'owned' && !owned) return false;
      if (unlockFilter === 'nft_available' && hasNft) return false;
      if (unlockFilter === 'nft_owned' && !hasNft) return false;
      if (!q) return true;
      const hay = `${b.title} ${b.author} ${b.short_description} ${b.isbn || ''} ${b.category_name}`.toLowerCase();
      return hay.includes(q);
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'free_first') return a.points_cost - b.points_cost || a.id - b.id;
      if (sortBy === 'newest') return (Number(b.year) || 0) - (Number(a.year) || 0) || a.id - b.id;
      if (sortBy === 'title_az') return a.title.localeCompare(b.title, 'vi');
      return a.id - b.id;
    });
  }, [books, category, unlockFilter, sortBy, query, bookNftMap]);

  const booksPerPage = 20;
  const totalBookPages = Math.max(1, Math.ceil(filteredBooks.length / booksPerPage));
  const safeBookPage = Math.min(currentPage, totalBookPages);
  const paginatedBooks = useMemo(() => {
    const start = (safeBookPage - 1) * booksPerPage;
    return filteredBooks.slice(start, start + booksPerPage);
  }, [filteredBooks, safeBookPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [category, unlockFilter, sortBy, query]);

  useSEO({
    title: activeBook
      ? `${activeBook.title} — Thư viện Sách Marketing | Marketing2Student`
      : `Thư Viện Sách Marketing Thực Chiến (${books.length}+ Đầu Sách & NFT 1/1) | Marketing2Student`,
    description:
      activeBook?.short_description ||
      'Khám phá thư viện sách chuyên ngành Marketing, Digital, Thương hiệu, Hành vi khách hàng, Nghiên cứu thị trường & AI Marketing. Mở khóa 0đ bằng VNE Points và đúc NFT Sách Độc bản 1-of-1.',
    canonicalUrl: activeBook
      ? `https://marketing2student.com/sach/${activeBook.slug}`
      : 'https://marketing2student.com/thu-vien-sach',
  });

  const handleAddCart = (item: MarketingBook, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const next = addToUnlockCart({
      key: `book:${item.slug}`,
      slug: item.slug,
      title: item.title,
      categoryName: item.category_name,
      pointsCost: item.points_cost,
      coverImage: item.cover_image,
    });
    setCart(next);
    setCartOpen(true);
  };

  const handleDirectUnlock = (item: MarketingBook) => {
    if (item.points_cost === 0 || isItemUnlocked(`book:${item.slug}`)) {
      addCatalogBookToShelf(item, 'reading');
      setNotice({ ok: true, msg: `Đã sẵn sàng đọc và lưu "${item.title}" vào Tủ sách của bạn!` });
      setVersion((v) => v + 1);
      return;
    }
    const res = unlockItemWithPoints(`book:${item.slug}`, item.points_cost, item.title);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    addCatalogBookToShelf(item, 'reading');
    setPoints(res.state.totalPoints);
    setVersion((v) => v + 1);
    setNotice({
      ok: true,
      msg: `${res.message} Cuốn sách đã được tự động đồng bộ vào Tủ sách Cá nhân của bạn.`,
    });
  };

  const handleCheckoutCart = () => {
    let unlockedCount = 0;
    for (const item of cart) {
      if (item.pointsCost === 0 || isItemUnlocked(item.key)) {
        unlockedCount++;
        continue;
      }
      const res = unlockItemWithPoints(item.key, item.pointsCost, item.title);
      if (!res.ok) {
        setNotice({ ok: false, msg: res.message });
        return;
      }
      const matchedBook = books.find((b) => b.slug === item.slug);
      if (matchedBook) {
        addCatalogBookToShelf(matchedBook, 'reading');
      }
      unlockedCount++;
    }
    clearUnlockCart();
    setCart([]);
    setPoints(getPointsState().totalPoints);
    setVersion((v) => v + 1);
    setCartOpen(false);
    setNotice({
      ok: true,
      msg: `Đã mở khóa thành công ${unlockedCount} đầu sách Marketing và đồng bộ vào Tủ sách của bạn!`,
    });
  };

  const totalCartCost = useMemo(
    () =>
      cart.reduce((sum, item) => {
        if (item.pointsCost === 0 || isItemUnlocked(item.key)) return sum;
        return sum + item.pointsCost;
      }, 0),
    [cart],
  );

  // ============================================================================
  // CART DRAWER COMPONENT
  // ============================================================================
  const renderCartDrawer = () => {
    if (!cartOpen) return null;
    return (
      <div className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-xs flex justify-end">
        <div className="w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col">
          <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-brand-600" />
              <h3 className="font-extrabold text-base text-ink-900">
                Giỏ Mở Khóa Sách 0đ ({cart.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              className="p-1.5 rounded-lg hover:bg-slate-200 text-ink-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? (
              <div className="py-16 text-center space-y-2">
                <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="text-sm font-semibold text-ink-700">Giỏ mở khóa đang trống</p>
                <p className="text-xs text-ink-500">
                  Chọn thêm các đầu sách Marketing để mở khóa hàng loạt bằng VNE Points.
                </p>
              </div>
            ) : (
              cart.map((item) => {
                const { src } = resolveBookCover(item.coverImage);
                const alreadyUnlocked = item.pointsCost === 0 || isItemUnlocked(item.key);
                return (
                  <div
                    key={item.key}
                    className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/60"
                  >
                    <img
                      src={src}
                      alt={item.title}
                      onError={handleBookCoverError}
                      className="w-12 h-16 object-cover rounded-lg border border-slate-200 bg-white shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/sach/${item.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="text-xs font-bold text-ink-900 hover:text-brand-600 line-clamp-2"
                      >
                        {item.title}
                      </Link>
                      <div className="text-[11px] text-ink-500 mt-0.5">{item.categoryName}</div>
                      <div className="text-xs font-extrabold text-brand-600 mt-1">
                        {alreadyUnlocked ? 'Đã mở khóa (0 VNE)' : `${item.pointsCost} VNE Points`}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCart(removeFromUnlockCart(item.key))}
                      className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                      title="Xóa khỏi giỏ"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-ink-600">Ví VNE Points hiện có:</span>
              <span className="font-extrabold text-amber-700">{points} VNE</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-ink-900">Tổng điểm cần mở khóa:</span>
              <span className="font-black text-brand-600">{totalCartCost} VNE Points (0đ)</span>
            </div>
            <button
              type="button"
              disabled={cart.length === 0}
              onClick={handleCheckoutCart}
              className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm disabled:opacity-50 transition-colors cursor-pointer"
            >
              Xác nhận Mở khóa Tất cả ({cart.length} cuốn)
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // BOOK PRODUCT DETAIL PAGE (PDP: /sach/:slug or /product/:slug)
  // ============================================================================
  if (slug && activeBook) {
    const unlocked = activeBook.points_cost === 0 || isItemUnlocked(`book:${activeBook.slug}`);
    const nftOwner = bookNftMap.get(activeBook.slug.toLowerCase());
    const { src: coverSrc, isFallbackLogo } = resolveBookCover(activeBook.cover_image);
    const socialProof = getBookSocialProof(activeBook);
    const inShelf = isBookInShelf(activeBook.slug);
    const relatedBooks = books
      .filter((b) => b.category_slug === activeBook.category_slug && b.slug !== activeBook.slug)
      .slice(0, 4);

    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 py-6 space-y-8 bg-surface-100 min-h-screen">
        {/* Top Breadcrumb & Quick Shelf Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex items-center gap-2 text-xs text-ink-500">
            <Link to="/" className="hover:text-brand-600 font-medium">
              Trang chủ
            </Link>
            <span>/</span>
            <Link to="/thu-vien-sach" className="hover:text-brand-600 font-medium">
              Thư viện Sách Marketing
            </Link>
            <span>/</span>
            <span className="text-ink-900 font-bold line-clamp-1 max-w-xs sm:max-w-md">
              {activeBook.title}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                addCatalogBookToShelf(activeBook, 'reading');
                setNotice({
                  ok: true,
                  msg: `Đã lưu "${activeBook.title}" vào Tủ sách Cá nhân của bạn!`,
                });
                setVersion((v) => v + 1);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-ink-800 hover:border-brand-600 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>{inShelf ? 'Đã lưu trong Tủ sách ✓' : 'Lưu vào Tủ sách'}</span>
            </button>
            <Link
              to="/tu-sach-cua-toi"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-ink-800 hover:border-brand-600 transition-colors"
            >
              <BookMarked className="w-4 h-4 text-brand-600" />
              <span>Tủ sách của tôi →</span>
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-brand-200 bg-brand-50 text-xs font-bold text-brand-700 hover:bg-brand-100 transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Giỏ mở khóa ({cart.length})</span>
            </button>
          </div>
        </div>

        {notice && (
          <div
            className={`p-4 rounded-xl border text-xs font-semibold flex items-center justify-between gap-3 ${
              notice.ok
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            <span>{notice.msg}</span>
            <button type="button" onClick={() => setNotice(null)} className="text-ink-400 hover:text-ink-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Main 12-Col E-Commerce Book Detail Box */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left 4 Cols: Cover & Provenance */}
          <div className="lg:col-span-4 space-y-4">
            <div className="aspect-[3/4] rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center p-4 relative">
              <img
                src={coverSrc}
                alt={activeBook.title}
                onError={handleBookCoverError}
                className={
                  isFallbackLogo
                    ? 'w-full h-full object-contain p-8'
                    : 'w-full h-full object-contain drop-shadow-md rounded-lg'
                }
              />
              {activeBook.is_open_access && (
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                  Open Access 0đ
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-1.5 font-semibold text-ink-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>0đ tiền thật</span>
              </div>
              {activeBook.external_url ? (
                <a
                  href={activeBook.external_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-brand-50 border border-brand-200 hover:bg-brand-100 flex items-center gap-1.5 text-brand-700 font-bold transition-colors"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  <span className="truncate">
                    {activeBook.is_open_access ? 'Bản gốc Open Access' : 'Biểu ghi Thư viện'}
                  </span>
                </a>
              ) : (
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-1.5 text-ink-600 font-medium">
                  <BookOpen className="w-4 h-4 text-brand-600 shrink-0" />
                  <span className="truncate">Lưu chiểu Học thuật</span>
                </div>
              )}
            </div>
          </div>

          {/* Right 8 Cols: Metadata, VNE Points Unlock & 1-of-1 NFT Ownership */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold uppercase px-2.5 py-1 rounded-md bg-brand-100 text-brand-700">
                Marketing2Student Library
              </span>
              <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 text-ink-700">
                {activeBook.category_name}
              </span>
              {activeBook.year && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-ink-600">
                  Xuất bản: {activeBook.year}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900 leading-snug">
              {activeBook.title}
            </h1>

            <p className="text-sm font-semibold text-ink-700">
              Tác giả / Biên soạn: <span className="text-brand-700">{activeBook.author}</span>
              {activeBook.publisher ? ` • NXB: ${activeBook.publisher}` : ''}
              {activeBook.isbn ? ` • ISBN: ${activeBook.isbn}` : ''}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-ink-600">
              <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {socialProof.rating} (Đánh giá học thuật)
              </span>
              <span>•</span>
              <span className="tabular-nums font-medium">
                {socialProof.unlocks} sinh viên mở khóa & lưu tủ
              </span>
              {activeBook.pages && (
                <>
                  <span>•</span>
                  <span>{activeBook.pages}</span>
                </>
              )}
            </div>

            <p className="text-xs sm:text-sm text-ink-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200/80">
              {activeBook.short_description}
            </p>

            {/* VNE Points Unlock Box */}
            <div className="p-5 rounded-2xl bg-brand-50/60 border border-brand-200 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl sm:text-3xl font-black tabular-nums text-brand-700">
                    {activeBook.points_cost === 0 ? 'Miễn phí 0 VNE' : `${activeBook.points_cost} VNE Points`}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded">
                    0đ tiền thật
                  </span>
                </div>
                <span className="text-xs font-bold text-ink-600 flex items-center gap-1">
                  <Coins className="w-4 h-4 text-amber-500" />
                  Ví hiện tại: <strong>{points} VNE</strong>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {unlocked ? (
                  <>
                    {activeBook.external_url ? (
                      <a
                        href={activeBook.external_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-xs transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>
                          {activeBook.is_open_access
                            ? 'Đọc / Tải Giáo trình Mở (PDF/Web)'
                            : 'Mở Biểu ghi & Mượn đọc Thư viện gốc'}
                        </span>
                      </a>
                    ) : (
                      <a
                        href="#ho-so-hoc-thuat"
                        className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-xs transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Đã mở khóa — Đọc Điểm sách Chuyên sâu bên dưới</span>
                      </a>
                    )}
                    <Link
                      to="/tu-sach-cua-toi"
                      className="px-4 py-3 rounded-xl bg-white border border-slate-300 hover:border-brand-600 text-ink-900 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
                    >
                      <BookMarked className="w-4 h-4 text-brand-600" />
                      <span>Viết Cảm nhận trong Tủ sách (+20 EXP)</span>
                    </Link>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => handleDirectUnlock(activeBook)}
                      className="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                    >
                      <Unlock className="w-4 h-4" />
                      <span>Mở khóa ngay ({activeBook.points_cost} VNE Points)</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleAddCart(activeBook, e)}
                      className="px-4 py-3 rounded-xl bg-white border border-brand-300 hover:bg-brand-50 text-brand-700 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Thêm vào Giỏ mở khóa</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* 1-of-1 Exclusive Book NFT Ownership Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1c244b] via-[#1e3a8a] to-brand-700 text-white space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      Chứng nhận NFT Sách Độc bản 1-of-1 (On-Chain Testnet)
                    </div>
                    <div className="text-sm font-extrabold">
                      {nftOwner
                        ? `Chủ sở hữu Độc bản: ${nftOwner.owner_name}`
                        : 'Chưa có chủ sở hữu — Bạn có thể đúc NFT 1/1 đầu tiên!'}
                    </div>
                  </div>
                </div>

                {nftOwner ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {nftOwner.owner_handle && (
                      <Link
                        to={getPublicBookshelfPath(nftOwner.owner_handle)}
                        className="px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <UserCheck className="w-3.5 h-3.5 text-amber-300" />
                        <span>Tủ sách Chủ sở hữu</span>
                      </Link>
                    )}
                    <Link
                      to={`/verify/${nftOwner.verify_code}`}
                      className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-ink-900 text-xs font-extrabold inline-flex items-center gap-1.5"
                    >
                      <span>Xem Chứng nhận {nftOwner.verify_code}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setNftModalBook(activeBook)}
                    className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-ink-900 text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                  >
                    <Award className="w-4 h-4" />
                    <span>Đúc NFT Sách Độc bản 1/1 (+15 VNE)</span>
                  </button>
                )}
              </div>
              {nftOwner && (
                <div className="text-[11px] text-sky-100/85 flex flex-wrap items-center gap-3 pt-1 border-t border-white/15">
                  <span>Ví: {formatShortWallet(nftOwner.owner_address)}</span>
                  <span>•</span>
                  <span>Mạng: {nftOwner.network}</span>
                  <span>•</span>
                  <Link to="/tu-sach-cong-cong" className="underline hover:text-amber-200 font-semibold">
                    Xem trên Tủ sách Công cộng NFT →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Academic Editorial Review & Discussion Questions Section */}
        <section id="ho-so-hoc-thuat" className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
            <button
              type="button"
              onClick={() => setPdpTab('desc')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                pdpTab === 'desc'
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-ink-700 hover:bg-slate-200'
              }`}
            >
              Điểm sách Học thuật & Hồ sơ Lưu chiểu
            </button>
            <button
              type="button"
              onClick={() => setPdpTab('guide')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                pdpTab === 'guide'
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-ink-700 hover:bg-slate-200'
              }`}
            >
              Hướng dẫn Đọc Sâu & Sở hữu NFT 1/1
            </button>
          </div>

          {pdpTab === 'desc' ? (
            unlocked ? (
              <div
                className="prose prose-slate max-w-none text-sm text-ink-800 leading-relaxed [&_h3]:text-lg [&_h3]:font-extrabold [&_h3]:text-ink-900 [&_h3]:mt-6 [&_h3]:mb-2.5 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:text-brand-600 [&_a]:underline"
                dangerouslySetInnerHTML={{ __html: lazyHtml }}
              />
            ) : (
              <div className="p-8 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-3">
                <Lock className="w-9 h-9 text-brand-600 mx-auto" />
                <h3 className="text-base font-extrabold text-ink-900">
                  Mở khóa Hồ sơ Xuất bản, Điểm sách Chuyên sâu & Câu hỏi Thảo luận
                </h3>
                <p className="text-xs text-ink-600 max-w-xl mx-auto">
                  Sử dụng {activeBook.points_cost} VNE Points (0đ tiền thật — nạp tự động 100 điểm mỗi ngày) để xem đầy đủ ký hiệu xếp giá thư viện, bài điểm sách học thuật và 3 câu hỏi thảo luận thực chiến.
                </p>
                <button
                  type="button"
                  onClick={() => handleDirectUnlock(activeBook)}
                  className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Unlock className="w-4 h-4" />
                  <span>Mở khóa ngay bằng {activeBook.points_cost} VNE Points</span>
                </button>
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-ink-700">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-extrabold text-sm text-ink-900">1. Mở khóa 0đ bằng VNE Points</div>
                <p className="leading-relaxed">
                  Mỗi sinh viên được cấp sẵn 100 VNE Points mỗi ngày (cộng thêm điểm khi làm quiz cuối bài viết hoặc luyện tập). Dùng điểm để mở khóa toàn bộ hồ sơ sách và đường dẫn mượn/đọc gốc.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-extrabold text-sm text-ink-900">2. Lưu Tủ sách & Ghi chú Đọc sâu</div>
                <p className="leading-relaxed">
                  Mọi sách đã mở khóa tự động đồng bộ sang <strong>Tủ sách Cá nhân</strong>. Ghi lại cảm nhận, trích dẫn hay đúc kết sau mỗi chương để tăng cấp bậc Độc giả Marketing và nhận +25 VNE mỗi ngày.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-extrabold text-sm text-ink-900">3. Đúc NFT Sách Độc bản 1-of-1</div>
                <p className="leading-relaxed">
                  Mỗi cuốn sách chỉ có duy nhất 1 NFT gốc trên mạng Testnet (Sepolia / Cardano Preprod). Người đúc đầu tiên sở hữu vĩnh viễn chứng nhận độc bản và được vinh danh tại <strong>Tủ sách Công cộng</strong>.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Related Marketing Books */}
        {relatedBooks.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-ink-900">
                Sách cùng chuyên đề {activeBook.category_name}
              </h2>
              <Link to="/thu-vien-sach" className="text-xs font-bold text-brand-600 hover:underline">
                Xem toàn bộ thư viện →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedBooks.map((item) => {
                const { src, isFallbackLogo: fb } = resolveBookCover(item.cover_image);
                return (
                  <Link
                    key={item.slug}
                    to={`/sach/${item.slug}`}
                    className="bg-white rounded-2xl border border-slate-200 p-4 hover:border-brand-600 hover:shadow-card-hover transition-all flex flex-col"
                  >
                    <div className="aspect-[3/4] rounded-xl bg-slate-50 border border-slate-100 overflow-hidden mb-3 flex items-center justify-center p-2">
                      <img
                        src={src}
                        alt={item.title}
                        onError={handleBookCoverError}
                        className={fb ? 'w-full h-full object-contain p-6' : 'w-full h-full object-contain'}
                      />
                    </div>
                    <h3 className="text-xs font-bold text-ink-900 line-clamp-2">{item.title}</h3>
                    <p className="text-[11px] text-ink-500 mt-1 line-clamp-1">{item.author}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Reader Discussion Section */}
        <ReviewSection articleSlug={`book_${activeBook.slug}`} articleTitle={activeBook.title} />

        {renderCartDrawer()}
        <BookNftMintModal
          book={nftModalBook}
          isOpen={Boolean(nftModalBook)}
          onClose={() => setNftModalBook(null)}
          onClaimed={() => setBookNfts(getAllBookNfts())}
        />
      </div>
    );
  }

  // ============================================================================
  // LIBRARY CATALOG MARKETPLACE (/thu-vien-sach)
  // ============================================================================
  const openAccessCount = books.filter((b) => b.points_cost === 0).length;

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 py-6 space-y-6 bg-surface-100 min-h-screen pb-14">
      {/* HERO BANNER */}
      <section className="rounded-3xl bg-gradient-to-r from-[#1c244b] via-[#1e3a8a] to-brand-600 text-white p-6 sm:p-8 shadow-soft space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/30 text-[11px] font-bold uppercase tracking-wider text-amber-200">
                <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                {isEn ? 'Applied Marketing Book Library • Zero Real Money' : 'Thư Viện Sách Marketing Thực Chiến • 0đ Tiền Thật'}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-semibold text-sky-100">
                <Award className="w-3.5 h-3.5 text-emerald-300" />
                {isEn ? '1-of-1 Unique NFT per Book' : 'Mỗi cuốn sách 1 NFT Độc bản 1/1'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              {isEn
                ? 'Marketing Knowledge & Curated Book Library'
                : 'Sàn Tri Thức & Thư Viện Sách Chuyên Ngành Marketing'}
            </h1>
            <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
              {isEn
                ? 'Curated classic and contemporary titles across Marketing Management, Digital & Performance, Branding, Consumer Behavior, Market Research, and AI Marketing (connected to MARC21 bibliographic records & Open Textbooks).'
                : 'Tuyển chọn các đầu sách kinh điển & hiện đại về Quản trị Marketing, Digital & Performance, Thương hiệu, Hành vi khách hàng, Nghiên cứu thị trường và AI Marketing (kết nối biểu ghi MARC21 Thư viện KHTH TP.HCM & Giáo trình Mở Quốc tế).'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/tu-sach-cong-cong"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-ink-900 text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{isEn ? `Public NFT Shelf (${bookNfts.length})` : `Tủ sách Công cộng NFT (${bookNfts.length})`}</span>
            </Link>
            <Link
              to="/tu-sach-cua-toi"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <BookMarked className="w-4 h-4 text-sky-200" />
              <span>{isEn ? 'My Bookshelf' : 'Tủ sách Cá nhân'}</span>
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-brand-700 hover:bg-brand-50 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{isEn ? `Unlock Cart (${cart.length})` : `Giỏ mở khóa (${cart.length})`}</span>
            </button>
          </div>
        </div>

        {/* Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">
              {isEn ? 'Total Marketing Books' : 'Tổng đầu sách Marketing'}
            </div>
            <div className="text-xl font-black tabular-nums text-white">{books.length}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">
              {isEn ? 'Open Textbooks (0 pts)' : 'Giáo trình Mở (0 điểm)'}
            </div>
            <div className="text-xl font-black tabular-nums text-emerald-300">{openAccessCount}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">
              {isEn ? '1/1 NFT Claimed Books' : 'Sách đã có Chủ NFT 1/1'}
            </div>
            <div className="text-xl font-black tabular-nums text-amber-300">{bookNfts.length}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">
              {isEn ? 'Your VNE Balance' : 'Số dư VNE Points của bạn'}
            </div>
            <div className="text-xl font-black tabular-nums text-sky-200">{points} VNE</div>
          </div>
        </div>
      </section>

      {notice && (
        <div
          className={`p-4 rounded-xl border text-xs font-semibold flex items-center justify-between gap-3 ${
            notice.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <span>{notice.msg}</span>
          <button type="button" onClick={() => setNotice(null)} className="text-ink-400 hover:text-ink-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Mobile Filter Toggle */}
      <div className="flex lg:hidden items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMobileFilterOpen((v) => !v)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-ink-900"
        >
          <Filter className="w-3.5 h-3.5 text-brand-600" />
          <span>{mobileFilterOpen ? 'Thu gọn Bộ lọc' : 'Bộ lọc Chuyên đề & NFT'}</span>
        </button>
        <span className="text-xs font-semibold text-ink-500">
          Hiển thị {filteredBooks.length} / {books.length} cuốn
        </span>
      </div>

      {/* MAIN LAYOUT: SIDEBAR + BOOK GRID */}
      <div className="flex flex-col lg:flex-row items-start gap-6">
        {/* Left Filter Sidebar */}
        <aside
          className={`${
            mobileFilterOpen ? 'block' : 'hidden'
          } lg:block w-full lg:w-72 shrink-0 rounded-2xl border border-slate-200 bg-white p-4 space-y-5 lg:sticky lg:top-24 shadow-soft`}
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-brand-600" />
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
                Bộ lọc Sách Marketing
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setUnlockFilter('all');
                setSortBy('popular');
                setQuery('');
              }}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-500 hover:text-brand-600 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Đặt lại</span>
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên sách, Kotler, ISBN..."
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-ink-900 focus:outline-none focus:border-brand-600"
            />
          </div>

          {/* 6 Marketing Categories */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
              6 Chuyên đề Marketing
            </div>
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                category === 'all'
                  ? 'bg-brand-600 text-white'
                  : 'hover:bg-slate-100 text-ink-700'
              }`}
            >
              <span>Tất cả chuyên đề</span>
              <span className="tabular-nums opacity-85">{books.length}</span>
            </button>
            {categoriesWithCount.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setCategory(c.slug)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-left transition-colors cursor-pointer ${
                  category === c.slug
                    ? 'bg-brand-600 text-white'
                    : 'hover:bg-slate-100 text-ink-700'
                }`}
              >
                <span className="line-clamp-1">{c.name}</span>
                <span className="tabular-nums shrink-0 opacity-85">{c.count}</span>
              </button>
            ))}
          </div>

          {/* Unlock & NFT Status Filter */}
          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            <div className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
              Mở khóa & Quyền sở hữu NFT
            </div>
            {(
              [
                ['all', 'Tất cả trạng thái'],
                ['free', 'Giáo trình Mở (0 điểm)'],
                ['points', 'Mở khóa bằng VNE Points'],
                ['owned', 'Sách tôi đã mở khóa'],
                ['nft_available', 'Còn trống NFT Độc bản 1/1'],
                ['nft_owned', 'Đã có Chủ sở hữu NFT 1/1'],
              ] as Array<[UnlockFilter, string]>
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setUnlockFilter(val)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  unlockFilter === val
                    ? 'bg-brand-50 text-brand-700 border border-brand-200'
                    : 'hover:bg-slate-100 text-ink-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </aside>

        {/* Right Book Grid */}
        <div className="flex-1 min-w-0 space-y-4 w-full">
          {/* Toolbar */}
          <div className="bg-white rounded-2xl border border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-soft">
            <div className="text-xs font-semibold text-ink-600">
              Tìm thấy <strong className="text-ink-900">{filteredBooks.length}</strong> đầu sách chuyên ngành Marketing
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-ink-500">{tx({ vi: 'Sắp xếp:', en: 'Sort:', zh: '排序：' })}</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-semibold text-ink-800 focus:outline-none focus:border-brand-600"
                >
                  <option value="popular">{tx({ vi: 'Đề xuất học thuật', en: 'Academic Picks', zh: '学术推荐' })}</option>
                  <option value="free_first">{tx({ vi: 'Miễn phí 0 điểm trước', en: 'Free 0 VNE First', zh: '免费 0 VNE 优先' })}</option>
                  <option value="newest">{tx({ vi: 'Năm xuất bản mới nhất', en: 'Newest Year', zh: '最新出版年份' })}</option>
                  <option value="title_az">{tx({ vi: 'Tên sách A → Z', en: 'Title A → Z', zh: '书名 A → Z' })}</option>
                </select>
              </div>

              {totalBookPages > 1 && (
                <div className="flex items-center gap-1.5">
                  <span className="text-brand-600 font-bold">{safeBookPage}</span>
                  <span className="text-ink-400">/{totalBookPages}</span>
                  <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
                    <button
                      type="button"
                      disabled={safeBookPage <= 1}
                      onClick={() => setCurrentPage(Math.max(1, safeBookPage - 1))}
                      aria-label={isEn ? 'Previous page' : 'Trang trước'}
                      className="p-1.5 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <div className="w-[1px] h-4 bg-slate-200" />
                    <button
                      type="button"
                      disabled={safeBookPage >= totalBookPages}
                      onClick={() => setCurrentPage(Math.min(totalBookPages, safeBookPage + 1))}
                      aria-label={isEn ? 'Next page' : 'Trang sau'}
                      className="p-1.5 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Grid */}
          {paginatedBooks.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-extrabold text-ink-900">
                {isEn ? 'No matching books found' : 'Không tìm thấy đầu sách phù hợp với bộ lọc'}
              </h3>
              <p className="text-xs text-ink-500">
                {isEn ? 'Try clearing keywords or switching to another Marketing topic.' : 'Hãy thử xóa từ khóa hoặc chuyển sang chuyên đề Marketing khác.'}
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {paginatedBooks.map((book) => {
                const { src: coverSrc, isFallbackLogo } = resolveBookCover(book.cover_image);
                const unlocked = book.points_cost === 0 || isItemUnlocked(`book:${book.slug}`);
                const nftOwner = bookNftMap.get(book.slug.toLowerCase());

                return (
                  <article
                    key={book.slug}
                    className="bg-white rounded-2xl border border-slate-200 hover:border-brand-600 hover:shadow-card-hover transition-all flex flex-col overflow-hidden group"
                  >
                    <Link
                      to={`/sach/${book.slug}`}
                      className="aspect-[3/4] bg-slate-50 border-b border-slate-100 relative flex items-center justify-center p-3 overflow-hidden"
                    >
                      <img
                        src={coverSrc}
                        alt={book.title}
                        loading="lazy"
                        onError={handleBookCoverError}
                        className={
                          isFallbackLogo
                            ? 'w-full h-full object-contain p-6'
                            : 'w-full h-full object-contain group-hover:scale-103 transition-transform duration-300 drop-shadow-xs'
                        }
                      />

                      {/* Top Left Cost / Unlocked Badge */}
                      <span
                        className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-extrabold shadow-2xs ${
                          unlocked
                            ? 'bg-emerald-600 text-white'
                            : 'bg-brand-600 text-white'
                        }`}
                      >
                        {unlocked
                          ? book.points_cost === 0
                            ? '0đ Mở'
                            : 'Đã mở ✓'
                          : `${book.points_cost} VNE`}
                      </span>

                      {/* Top Right NFT Status Badge */}
                      {nftOwner ? (
                        <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded-full bg-amber-400 text-ink-900 text-[9px] font-extrabold shadow-2xs flex items-center gap-0.5 max-w-[110px]">
                          <UserCheck className="w-2.5 h-2.5 shrink-0" />
                          <span className="truncate">{nftOwner.owner_name}</span>
                        </span>
                      ) : (
                        <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded-full bg-ink-900/80 text-amber-300 text-[9px] font-bold">
                          NFT 1/1
                        </span>
                      )}
                    </Link>

                    <div className="p-3 flex-1 flex flex-col justify-between space-y-2.5">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-1 text-[9px] font-bold uppercase tracking-wider text-brand-600">
                          <span className="truncate">{book.category_name}</span>
                          {book.year && <span className="text-ink-400 shrink-0">{book.year}</span>}
                        </div>

                        <Link
                          to={`/sach/${book.slug}`}
                          className="block text-xs font-extrabold text-ink-900 group-hover:text-brand-600 line-clamp-2 leading-snug"
                        >
                          {book.title}
                        </Link>

                        <p className="text-[11px] font-semibold text-ink-500 line-clamp-1">
                          {book.author}
                        </p>

                        <p className="text-[11px] text-ink-600 line-clamp-2 leading-relaxed">
                          {book.short_description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5">
                        <Link
                          to={`/sach/${book.slug}`}
                          className="flex-1 py-1.5 px-2 rounded-xl bg-brand-50 hover:bg-brand-600 text-brand-700 hover:text-white font-bold text-[11px] text-center transition-colors truncate"
                        >
                          {unlocked ? 'Đọc chi tiết' : 'Mở khóa'}
                        </Link>

                        {!unlocked && (
                          <button
                            type="button"
                            onClick={(e) => handleAddCart(book, e)}
                            className="p-1.5 rounded-xl border border-slate-200 hover:border-brand-600 text-ink-700 hover:text-brand-600 transition-colors cursor-pointer"
                            title="Thêm vào Giỏ mở khóa"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setNftModalBook(book)}
                          className={`px-2 py-1.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                            nftOwner
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                              : 'border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900'
                          }`}
                          title={nftOwner ? 'Xem Chủ sở hữu NFT 1/1' : 'Đúc NFT Sách Độc bản 1/1'}
                        >
                          <Award className="w-3 h-3" />
                          <span>{nftOwner ? '1/1' : 'NFT'}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
              </div>

              {totalBookPages > 1 && (
                <div className="py-6 flex items-center justify-center gap-2 flex-wrap">
                  <button
                    type="button"
                    disabled={safeBookPage <= 1}
                    onClick={() => {
                      setCurrentPage(Math.max(1, safeBookPage - 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    aria-label={isEn ? 'Previous page' : 'Trang trước'}
                    className="p-2 border border-slate-300 bg-white text-ink-600 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {Array.from({ length: totalBookPages }).map((_, i) => {
                    const pNum = i + 1;
                    return (
                      <button
                        key={pNum}
                        type="button"
                        onClick={() => {
                          setCurrentPage(pNum);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`w-9 h-9 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                          safeBookPage === pNum
                            ? 'bg-brand-600 text-white shadow-xs'
                            : 'bg-white border border-slate-300 text-ink-700 hover:bg-slate-50'
                        }`}
                      >
                        {pNum}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    disabled={safeBookPage >= totalBookPages}
                    onClick={() => {
                      setCurrentPage(Math.min(totalBookPages, safeBookPage + 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    aria-label={isEn ? 'Next page' : 'Trang sau'}
                    className="p-2 border border-slate-300 bg-white text-ink-600 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {renderCartDrawer()}
      <BookNftMintModal
        book={nftModalBook}
        isOpen={Boolean(nftModalBook)}
        onClose={() => setNftModalBook(null)}
        onClaimed={() => setBookNfts(getAllBookNfts())}
      />
    </div>
  );
};
