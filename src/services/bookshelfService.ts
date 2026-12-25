import { collection, doc, getDoc, getDocs, limit, query, runTransaction, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { getMarketingBooks, type MarketingBook } from './booksCatalogService';
import { getAllBookNfts } from './bookNftRegistryService';
import { claimPracticePoints, isItemUnlocked } from './vnePointsService';
import { tx } from '../i18n/i18nService';

export const BOOKSHELF_UPDATED_EVENT = 'm2s:bookshelf-updated';

const KEY_SHELF_BOOKS = 'm2s_my_bookshelf_v1';
const KEY_SHELF_NOTES = 'm2s_bookshelf_notes_v1';
const KEY_SHELF_QUESTS = 'm2s_bookshelf_daily_quests_v1';
const KEY_MY_PROFILE = 'm2s_my_public_profile_v1';
const KEY_SHELF_SOCIAL = 'm2s_bookshelf_social_v1';

const COLLECTION_PROFILES = 'm2s_public_profiles';
const COLLECTION_SHELVES = 'm2s_bookshelves';
const COLLECTION_SOCIAL = 'm2s_bookshelf_social';

export type BookReadingStatus = 'want_to_read' | 'reading' | 'completed';
export type BookNoteTag = 'quote' | 'insight' | 'summary' | 'question';

export interface BookshelfBook {
  id: string;
  bookSlug?: string;
  title: string;
  authorOrCategory: string;
  coverImage: string | null;
  status: BookReadingStatus;
  progressPct: number;
  readingExp: number;
  addedAt: string;
  lastReadAt?: string;
  personalGoal?: string;
}

export interface BookshelfNoteEntry {
  id: string;
  bookId: string;
  bookTitle: string;
  tag: BookNoteTag;
  rating?: number;
  note: string;
  pageOrChapter?: string;
  createdAt: string;
}

export interface BookshelfDiscussionItem {
  id: string;
  noteId: string;
  ownerHandle: string;
  authorHandle: string;
  authorName: string;
  authorAvatar?: string;
  body: string;
  createdAt: string;
}

export interface NoteSocialState {
  likesCount: number;
  likedHandles: string[];
  discussions: BookshelfDiscussionItem[];
}

export interface DailyReadingQuestsState {
  date: string;
  checkinDone: boolean;
  readSessions: number;
  notesWritten: number;
  bonusClaimed: boolean;
}

export interface PublicBookshelfOwner {
  handle: string;
  uid?: string;
  displayName: string;
  bio: string;
  location: string;
  specialtyTag: string;
  avatarUrl: string;
}

export interface PublicBookshelfPayload {
  found: boolean;
  isMe: boolean;
  owner: PublicBookshelfOwner;
  books: BookshelfBook[];
  notes: BookshelfNoteEntry[];
}

export interface CommunityBookshelfSummary {
  handle: string;
  displayName: string;
  specialtyTag: string;
  location: string;
  avatarUrl?: string;
  booksCount?: number;
  notesCount?: number;
}

export function normalizeHandle(raw?: string | null): string {
  return String(raw || '')
    .toLowerCase()
    .trim()
    .replace(/^@+/, '')
    .replace(/[^a-z0-9_-]+/g, '')
    .slice(0, 32);
}

function getLocalDateKey(): string {
  try {
    return new Date().toLocaleDateString('en-CA');
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(BOOKSHELF_UPDATED_EVENT));
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function getCurrentUserHandle(): string {
  const savedProfile = safeRead<Partial<PublicBookshelfOwner> | null>(KEY_MY_PROFILE, null);
  if (savedProfile?.handle) {
    const h = normalizeHandle(savedProfile.handle);
    if (h.length >= 3) return h;
  }
  const u = auth.currentUser;
  if (u?.email) {
    const emailPart = normalizeHandle(u.email.split('@')[0]);
    if (emailPart.length >= 3) return emailPart;
  }
  if (u?.uid) {
    return `reader_${normalizeHandle(u.uid).slice(0, 8)}`;
  }
  return '';
}

export function getMyReaderProfile(): PublicBookshelfOwner {
  const u = auth.currentUser;
  const saved = safeRead<Partial<PublicBookshelfOwner> | null>(KEY_MY_PROFILE, null);
  const handle = normalizeHandle(saved?.handle) || getCurrentUserHandle() || 'doc-gia';

  return {
    handle,
    uid: u?.uid || saved?.uid,
    displayName: saved?.displayName || u?.displayName || tx({ vi: 'Độc giả Marketing2Student', en: 'Marketing2Student Reader', zh: 'Marketing2Student 读者' }),
    bio:
      saved?.bio ||
      tx({
        vi: 'Không gian đọc sách Marketing cá nhân: lưu trữ ghi chú thực chiến, trích dẫn tâm đắc và thảo luận học thuật cùng cộng đồng sinh viên Marketing2Student.',
        en: 'Personal marketing reading space: saving practical notes, favourite quotes, and academic discussions with the Marketing2Student community.',
        zh: '个人市场营销阅读空间：记录实战读书笔记、精选金句并与 Marketing2Student 社群开展学术交流。',
      }),
    location: saved?.location || tx({ vi: 'Việt Nam', en: 'Vietnam', zh: '越南' }),
    specialtyTag: saved?.specialtyTag || tx({ vi: 'Marketer & Độc giả Thực chiến', en: 'Practicing Marketer & Reader', zh: '实战营销人与阅读者' }),
    avatarUrl: saved?.avatarUrl || u?.photoURL || '',
  };
}

export async function saveMyReaderProfile(patch: Partial<PublicBookshelfOwner>): Promise<PublicBookshelfOwner> {
  const current = getMyReaderProfile();
  const nextHandle = normalizeHandle(patch.handle || current.handle) || current.handle;
  const next: PublicBookshelfOwner = {
    ...current,
    ...patch,
    handle: nextHandle,
    uid: auth.currentUser?.uid || current.uid,
  };
  safeWrite(KEY_MY_PROFILE, next);

  try {
    await setDoc(
      doc(db, COLLECTION_PROFILES, nextHandle),
      { ...next, updatedAt: new Date().toISOString() },
      { merge: true },
    );
    await pushMyBookshelfToFirestore();
  } catch {
    // Offline fallback
  }
  return next;
}

export function calculateReaderRank(totalExp: number): {
  level: number;
  title: string;
  nextThreshold: number;
} {
  if (totalExp >= 600) {
    return { level: 4, title: tx({ vi: 'Học giả Marketing Thực chiến', en: 'Applied Marketing Scholar', zh: '实战营销学者' }), nextThreshold: 1000 };
  }
  if (totalExp >= 300) {
    return { level: 3, title: tx({ vi: 'Chiến lược gia Đọc Sâu', en: 'Deep-Reading Strategist', zh: '深度阅读战略师' }), nextThreshold: 600 };
  }
  if (totalExp >= 100) {
    return { level: 2, title: tx({ vi: 'Người Sưu tầm Sách Marketing', en: 'Marketing Book Curator', zh: '营销书籍收藏家' }), nextThreshold: 300 };
  }
  return { level: 1, title: tx({ vi: 'Độc giả Marketing Khởi đầu', en: 'Emerging Marketing Reader', zh: '初阶营销读者' }), nextThreshold: 100 };
}

export function getBookshelfBooks(): BookshelfBook[] {
  return safeRead<BookshelfBook[]>(KEY_SHELF_BOOKS, []);
}

export function isBookInShelf(bookSlug: string): boolean {
  return getBookshelfBooks().some((b) => b.bookSlug === bookSlug);
}

export function getBookshelfNotes(): BookshelfNoteEntry[] {
  return safeRead<BookshelfNoteEntry[]>(KEY_SHELF_NOTES, []);
}

export async function pushMyBookshelfToFirestore(): Promise<void> {
  const u = auth.currentUser;
  const handle = getCurrentUserHandle();
  if (!u || !handle) return;

  const owner = getMyReaderProfile();
  const books = getBookshelfBooks();
  const notes = getBookshelfNotes();

  try {
    await setDoc(
      doc(db, COLLECTION_SHELVES, handle),
      {
        uid: u.uid,
        handle,
        owner,
        books: books.slice(0, 150),
        notes: notes.slice(0, 150),
        booksCount: books.length,
        notesCount: notes.length,
        updatedAt: new Date().toISOString(),
      },
      { merge: true },
    );
    await setDoc(
      doc(db, COLLECTION_PROFILES, handle),
      {
        ...owner,
        booksCount: books.length,
        notesCount: notes.length,
        updatedAt: new Date().toISOString(),
      },
      { merge: true },
    );
  } catch {
    // Ignore offline errors
  }
}

export async function syncBookshelfFromFirestore(): Promise<void> {
  const handle = getCurrentUserHandle();
  if (!handle) return;
  try {
    const snap = await getDoc(doc(db, COLLECTION_SHELVES, handle));
    if (!snap.exists()) {
      await pushMyBookshelfToFirestore();
      return;
    }
    const data = snap.data();
    const uid = auth.currentUser?.uid;
    if (!uid) return;
    if (data.uid && data.uid !== uid) {
      // Tên này đã thuộc tủ sách của người khác (hai email trùng phần trước @): dùng tên riêng,
      // không trộn dữ liệu của họ vào tủ của mình.
      const base = normalizeHandle(auth.currentUser?.email?.split('@')[0]) || 'reader';
      const own = `${base.slice(0, 25)}-${normalizeHandle(uid).slice(0, 6)}`;
      if (handle === own) return;
      const nextHandle = handle === base || base.length < 3 ? own : base;
      safeWrite(KEY_MY_PROFILE, { ...getMyReaderProfile(), handle: nextHandle, uid });
      await syncBookshelfFromFirestore();
      return;
    }
    if (Array.isArray(data.books) && data.books.length > 0) {
      const localMap = new Map(getBookshelfBooks().map((b) => [b.id, b]));
      for (const sb of data.books as BookshelfBook[]) {
        const existing = localMap.get(sb.id);
        if (!existing || (sb.readingExp || 0) >= (existing.readingExp || 0)) {
          localMap.set(sb.id, sb);
        }
      }
      safeWrite(KEY_SHELF_BOOKS, Array.from(localMap.values()));
    }
    if (Array.isArray(data.notes) && data.notes.length > 0) {
      const localNotes = new Map(getBookshelfNotes().map((n) => [n.id, n]));
      for (const sn of data.notes as BookshelfNoteEntry[]) {
        localNotes.set(sn.id, sn);
      }
      const sorted = Array.from(localNotes.values()).sort(
        (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
      );
      safeWrite(KEY_SHELF_NOTES, sorted);
    }
  } catch {
    // Offline fallback
  }
}

/**
 * Tự động đồng bộ các đầu sách Marketing đã mở khóa bằng VNE Points hoặc đã đúc NFT 1/1
 * vào Tủ sách cá nhân của người dùng hiện tại.
 */
export function syncBookshelfWithOwnedBooks(): BookshelfBook[] {
  const catalog = getMarketingBooks();
  const current = getBookshelfBooks();
  const existingSlugs = new Set(current.map((b) => b.bookSlug).filter(Boolean));

  const myHandle = getCurrentUserHandle();
  const myName = (auth.currentUser?.displayName || '').trim().toLowerCase();
  const myNftSlugs = new Set(
    getAllBookNfts()
      .filter((n) => {
        if (myHandle && n.owner_handle === myHandle) return true;
        if (myName && n.owner_name.trim().toLowerCase() === myName) return true;
        return false;
      })
      .map((n) => n.book_slug),
  );

  let changed = false;
  const next = [...current];

  for (const book of catalog) {
    const owned = isItemUnlocked(`book:${book.slug}`) || myNftSlugs.has(book.slug);
    if (owned && !existingSlugs.has(book.slug)) {
      next.unshift({
        id: `shelf_${book.slug}`,
        bookSlug: book.slug,
        title: book.title,
        authorOrCategory: `${book.author} • ${book.category_name}`,
        coverImage: book.cover_image,
        status: 'reading',
        progressPct: 10,
        readingExp: 20,
        addedAt: new Date().toISOString(),
        lastReadAt: new Date().toISOString(),
      });
      existingSlugs.add(book.slug);
      changed = true;
    }
  }

  if (changed) {
    safeWrite(KEY_SHELF_BOOKS, next);
    void pushMyBookshelfToFirestore();
  }
  return next;
}

export function addCatalogBookToShelf(
  book: MarketingBook,
  status: BookReadingStatus = 'want_to_read',
  personalGoal?: string,
): BookshelfBook {
  const list = getBookshelfBooks();
  const existing = list.find((b) => b.bookSlug === book.slug);
  if (existing) return existing;

  const entry: BookshelfBook = {
    id: `shelf_${book.slug}`,
    bookSlug: book.slug,
    title: book.title,
    authorOrCategory: `${book.author} • ${book.category_name}`,
    coverImage: book.cover_image,
    status,
    progressPct: status === 'completed' ? 100 : status === 'reading' ? 10 : 0,
    readingExp: 10,
    addedAt: new Date().toISOString(),
    personalGoal: personalGoal?.trim() || undefined,
  };
  safeWrite(KEY_SHELF_BOOKS, [entry, ...list]);
  void pushMyBookshelfToFirestore();
  return entry;
}

export function addCustomBookToShelf(params: {
  title: string;
  authorOrCategory: string;
  status: BookReadingStatus;
  personalGoal?: string;
}): BookshelfBook {
  const list = getBookshelfBooks();
  const entry: BookshelfBook = {
    id: `custom_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    title: params.title.trim(),
    authorOrCategory: params.authorOrCategory.trim() || tx({ vi: 'Sách Marketing Tự chọn', en: 'Self-selected Marketing Book', zh: '自选营销图书' }),
    coverImage: null,
    status: params.status,
    progressPct: params.status === 'completed' ? 100 : params.status === 'reading' ? 10 : 0,
    readingExp: 10,
    addedAt: new Date().toISOString(),
    personalGoal: params.personalGoal?.trim() || undefined,
  };
  safeWrite(KEY_SHELF_BOOKS, [entry, ...list]);
  void pushMyBookshelfToFirestore();
  return entry;
}

export function removeBookFromShelf(bookId: string): BookshelfBook[] {
  const next = getBookshelfBooks().filter((b) => b.id !== bookId);
  safeWrite(KEY_SHELF_BOOKS, next);
  void pushMyBookshelfToFirestore();
  return next;
}

export function updateBookStatus(bookId: string, status: BookReadingStatus): BookshelfBook[] {
  const next = getBookshelfBooks().map((b) => {
    if (b.id !== bookId) return b;
    return {
      ...b,
      status,
      progressPct: status === 'completed' ? 100 : status === 'want_to_read' ? 0 : Math.max(10, b.progressPct),
      lastReadAt: new Date().toISOString(),
    };
  });
  safeWrite(KEY_SHELF_BOOKS, next);
  void pushMyBookshelfToFirestore();
  return next;
}

export function logReadingSession(bookId: string, deltaPct = 15): {
  books: BookshelfBook[];
  quests: DailyReadingQuestsState;
  gainedExp: number;
} {
  let gainedExp = 15;
  const nowIso = new Date().toISOString();
  const next = getBookshelfBooks().map((b) => {
    if (b.id !== bookId) return b;
    const nextPct = Math.min(100, b.progressPct + deltaPct);
    const justCompleted = nextPct === 100 && b.progressPct < 100;
    if (justCompleted) gainedExp = 35;
    return {
      ...b,
      progressPct: nextPct,
      status: nextPct >= 100 ? ('completed' as const) : ('reading' as const),
      readingExp: b.readingExp + gainedExp,
      lastReadAt: nowIso,
    };
  });
  safeWrite(KEY_SHELF_BOOKS, next);

  const quests = getDailyReadingQuests();
  const nextQuests: DailyReadingQuestsState = {
    ...quests,
    readSessions: quests.readSessions + 1,
  };
  safeWrite(KEY_SHELF_QUESTS, nextQuests);
  void pushMyBookshelfToFirestore();

  return { books: next, quests: nextQuests, gainedExp };
}

export function addBookshelfNote(params: {
  bookId: string;
  bookTitle: string;
  tag: BookNoteTag;
  rating?: number;
  note: string;
  pageOrChapter?: string;
}): { notes: BookshelfNoteEntry[]; quests: DailyReadingQuestsState } {
  const cleanRating =
    params.rating && params.rating >= 1 && params.rating <= 5 ? Math.round(params.rating) : undefined;
  const entry: BookshelfNoteEntry = {
    id: `note_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    bookId: params.bookId,
    bookTitle: params.bookTitle,
    tag: params.tag,
    rating: cleanRating,
    note: params.note.trim(),
    pageOrChapter: params.pageOrChapter?.trim() || undefined,
    createdAt: new Date().toISOString(),
  };
  const nextNotes = [entry, ...getBookshelfNotes()];
  safeWrite(KEY_SHELF_NOTES, nextNotes);

  const books = getBookshelfBooks().map((b) =>
    b.id === params.bookId ? { ...b, readingExp: b.readingExp + 20, lastReadAt: new Date().toISOString() } : b,
  );
  safeWrite(KEY_SHELF_BOOKS, books);

  const quests = getDailyReadingQuests();
  const nextQuests: DailyReadingQuestsState = {
    ...quests,
    notesWritten: quests.notesWritten + 1,
  };
  safeWrite(KEY_SHELF_QUESTS, nextQuests);
  void pushMyBookshelfToFirestore();

  return { notes: nextNotes, quests: nextQuests };
}

export function deleteBookshelfNote(noteId: string): BookshelfNoteEntry[] {
  const next = getBookshelfNotes().filter((n) => n.id !== noteId);
  safeWrite(KEY_SHELF_NOTES, next);
  void pushMyBookshelfToFirestore();
  return next;
}

export function getDailyReadingQuests(): DailyReadingQuestsState {
  const today = getLocalDateKey();
  const saved = safeRead<DailyReadingQuestsState | null>(KEY_SHELF_QUESTS, null);
  if (!saved || saved.date !== today) {
    const fresh: DailyReadingQuestsState = {
      date: today,
      checkinDone: false,
      readSessions: 0,
      notesWritten: 0,
      bonusClaimed: false,
    };
    safeWrite(KEY_SHELF_QUESTS, fresh);
    return fresh;
  }
  return saved;
}

export function claimDailyReadingCheckin(): DailyReadingQuestsState {
  const quests = getDailyReadingQuests();
  if (quests.checkinDone) return quests;
  const next: DailyReadingQuestsState = { ...quests, checkinDone: true };
  safeWrite(KEY_SHELF_QUESTS, next);
  return next;
}

export function claimDailyReadingBonus(): {
  ok: boolean;
  message: string;
  quests: DailyReadingQuestsState;
} {
  const quests = getDailyReadingQuests();
  const allDone = quests.checkinDone && quests.readSessions >= 1 && quests.notesWritten >= 1;
  if (!allDone) {
    return {
      ok: false,
      message: tx({
        vi: 'Hãy hoàn thành đủ 3 thói quen đọc sách hôm nay trước khi nhận thưởng +25 VNE Points.',
        en: 'Complete all 3 daily reading habits before claiming the +25 VNE Points bonus.',
        zh: '请先完成今日全部 3 项阅读任务，再领取 +25 VNE Points 奖励。',
      }),
      quests,
    };
  }
  if (quests.bonusClaimed) {
    return {
      ok: false,
      message: tx({
        vi: 'Bạn đã nhận thưởng đọc sách hôm nay rồi. Hẹn gặp lại vào ngày mai!',
        en: 'You have already claimed today’s reading bonus. Come back tomorrow!',
        zh: '您今日已领取阅读奖励，请明天再来！',
      }),
      quests,
    };
  }

  claimPracticePoints(
    25,
    tx({
      vi: 'Hoàn thành 3/3 Nhiệm vụ Đọc sách Tủ sách Marketing',
      en: 'Completed 3/3 Daily Marketing Reading Quests',
      zh: '完成 3/3 每日营销阅读任务',
    }),
  );
  const nextQuests: DailyReadingQuestsState = { ...quests, bonusClaimed: true };
  safeWrite(KEY_SHELF_QUESTS, nextQuests);
  return {
    ok: true,
    message: tx({
      vi: '+25 VNE Points đã cộng vào ví của bạn nhờ hoàn thành 3/3 Nhiệm vụ Đọc sách!',
      en: '+25 VNE Points added for completing 3/3 Reading Quests!',
      zh: '完成 3/3 阅读任务！+25 VNE Points 已发放至您的钱包！',
    }),
    quests,
  };
}

// ---------------------------------------------------------------- PUBLIC SHELVES & SOCIAL DISCUSSIONS
export function getPublicBookshelfPath(handle: string): string {
  const clean = normalizeHandle(handle);
  return clean ? `/tu-sach-cua-toi/${clean}` : '/tu-sach-cua-toi';
}

export function getPublicBookshelfUrl(handle: string): string {
  const clean = normalizeHandle(handle);
  return clean
    ? `https://marketing2student.com/tu-sach-cua-toi/${clean}`
    : 'https://marketing2student.com/tu-sach-cua-toi';
}

function makeSocialKey(ownerHandle: string, noteId: string): string {
  return `${normalizeHandle(ownerHandle)}__${noteId}`;
}

function getAllLocalSocial(): Record<string, NoteSocialState> {
  return safeRead<Record<string, NoteSocialState>>(KEY_SHELF_SOCIAL, {});
}

export async function syncNoteSocialFromFirestore(ownerHandle: string, noteIds: string[]): Promise<void> {
  const cleanOwner = normalizeHandle(ownerHandle);
  if (!cleanOwner || noteIds.length === 0) return;

  const allLocal = getAllLocalSocial();
  let updated = false;

  await Promise.all(
    noteIds.slice(0, 30).map(async (noteId) => {
      const key = makeSocialKey(cleanOwner, noteId);
      try {
        const snap = await getDoc(doc(db, COLLECTION_SOCIAL, key));
        if (snap.exists()) {
          const d = snap.data() as Partial<NoteSocialState>;
          allLocal[key] = {
            likesCount: typeof d.likesCount === 'number' ? d.likesCount : 0,
            likedHandles: Array.isArray(d.likedHandles) ? d.likedHandles : [],
            discussions: Array.isArray(d.discussions) ? d.discussions : [],
          };
          updated = true;
        }
      } catch {
        // Ignore offline errors
      }
    }),
  );

  if (updated) {
    safeWrite(KEY_SHELF_SOCIAL, allLocal);
  }
}

export function getNoteSocialSummary(ownerHandle: string, noteId: string): {
  likesCount: number;
  likedByMe: boolean;
  discussions: BookshelfDiscussionItem[];
} {
  const key = makeSocialKey(ownerHandle, noteId);
  const state = getAllLocalSocial()[key];
  const myHandle = getCurrentUserHandle();
  if (!state) {
    return { likesCount: 0, likedByMe: false, discussions: [] };
  }
  return {
    likesCount: state.likesCount,
    likedByMe: Boolean(myHandle && state.likedHandles.includes(myHandle)),
    discussions: state.discussions || [],
  };
}

/**
 * Sửa tim/bình luận dựa trên bản mới nhất trên máy chủ, để hai người thao tác cùng lúc không ghi đè nhau.
 * Ghi không được thì báo lỗi, không giả vờ đã lưu.
 */
async function updateNoteSocial(
  key: string,
  change: (current: NoteSocialState) => NoteSocialState,
): Promise<NoteSocialState> {
  const ref = doc(db, COLLECTION_SOCIAL, key);
  let next: NoteSocialState;
  try {
    next = await runTransaction(db, async (t) => {
      const snap = await t.get(ref);
      const d = (snap.exists() ? snap.data() : {}) as Partial<NoteSocialState>;
      const changed = change({
        likesCount: 0,
        likedHandles: Array.isArray(d.likedHandles) ? d.likedHandles : [],
        discussions: Array.isArray(d.discussions) ? d.discussions : [],
      });
      const result = { ...changed, likesCount: changed.likedHandles.length };
      t.set(ref, result);
      return result;
    });
  } catch {
    throw new Error(tx({
      vi: 'Chưa lưu được lên máy chủ. Hãy kiểm tra kết nối mạng rồi thử lại.',
      en: 'Could not save to the server. Check your connection and try again.',
      zh: '未能保存到服务器，请检查网络后重试。',
    }));
  }
  safeWrite(KEY_SHELF_SOCIAL, { ...getAllLocalSocial(), [key]: next });
  return next;
}

export async function toggleNoteLike(params: {
  ownerHandle: string;
  noteId: string;
}): Promise<{ count: number; likedByMe: boolean }> {
  const u = auth.currentUser;
  const myHandle = getCurrentUserHandle();
  if (!u || !myHandle) {
    throw new Error(tx({
      vi: 'Vui lòng đăng nhập Google để thả tim cho cảm nhận đọc sách.',
      en: 'Please sign in with Google to like reading notes.',
      zh: '请先使用 Google 登录以点赞读书笔记。',
    }));
  }

  const key = makeSocialKey(params.ownerHandle, params.noteId);
  const next = await updateNoteSocial(key, (current) => ({
    ...current,
    likedHandles: current.likedHandles.includes(myHandle)
      ? current.likedHandles.filter((h) => h !== myHandle)
      : [...current.likedHandles, myHandle],
  }));
  return { count: next.likesCount, likedByMe: next.likedHandles.includes(myHandle) };
}

export async function addNoteDiscussion(params: {
  ownerHandle: string;
  noteId: string;
  body: string;
}): Promise<BookshelfDiscussionItem> {
  const u = auth.currentUser;
  const myHandle = getCurrentUserHandle();
  if (!u || !myHandle) {
    throw new Error(tx({
      vi: 'Vui lòng đăng nhập Google để bình luận trao đổi.',
      en: 'Please sign in with Google to post a discussion comment.',
      zh: '请先使用 Google 登录以发表评论。',
    }));
  }

  const cleanBody = params.body.trim();
  if (cleanBody.length < 2) {
    throw new Error(tx({
      vi: 'Nội dung thảo luận cần ít nhất 2 ký tự.',
      en: 'Comment must be at least 2 characters.',
      zh: '评论内容至少需要 2 个字符。',
    }));
  }

  const myProfile = getMyReaderProfile();
  const item: BookshelfDiscussionItem = {
    id: `disc_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    noteId: params.noteId,
    ownerHandle: normalizeHandle(params.ownerHandle),
    authorHandle: myHandle,
    authorName: myProfile.displayName || u.displayName || `@${myHandle}`,
    authorAvatar: myProfile.avatarUrl || u.photoURL || undefined,
    body: cleanBody.slice(0, 1000),
    createdAt: new Date().toISOString(),
  };

  const key = makeSocialKey(params.ownerHandle, params.noteId);
  await updateNoteSocial(key, (current) => ({
    ...current,
    discussions: [...current.discussions, item],
  }));

  return item;
}

export async function deleteNoteDiscussion(params: {
  ownerHandle: string;
  noteId: string;
  discussionId: string;
}): Promise<void> {
  const key = makeSocialKey(params.ownerHandle, params.noteId);
  await updateNoteSocial(key, (current) => ({
    ...current,
    discussions: current.discussions.filter((d) => d.id !== params.discussionId),
  }));
}

export async function fetchPublicBookshelf(handle: string): Promise<PublicBookshelfPayload> {
  const clean = normalizeHandle(handle);
  const myHandle = getCurrentUserHandle();
  const isMe = Boolean(clean && myHandle && clean === myHandle);

  try {
    const snap = await getDoc(doc(db, COLLECTION_SHELVES, clean));
    if (snap.exists()) {
      const data = snap.data();
      const books = Array.isArray(data.books) ? (data.books as BookshelfBook[]) : [];
      const notes = Array.isArray(data.notes) ? (data.notes as BookshelfNoteEntry[]) : [];
      await syncNoteSocialFromFirestore(
        clean,
        notes.map((n) => n.id),
      );
      return {
        found: true,
        isMe,
        owner: (data.owner as PublicBookshelfOwner) || {
          handle: clean,
          displayName: `@${clean}`,
          bio: '',
          location: tx({ vi: 'Việt Nam', en: 'Vietnam', zh: '越南' }),
          specialtyTag: tx({ vi: 'Độc giả Marketing2Student', en: 'Marketing2Student Reader', zh: 'Marketing2Student 读者' }),
          avatarUrl: '',
        },
        books: isMe && books.length === 0 ? getBookshelfBooks() : books,
        notes: isMe && notes.length === 0 ? getBookshelfNotes() : notes,
      };
    }
  } catch {
    // Offline fallback
  }

  if (isMe) {
    return {
      found: true,
      isMe: true,
      owner: getMyReaderProfile(),
      books: getBookshelfBooks(),
      notes: getBookshelfNotes(),
    };
  }

  return {
    found: false,
    isMe: false,
    owner: {
      handle: clean,
      displayName: `@${clean}`,
      bio: '',
      location: tx({ vi: 'Việt Nam', en: 'Vietnam', zh: '越南' }),
      specialtyTag: tx({ vi: 'Độc giả Marketing2Student', en: 'Marketing2Student Reader', zh: 'Marketing2Student 读者' }),
      avatarUrl: '',
    },
    books: [],
    notes: [],
  };
}

export async function fetchCommunityBookshelfProfiles(): Promise<CommunityBookshelfSummary[]> {
  const list: CommunityBookshelfSummary[] = [];
  try {
    const q = query(collection(db, COLLECTION_PROFILES), limit(16));
    const snap = await getDocs(q);
    snap.forEach((d) => {
      const data = d.data();
      const h = normalizeHandle(data.handle || d.id);
      if (h) {
        list.push({
          handle: h,
          displayName: String(data.displayName || `@${h}`),
          specialtyTag: String(data.specialtyTag || tx({ vi: 'Độc giả Marketing2Student', en: 'Marketing2Student Reader', zh: 'Marketing2Student 读者' })),
          location: String(data.location || tx({ vi: 'Việt Nam', en: 'Vietnam', zh: '越南' })),
          avatarUrl: data.avatarUrl ? String(data.avatarUrl) : undefined,
          booksCount: typeof data.booksCount === 'number' ? data.booksCount : undefined,
          notesCount: typeof data.notesCount === 'number' ? data.notesCount : undefined,
        });
      }
    });
  } catch {
    // Ignore offline errors
  }
  return list;
}
