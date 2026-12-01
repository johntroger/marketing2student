import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

export const POINTS_UPDATED_EVENT = 'm2s:points-updated';
export const DEFAULT_INITIAL_POINTS = 10;
export const DAILY_RESET_POINTS = 100;
export const DEFAULT_UNLOCK_COST = 10;
export const DAILY_SWAP_CAP_VNE = 500;

const KEY_POINTS = 'm2s_vne_points_total';
const KEY_EVENTS = 'm2s_vne_point_events';
const KEY_LAST_CHECKIN = 'm2s_vne_last_checkin';
const KEY_LAST_DAILY_RESET = 'm2s_vne_last_daily_reset';
const KEY_STREAK = 'm2s_vne_daily_streak';
const KEY_READ_POSTS = 'm2s_vne_read_post_slugs';
const KEY_UNLOCKED_ITEMS = 'm2s_vne_unlocked_items';
const KEY_SWAP_HISTORY = 'm2s_vne_testnet_swaps';

export interface VnePointsState {
  totalPoints: number;
  tierLevel: 1 | 2 | 3 | 4;
  tierTitle: string;
  dailyStreak: number;
}

export interface PointEventLog {
  id: string;
  delta: number;
  reason: string;
  createdAt: string;
}

export interface TestnetSwapRecord {
  id: string;
  pkgId: string;
  network: string;
  txHash: string;
  pointsAdded: number;
  createdAt: string;
}

function getLocalDateKey(): string {
  try {
    return new Date().toLocaleDateString('en-CA');
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJson(key: string, val: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore storage quota errors
  }
}

export function calculateTier(points: number): { tierLevel: 1 | 2 | 3 | 4; tierTitle: string } {
  if (points >= 400) return { tierLevel: 4, tierTitle: 'Kiến trúc sư MarTech & AI' };
  if (points >= 200) return { tierLevel: 3, tierTitle: 'Chiến lược gia Tăng trưởng' };
  if (points >= 90) return { tierLevel: 2, tierTitle: 'Chuyên viên Digital Marketing' };
  return { tierLevel: 1, tierTitle: 'Thực tập sinh Marketing' };
}

function ensureDailyPointsReset(): number {
  let total = DEFAULT_INITIAL_POINTS;
  const today = getLocalDateKey();
  try {
    const saved = localStorage.getItem(KEY_POINTS);
    const lastReset = localStorage.getItem(KEY_LAST_DAILY_RESET);

    if (saved === null || Number.isNaN(Number(saved))) {
      total = DAILY_RESET_POINTS;
      localStorage.setItem(KEY_POINTS, String(total));
      localStorage.setItem(KEY_LAST_DAILY_RESET, today);
      const events = getPointEvents();
      if (events.length === 0) {
        events.unshift({
          id: `pts_init_${Date.now()}`,
          delta: total,
          reason: `Khởi tạo ví học tập (+${DAILY_RESET_POINTS} VNE Points)`,
          createdAt: new Date().toISOString(),
        });
        safeWriteJson(KEY_EVENTS, events.slice(0, 40));
      }
    } else {
      total = Math.max(0, Number(saved));
      if (lastReset !== today) {
        const nextTotal = Math.max(total, DAILY_RESET_POINTS);
        localStorage.setItem(KEY_LAST_DAILY_RESET, today);
        if (nextTotal !== total) {
          localStorage.setItem(KEY_POINTS, String(nextTotal));
          const events = getPointEvents();
          events.unshift({
            id: `pts_reset_${Date.now()}`,
            delta: nextTotal - total,
            reason: `Tự động nạp tối thiểu ${DAILY_RESET_POINTS} VNE Points mỗi ngày`,
            createdAt: new Date().toISOString(),
          });
          safeWriteJson(KEY_EVENTS, events.slice(0, 40));
          window.dispatchEvent(new CustomEvent(POINTS_UPDATED_EVENT));
          total = nextTotal;
        }
      }
    }
  } catch {
    // Non-browser fallback
  }
  return total;
}

export function getPointsState(): VnePointsState {
  const total = ensureDailyPointsReset();
  let streak = 0;
  try {
    const savedStreak = localStorage.getItem(KEY_STREAK);
    if (savedStreak !== null && !Number.isNaN(Number(savedStreak))) {
      streak = Math.max(0, Number(savedStreak));
    }
  } catch {
    // Ignore
  }
  const { tierLevel, tierTitle } = calculateTier(total);
  return { totalPoints: total, tierLevel, tierTitle, dailyStreak: streak };
}

export function getPointEvents(): PointEventLog[] {
  return safeReadJson<PointEventLog[]>(KEY_EVENTS, []);
}

export function getReadPostSlugs(): string[] {
  return safeReadJson<string[]>(KEY_READ_POSTS, []);
}

export function getUnlockedItemKeys(): string[] {
  return safeReadJson<string[]>(KEY_UNLOCKED_ITEMS, []);
}

export function isItemUnlocked(itemKey: string): boolean {
  return getUnlockedItemKeys().includes(itemKey);
}

export function hasClaimedArticleRead(slug: string): boolean {
  return getReadPostSlugs().includes(slug);
}

export function hasCheckedInToday(): boolean {
  try {
    return localStorage.getItem(KEY_LAST_CHECKIN) === getLocalDateKey();
  } catch {
    return false;
  }
}

async function pushPointsSnapshotToFirestore(): Promise<void> {
  const user = auth.currentUser;
  if (!user) return;
  try {
    const state = getPointsState();
    await setDoc(
      doc(db, 'm2s_user_points', user.uid),
      {
        uid: user.uid,
        displayName: user.displayName || '',
        email: user.email || '',
        totalPoints: state.totalPoints,
        dailyStreak: state.dailyStreak,
        lastCheckinDate: localStorage.getItem(KEY_LAST_CHECKIN) || '',
        lastDailyResetDate: localStorage.getItem(KEY_LAST_DAILY_RESET) || '',
        readPostSlugs: getReadPostSlugs().slice(-500),
        unlockedItems: getUnlockedItemKeys().slice(-300),
        recentEvents: getPointEvents().slice(0, 25),
        updatedAt: new Date().toISOString(),
      },
      { merge: true },
    );
  } catch {
    // Offline or Firestore rules fallback
  }
}

export async function syncPointsFromFirestore(uid?: string): Promise<void> {
  const targetUid = uid || auth.currentUser?.uid;
  if (!targetUid) return;
  try {
    const snap = await getDoc(doc(db, 'm2s_user_points', targetUid));
    if (!snap.exists()) {
      await pushPointsSnapshotToFirestore();
      return;
    }
    const data = snap.data();
    const localState = getPointsState();
    const remotePts = typeof data.totalPoints === 'number' ? data.totalPoints : 0;
    const mergedPts = Math.max(localState.totalPoints, remotePts);
    localStorage.setItem(KEY_POINTS, String(mergedPts));

    const remoteStreak = typeof data.dailyStreak === 'number' ? data.dailyStreak : 0;
    localStorage.setItem(KEY_STREAK, String(Math.max(localState.dailyStreak, remoteStreak)));

    if (typeof data.lastCheckinDate === 'string' && data.lastCheckinDate > (localStorage.getItem(KEY_LAST_CHECKIN) || '')) {
      localStorage.setItem(KEY_LAST_CHECKIN, data.lastCheckinDate);
    }

    if (Array.isArray(data.readPostSlugs)) {
      const mergedReads = Array.from(new Set([...getReadPostSlugs(), ...data.readPostSlugs]));
      safeWriteJson(KEY_READ_POSTS, mergedReads.slice(-500));
    }

    if (Array.isArray(data.unlockedItems)) {
      const mergedUnlocks = Array.from(new Set([...getUnlockedItemKeys(), ...data.unlockedItems]));
      safeWriteJson(KEY_UNLOCKED_ITEMS, mergedUnlocks.slice(-300));
    }

    window.dispatchEvent(new CustomEvent(POINTS_UPDATED_EVENT));
  } catch {
    // Offline fallback
  }
}

function mutatePoints(delta: number, reason: string): VnePointsState {
  const current = getPointsState();
  const nextTotal = Math.max(0, current.totalPoints + delta);
  try {
    localStorage.setItem(KEY_POINTS, String(nextTotal));
    const events = getPointEvents();
    events.unshift({
      id: `pts_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      delta,
      reason,
      createdAt: new Date().toISOString(),
    });
    safeWriteJson(KEY_EVENTS, events.slice(0, 40));
    window.dispatchEvent(new CustomEvent(POINTS_UPDATED_EVENT));
  } catch {
    // Ignore
  }
  void pushPointsSnapshotToFirestore();
  const { tierLevel, tierTitle } = calculateTier(nextTotal);
  return { totalPoints: nextTotal, tierLevel, tierTitle, dailyStreak: current.dailyStreak };
}

export function claimDailyCheckin(): { ok: boolean; message: string; state: VnePointsState } {
  const today = getLocalDateKey();
  try {
    const last = localStorage.getItem(KEY_LAST_CHECKIN);
    if (last === today) {
      return {
        ok: false,
        message: 'Hôm nay bạn đã điểm danh rồi. Hãy quay lại vào ngày mai!',
        state: getPointsState(),
      };
    }
    const streak = Number(localStorage.getItem(KEY_STREAK) || '0') + 1;
    localStorage.setItem(KEY_LAST_CHECKIN, today);
    localStorage.setItem(KEY_STREAK, String(streak));
  } catch {
    // Ignore
  }
  const state = mutatePoints(20, 'Điểm danh học tập Marketing hàng ngày');
  return {
    ok: true,
    message: '+20 VNE Points điểm danh thành công!',
    state,
  };
}

export function claimArticleReadReward(slug: string, title: string): { ok: boolean; message: string; state: VnePointsState } {
  const readList = getReadPostSlugs();
  if (readList.includes(slug)) {
    return {
      ok: false,
      message: 'Bạn đã nhận điểm đọc hiểu cho bài viết này rồi.',
      state: getPointsState(),
    };
  }
  readList.push(slug);
  safeWriteJson(KEY_READ_POSTS, readList.slice(-500));
  const state = mutatePoints(10, `Hoàn thành đọc hiểu: ${title.slice(0, 52)}`);
  return {
    ok: true,
    message: '+10 VNE Points đã được cộng vào ví của bạn!',
    state,
  };
}

export function claimPracticePoints(points: number, reason: string): {
  ok: boolean;
  message: string;
  state: VnePointsState;
} {
  if (points <= 0) {
    return { ok: true, message: '', state: getPointsState() };
  }
  const state = mutatePoints(points, reason);
  return {
    ok: true,
    message: `+${points} VNE Points đã được cộng vào ví học tập!`,
    state,
  };
}

export function spendVnePoints(
  cost: number,
  reason: string,
): { ok: boolean; message: string; state: VnePointsState } {
  const safeCost = Math.max(0, Math.round(cost));
  const current = getPointsState();
  if (safeCost === 0) {
    return { ok: true, message: '', state: current };
  }
  if (current.totalPoints < safeCost) {
    return {
      ok: false,
      message: `Cần ${safeCost} VNE Points (bạn đang có ${current.totalPoints} VNE). Hãy điểm danh, đọc bài hoặc làm Quiz để tích thêm điểm.`,
      state: current,
    };
  }
  const next = mutatePoints(-safeCost, reason);
  return {
    ok: true,
    message: `Đã sử dụng ${safeCost} VNE Points: ${reason}`,
    state: next,
  };
}

export function awardSimulationPoints(
  points: number,
  reason: string,
): { ok: boolean; message: string; state: VnePointsState } {
  const safePts = Math.max(0, Math.round(points));
  if (safePts === 0) {
    return { ok: true, message: '', state: getPointsState() };
  }
  const next = mutatePoints(safePts, reason);
  return {
    ok: true,
    message: `+${safePts} VNE Points: ${reason}`,
    state: next,
  };
}

export function unlockItemWithPoints(
  itemKey: string,
  cost = DEFAULT_UNLOCK_COST,
  label: string,
): { ok: boolean; message: string; state: VnePointsState } {
  if (isItemUnlocked(itemKey)) {
    return { ok: true, message: 'Tài nguyên đã được mở khóa từ trước.', state: getPointsState() };
  }
  const state = getPointsState();
  if (state.totalPoints < cost) {
    return {
      ok: false,
      message: `Cần ${cost} VNE Points (bạn đang có ${state.totalPoints} VNE). Hãy trả lời câu hỏi cuối bài, điểm danh hoặc luyện tập để tích thêm điểm.`,
      state,
    };
  }
  const unlocked = getUnlockedItemKeys();
  unlocked.push(itemKey);
  safeWriteJson(KEY_UNLOCKED_ITEMS, unlocked);
  const next = mutatePoints(-cost, `Mở khóa học liệu: ${label.slice(0, 50)}`);
  return {
    ok: true,
    message: `Đã mở khóa "${label}" bằng ${cost} VNE Points!`,
    state: next,
  };
}

export function getSwapHistory(): TestnetSwapRecord[] {
  return safeReadJson<TestnetSwapRecord[]>(KEY_SWAP_HISTORY, []);
}

export function getTodaySwappedVne(): number {
  const today = getLocalDateKey();
  return getSwapHistory()
    .filter((s) => s.createdAt.slice(0, 10) === today)
    .reduce((sum, s) => sum + s.pointsAdded, 0);
}

export function recordTestnetSwapPoints(params: {
  pkgId: string;
  network: string;
  txHash: string;
  points: number;
  amountLabel: string;
}): { ok: boolean; message: string; state: VnePointsState } {
  const cleanHash = params.txHash.trim().toLowerCase();
  if (cleanHash.length < 16) {
    return { ok: false, message: 'Mã giao dịch Testnet (txHash) không hợp lệ.', state: getPointsState() };
  }
  const history = getSwapHistory();
  if (history.some((h) => h.txHash.toLowerCase() === cleanHash)) {
    return { ok: false, message: 'Giao dịch Testnet này đã được quy đổi trước đó.', state: getPointsState() };
  }
  const todaySwapped = getTodaySwappedVne();
  if (todaySwapped + params.points > DAILY_SWAP_CAP_VNE) {
    return {
      ok: false,
      message: `Đã đạt hạn mức quy đổi Testnet ${DAILY_SWAP_CAP_VNE} VNE/ngày.`,
      state: getPointsState(),
    };
  }

  const record: TestnetSwapRecord = {
    id: `swap_${Date.now()}`,
    pkgId: params.pkgId,
    network: params.network,
    txHash: cleanHash,
    pointsAdded: params.points,
    createdAt: new Date().toISOString(),
  };
  safeWriteJson(KEY_SWAP_HISTORY, [record, ...history].slice(0, 30));
  const state = mutatePoints(params.points, `Testnet Swap (${params.network} • ${params.amountLabel})`);
  return {
    ok: true,
    message: `Quy đổi thành công +${params.points} VNE Points từ giao dịch Testnet!`,
    state,
  };
}
