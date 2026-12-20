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
import { sanitizeHtml } from '../utils/sanitizeHtml';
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
    void fetchBookDescriptionHtml(activeBook, lang).then((html) => {
      if (!cancelled) setLazyHtml(html);
    });
    return () => {
      cancelled = true;
    };
  }, [activeBook, lang]);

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
      if (sortBy === 'title_az') return a.title.localeCompare(b.title, lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en' : 'vi');
      return a.id - b.id;
    });
  }, [books, category, unlockFilter, sortBy, query, bookNftMap, lang]);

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
      ? tx({
          vi: `${activeBook.title} — Thư viện Sách Marketing | Marketing2Student`,
          en: `${activeBook.title} — Marketing Book Library | Marketing2Student`,
          zh: `${activeBook.title} — 营销图书库 | Marketing2Student`,
        })
      : tx({
          vi: `Thư Viện Sách Marketing Thực Chiến (${books.length}+ Đầu Sách & NFT 1/1) | Marketing2Student`,
          en: `Applied Marketing Book Library (${books.length}+ Titles & 1/1 NFTs) | Marketing2Student`,
          zh: `实战营销图书库（${books.length}+ 册图书与 1/1 NFT） | Marketing2Student`,
        }),
    description:
      activeBook?.short_description ||
      tx({
        vi: 'Khám phá thư viện sách chuyên ngành Marketing, Digital, Thương hiệu, Hành vi khách hàng, Nghiên cứu thị trường & AI Marketing. Mở khóa 0đ bằng VNE Points và đúc NFT Sách Độc bản 1-of-1.',
        en: 'Explore curated books on Marketing Management, Digital, Branding, Consumer Behavior, Market Research & AI Marketing. Unlock free with VNE Points and mint 1-of-1 Book NFTs.',
        zh: '探索市场营销管理、数字营销、品牌、消费者行为、市场调研与 AI 营销精选图书。使用 VNE Points 免费解锁并铸造 1/1 限量图书 NFT。',
      }),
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
      setNotice({
        ok: true,
        msg: tx({
          vi: `Đã sẵn sàng đọc và lưu "${item.title}" vào Tủ sách của bạn!`,
          en: `"${item.title}" is ready to read and saved to your Bookshelf!`,
          zh: `《${item.title}》已就绪并保存至您的书架！`,
        }),
      });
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
      msg: tx({
        vi: `${res.message} Cuốn sách đã được tự động đồng bộ vào Tủ sách Cá nhân của bạn.`,
        en: `${res.message} Automatically synced to your Personal Bookshelf.`,
        zh: `${res.message} 已自动同步至您的个人书架。`,
      }),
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
      msg: tx({
        vi: `Đã mở khóa thành công ${unlockedCount} đầu sách Marketing và đồng bộ vào Tủ sách của bạn!`,
        en: `Unlocked ${unlockedCount} Marketing books and synced them to your Bookshelf!`,
        zh: `已成功解锁 ${unlockedCount} 本营销图书并同步至您的书架！`,
      }),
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
                {tx({ vi: `Giỏ Mở Khóa Sách 0đ (${cart.length})`, en: `Free Unlock Cart (${cart.length})`, zh: `免费解锁清单（${cart.length}）` })}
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
                <p className="text-sm font-semibold text-ink-700">
                  {tx({ vi: 'Giỏ mở khóa đang trống', en: 'Your unlock cart is empty', zh: '解锁清单为空' })}
                </p>
                <p className="text-xs text-ink-500">
                  {tx({
                    vi: 'Chọn thêm các đầu sách Marketing để mở khóa hàng loạt bằng VNE Points.',
                    en: 'Add Marketing books to unlock them together using VNE Points.',
                    zh: '添加更多营销图书，使用 VNE Points 一键解锁。',
                  })}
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
                        {alreadyUnlocked
                          ? tx({ vi: 'Đã mở khóa (0 VNE)', en: 'Unlocked (0 VNE)', zh: '已解锁（0 VNE）' })
                          : `${item.pointsCost} VNE Points`}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCart(removeFromUnlockCart(item.key))}
                      className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                      title={tx({ vi: 'Xóa khỏi giỏ', en: 'Remove from cart', zh: '移出清单' })}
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
              <span className="text-ink-600">{tx({ vi: 'Ví VNE Points hiện có:', en: 'Current VNE Balance:', zh: '当前 VNE 余额：' })}</span>
              <span className="font-extrabold text-amber-700">{points} VNE</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-ink-900">{tx({ vi: 'Tổng điểm cần mở khóa:', en: 'Total Unlock Cost:', zh: '解锁总计：' })}</span>
              <span className="font-black text-brand-600">
                {tx({ vi: `${totalCartCost} VNE Points (0đ)`, en: `${totalCartCost} VNE Points ($0)`, zh: `${totalCartCost} VNE Points（免费）` })}
              </span>
            </div>
            <button
              type="button"
              disabled={cart.length === 0}
              onClick={handleCheckoutCart}
              className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm disabled:opacity-50 transition-colors cursor-pointer"
            >
              {tx({
                vi: `Xác nhận Mở khóa Tất cả (${cart.length} cuốn)`,
                en: `Unlock All (${cart.length} books)`,
                zh: `确认全部解锁（${cart.length} 本）`,
              })}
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
              {tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}
            </Link>
            <span>/</span>
            <Link to="/thu-vien-sach" className="hover:text-brand-600 font-medium">
              {tx({ vi: 'Thư viện Sách Marketing', en: 'Marketing Book Library', zh: '营销图书库' })}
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
                  msg: tx({
                    vi: `Đã lưu "${activeBook.title}" vào Tủ sách Cá nhân của bạn!`,
                    en: `Saved "${activeBook.title}" to your Personal Bookshelf!`,
                    zh: `已将《${activeBook.title}》保存至您的个人书架！`,
                  }),
                });
                setVersion((v) => v + 1);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-ink-800 hover:border-brand-600 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>
                {inShelf
                  ? tx({ vi: 'Đã lưu trong Tủ sách ✓', en: 'Saved on Shelf ✓', zh: '已加入书架 ✓' })
                  : tx({ vi: 'Lưu vào Tủ sách', en: 'Save to Shelf', zh: '加入书架' })}
              </span>
            </button>
            <Link
              to="/tu-sach-cua-toi"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-ink-800 hover:border-brand-600 transition-colors"
            >
              <BookMarked className="w-4 h-4 text-brand-600" />
              <span>{tx({ vi: 'Tủ sách của tôi →', en: 'My Bookshelf →', zh: '我的书架 →' })}</span>
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-brand-200 bg-brand-50 text-xs font-bold text-brand-700 hover:bg-brand-100 transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{tx({ vi: `Giỏ mở khóa (${cart.length})`, en: `Unlock Cart (${cart.length})`, zh: `解锁清单（${cart.length}）` })}</span>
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
                  {tx({ vi: 'Open Access 0đ', en: 'Open Access Free', zh: '开源免费' })}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-1.5 font-semibold text-ink-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{tx({ vi: '0đ tiền thật', en: '$0 Real Money', zh: '零真实费用' })}</span>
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
                    {activeBook.is_open_access
                      ? tx({ vi: 'Bản gốc Open Access', en: 'Open Access Source', zh: '开源原版' })
                      : tx({ vi: 'Biểu ghi Thư viện', en: 'Library Catalog Record', zh: '图书馆目录' })}
                  </span>
                </a>
              ) : (
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-1.5 text-ink-600 font-medium">
                  <BookOpen className="w-4 h-4 text-brand-600 shrink-0" />
                  <span className="truncate">{tx({ vi: 'Lưu chiểu Học thuật', en: 'Academic Archive', zh: '学术馆藏' })}</span>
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
                  {tx({ vi: 'Xuất bản:', en: 'Published:', zh: '出版年份：' })} {activeBook.year}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900 leading-snug">
              {activeBook.title}
            </h1>

            <p className="text-sm font-semibold text-ink-700">
              {tx({ vi: 'Tác giả / Biên soạn:', en: 'Author / Editor:', zh: '作者 / 编者：' })} <span className="text-brand-700">{activeBook.author}</span>
              {activeBook.publisher ? ` • ${tx({ vi: 'NXB:', en: 'Publisher:', zh: '出版社：' })} ${activeBook.publisher}` : ''}
              {activeBook.isbn ? ` • ISBN: ${activeBook.isbn}` : ''}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-ink-600">
              <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {socialProof.rating} ({tx({ vi: 'Đánh giá học thuật', en: 'Academic rating', zh: '学术评分' })})
              </span>
              <span>•</span>
              <span className="tabular-nums font-medium">
                {tx({
                  vi: `${socialProof.unlocks} sinh viên mở khóa & lưu tủ`,
                  en: `${socialProof.unlocks} learners unlocked & saved`,
                  zh: `${socialProof.unlocks} 位学员已解锁并收藏`,
                })}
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
                    {activeBook.points_cost === 0
                      ? tx({ vi: 'Miễn phí 0 VNE', en: 'Free 0 VNE', zh: '免费 0 VNE' })
                      : `${activeBook.points_cost} VNE Points`}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded">
                    {tx({ vi: '0đ tiền thật', en: '$0 Real Money', zh: '零真实费用' })}
                  </span>
                </div>
                <span className="text-xs font-bold text-ink-600 flex items-center gap-1">
                  <Coins className="w-4 h-4 text-amber-500" />
                  {tx({ vi: 'Ví hiện tại:', en: 'Balance:', zh: '当前余额：' })} <strong>{points} VNE</strong>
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
                            ? tx({ vi: 'Đọc / Tải Giáo trình Mở (PDF/Web)', en: 'Read / Download Open Textbook (PDF/Web)', zh: '阅读 / 下载开源教材（PDF/网页）' })
                            : tx({ vi: 'Mở Biểu ghi & Mượn đọc Thư viện gốc', en: 'Open Library Record & Borrow', zh: '打开馆藏记录与借阅' })}
                        </span>
                      </a>
                    ) : (
                      <a
                        href="#ho-so-hoc-thuat"
                        className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-xs transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{tx({ vi: 'Đã mở khóa — Đọc Điểm sách Chuyên sâu bên dưới', en: 'Unlocked — Read Review & Notes Below', zh: '已解锁 — 在下方阅读深度书评' })}</span>
                      </a>
                    )}
                    <Link
                      to="/tu-sach-cua-toi"
                      className="px-4 py-3 rounded-xl bg-white border border-slate-300 hover:border-brand-600 text-ink-900 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
                    >
                      <BookMarked className="w-4 h-4 text-brand-600" />
                      <span>{tx({ vi: 'Viết Cảm nhận trong Tủ sách (+20 EXP)', en: 'Write Reflection on Shelf (+20 EXP)', zh: '在书架写心得（+20 EXP）' })}</span>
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
                      <span>
                        {tx({
                          vi: `Mở khóa ngay (${activeBook.points_cost} VNE Points)`,
                          en: `Unlock Now (${activeBook.points_cost} VNE Points)`,
                          zh: `立即解锁（${activeBook.points_cost} VNE Points）`,
                        })}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleAddCart(activeBook, e)}
                      className="px-4 py-3 rounded-xl bg-white border border-brand-300 hover:bg-brand-50 text-brand-700 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>{tx({ vi: 'Thêm vào Giỏ mở khóa', en: 'Add to Unlock Cart', zh: '加入解锁清单' })}</span>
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
                      {tx({
                        vi: 'Chứng nhận NFT Sách Độc bản 1-of-1 (On-Chain Testnet)',
                        en: '1-of-1 Unique Book NFT Certificate (On-Chain Testnet)',
                        zh: '1/1 限量图书 NFT 证书（测试网链上）',
                      })}
                    </div>
                    <div className="text-sm font-extrabold">
                      {nftOwner
                        ? tx({
                            vi: `Chủ sở hữu Độc bản: ${nftOwner.owner_name}`,
                            en: `1/1 Owner: ${nftOwner.owner_name}`,
                            zh: `1/1 拥有者：${nftOwner.owner_name}`,
                          })
                        : tx({
                            vi: 'Chưa có chủ sở hữu — Bạn có thể đúc NFT 1/1 đầu tiên!',
                            en: 'Unclaimed — Be the first to mint this 1/1 Book NFT!',
                            zh: '尚未被认领 — 成为首位铸造此 1/1 图书 NFT 的收藏家！',
                          })}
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
                        <span>{tx({ vi: 'Tủ sách Chủ sở hữu', en: 'Owner’s Bookshelf', zh: '所有者书架' })}</span>
                      </Link>
                    )}
                    <Link
                      to={`/verify/${nftOwner.verify_code}`}
                      className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-ink-900 text-xs font-extrabold inline-flex items-center gap-1.5"
                    >
                      <span>{tx({ vi: 'Xem Chứng nhận', en: 'Verify', zh: '查看证书' })} {nftOwner.verify_code}</span>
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
                    <span>{tx({ vi: 'Đúc NFT Sách Độc bản 1/1 (+15 VNE)', en: 'Mint 1/1 Book NFT (+15 VNE)', zh: '铸造 1/1 图书 NFT（+15 VNE）' })}</span>
                  </button>
                )}
              </div>
              {nftOwner && (
                <div className="text-[11px] text-sky-100/85 flex flex-wrap items-center gap-3 pt-1 border-t border-white/15">
                  <span>{tx({ vi: 'Ví:', en: 'Wallet:', zh: '钱包：' })} {formatShortWallet(nftOwner.owner_address)}</span>
                  <span>•</span>
                  <span>{tx({ vi: 'Mạng:', en: 'Network:', zh: '网络：' })} {nftOwner.network}</span>
                  <span>•</span>
                  <Link to="/tu-sach-cong-cong" className="underline hover:text-amber-200 font-semibold">
                    {tx({ vi: 'Xem trên Tủ sách Công cộng NFT →', en: 'View on Public NFT Ledger →', zh: '在公共 NFT 书架查看 →' })}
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
              {tx({ vi: 'Điểm sách Học thuật & Hồ sơ Lưu chiểu', en: 'Academic Review & Catalog Record', zh: '学术书评与馆藏档案' })}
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
              {tx({ vi: 'Hướng dẫn Đọc Sâu & Sở hữu NFT 1/1', en: 'Reading Guide & 1/1 NFT Ownership', zh: '深度阅读与 1/1 NFT 指南' })}
            </button>
          </div>

          {pdpTab === 'desc' ? (
            unlocked ? (
              <div
                className="prose prose-slate max-w-none text-sm text-ink-800 leading-relaxed [&_h3]:text-lg [&_h3]:font-extrabold [&_h3]:text-ink-900 [&_h3]:mt-6 [&_h3]:mb-2.5 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:text-brand-600 [&_a]:underline"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(lazyHtml) }}
              />
            ) : (
              <div className="p-8 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-3">
                <Lock className="w-9 h-9 text-brand-600 mx-auto" />
                <h3 className="text-base font-extrabold text-ink-900">
                  {tx({
                    vi: 'Mở khóa Hồ sơ Xuất bản, Điểm sách Chuyên sâu & Câu hỏi Thảo luận',
                    en: 'Unlock Full Record, Academic Review & Discussion Questions',
                    zh: '解锁完整出版档案、深度书评与讨论题',
                  })}
                </h3>
                <p className="text-xs text-ink-600 max-w-xl mx-auto">
                  {tx({
                    vi: `Sử dụng ${activeBook.points_cost} VNE Points (0đ tiền thật — nạp tự động 100 điểm mỗi ngày) để xem đầy đủ ký hiệu xếp giá thư viện, bài điểm sách học thuật và 3 câu hỏi thảo luận thực chiến.`,
                    en: `Use ${activeBook.points_cost} VNE Points (free — 100 points auto-replenished daily) to access the full catalog record, academic review, and 3 discussion prompts.`,
                    zh: `使用 ${activeBook.points_cost} VNE Points（完全免费，每日自动补足 100 积分）解锁完整馆藏号、学术书评及 3 道实战思考题。`,
                  })}
                </p>
                <button
                  type="button"
                  onClick={() => handleDirectUnlock(activeBook)}
                  className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Unlock className="w-4 h-4" />
                  <span>
                    {tx({
                      vi: `Mở khóa ngay bằng ${activeBook.points_cost} VNE Points`,
                      en: `Unlock with ${activeBook.points_cost} VNE Points`,
                      zh: `使用 ${activeBook.points_cost} VNE Points 解锁`,
                    })}
                  </span>
                </button>
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-ink-700">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-extrabold text-sm text-ink-900">
                  {tx({ vi: '1. Mở khóa 0đ bằng VNE Points', en: '1. Unlock Free with VNE Points', zh: '1. 使用 VNE Points 免费解锁' })}
                </div>
                <p className="leading-relaxed">
                  {tx({
                    vi: 'Mỗi sinh viên được cấp sẵn 100 VNE Points mỗi ngày (cộng thêm điểm khi làm quiz cuối bài viết hoặc luyện tập). Dùng điểm để mở khóa toàn bộ hồ sơ sách và đường dẫn mượn/đọc gốc.',
                    en: 'Every learner receives 100 VNE Points daily (plus bonus points from quizzes and practice). Use them to unlock book records and source links.',
                    zh: '每位学员每日自动获赠 100 VNE Points（完成文章测验与练习可额外赚取），用于解锁完整档案与原版链接。',
                  })}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-extrabold text-sm text-ink-900">
                  {tx({ vi: '2. Lưu Tủ sách & Ghi chú Đọc sâu', en: '2. Save to Shelf & Reflect', zh: '2. 加入书架并深度记录' })}
                </div>
                <p className="leading-relaxed">
                  {tx({
                    vi: <>Mọi sách đã mở khóa tự động đồng bộ sang <strong>Tủ sách Cá nhân</strong>. Ghi lại cảm nhận, trích dẫn hay đúc kết sau mỗi chương để tăng cấp bậc Độc giả Marketing và nhận +25 VNE mỗi ngày.</>,
                    en: <>Unlocked books automatically sync to your <strong>Personal Bookshelf</strong>. Log insights and quotes per chapter to level up your Reader Rank and earn +25 VNE daily.</>,
                    zh: <>已解锁图书自动同步至<strong>个人书架</strong>。记录每章心得与金句以提升阅读等级，每日可领 +25 VNE。</>,
                  })}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-extrabold text-sm text-ink-900">
                  {tx({ vi: '3. Đúc NFT Sách Độc bản 1-of-1', en: '3. Mint a 1-of-1 Book NFT', zh: '3. 铸造 1/1 限量图书 NFT' })}
                </div>
                <p className="leading-relaxed">
                  {tx({
                    vi: <>Mỗi cuốn sách chỉ có duy nhất 1 NFT gốc trên mạng Testnet (Sepolia / Cardano Preprod). Người đúc đầu tiên sở hữu vĩnh viễn chứng nhận độc bản và được vinh danh tại <strong>Tủ sách Công cộng</strong>.</>,
                    en: <>Each book has only 1 original NFT on Testnet (Sepolia / Cardano Preprod). The first minter owns the certificate permanently and is featured on the <strong>Public NFT Ledger</strong>.</>,
                    zh: <>每本书在测试网（Sepolia / Cardano Preprod）仅限 1 份原始 NFT。首位铸造者永久持有凭证并展示于<strong>公共书架</strong>。</>,
                  })}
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
                {tx({
                  vi: `Sách cùng chuyên đề ${activeBook.category_name}`,
                  en: `More books in ${activeBook.category_name}`,
                  zh: `「${activeBook.category_name}」相关图书`,
                })}
              </h2>
              <Link to="/thu-vien-sach" className="text-xs font-bold text-brand-600 hover:underline">
                {tx({ vi: 'Xem toàn bộ thư viện →', en: 'View full library →', zh: '查看全部图书库 →' })}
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
                {tx({
                  vi: 'Thư Viện Sách Marketing Thực Chiến • 0đ Tiền Thật',
                  en: 'Applied Marketing Book Library • Zero Real Money',
                  zh: '实战营销图书库 • 零真实费用',
                })}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-semibold text-sky-100">
                <Award className="w-3.5 h-3.5 text-emerald-300" />
                {tx({ vi: 'Mỗi cuốn sách 1 NFT Độc bản 1/1', en: '1-of-1 Unique NFT per Book', zh: '每本书限 1 份 1/1 NFT' })}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              {tx({
                vi: 'Sàn Tri Thức & Thư Viện Sách Chuyên Ngành Marketing',
                en: 'Marketing Knowledge & Curated Book Library',
                zh: '营销知识与精选专业图书库',
              })}
            </h1>
            <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
              {tx({
                vi: 'Tuyển chọn các đầu sách kinh điển & hiện đại về Quản trị Marketing, Digital & Performance, Thương hiệu, Hành vi khách hàng, Nghiên cứu thị trường và AI Marketing (kết nối biểu ghi MARC21 Thư viện KHTH TP.HCM & Giáo trình Mở Quốc tế).',
                en: 'Curated classic and contemporary titles across Marketing Management, Digital & Performance, Branding, Consumer Behavior, Market Research, and AI Marketing (connected to MARC21 bibliographic records & Open Textbooks).',
                zh: '精选市场营销管理、数字与效果营销、品牌建设、消费者行为、市场调研及 AI 营销经典与前沿著作（对接 MARC21 馆藏记录与国际开源教材）。',
              })}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/tu-sach-cong-cong"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-ink-900 text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{tx({ vi: `Tủ sách Công cộng NFT (${bookNfts.length})`, en: `Public NFT Shelf (${bookNfts.length})`, zh: `公共 NFT 书架（${bookNfts.length}）` })}</span>
            </Link>
            <Link
              to="/tu-sach-cua-toi"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <BookMarked className="w-4 h-4 text-sky-200" />
              <span>{tx({ vi: 'Tủ sách Cá nhân', en: 'My Bookshelf', zh: '个人书架' })}</span>
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-brand-700 hover:bg-brand-50 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{tx({ vi: `Giỏ mở khóa (${cart.length})`, en: `Unlock Cart (${cart.length})`, zh: `解锁清单（${cart.length}）` })}</span>
            </button>
          </div>
        </div>

        {/* Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">
              {tx({ vi: 'Tổng đầu sách Marketing', en: 'Total Marketing Books', zh: '营销图书总数' })}
            </div>
            <div className="text-xl font-black tabular-nums text-white">{books.length}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">
              {tx({ vi: 'Giáo trình Mở (0 điểm)', en: 'Open Textbooks (0 pts)', zh: '开源教材（0 积分）' })}
            </div>
            <div className="text-xl font-black tabular-nums text-emerald-300">{openAccessCount}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">
              {tx({ vi: 'Sách đã có Chủ NFT 1/1', en: '1/1 NFT Claimed Books', zh: '已被认领的 1/1 NFT' })}
            </div>
            <div className="text-xl font-black tabular-nums text-amber-300">{bookNfts.length}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">
              {tx({ vi: 'Số dư VNE Points của bạn', en: 'Your VNE Balance', zh: '您的 VNE 积分余额' })}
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
          <span>
            {mobileFilterOpen
              ? tx({ vi: 'Thu gọn Bộ lọc', en: 'Hide Filters', zh: '收起筛选' })
              : tx({ vi: 'Bộ lọc Chuyên đề & NFT', en: 'Topic & NFT Filters', zh: '专题与 NFT 筛选' })}
          </span>
        </button>
        <span className="text-xs font-semibold text-ink-500">
          {tx({
            vi: `Hiển thị ${filteredBooks.length} / ${books.length} cuốn`,
            en: `${filteredBooks.length} / ${books.length} books`,
            zh: `显示 ${filteredBooks.length} / ${books.length} 本`,
          })}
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
                {tx({ vi: 'Bộ lọc Sách Marketing', en: 'Book Filters', zh: '图书筛选' })}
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
              <span>{tx({ vi: 'Đặt lại', en: 'Reset', zh: '重置' })}</span>
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tx({ vi: 'Tìm tên sách, Kotler, ISBN...', en: 'Search title, Kotler, ISBN...', zh: '搜索书名、科特勒、ISBN...' })}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-ink-900 focus:outline-none focus:border-brand-600"
            />
          </div>

          {/* 6 Marketing Categories */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
              {tx({ vi: '6 Chuyên đề Marketing', en: '6 Marketing Topics', zh: '6 大营销专题' })}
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
              <span>{tx({ vi: 'Tất cả chuyên đề', en: 'All Topics', zh: '全部专题' })}</span>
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
              {tx({ vi: 'Mở khóa & Quyền sở hữu NFT', en: 'Access & NFT Ownership', zh: '解锁与 NFT 所有权' })}
            </div>
            {(
              [
                ['all', tx({ vi: 'Tất cả trạng thái', en: 'All Statuses', zh: '全部状态' })],
                ['free', tx({ vi: 'Giáo trình Mở (0 điểm)', en: 'Open Textbooks (0 pts)', zh: '开源教材（0 积分）' })],
                ['points', tx({ vi: 'Mở khóa bằng VNE Points', en: 'Unlock with VNE Points', zh: 'VNE 积分兑换' })],
                ['owned', tx({ vi: 'Sách tôi đã mở khóa', en: 'Unlocked by Me', zh: '我已解锁' })],
                ['nft_available', tx({ vi: 'Còn trống NFT Độc bản 1/1', en: '1/1 NFT Available', zh: '1/1 NFT 可铸造' })],
                ['nft_owned', tx({ vi: 'Đã có Chủ sở hữu NFT 1/1', en: '1/1 NFT Claimed', zh: '1/1 NFT 已有拥有者' })],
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
              {tx({
                vi: <>Tìm thấy <strong className="text-ink-900">{filteredBooks.length}</strong> đầu sách chuyên ngành Marketing</>,
                en: <>Showing <strong className="text-ink-900">{filteredBooks.length}</strong> curated Marketing books</>,
                zh: <>共找到 <strong className="text-ink-900">{filteredBooks.length}</strong> 本营销专业图书</>,
              })}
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
                      aria-label={tx({ vi: 'Trang trước', en: 'Previous page', zh: '上一页' })}
                      className="p-1.5 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <div className="w-[1px] h-4 bg-slate-200" />
                    <button
                      type="button"
                      disabled={safeBookPage >= totalBookPages}
                      onClick={() => setCurrentPage(Math.min(totalBookPages, safeBookPage + 1))}
                      aria-label={tx({ vi: 'Trang sau', en: 'Next page', zh: '下一页' })}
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
                {tx({
                  vi: 'Không tìm thấy đầu sách phù hợp với bộ lọc',
                  en: 'No matching books found',
                  zh: '未找到符合筛选条件的图书',
                })}
              </h3>
              <p className="text-xs text-ink-500">
                {tx({
                  vi: 'Hãy thử xóa từ khóa hoặc chuyển sang chuyên đề Marketing khác.',
                  en: 'Try clearing keywords or switching to another Marketing topic.',
                  zh: '请尝试清空关键词或切换其他营销专题。',
                })}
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
                            ? tx({ vi: '0đ Mở', en: 'Open Free', zh: '开源免费' })
                            : tx({ vi: 'Đã mở ✓', en: 'Unlocked ✓', zh: '已解锁 ✓' })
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
                          {unlocked
                            ? tx({ vi: 'Đọc chi tiết', en: 'Read Details', zh: '查看详情' })
                            : tx({ vi: 'Mở khóa', en: 'Unlock', zh: '解锁' })}
                        </Link>

                        {!unlocked && (
                          <button
                            type="button"
                            onClick={(e) => handleAddCart(book, e)}
                            className="p-1.5 rounded-xl border border-slate-200 hover:border-brand-600 text-ink-700 hover:text-brand-600 transition-colors cursor-pointer"
                            title={tx({ vi: 'Thêm vào Giỏ mở khóa', en: 'Add to Unlock Cart', zh: '加入解锁清单' })}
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
                          title={
                            nftOwner
                              ? tx({ vi: 'Xem Chủ sở hữu NFT 1/1', en: 'View 1/1 NFT Owner', zh: '查看 1/1 NFT 拥有者' })
                              : tx({ vi: 'Đúc NFT Sách Độc bản 1/1', en: 'Mint 1/1 Book NFT', zh: '铸造 1/1 图书 NFT' })
                          }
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
                    aria-label={tx({ vi: 'Trang trước', en: 'Previous page', zh: '上一页' })}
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
                    aria-label={tx({ vi: 'Trang sau', en: 'Next page', zh: '下一页' })}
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
