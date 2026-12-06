import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from '../i18n';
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

const NOTE_TAG_LABELS: Record<BookNoteTag, string> = {
  insight: 'Cảm nhận thực chiến',
  quote: 'Trích dẫn tâm đắc',
  summary: 'Đúc kết cốt lõi',
  question: 'Câu hỏi mở cùng bàn luận',
};

const STATUS_LABELS: Record<BookReadingStatus, string> = {
  want_to_read: 'Muốn đọc',
  reading: 'Đang đọc',
  completed: 'Đã đọc xong',
};

export const MyBookshelfPage: React.FC = () => {
  const { isEn } = useTranslation();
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
      ? isEn
        ? `${ownerDisplay.displayName}'s Marketing Bookshelf | Marketing2Student`
        : `Tủ Sách Marketing của ${ownerDisplay.displayName} | Marketing2Student`
      : isEn
        ? 'Personal Marketing Bookshelf & Reading Journal | Marketing2Student'
        : 'Tủ Sách Cá Nhân & Nhật Ký Đọc Sách Marketing | Marketing2Student',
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

  const activeBooks = isPublicRoute ? publicPayload?.books ?? [] : books;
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
        setToast({ ok: false, msg: 'Vui lòng chọn một cuốn sách trong danh mục thư viện.' });
        return;
      }
      addCatalogBookToShelf(found, newStatus, newGoal);
      setToast({ ok: true, msg: `Đã thêm "${found.title}" vào Tủ sách của bạn (+10 EXP)!` });
    } else {
      if (!customTitle.trim()) {
        setToast({ ok: false, msg: 'Vui lòng nhập tên cuốn sách bạn đang đọc.' });
        return;
      }
      addCustomBookToShelf({
        title: customTitle,
        authorOrCategory: customAuthor,
        status: newStatus,
        personalGoal: newGoal,
      });
      setToast({ ok: true, msg: `Đã thêm "${customTitle.trim()}" vào Tủ sách cá nhân!` });
    }
    setIsAddBookOpen(false);
    setCustomTitle('');
    setCustomAuthor('');
    setNewGoal('');
  };

  const handleAddNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteBody.trim()) {
      setToast({ ok: false, msg: 'Vui lòng nhập nội dung cảm nhận hoặc trích dẫn.' });
      return;
    }
    const targetBook = activeBooks.find((b) => b.id === noteBookId) || activeBooks[0];
    const bookId = targetBook ? targetBook.id : 'general';
    const bookTitle = targetBook ? targetBook.title : 'Ghi chú đọc sách Marketing';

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
    setToast({ ok: true, msg: 'Đã đăng cảm nhận đọc sách lên Tường cá nhân (+20 Reading EXP)!' });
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
    setToast({ ok: true, msg: `Đã cập nhật hồ sơ Tủ sách công khai (@${updated.handle})!` });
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
      setToast({ ok: false, msg: err instanceof Error ? err.message : 'Không thể thả tim lúc này.' });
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
      setToast({ ok: false, msg: err instanceof Error ? err.message : 'Không thể gửi bình luận.' });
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
                  Cấp {rank.level} • {rank.title}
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
                  ? `Tủ Sách của ${ownerDisplay.displayName}`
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
                <span>Đăng nhập đồng bộ Tủ sách Công khai</span>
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
                <span>Tùy chỉnh Hồ sơ & @Handle</span>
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
                    <span>Đã chép Link Tủ sách!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Chia sẻ Tủ sách</span>
                  </>
                )}
              </button>
            )}

            <Link
              to="/thu-vien-sach"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isEn ? 'Book Library →' : 'Thư viện Sách →'}</span>
            </Link>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">{isEn ? 'Books on Shelf' : 'Sách trong Tủ'}</div>
            <div className="text-xl font-black tabular-nums">{activeBooks.length}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">{isEn ? 'Completed' : 'Đã đọc xong'}</div>
            <div className="text-xl font-black tabular-nums text-emerald-300">{completedCount}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">{isEn ? 'Reading Notes' : 'Ghi chú Cảm nhận'}</div>
            <div className="text-xl font-black tabular-nums text-sky-200">{activeNotes.length}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">{isEn ? '1/1 Book NFTs' : 'Sách NFT Độc bản 1/1'}</div>
            <div className="text-xl font-black tabular-nums text-amber-300">{ownerMintedNfts.length}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15 col-span-2 sm:col-span-1">
            <div className="text-[11px] text-sky-100/80">{isEn ? 'Reading EXP' : 'Kinh nghiệm Đọc'}</div>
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
            setToast({ ok: true, msg: 'Đã điểm danh đọc sách hôm nay! Hãy đọc tiếp +15% và viết 1 ghi chú.' });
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
            <span>Kệ Sách & Tường Cảm Nhận ({activeNotes.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setWallTab('nfts')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              wallTab === 'nfts' ? 'bg-brand-600 text-white' : 'text-ink-700 hover:bg-slate-50'
            }`}
          >
            <Award className="w-4 h-4 text-amber-500" />
            <span>Bộ Sưu Tập NFT Sách 1/1 ({ownerMintedNfts.length})</span>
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
              <span>Thêm sách vào Tủ</span>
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
              <span>Viết Cảm nhận (+20 EXP)</span>
            </button>
          </div>
        )}
      </div>

      {publicLoading ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-xs text-ink-500">
          Đang tải Tủ sách công khai...
        </div>
      ) : isPublicRoute && publicPayload && !publicPayload.found ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
          <BookMarked className="w-10 h-10 text-slate-300 mx-auto" />
          <h2 className="text-lg font-extrabold text-ink-900">
            Chưa tìm thấy Tủ sách công khai "@{publicHandle}"
          </h2>
          <p className="text-xs text-ink-500">
            Độc giả này chưa đồng bộ tủ sách lên Cloud hoặc đường dẫn handle đã thay đổi.
          </p>
          <Link
            to="/tu-sach-cua-toi"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold"
          >
            Về Tủ sách Cá nhân của tôi
          </Link>
        </div>
      ) : wallTab === 'nfts' ? (
        /* TAB 2: NFT GALLERY */
        <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold text-ink-900">
              Bộ Sưu Tập Chứng Nhận Sách NFT Độc Bản 1/1 ({ownerMintedNfts.length})
            </h2>
            <Link to="/tu-sach-cong-cong" className="text-xs font-bold text-brand-600 hover:underline">
              Xem Tủ sách Công cộng →
            </Link>
          </div>

          {ownerMintedNfts.length === 0 ? (
            <div className="py-12 text-center space-y-3 bg-slate-50 rounded-2xl border border-dashed border-slate-200 p-6">
              <Award className="w-10 h-10 text-amber-400 mx-auto" />
              <p className="text-sm font-bold text-ink-900">Chưa có Sách NFT Độc bản 1/1 nào trong bộ sưu tập</p>
              <p className="text-xs text-ink-500 max-w-md mx-auto">
                Hãy mở Thư viện Sách Marketing và đúc NFT 1/1 miễn phí trên ví Testnet cho cuốn sách yêu thích của bạn!
              </p>
              <Link
                to="/thu-vien-sach"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold"
              >
                Khám phá Thư viện Sách →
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
                      alt={nft.book_title}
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
                        {nft.book_title}
                      </Link>
                      <div className="text-[11px] font-mono text-ink-500">{formatShortWallet(nft.owner_address)}</div>
                      <Link
                        to={`/verify/${nft.verify_code}`}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-600 hover:underline"
                      >
                        <span>Chứng nhận {nft.verify_code}</span>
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
                Kệ Sách Đang Theo Dõi ({filteredBooks.length})
              </h2>
              {selectedBookFilterId && (
                <button
                  type="button"
                  onClick={() => setSelectedBookFilterId(null)}
                  className="text-[11px] font-bold text-brand-600 hover:underline cursor-pointer"
                >
                  Hiện tất cả ghi chú
                </button>
              )}
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm sách trong tủ..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-ink-900 focus:outline-none focus:border-brand-600"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', 'Tất cả'],
                  ['reading', 'Đang đọc'],
                  ['want_to_read', 'Muốn đọc'],
                  ['completed', 'Đã xong'],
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
                <p className="text-xs font-bold text-ink-800">Chưa có cuốn sách nào trong kệ này</p>
                <p className="text-[11px] text-ink-500">
                  Mở khóa sách từ Thư viện hoặc bấm "Thêm sách vào Tủ" để bắt đầu hành trình đọc sâu.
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
                              {STATUS_LABELS[item.status]} • {item.progressPct}%
                            </span>
                            {canManageShelf && (
                              <button
                                type="button"
                                onClick={() => setBooks(removeBookFromShelf(item.id))}
                                className="text-slate-400 hover:text-rose-600 p-0.5 cursor-pointer"
                                title="Xóa khỏi tủ"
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
                          Mục tiêu đọc: "{item.personalGoal}"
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
                              <option value="want_to_read">Muốn đọc</option>
                              <option value="reading">Đang đọc</option>
                              <option value="completed">Đã xong</option>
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
                                    msg: `Đã ghi nhận tiến độ đọc +15% (+${res.gainedExp} Reading EXP)!`,
                                  });
                                }}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold cursor-pointer"
                              >
                                +15% Đọc tiếp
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
                              + Ghi chú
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
                  Tường Cảm Nhận Đọc Sách & Thảo Luận Cộng Đồng ({filteredNotes.length})
                </h2>
                <p className="text-xs text-ink-500 mt-0.5">
                  Lưu giữ những đúc kết giá trị sau từng cuốn sách Marketing và trao đổi góc nhìn cùng bạn đọc khác.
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
                  + Viết mới
                </button>
              )}
            </div>

            {filteredNotes.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3 shadow-soft">
                <NotebookPen className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-base font-extrabold text-ink-900">
                  Chưa có ghi chú cảm nhận nào trên tường này
                </h3>
                <p className="text-xs text-ink-500 max-w-md mx-auto">
                  Viết lại một trích dẫn tâm đắc, câu hỏi mở hoặc bài học áp dụng thực tế sau khi đọc sách để nhận +20 Reading EXP!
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
                            {NOTE_TAG_LABELS[note.tag]}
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
                        <h3 className="text-sm font-extrabold text-ink-900">{note.bookTitle}</h3>
                        <div className="text-[11px] text-ink-400">
                          Đăng ngày {new Date(note.createdAt).toLocaleDateString('vi-VN')} bởi{' '}
                          <strong className="text-ink-600">{ownerDisplay.displayName}</strong>
                        </div>
                      </div>

                      {canManageShelf && (
                        <button
                          type="button"
                          onClick={() => setNotes(deleteBookshelfNote(note.id))}
                          className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                          title="Xóa ghi chú"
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
                        <span>Hữu ích ({social.likesCount})</span>
                      </button>

                      <span className="inline-flex items-center gap-1.5 text-ink-500 font-semibold">
                        <MessageSquare className="w-3.5 h-3.5 text-brand-600" />
                        <span>{social.discussions.length} trao đổi</span>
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
                                {new Date(disc.createdAt).toLocaleDateString('vi-VN')}
                              </span>
                              {(myHandle === disc.authorHandle || canManageShelf) && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    void deleteNoteDiscussion({
                                      ownerHandle: effectiveOwnerHandle,
                                      noteId: note.id,
                                      discussionId: disc.id,
                                    }).then(() => setSocialTick((t) => t + 1));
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
                          placeholder="Viết phản hồi, góc nhìn bổ sung về ghi chú này..."
                          className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-ink-900 focus:outline-none focus:border-brand-600"
                        />
                        <button
                          type="button"
                          disabled={commentBusyNoteId === note.id}
                          onClick={() => void handlePostDiscussion(note.id)}
                          className="px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer disabled:opacity-50"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Gửi</span>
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
              Ghé Thăm Tủ Sách Cá Nhân Của Cộng Đồng Độc Giả Marketing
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
              <h3 className="text-base font-extrabold text-ink-900">Thêm Sách Marketing vào Tủ</h3>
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
                Chọn từ Thư viện ({catalogBooks.length})
              </button>
              <button
                type="button"
                onClick={() => setAddMode('custom')}
                className={`py-2 rounded-lg cursor-pointer ${
                  addMode === 'custom' ? 'bg-white text-brand-700 shadow-2xs' : 'text-ink-600'
                }`}
              >
                Sách ngoài tự nhập
              </button>
            </div>

            <form onSubmit={handleAddBookSubmit} className="space-y-3.5 text-xs">
              {addMode === 'catalog' ? (
                <div>
                  <label className="block font-bold text-ink-700 mb-1">Chọn đầu sách trong Thư viện</label>
                  <select
                    value={selectedCatalogSlug}
                    onChange={(e) => setSelectedCatalogSlug(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-ink-900"
                  >
                    {catalogBooks.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.title} ({c.category_name})
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block font-bold text-ink-700 mb-1">Tên sách Marketing *</label>
                    <input
                      type="text"
                      required
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      placeholder="VD: Contagious — Hiệu ứng Lan truyền"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-ink-700 mb-1">Tác giả / Chuyên đề</label>
                    <input
                      type="text"
                      value={customAuthor}
                      onChange={(e) => setCustomAuthor(e.target.value)}
                      placeholder="VD: Jonah Berger • Viral Marketing"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block font-bold text-ink-700 mb-1">Trạng thái đọc</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as BookReadingStatus)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                >
                  <option value="reading">Đang đọc</option>
                  <option value="want_to_read">Muốn đọc</option>
                  <option value="completed">Đã đọc xong</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-ink-700 mb-1">Mục tiêu áp dụng (tùy chọn)</label>
                <input
                  type="text"
                  value={newGoal}
                  onChange={(e) => setNewGoal(e.target.value)}
                  placeholder="VD: Đọc xong chương 4 để làm đồ án IMC cuối kỳ"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddBookOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold cursor-pointer"
                >
                  Lưu vào Tủ sách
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
                Viết Cảm nhận / Trích dẫn Đọc sách (+20 EXP)
              </h3>
              <button type="button" onClick={() => setIsAddNoteOpen(false)} className="text-ink-400 hover:text-ink-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddNoteSubmit} className="space-y-3.5 text-xs">
              {activeBooks.length > 0 && (
                <div>
                  <label className="block font-bold text-ink-700 mb-1">Cuốn sách liên quan</label>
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
                  <label className="block font-bold text-ink-700 mb-1">Phân loại ghi chú</label>
                  <select
                    value={noteTag}
                    onChange={(e) => setNoteTag(e.target.value as BookNoteTag)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                  >
                    <option value="insight">Cảm nhận thực chiến</option>
                    <option value="quote">Trích dẫn tâm đắc</option>
                    <option value="summary">Đúc kết cốt lõi</option>
                    <option value="question">Câu hỏi mở thảo luận</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-ink-700 mb-1">Chương / Trang</label>
                  <input
                    type="text"
                    value={noteChapter}
                    onChange={(e) => setNoteChapter(e.target.value)}
                    placeholder="VD: Chương 3, tr. 82"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-ink-700 mb-1">Đánh giá cuốn sách</label>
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
                <label className="block font-bold text-ink-700 mb-1">Nội dung ghi chú / đúc kết *</label>
                <textarea
                  rows={4}
                  required
                  value={noteBody}
                  onChange={(e) => setNoteBody(e.target.value)}
                  placeholder="Chia sẻ điều bạn tâm đắc nhất, tình huống áp dụng vào thương hiệu Việt Nam hoặc câu hỏi để bạn đọc cùng bàn luận..."
                  className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 resize-y"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddNoteOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold cursor-pointer"
                >
                  Đăng lên Tường Tủ sách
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
                Hồ Sơ & Đường Dẫn Tủ Sách Công Khai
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
                  Đường dẫn định danh (@handle)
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
                <label className="block font-bold text-ink-700 mb-1">Tên hiển thị</label>
                <input
                  type="text"
                  required
                  value={editDisplayName}
                  onChange={(e) => setEditDisplayName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>

              <div>
                <label className="block font-bold text-ink-700 mb-1">Chuyên môn / Định hướng Marketing</label>
                <input
                  type="text"
                  value={editSpecialty}
                  onChange={(e) => setEditSpecialty(e.target.value)}
                  placeholder="VD: Performance Marketing & Brand Strategy"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>

              <div>
                <label className="block font-bold text-ink-700 mb-1">Lời giới thiệu Tủ sách</label>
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
                  Đóng
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold cursor-pointer"
                >
                  Lưu & Đồng bộ Công khai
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
