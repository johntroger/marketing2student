import React, { useEffect, useMemo, useState } from 'react';
import { localizeBook, useTranslation } from '../i18n';
import { Link, useParams } from 'react-router-dom';
import {
  Award,
  BookMarked,
  BookOpen,
  Check,
  Coins,
  Copy,
  Edit3,
  ExternalLink,
  Heart,
  LogIn,
  MapPin,
  MessageSquare,
  NotebookPen,
  Plus,
  Search,
  Send,
  Share2,
  Star,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { BookNftMintModal } from '../components/BookNftMintModal';
import { DailyReadingQuestsHud } from '../components/DailyReadingQuestsHud';
import { useAuth } from '../context/AuthContext';
import {
  getMarketingBookBySlug,
  getMarketingBooks,
  handleBookCoverError,
  resolveBookCover,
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
  addBookshelfNote,
  addCatalogBookToShelf,
  addCustomBookToShelf,
  addNoteDiscussion,
  BOOKSHELF_UPDATED_EVENT,
  calculateReaderRank,
  claimDailyReadingBonus,
  claimDailyReadingCheckin,
  deleteBookshelfNote,
  deleteNoteDiscussion,
  fetchCommunityBookshelfProfiles,
  fetchPublicBookshelf,
  getBookshelfNotes,
  getCurrentUserHandle,
  getDailyReadingQuests,
  getMyReaderProfile,
  getNoteSocialSummary,
  getPublicBookshelfPath,
  getPublicBookshelfUrl,
  logReadingSession,
  normalizeHandle,
  removeBookFromShelf,
  saveMyReaderProfile,
  syncBookshelfFromFirestore,
  syncBookshelfWithOwnedBooks,
  syncNoteSocialFromFirestore,
  toggleNoteLike,
  updateBookStatus,
  type BookNoteTag,
  type BookReadingStatus,
  type BookshelfBook,
  type BookshelfNoteEntry,
  type CommunityBookshelfSummary,
  type PublicBookshelfPayload,
} from '../services/bookshelfService';
import { getPointsState, POINTS_UPDATED_EVENT } from '../services/vnePointsService';
import { useSEO } from '../utils/useSEO';

type ShelfFilter = 'all' | BookReadingStatus;
type WallTab = 'reflections' | 'nfts';

const NOTE_TAG_LABELS: Record<BookNoteTag, { vi: string; en: string; zh: string }> = {
  insight: { vi: 'Cảm nhận thực chiến', en: 'Practical Insight', zh: '实战心得' },
  quote: { vi: 'Trích dẫn tâm đắc', en: 'Favorite Quote', zh: '精选金句' },
  summary: { vi: 'Đúc kết cốt lõi', en: 'Key Takeaway', zh: '核心总结' },
  question: { vi: 'Câu hỏi mở cùng bàn luận', en: 'Open Discussion Question', zh: '开放讨论问题' },
};

const STATUS_LABELS: Record<BookReadingStatus, { vi: string; en: string; zh: string }> = {
  want_to_read: { vi: 'Muốn đọc', en: 'Want to read', zh: '想读' },
  reading: { vi: 'Đang đọc', en: 'Reading', zh: '在读' },
  completed: { vi: 'Đã đọc xong', en: 'Completed', zh: '已读完' },
};

export const MyBookshelfPage: React.FC = () => {
  const { tx, lang } = useTranslation();
  const dateLocale = lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'vi-VN';
  const { handle: paramHandle } = useParams<{ handle?: string }>();
  const publicHandle = normalizeHandle(paramHandle || '');
  const isPublicRoute = Boolean(publicHandle);

  const { user, signInWithGoogle } = useAuth();
  const catalogBooks = useMemo(() => getMarketingBooks(), []);
  const myHandle = getCurrentUserHandle();

  const [books, setBooks] = useState<BookshelfBook[]>(() => syncBookshelfWithOwnedBooks());
  const [notes, setNotes] = useState<BookshelfNoteEntry[]>(() => getBookshelfNotes());
  const [quests, setQuests] = useState(() => getDailyReadingQuests());
  const [bookNfts, setBookNfts] = useState<BookNftRecord[]>(() => getAllBookNfts());
  const [points, setPoints] = useState(() => getPointsState().totalPoints);
  const [myProfile, setMyProfile] = useState(() => getMyReaderProfile());
  const [, setSocialTick] = useState(0);

  const [wallTab, setWallTab] = useState<WallTab>('reflections');
  const [statusFilter, setStatusFilter] = useState<ShelfFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBookFilterId, setSelectedBookFilterId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);

  const [copiedShareUrl, setCopiedShareUrl] = useState(false);
  const [publicPayload, setPublicPayload] = useState<PublicBookshelfPayload | null>(null);
  const [publicLoading, setPublicLoading] = useState(false);
  const [communityShelves, setCommunityShelves] = useState<CommunityBookshelfSummary[]>([]);

  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [commentBusyNoteId, setCommentBusyNoteId] = useState<string | null>(null);

  // Modals
  const [isAddBookOpen, setIsAddBookOpen] = useState(false);
  const [addMode, setAddMode] = useState<'catalog' | 'custom'>('catalog');
  const [selectedCatalogSlug, setSelectedCatalogSlug] = useState('');
  const [customTitle, setCustomTitle] = useState('');
  const [customAuthor, setCustomAuthor] = useState('');
  const [newStatus, setNewStatus] = useState<BookReadingStatus>('reading');
  const [newGoal, setNewGoal] = useState('');

  const [isAddNoteOpen, setIsAddNoteOpen] = useState(false);
  const [noteBookId, setNoteBookId] = useState('');
  const [noteTag, setNoteTag] = useState<BookNoteTag>('insight');
  const [noteRating, setNoteRating] = useState<number>(5);
  const [noteChapter, setNoteChapter] = useState('');
  const [noteBody, setNoteBody] = useState('');

  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [editHandle, setEditHandle] = useState('');
  const [editDisplayName, setEditDisplayName] = useState('');
  const [editSpecialty, setEditSpecialty] = useState('');
  const [editBio, setEditBio] = useState('');

  const [nftModalBook, setNftModalBook] = useState<MarketingBook | null>(null);

  const ownerDisplay = useMemo(() => {
    if (isPublicRoute && publicPayload?.owner) {
      return publicPayload.owner;
    }
    return myProfile;
  }, [isPublicRoute, publicPayload, myProfile]);

  useSEO({
    title: isPublicRoute
      ? tx({
          vi: `Tủ Sách Marketing của ${ownerDisplay.displayName} | Marketing2Student`,
          en: `${ownerDisplay.displayName}'s Marketing Bookshelf | Marketing2Student`,
          zh: `${ownerDisplay.displayName} 的营销书架 | Marketing2Student`,
        })
      : tx({
          vi: 'Tủ Sách Cá Nhân & Nhật Ký Đọc Sách Marketing | Marketing2Student',
          en: 'Personal Marketing Bookshelf & Reading Journal | Marketing2Student',
          zh: '个人营销书架与阅读笔记 | Marketing2Student',
        }),
    description: ownerDisplay.bio,
    canonicalUrl: isPublicRoute
      ? `https://marketing2student.com/tu-sach-cua-toi/${publicHandle}`
      : 'https://marketing2student.com/tu-sach-cua-toi',
  });

  useEffect(() => {
    void syncBookNftsFromFirestore().then(setBookNfts);
    void fetchCommunityBookshelfProfiles().then(setCommunityShelves);
  }, []);

  useEffect(() => {
    if (!isPublicRoute) {
      setPublicPayload(null);
      setPublicLoading(false);
      return;
    }
    let cancelled = false;
    setPublicLoading(true);
    setSelectedBookFilterId(null);
    void fetchPublicBookshelf(publicHandle).then((res) => {
      if (!cancelled) {
        setPublicPayload(res);
        setPublicLoading(false);
        setSocialTick((t) => t + 1);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isPublicRoute, publicHandle]);

  useEffect(() => {
    const syncAll = () => {
      if (!isPublicRoute) {
        setBooks(syncBookshelfWithOwnedBooks());
        setNotes(getBookshelfNotes());
        setQuests(getDailyReadingQuests());
        setMyProfile(getMyReaderProfile());
      }
      setSocialTick((t) => t + 1);
    };
    const syncPts = () => setPoints(getPointsState().totalPoints);
    const syncNfts = () => setBookNfts(getAllBookNfts());

    if (!isPublicRoute) {
      setBooks(syncBookshelfWithOwnedBooks());
      setMyProfile(getMyReaderProfile());
      void syncBookshelfFromFirestore().then(() => {
        const currentNotes = getBookshelfNotes();
        const handle = getCurrentUserHandle();
        if (handle && currentNotes.length > 0) {
          void syncNoteSocialFromFirestore(
            handle,
            currentNotes.map((n) => n.id),
          );
        }
      });
    }

    window.addEventListener(BOOKSHELF_UPDATED_EVENT, syncAll);
    window.addEventListener(POINTS_UPDATED_EVENT, syncPts);
    window.addEventListener(BOOK_NFTS_UPDATED_EVENT, syncNfts);
    return () => {
      window.removeEventListener(BOOKSHELF_UPDATED_EVENT, syncAll);
      window.removeEventListener(POINTS_UPDATED_EVENT, syncPts);
      window.removeEventListener(BOOK_NFTS_UPDATED_EVENT, syncNfts);
    };
  }, [isPublicRoute, user?.uid]);

  // Kệ lưu tên sách theo ngôn ngữ lúc thêm; hiển thị lại theo ngôn ngữ đang xem.
  const catalogBySlug = useMemo(
    () => new Map(catalogBooks.map((c) => [c.slug, localizeBook(c, lang)])),
    [catalogBooks, lang],
  );
  const shelfBooks = isPublicRoute ? publicPayload?.books : books;
  const activeBooks = useMemo(
    () =>
      (shelfBooks ?? []).map((b) => {
        const cat = b.bookSlug ? catalogBySlug.get(b.bookSlug) : undefined;
        return cat ? { ...b, title: cat.title, authorOrCategory: `${cat.author} • ${cat.category_name}` } : b;
      }),
    [shelfBooks, catalogBySlug],
  );
  const activeNotes = isPublicRoute ? publicPayload?.notes ?? [] : notes;
  const canManageShelf = !isPublicRoute || Boolean(publicPayload?.isMe);
  const effectiveOwnerHandle = isPublicRoute
    ? publicPayload?.owner.handle || publicHandle
    : myHandle || ownerDisplay.handle;

  const bookNftMap = useMemo(
    () => new Map(bookNfts.map((n) => [n.book_slug.toLowerCase(), n])),
    [bookNfts],
  );

  const ownerMintedNfts = useMemo(() => {
    const targetHandle = normalizeHandle(effectiveOwnerHandle);
    const targetName = (ownerDisplay.displayName || '').trim().toLowerCase();
    return bookNfts.filter((nft) => {
      const nOwner = (nft.owner_name || '').trim().toLowerCase();
      return (
        (targetHandle && nft.owner_handle === targetHandle) ||
        (targetName && nOwner === targetName)
      );
    });
  }, [bookNfts, effectiveOwnerHandle, ownerDisplay.displayName]);

  const totalReadingExp = useMemo(
    () => activeBooks.reduce((sum, b) => sum + (b.readingExp || 0), 0),
    [activeBooks],
  );
  const completedCount = useMemo(
    () => activeBooks.filter((b) => b.status === 'completed').length,
    [activeBooks],
  );
  const rank = useMemo(() => calculateReaderRank(totalReadingExp), [totalReadingExp]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeBooks.filter((b) => {
      if (statusFilter !== 'all' && b.status !== statusFilter) return false;
      if (!q) return true;
      return b.title.toLowerCase().includes(q) || b.authorOrCategory.toLowerCase().includes(q);
    });
  }, [activeBooks, statusFilter, searchQuery]);

  const filteredNotes = useMemo(() => {
    if (!selectedBookFilterId) return activeNotes;
    return activeNotes.filter((n) => n.bookId === selectedBookFilterId);
  }, [activeNotes, selectedBookFilterId]);

  const shareUrl = effectiveOwnerHandle ? getPublicBookshelfUrl(effectiveOwnerHandle) : '';

  const handleCopyShareUrl = () => {
    if (!shareUrl) return;
    void navigator.clipboard?.writeText(shareUrl);
    setCopiedShareUrl(true);
    setTimeout(() => setCopiedShareUrl(false), 2000);
  };

  const handleAddBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (addMode === 'catalog') {
      const found = catalogBooks.find((c) => c.slug === selectedCatalogSlug);
      if (!found) {
        setToast({
          ok: false,
          msg: tx({
            vi: 'Vui lòng chọn một cuốn sách trong danh mục thư viện.',
            en: 'Please select a book from the library catalog.',
            zh: '请从图书库目录中选择一本书。',
          }),
        });
        return;
      }
      addCatalogBookToShelf(found, newStatus, newGoal);
      const foundTitle = catalogBySlug.get(found.slug)?.title || found.title;
      setToast({
        ok: true,
        msg: tx({
          vi: `Đã thêm "${foundTitle}" vào Tủ sách của bạn (+10 EXP)!`,
          en: `Added "${foundTitle}" to your bookshelf (+10 EXP)!`,
          zh: `已将《${foundTitle}》加入您的书架（+10 EXP）！`,
        }),
      });
    } else {
      if (!customTitle.trim()) {
        setToast({
          ok: false,
          msg: tx({
            vi: 'Vui lòng nhập tên cuốn sách bạn đang đọc.',
            en: 'Please enter the book title.',
            zh: '请输入您正在阅读的书名。',
          }),
        });
        return;
      }
      addCustomBookToShelf({
        title: customTitle,
        authorOrCategory: customAuthor,
        status: newStatus,
        personalGoal: newGoal,
      });
      setToast({
        ok: true,
        msg: tx({
          vi: `Đã thêm "${customTitle.trim()}" vào Tủ sách cá nhân!`,
          en: `Added "${customTitle.trim()}" to your personal bookshelf!`,
          zh: `已将《${customTitle.trim()}》加入个人书架！`,
        }),
      });
    }
    setIsAddBookOpen(false);
    setCustomTitle('');
    setCustomAuthor('');
    setNewGoal('');
  };

  const handleAddNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteBody.trim()) {
      setToast({
        ok: false,
        msg: tx({
          vi: 'Vui lòng nhập nội dung cảm nhận hoặc trích dẫn.',
          en: 'Please enter your reflection or quote.',
          zh: '请输入阅读心得或金句摘录。',
        }),
      });
      return;
    }
    const targetBook = activeBooks.find((b) => b.id === noteBookId) || activeBooks[0];
    const bookId = targetBook ? targetBook.id : 'general';
    const bookTitle = targetBook
      ? targetBook.title
      : tx({ vi: 'Ghi chú đọc sách Marketing', en: 'Marketing Reading Notes', zh: '营销阅读笔记' });

    const res = addBookshelfNote({
      bookId,
      bookTitle,
      tag: noteTag,
      rating: noteRating,
      note: noteBody,
      pageOrChapter: noteChapter,
    });
    setNotes(res.notes);
    setQuests(res.quests);
    setNoteBody('');
    setNoteChapter('');
    setIsAddNoteOpen(false);
    setToast({
      ok: true,
      msg: tx({
        vi: 'Đã đăng cảm nhận đọc sách lên Tường cá nhân (+20 Reading EXP)!',
        en: 'Reflection posted to your bookshelf wall (+20 Reading EXP)!',
        zh: '已将阅读心得发布至个人动态墙（+20 阅读 EXP）！',
      }),
    });
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const updated = await saveMyReaderProfile({
      handle: editHandle,
      displayName: editDisplayName,
      specialtyTag: editSpecialty,
      bio: editBio,
    });
    setMyProfile(updated);
    setIsEditProfileOpen(false);
    setToast({
      ok: true,
      msg: tx({
        vi: `Đã cập nhật hồ sơ Tủ sách công khai (@${updated.handle})!`,
        en: `Public bookshelf profile updated (@${updated.handle})!`,
        zh: `已更新公开书架资料（@${updated.handle}）！`,
      }),
    });
  };

  const handleToggleLike = async (noteId: string) => {
    if (!user) {
      await signInWithGoogle();
      return;
    }
    try {
      await toggleNoteLike({ ownerHandle: effectiveOwnerHandle, noteId });
      setSocialTick((t) => t + 1);
    } catch (err) {
      setToast({
        ok: false,
        msg:
          err instanceof Error
            ? err.message
            : tx({ vi: 'Không thể thả tim lúc này.', en: 'Could not like this note right now.', zh: '暂时无法点赞。' }),
      });
    }
  };

  const handlePostDiscussion = async (noteId: string) => {
    if (!user) {
      await signInWithGoogle();
      return;
    }
    const draft = (commentDrafts[noteId] || '').trim();
    if (draft.length < 2) return;
    setCommentBusyNoteId(noteId);
    try {
      await addNoteDiscussion({
        ownerHandle: effectiveOwnerHandle,
        noteId,
        body: draft,
      });
      setCommentDrafts((prev) => ({ ...prev, [noteId]: '' }));
      setSocialTick((t) => t + 1);
    } catch (err) {
      setToast({
        ok: false,
        msg:
          err instanceof Error
            ? err.message
            : tx({ vi: 'Không thể gửi bình luận.', en: 'Could not post reply.', zh: '无法发送评论。' }),
      });
    } finally {
      setCommentBusyNoteId(null);
    }
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 py-6 space-y-6 bg-surface-100 min-h-screen pb-16">
      {/* READER PROFILE HERO HEADER */}
      <section className="rounded-3xl bg-gradient-to-r from-[#1c244b] via-[#1e3a8a] to-brand-600 text-white p-6 sm:p-8 shadow-soft space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/15 border-2 border-white/30 overflow-hidden flex items-center justify-center shrink-0">
              {ownerDisplay.avatarUrl ? (
                <img
                  src={ownerDisplay.avatarUrl}
                  alt={ownerDisplay.displayName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-2xl font-black text-amber-300">
                  {ownerDisplay.displayName.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-ink-900 text-[10px] font-black uppercase">
                  {tx({ vi: `Cấp ${rank.level}`, en: `Lv.${rank.level}`, zh: `Lv.${rank.level}` })} • {rank.title}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-semibold text-sky-100">
                  {ownerDisplay.specialtyTag}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-sky-200">
                  <MapPin className="w-3 h-3" />
                  {ownerDisplay.location}
                </span>
              </div>
              <h1 className="text-xl sm:text-3xl font-extrabold truncate">
                {isPublicRoute
                  ? tx({
                      vi: `Tủ Sách của ${ownerDisplay.displayName}`,
                      en: `${ownerDisplay.displayName}'s Bookshelf`,
                      zh: `${ownerDisplay.displayName} 的书架`,
                    })
                  : ownerDisplay.displayName}
              </h1>
              <p className="text-xs sm:text-sm text-sky-100/90 max-w-2xl leading-relaxed">
                {ownerDisplay.bio}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {canManageShelf && !user && (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-ink-900 text-xs font-extrabold cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>{tx({ vi: 'Đăng nhập đồng bộ Tủ sách Công khai', en: 'Sign in to sync Public Bookshelf', zh: '登录以同步公开书架' })}</span>
              </button>
            )}

            {canManageShelf && user && (
              <button
                type="button"
                onClick={() => {
                  setEditHandle(myProfile.handle);
                  setEditDisplayName(myProfile.displayName);
                  setEditSpecialty(myProfile.specialtyTag);
                  setEditBio(myProfile.bio);
                  setIsEditProfileOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{tx({ vi: 'Tùy chỉnh Hồ sơ & @Handle', en: 'Edit Profile & @Handle', zh: '编辑资料与 @Handle' })}</span>
              </button>
            )}

            {shareUrl && (
              <button
                type="button"
                onClick={handleCopyShareUrl}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white text-brand-700 hover:bg-brand-50 text-xs font-extrabold cursor-pointer"
              >
                {copiedShareUrl ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{tx({ vi: 'Đã chép Link Tủ sách!', en: 'Bookshelf Link Copied!', zh: '书架链接已复制！' })}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{tx({ vi: 'Chia sẻ Tủ sách', en: 'Share Bookshelf', zh: '分享书架' })}</span>
                  </>
                )}
              </button>
            )}

            <Link
              to="/thu-vien-sach"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{tx({ vi: 'Thư viện Sách →', en: 'Book Library →', zh: '图书库 →' })}</span>
            </Link>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">{tx({ vi: 'Sách trong Tủ', en: 'Books on Shelf', zh: '书架藏书' })}</div>
            <div className="text-xl font-black tabular-nums">{activeBooks.length}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">{tx({ vi: 'Đã đọc xong', en: 'Completed', zh: '已读完' })}</div>
            <div className="text-xl font-black tabular-nums text-emerald-300">{completedCount}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">{tx({ vi: 'Ghi chú Cảm nhận', en: 'Reading Notes', zh: '阅读笔记' })}</div>
            <div className="text-xl font-black tabular-nums text-sky-200">{activeNotes.length}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">{tx({ vi: 'Sách NFT Độc bản 1/1', en: '1/1 Book NFTs', zh: '1/1 限量图书 NFT' })}</div>
            <div className="text-xl font-black tabular-nums text-amber-300">{ownerMintedNfts.length}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15 col-span-2 sm:col-span-1">
            <div className="text-[11px] text-sky-100/80">{tx({ vi: 'Kinh nghiệm Đọc', en: 'Reading EXP', zh: '阅读经验值' })}</div>
            <div className="text-xl font-black tabular-nums">
              {totalReadingExp} <span className="text-xs font-semibold opacity-75">/ {rank.nextThreshold} EXP</span>
            </div>
          </div>
        </div>
      </section>

      {toast && (
        <div
          className={`p-4 rounded-xl border text-xs font-semibold flex items-center justify-between gap-3 ${
            toast.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <span>{toast.msg}</span>
          <button type="button" onClick={() => setToast(null)} className="text-ink-400 hover:text-ink-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* DAILY READING QUESTS HUD (Personal View Only) */}
      {canManageShelf && !isPublicRoute && (
        <DailyReadingQuestsHud
          quests={quests}
          onCheckin={() => {
            const next = claimDailyReadingCheckin();
            setQuests(next);
            setToast({
              ok: true,
              msg: tx({
                vi: 'Đã điểm danh đọc sách hôm nay! Hãy đọc tiếp +15% và viết 1 ghi chú.',
                en: 'Checked in for reading today! Log +15% progress and write 1 note.',
                zh: '今日阅读签到成功！继续记录 +15% 进度并写下 1 条心得吧。',
              }),
            });
          }}
          onOpenNoteModal={() => {
            if (activeBooks[0]) setNoteBookId(activeBooks[0].id);
            setIsAddNoteOpen(true);
          }}
          onClaimBonus={() => {
            const res = claimDailyReadingBonus();
            setQuests(res.quests);
            setPoints(getPointsState().totalPoints);
            setToast({ ok: res.ok, msg: res.message });
          }}
        />
      )}

      {/* VIEW SWITCHER TABS */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <button
            type="button"
            onClick={() => setWallTab('reflections')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              wallTab === 'reflections' ? 'bg-brand-600 text-white' : 'text-ink-700 hover:bg-slate-50'
            }`}
          >
            <BookMarked className="w-4 h-4" />
            <span>
              {tx({
                vi: `Kệ Sách & Tường Cảm Nhận (${activeNotes.length})`,
                en: `Shelf & Reflections (${activeNotes.length})`,
                zh: `书架与心得墙（${activeNotes.length}）`,
              })}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setWallTab('nfts')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              wallTab === 'nfts' ? 'bg-brand-600 text-white' : 'text-ink-700 hover:bg-slate-50'
            }`}
          >
            <Award className="w-4 h-4 text-amber-500" />
            <span>
              {tx({
                vi: `Bộ Sưu Tập NFT Sách 1/1 (${ownerMintedNfts.length})`,
                en: `1/1 Book NFT Collection (${ownerMintedNfts.length})`,
                zh: `1/1 图书 NFT 收藏（${ownerMintedNfts.length}）`,
              })}
            </span>
          </button>
        </div>

        {canManageShelf && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-extrabold text-amber-800">
              <Coins className="w-3.5 h-3.5 text-amber-500" />
              {points} VNE
            </span>
            <button
              type="button"
              onClick={() => {
                if (!selectedCatalogSlug && catalogBooks[0]) {
                  setSelectedCatalogSlug(catalogBooks[0].slug);
                }
                setIsAddBookOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:border-brand-600 text-xs font-bold text-ink-900 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-brand-600" />
              <span>{tx({ vi: 'Thêm sách vào Tủ', en: 'Add Book', zh: '添加图书' })}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (!noteBookId && activeBooks[0]) setNoteBookId(activeBooks[0].id);
                setIsAddNoteOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <NotebookPen className="w-4 h-4" />
              <span>{tx({ vi: 'Viết Cảm nhận (+20 EXP)', en: 'Write Reflection (+20 EXP)', zh: '写阅读心得（+20 EXP）' })}</span>
            </button>
          </div>
        )}
      </div>

      {publicLoading ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-xs text-ink-500">
          {tx({ vi: 'Đang tải Tủ sách công khai...', en: 'Loading public bookshelf...', zh: '正在加载公开书架...' })}
        </div>
      ) : isPublicRoute && publicPayload && !publicPayload.found ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
          <BookMarked className="w-10 h-10 text-slate-300 mx-auto" />
          <h2 className="text-lg font-extrabold text-ink-900">
            {tx({
              vi: `Chưa tìm thấy Tủ sách công khai "@${publicHandle}"`,
              en: `Public bookshelf "@${publicHandle}" not found`,
              zh: `未找到公开书架 “@${publicHandle}”`,
            })}
          </h2>
          <p className="text-xs text-ink-500">
            {tx({
              vi: 'Độc giả này chưa đồng bộ tủ sách lên Cloud hoặc đường dẫn handle đã thay đổi.',
              en: 'This reader has not synced their bookshelf to the cloud yet, or their handle changed.',
              zh: '该读者尚未将书架同步至云端，或 handle 链接已变更。',
            })}
          </p>
          <Link
            to="/tu-sach-cua-toi"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold"
          >
            {tx({ vi: 'Về Tủ sách Cá nhân của tôi', en: 'Back to My Bookshelf', zh: '返回我的个人书架' })}
          </Link>
        </div>
      ) : wallTab === 'nfts' ? (
        /* TAB 2: NFT GALLERY */
        <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold text-ink-900">
              {tx({
                vi: `Bộ Sưu Tập Chứng Nhận Sách NFT Độc Bản 1/1 (${ownerMintedNfts.length})`,
                en: `1-of-1 Book NFT Certificates (${ownerMintedNfts.length})`,
                zh: `1/1 限量图书 NFT 证书收藏（${ownerMintedNfts.length}）`,
              })}
            </h2>
            <Link to="/tu-sach-cong-cong" className="text-xs font-bold text-brand-600 hover:underline">
              {tx({ vi: 'Xem Tủ sách Công cộng →', en: 'View Public Ledger →', zh: '查看公共书架 →' })}
            </Link>
          </div>

          {ownerMintedNfts.length === 0 ? (
            <div className="py-12 text-center space-y-3 bg-slate-50 rounded-2xl border border-dashed border-slate-200 p-6">
              <Award className="w-10 h-10 text-amber-400 mx-auto" />
              <p className="text-sm font-bold text-ink-900">
                {tx({
                  vi: 'Chưa có Sách NFT Độc bản 1/1 nào trong bộ sưu tập',
                  en: 'No 1-of-1 Book NFTs in this collection yet',
                  zh: '该收藏中暂无 1/1 限量图书 NFT',
                })}
              </p>
              <p className="text-xs text-ink-500 max-w-md mx-auto">
                {tx({
                  vi: 'Hãy mở Thư viện Sách Marketing và đúc NFT 1/1 miễn phí trên ví Testnet cho cuốn sách yêu thích của bạn!',
                  en: 'Open the Book Library and mint a free 1-of-1 Testnet NFT for your favorite Marketing book!',
                  zh: '前往营销图书库，为您喜爱的图书在测试网上免费铸造 1/1 NFT！',
                })}
              </p>
              <Link
                to="/thu-vien-sach"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold"
              >
                {tx({ vi: 'Khám phá Thư viện Sách →', en: 'Explore Book Library →', zh: '浏览图书库 →' })}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ownerMintedNfts.map((nft) => {
                const { src } = resolveBookCover(nft.cover_image);
                return (
                  <div
                    key={nft.book_key}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex items-center gap-3.5"
                  >
                    <img
                      src={src}
                      alt={catalogBySlug.get(nft.book_slug)?.title || nft.book_title}
                      onError={handleBookCoverError}
                      className="w-16 h-22 object-cover rounded-lg border border-slate-200 bg-white shrink-0"
                    />
                    <div className="min-w-0 space-y-1 flex-1">
                      <span className="text-[10px] font-extrabold uppercase text-amber-700 bg-amber-100 px-2 py-0.5 rounded">
                        1/1 • #{nft.token_id}
                      </span>
                      <Link
                        to={`/sach/${nft.book_slug}`}
                        className="block text-xs font-extrabold text-ink-900 hover:text-brand-600 line-clamp-2"
                      >
                        {catalogBySlug.get(nft.book_slug)?.title || nft.book_title}
                      </Link>
                      <div className="text-[11px] font-mono text-ink-500">{formatShortWallet(nft.owner_address)}</div>
                      <Link
                        to={`/verify/${nft.verify_code}`}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-600 hover:underline"
                      >
                        <span>{tx({ vi: 'Chứng nhận', en: 'Certificate', zh: '证书' })} {nft.verify_code}</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        /* TAB 1: SHELF BOOKS + SIDE-BY-SIDE REFLECTIONS & DISCUSSIONS */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT 5 COLS: PERSONAL SHELF BOOKS */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-5 shadow-soft space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-ink-900">
                {tx({
                  vi: `Kệ Sách Đang Theo Dõi (${filteredBooks.length})`,
                  en: `Tracked Books (${filteredBooks.length})`,
                  zh: `跟踪书架（${filteredBooks.length}）`,
                })}
              </h2>
              {selectedBookFilterId && (
                <button
                  type="button"
                  onClick={() => setSelectedBookFilterId(null)}
                  className="text-[11px] font-bold text-brand-600 hover:underline cursor-pointer"
                >
                  {tx({ vi: 'Hiện tất cả ghi chú', en: 'Show all notes', zh: '显示全部笔记' })}
                </button>
              )}
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tx({ vi: 'Tìm sách trong tủ...', en: 'Search your shelf...', zh: '搜索书架中的图书...' })}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-ink-900 focus:outline-none focus:border-brand-600"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', tx({ vi: 'Tất cả', en: 'All', zh: '全部' })],
                  ['reading', tx({ vi: 'Đang đọc', en: 'Reading', zh: '在读' })],
                  ['want_to_read', tx({ vi: 'Muốn đọc', en: 'Want to read', zh: '想读' })],
                  ['completed', tx({ vi: 'Đã xong', en: 'Completed', zh: '已读完' })],
                ] as Array<[ShelfFilter, string]>
              ).map(([st, label]) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                    statusFilter === st
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 text-ink-700 hover:bg-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {filteredBooks.length === 0 ? (
              <div className="py-10 text-center space-y-2.5 bg-slate-50 rounded-2xl border border-dashed border-slate-200 p-5">
                <BookOpen className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="text-xs font-bold text-ink-800">
                  {tx({ vi: 'Chưa có cuốn sách nào trong kệ này', en: 'No books on this shelf yet', zh: '此书架暂无图书' })}
                </p>
                <p className="text-[11px] text-ink-500">
                  {tx({
                    vi: 'Mở khóa sách từ Thư viện hoặc bấm "Thêm sách vào Tủ" để bắt đầu hành trình đọc sâu.',
                    en: 'Unlock books from the Library or click "Add Book" to start your reading journey.',
                    zh: '从图书库解锁图书，或点击“添加图书”开启您的深度阅读之旅。',
                  })}
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[680px] overflow-y-auto pr-1">
                {filteredBooks.map((item) => {
                  const { src: coverSrc } = resolveBookCover(item.coverImage);
                  const catalogMatch = item.bookSlug ? getMarketingBookBySlug(item.bookSlug) : undefined;
                  const nftOwner = item.bookSlug ? bookNftMap.get(item.bookSlug.toLowerCase()) : undefined;
                  const isSelected = selectedBookFilterId === item.id;

                  return (
                    <div
                      key={item.id}
                      className={`p-3.5 rounded-2xl border transition-all space-y-2.5 ${
                        isSelected
                          ? 'border-brand-600 bg-brand-50/40'
                          : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={coverSrc}
                          alt={item.title}
                          onError={handleBookCoverError}
                          onClick={() => setSelectedBookFilterId(isSelected ? null : item.id)}
                          className="w-14 h-20 object-cover rounded-lg border border-slate-200 bg-white shrink-0 cursor-pointer"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-100 text-brand-700">
                              {tx(STATUS_LABELS[item.status])} • {item.progressPct}%
                            </span>
                            {canManageShelf && (
                              <button
                                type="button"
                                onClick={() => setBooks(removeBookFromShelf(item.id))}
                                className="text-slate-400 hover:text-rose-600 p-0.5 cursor-pointer"
                                title={tx({ vi: 'Xóa khỏi tủ', en: 'Remove from shelf', zh: '移出书架' })}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>

                          {item.bookSlug ? (
                            <Link
                              to={`/sach/${item.bookSlug}`}
                              className="block text-xs font-extrabold text-ink-900 hover:text-brand-600 line-clamp-2"
                            >
                              {item.title}
                            </Link>
                          ) : (
                            <div className="text-xs font-extrabold text-ink-900 line-clamp-2">
                              {item.title}
                            </div>
                          )}

                          <p className="text-[11px] text-ink-500 line-clamp-1">{item.authorOrCategory}</p>

                          {/* Progress Bar */}
                          <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                            <div
                              className="h-full bg-brand-600 rounded-full transition-all"
                              style={{ width: `${item.progressPct}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {item.personalGoal && (
                        <div className="text-[11px] text-ink-600 italic bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/70">
                          {tx({ vi: 'Mục tiêu đọc:', en: 'Reading goal:', zh: '阅读目标：' })} "{item.personalGoal}"
                        </div>
                      )}

                      {canManageShelf && (
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <div className="flex items-center gap-1.5">
                            <select
                              value={item.status}
                              onChange={(e) =>
                                setBooks(updateBookStatus(item.id, e.target.value as BookReadingStatus))
                              }
                              className="px-2 py-1 rounded-lg border border-slate-200 bg-white text-[11px] font-semibold text-ink-700"
                            >
                              <option value="want_to_read">{tx(STATUS_LABELS.want_to_read)}</option>
                              <option value="reading">{tx(STATUS_LABELS.reading)}</option>
                              <option value="completed">{tx(STATUS_LABELS.completed)}</option>
                            </select>

                            {item.progressPct < 100 && (
                              <button
                                type="button"
                                onClick={() => {
                                  const res = logReadingSession(item.id, 15);
                                  setBooks(res.books);
                                  setQuests(res.quests);
                                  setToast({
                                    ok: true,
                                    msg: tx({
                                      vi: `Đã ghi nhận tiến độ đọc +15% (+${res.gainedExp} Reading EXP)!`,
                                      en: `Logged +15% reading progress (+${res.gainedExp} Reading EXP)!`,
                                      zh: `已记录 +15% 阅读进度（+${res.gainedExp} 阅读 EXP）！`,
                                    }),
                                  });
                                }}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold cursor-pointer"
                              >
                                {tx({ vi: '+15% Đọc tiếp', en: '+15% Progress', zh: '+15% 阅读进度' })}
                              </button>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setNoteBookId(item.id);
                                setIsAddNoteOpen(true);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-700 text-[11px] font-bold cursor-pointer"
                            >
                              {tx({ vi: '+ Ghi chú', en: '+ Note', zh: '+ 笔记' })}
                            </button>
                            {catalogMatch && !nftOwner && (
                              <button
                                type="button"
                                onClick={() => setNftModalBook(catalogMatch)}
                                className="px-2 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Award className="w-3 h-3" />
                                <span>NFT</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT 7 COLS: REFLECTIONS WALL & SIDE-BY-SIDE READER DISCUSSIONS */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-soft flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-ink-900">
                  {tx({
                    vi: `Tường Cảm Nhận Đọc Sách & Thảo Luận Cộng Đồng (${filteredNotes.length})`,
                    en: `Reading Reflections & Community Discussions (${filteredNotes.length})`,
                    zh: `阅读心得与社区讨论（${filteredNotes.length}）`,
                  })}
                </h2>
                <p className="text-xs text-ink-500 mt-0.5">
                  {tx({
                    vi: 'Lưu giữ những đúc kết giá trị sau từng cuốn sách Marketing và trao đổi góc nhìn cùng bạn đọc khác.',
                    en: 'Capture key takeaways from every Marketing book and exchange perspectives with fellow readers.',
                    zh: '记录每本营销图书的核心收获，与其他读者交流观点。',
                  })}
                </p>
              </div>
              {canManageShelf && (
                <button
                  type="button"
                  onClick={() => {
                    if (!noteBookId && activeBooks[0]) setNoteBookId(activeBooks[0].id);
                    setIsAddNoteOpen(true);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shrink-0 cursor-pointer"
                >
                  {tx({ vi: '+ Viết mới', en: '+ New Note', zh: '+ 写心得' })}
                </button>
              )}
            </div>

            {filteredNotes.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3 shadow-soft">
                <NotebookPen className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-base font-extrabold text-ink-900">
                  {tx({
                    vi: 'Chưa có ghi chú cảm nhận nào trên tường này',
                    en: 'No reflections posted on this wall yet',
                    zh: '此动态墙暂无阅读心得',
                  })}
                </h3>
                <p className="text-xs text-ink-500 max-w-md mx-auto">
                  {tx({
                    vi: 'Viết lại một trích dẫn tâm đắc, câu hỏi mở hoặc bài học áp dụng thực tế sau khi đọc sách để nhận +20 Reading EXP!',
                    en: 'Share a favorite quote, open question, or real-world takeaway to earn +20 Reading EXP!',
                    zh: '写下一句金句摘录、开放式问题或实战收获即可获得 +20 阅读 EXP！',
                  })}
                </p>
              </div>
            ) : (
              filteredNotes.map((note) => {
                const social = getNoteSocialSummary(effectiveOwnerHandle, note.id);
                const draft = commentDrafts[note.id] || '';

                return (
                  <article
                    key={note.id}
                    className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-soft space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-[11px] font-bold">
                            {tx(NOTE_TAG_LABELS[note.tag])}
                          </span>
                          {note.rating && (
                            <span className="inline-flex items-center gap-0.5 text-amber-500 text-xs font-bold">
                              {Array.from({ length: note.rating }).map((_, idx) => (
                                <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              ))}
                            </span>
                          )}
                          {note.pageOrChapter && (
                            <span className="text-[11px] text-ink-500 font-medium">
                              • {note.pageOrChapter}
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm font-extrabold text-ink-900">{activeBooks.find((b) => b.id === note.bookId)?.title || note.bookTitle}</h3>
                        <div className="text-[11px] text-ink-400">
                          {tx({
                            vi: <>Đăng ngày {new Date(note.createdAt).toLocaleDateString(dateLocale)} bởi <strong className="text-ink-600">{ownerDisplay.displayName}</strong></>,
                            en: <>Posted on {new Date(note.createdAt).toLocaleDateString(dateLocale)} by <strong className="text-ink-600">{ownerDisplay.displayName}</strong></>,
                            zh: <>{new Date(note.createdAt).toLocaleDateString(dateLocale)} 由 <strong className="text-ink-600">{ownerDisplay.displayName}</strong> 发布</>,
                          })}
                        </div>
                      </div>

                      {canManageShelf && (
                        <button
                          type="button"
                          onClick={() => setNotes(deleteBookshelfNote(note.id))}
                          className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                          title={tx({ vi: 'Xóa ghi chú', en: 'Delete note', zh: '删除笔记' })}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-ink-800 leading-relaxed whitespace-pre-line bg-slate-50/70 p-4 rounded-2xl border border-slate-200/80">
                      {note.note}
                    </p>

                    {/* Likes & Discussions Bar */}
                    <div className="flex items-center gap-4 pt-1 text-xs">
                      <button
                        type="button"
                        onClick={() => void handleToggleLike(note.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-bold transition-colors cursor-pointer ${
                          social.likedByMe
                            ? 'bg-rose-50 border-rose-200 text-rose-600'
                            : 'bg-white border-slate-200 text-ink-600 hover:border-rose-300'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${social.likedByMe ? 'fill-rose-500 text-rose-500' : ''}`} />
                        <span>{tx({ vi: `Hữu ích (${social.likesCount})`, en: `Helpful (${social.likesCount})`, zh: `有用（${social.likesCount}）` })}</span>
                      </button>

                      <span className="inline-flex items-center gap-1.5 text-ink-500 font-semibold">
                        <MessageSquare className="w-3.5 h-3.5 text-brand-600" />
                        <span>{tx({ vi: `${social.discussions.length} trao đổi`, en: `${social.discussions.length} replies`, zh: `${social.discussions.length} 条评论` })}</span>
                      </span>
                    </div>

                    {/* Reader Discussions Thread */}
                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      {social.discussions.map((disc) => (
                        <div
                          key={disc.id}
                          className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <Link
                              to={getPublicBookshelfPath(disc.authorHandle)}
                              className="font-bold text-brand-700 hover:underline"
                            >
                              {disc.authorName} (@{disc.authorHandle})
                            </Link>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] text-ink-400">
                                {new Date(disc.createdAt).toLocaleDateString(dateLocale)}
                              </span>
                              {(myHandle === disc.authorHandle || canManageShelf) && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    void deleteNoteDiscussion({
                                      ownerHandle: effectiveOwnerHandle,
                                      noteId: note.id,
                                      discussionId: disc.id,
                                    })
                                      .then(() => setSocialTick((t) => t + 1))
                                      .catch((err: Error) => setToast({ ok: false, msg: err.message }));
                                  }}
                                  className="text-slate-400 hover:text-rose-600 cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                          <p className="text-ink-700 leading-relaxed">{disc.body}</p>
                        </div>
                      ))}

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={draft}
                          onChange={(e) =>
                            setCommentDrafts((prev) => ({ ...prev, [note.id]: e.target.value }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              if (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) return;
                              e.preventDefault();
                              void handlePostDiscussion(note.id);
                            }
                          }}
                          placeholder={tx({
                            vi: 'Viết phản hồi, góc nhìn bổ sung về ghi chú này...',
                            en: 'Write a reply or add your perspective...',
                            zh: '写下您的回复或补充观点...',
                          })}
                          className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-ink-900 focus:outline-none focus:border-brand-600"
                        />
                        <button
                          type="button"
                          disabled={commentBusyNoteId === note.id}
                          onClick={() => void handlePostDiscussion(note.id)}
                          className="px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer disabled:opacity-50"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>{tx({ vi: 'Gửi', en: 'Send', zh: '发送' })}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* COMMUNITY READER SHELVES STRIP */}
      {communityShelves.length > 0 && (
        <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-soft space-y-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-brand-600" />
            <h2 className="text-base font-extrabold text-ink-900">
              {tx({
                vi: 'Ghé Thăm Tủ Sách Cá Nhân Của Cộng Đồng Độc Giả Marketing',
                en: 'Explore Community Readers’ Personal Bookshelves',
                zh: '浏览社区营销读者的个人书架',
              })}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {communityShelves.map((p) => (
              <Link
                key={p.handle}
                to={getPublicBookshelfPath(p.handle)}
                className="p-3.5 rounded-2xl border border-slate-200 hover:border-brand-600 bg-slate-50/60 flex items-center gap-3 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 font-extrabold flex items-center justify-center text-sm shrink-0 overflow-hidden">
                  {p.avatarUrl ? (
                    <img src={p.avatarUrl} alt={p.displayName} className="w-full h-full object-cover" />
                  ) : (
                    p.displayName.charAt(0).toUpperCase()
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-ink-900 truncate">{p.displayName}</div>
                  <div className="text-[11px] text-brand-600 font-mono truncate">@{p.handle}</div>
                  <div className="text-[10px] text-ink-500 truncate">{p.specialtyTag}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* MODAL: ADD BOOK TO SHELF */}
      {isAddBookOpen && (
        <div className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-ink-900">
                {tx({ vi: 'Thêm Sách Marketing vào Tủ', en: 'Add Book to Shelf', zh: '添加图书至书架' })}
              </h3>
              <button type="button" onClick={() => setIsAddBookOpen(false)} className="text-ink-400 hover:text-ink-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 text-xs font-bold">
              <button
                type="button"
                onClick={() => setAddMode('catalog')}
                className={`py-2 rounded-lg cursor-pointer ${
                  addMode === 'catalog' ? 'bg-white text-brand-700 shadow-2xs' : 'text-ink-600'
                }`}
              >
                {tx({ vi: `Chọn từ Thư viện (${catalogBooks.length})`, en: `From Library (${catalogBooks.length})`, zh: `从图书库选择（${catalogBooks.length}）` })}
              </button>
              <button
                type="button"
                onClick={() => setAddMode('custom')}
                className={`py-2 rounded-lg cursor-pointer ${
                  addMode === 'custom' ? 'bg-white text-brand-700 shadow-2xs' : 'text-ink-600'
                }`}
              >
                {tx({ vi: 'Sách ngoài tự nhập', en: 'Add Custom Book', zh: '手动添加图书' })}
              </button>
            </div>

            <form onSubmit={handleAddBookSubmit} className="space-y-3.5 text-xs">
              {addMode === 'catalog' ? (
                <div>
                  <label className="block font-bold text-ink-700 mb-1">
                    {tx({ vi: 'Chọn đầu sách trong Thư viện', en: 'Select a book from the Library', zh: '选择图书库中的书籍' })}
                  </label>
                  <select
                    value={selectedCatalogSlug}
                    onChange={(e) => setSelectedCatalogSlug(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-ink-900"
                  >
                    {[...catalogBySlug.values()].map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.title} ({c.category_name})
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block font-bold text-ink-700 mb-1">
                      {tx({ vi: 'Tên sách Marketing *', en: 'Book Title *', zh: '书名 *' })}
                    </label>
                    <input
                      type="text"
                      required
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      placeholder={tx({ vi: 'VD: Contagious — Hiệu ứng Lan truyền', en: 'e.g., Contagious: Why Things Catch On', zh: '例如：《疯传》Contagious' })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-ink-700 mb-1">
                      {tx({ vi: 'Tác giả / Chuyên đề', en: 'Author / Topic', zh: '作者 / 专题' })}
                    </label>
                    <input
                      type="text"
                      value={customAuthor}
                      onChange={(e) => setCustomAuthor(e.target.value)}
                      placeholder={tx({ vi: 'VD: Jonah Berger • Viral Marketing', en: 'e.g., Jonah Berger • Viral Marketing', zh: '例如：Jonah Berger • 病毒营销' })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block font-bold text-ink-700 mb-1">
                  {tx({ vi: 'Trạng thái đọc', en: 'Reading Status', zh: '阅读状态' })}
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as BookReadingStatus)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                >
                  <option value="reading">{tx(STATUS_LABELS.reading)}</option>
                  <option value="want_to_read">{tx(STATUS_LABELS.want_to_read)}</option>
                  <option value="completed">{tx(STATUS_LABELS.completed)}</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-ink-700 mb-1">
                  {tx({ vi: 'Mục tiêu áp dụng (tùy chọn)', en: 'Application Goal (optional)', zh: '应用目标（选填）' })}
                </label>
                <input
                  type="text"
                  value={newGoal}
                  onChange={(e) => setNewGoal(e.target.value)}
                  placeholder={tx({
                    vi: 'VD: Đọc xong chương 4 để làm đồ án IMC cuối kỳ',
                    en: 'e.g., Finish Ch.4 for my final IMC plan',
                    zh: '例如：读完第 4 章以完成期末 IMC 方案',
                  })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddBookOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  {tx({ vi: 'Hủy', en: 'Cancel', zh: '取消' })}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold cursor-pointer"
                >
                  {tx({ vi: 'Lưu vào Tủ sách', en: 'Save to Shelf', zh: '保存至书架' })}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD REFLECTION / NOTE */}
      {isAddNoteOpen && (
        <div className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-ink-900">
                {tx({
                  vi: 'Viết Cảm nhận / Trích dẫn Đọc sách (+20 EXP)',
                  en: 'Write Reading Reflection / Quote (+20 EXP)',
                  zh: '写阅读心得 / 金句摘录（+20 EXP）',
                })}
              </h3>
              <button type="button" onClick={() => setIsAddNoteOpen(false)} className="text-ink-400 hover:text-ink-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddNoteSubmit} className="space-y-3.5 text-xs">
              {activeBooks.length > 0 && (
                <div>
                  <label className="block font-bold text-ink-700 mb-1">
                    {tx({ vi: 'Cuốn sách liên quan', en: 'Related Book', zh: '关联图书' })}
                  </label>
                  <select
                    value={noteBookId}
                    onChange={(e) => setNoteBookId(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                  >
                    {activeBooks.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-ink-700 mb-1">
                    {tx({ vi: 'Phân loại ghi chú', en: 'Note Type', zh: '笔记类型' })}
                  </label>
                  <select
                    value={noteTag}
                    onChange={(e) => setNoteTag(e.target.value as BookNoteTag)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                  >
                    <option value="insight">{tx(NOTE_TAG_LABELS.insight)}</option>
                    <option value="quote">{tx(NOTE_TAG_LABELS.quote)}</option>
                    <option value="summary">{tx(NOTE_TAG_LABELS.summary)}</option>
                    <option value="question">{tx(NOTE_TAG_LABELS.question)}</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-ink-700 mb-1">
                    {tx({ vi: 'Chương / Trang', en: 'Chapter / Page', zh: '章节 / 页码' })}
                  </label>
                  <input
                    type="text"
                    value={noteChapter}
                    onChange={(e) => setNoteChapter(e.target.value)}
                    placeholder={tx({ vi: 'VD: Chương 3, tr. 82', en: 'e.g., Ch.3, p.82', zh: '例如：第 3 章，第 82 页' })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-ink-700 mb-1">
                  {tx({ vi: 'Đánh giá cuốn sách', en: 'Book Rating', zh: '图书评分' })}
                </label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((st) => (
                    <button
                      type="button"
                      key={st}
                      onClick={() => setNoteRating(st)}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          st <= noteRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-ink-700 mb-1">
                  {tx({ vi: 'Nội dung ghi chú / đúc kết *', en: 'Reflection / Takeaway *', zh: '心得 / 总结内容 *' })}
                </label>
                <textarea
                  rows={4}
                  required
                  value={noteBody}
                  onChange={(e) => setNoteBody(e.target.value)}
                  placeholder={tx({
                    vi: 'Chia sẻ điều bạn tâm đắc nhất, tình huống áp dụng vào thương hiệu Việt Nam hoặc câu hỏi để bạn đọc cùng bàn luận...',
                    en: 'Share your key takeaway, a real brand application, or a question for fellow readers...',
                    zh: '分享您最受启发的内容、真实品牌应用案例或想与读者探讨的问题...',
                  })}
                  className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 resize-y"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddNoteOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  {tx({ vi: 'Hủy', en: 'Cancel', zh: '取消' })}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold cursor-pointer"
                >
                  {tx({ vi: 'Đăng lên Tường Tủ sách', en: 'Post to Wall', zh: '发布至书架墙' })}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT PUBLIC PROFILE */}
      {isEditProfileOpen && (
        <div className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-ink-900">
                {tx({ vi: 'Hồ Sơ & Đường Dẫn Tủ Sách Công Khai', en: 'Public Bookshelf Profile & URL', zh: '公开书架资料与链接' })}
              </h3>
              <button
                type="button"
                onClick={() => setIsEditProfileOpen(false)}
                className="text-ink-400 hover:text-ink-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => void handleSaveProfile(e)} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-ink-700 mb-1">
                  {tx({ vi: 'Đường dẫn định danh (@handle)', en: 'Profile Handle (@handle)', zh: '个性域名 (@handle)' })}
                </label>
                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3">
                  <span className="text-ink-400 font-mono">/tu-sach-cua-toi/</span>
                  <input
                    type="text"
                    required
                    value={editHandle}
                    onChange={(e) => setEditHandle(normalizeHandle(e.target.value))}
                    className="flex-1 py-2.5 bg-transparent font-mono font-bold text-brand-700 focus:outline-none"
                  />
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block font-bold text-ink-700 mb-1">
                  {tx({ vi: 'Tên hiển thị', en: 'Display Name', zh: '显示名称' })}
                </label>
                <input
                  type="text"
                  required
                  value={editDisplayName}
                  onChange={(e) => setEditDisplayName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>

              <div>
                <label className="block font-bold text-ink-700 mb-1">
                  {tx({ vi: 'Chuyên môn / Định hướng Marketing', en: 'Marketing Focus / Specialty', zh: '营销方向 / 专长' })}
                </label>
                <input
                  type="text"
                  value={editSpecialty}
                  onChange={(e) => setEditSpecialty(e.target.value)}
                  placeholder="Performance Marketing & Brand Strategy"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>

              <div>
                <label className="block font-bold text-ink-700 mb-1">
                  {tx({ vi: 'Lời giới thiệu Tủ sách', en: 'Bookshelf Bio', zh: '书架简介' })}
                </label>
                <textarea
                  rows={3}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditProfileOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  {tx({ vi: 'Đóng', en: 'Close', zh: '关闭' })}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold cursor-pointer"
                >
                  {tx({ vi: 'Lưu & Đồng bộ Công khai', en: 'Save & Sync Publicly', zh: '保存并公开同步' })}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <BookNftMintModal
        book={nftModalBook}
        isOpen={Boolean(nftModalBook)}
        onClose={() => setNftModalBook(null)}
        onClaimed={() => setBookNfts(getAllBookNfts())}
      />
    </div>
  );
};
