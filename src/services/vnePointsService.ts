import { tx } from '../i18n/i18nService';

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

// Tải Firebase khi cần đồng bộ để gói JS đầu trang không kèm SDK này.
const loadRemoteStore = () => import('./pointsRemoteStore');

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
  if (points >= 400) return { tierLevel: 4, tierTitle: tx({ vi: 'Kiến trúc sư MarTech & AI', en: 'MarTech & AI Architect', zh: 'MarTech 与 AI 架构师' }) };
  if (points >= 200) return { tierLevel: 3, tierTitle: tx({ vi: 'Chiến lược gia Tăng trưởng', en: 'Growth Strategist', zh: '增长战略师' }) };
  if (points >= 90) return { tierLevel: 2, tierTitle: tx({ vi: 'Chuyên viên Digital Marketing', en: 'Digital Marketing Specialist', zh: '数字营销专员' }) };
  return { tierLevel: 1, tierTitle: tx({ vi: 'Thực tập sinh Marketing', en: 'Marketing Intern', zh: '市场营销实习生' }) };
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
          reason: tx({
            vi: `Khởi tạo ví học tập (+${DAILY_RESET_POINTS} VNE Points)`,
            en: `Learning wallet initialized (+${DAILY_RESET_POINTS} VNE Points)`,
            zh: `初始化学习钱包 (+${DAILY_RESET_POINTS} VNE Points)`,
          }),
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
            reason: tx({
              vi: `Tự động nạp tối thiểu ${DAILY_RESET_POINTS} VNE Points mỗi ngày`,
              en: `Daily top-up to a minimum of ${DAILY_RESET_POINTS} VNE Points`,
              zh: `每日自动补足至最低 ${DAILY_RESET_POINTS} VNE Points`,
            }),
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
  try {
    const { getCurrentUser, writePoints } = await loadRemoteStore();
    const user = getCurrentUser();
    if (!user) return;
    const state = getPointsState();
    await writePoints(
      user.uid,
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
    );
  } catch {
    // Offline or Firestore rules fallback
  }
}

export async function syncPointsFromFirestore(uid?: string): Promise<void> {
  try {
    const { getCurrentUser, readPoints } = await loadRemoteStore();
    const targetUid = uid || getCurrentUser()?.uid;
    if (!targetUid) return;
    const data = await readPoints(targetUid);
    if (!data) {
      await pushPointsSnapshotToFirestore();
      return;
    }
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
        message: tx({
          vi: 'Hôm nay bạn đã điểm danh rồi. Hãy quay lại vào ngày mai!',
          en: 'You have already checked in today. Come back tomorrow!',
          zh: '您今天已完成签到，请明天再来！',
        }),
        state: getPointsState(),
      };
    }
    const streak = Number(localStorage.getItem(KEY_STREAK) || '0') + 1;
    localStorage.setItem(KEY_LAST_CHECKIN, today);
    localStorage.setItem(KEY_STREAK, String(streak));
  } catch {
    // Ignore
  }
  const state = mutatePoints(
    20,
    tx({
      vi: 'Điểm danh học tập Marketing hàng ngày',
      en: 'Daily Marketing study check-in',
      zh: '每日营销学习签到',
    }),
  );
  return {
    ok: true,
    message: tx({
      vi: '+20 VNE Points điểm danh thành công!',
      en: '+20 VNE Points check-in reward!',
      zh: '签到成功！+20 VNE Points',
    }),
    state,
  };
}

export function claimArticleReadReward(slug: string, title: string): { ok: boolean; message: string; state: VnePointsState } {
  const readList = getReadPostSlugs();
  if (readList.includes(slug)) {
    return {
      ok: false,
      message: tx({
        vi: 'Bạn đã nhận điểm đọc hiểu cho bài viết này rồi.',
        en: 'You have already claimed reading points for this article.',
        zh: '您已领取过本文的阅读奖励。',
      }),
      state: getPointsState(),
    };
  }
  readList.push(slug);
  safeWriteJson(KEY_READ_POSTS, readList.slice(-500));
  const state = mutatePoints(
    10,
    tx({
      vi: `Hoàn thành đọc hiểu: ${title.slice(0, 52)}`,
      en: `Completed reading quiz: ${title.slice(0, 52)}`,
      zh: `完成阅读测验：${title.slice(0, 52)}`,
    }),
  );
  return {
    ok: true,
    message: tx({
      vi: '+10 VNE Points đã được cộng vào ví của bạn!',
      en: '+10 VNE Points added to your wallet!',
      zh: '+10 VNE Points 已发放至您的钱包！',
    }),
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
    message: tx({
      vi: `+${points} VNE Points đã được cộng vào ví học tập!`,
      en: `+${points} VNE Points added to your learning wallet!`,
      zh: `+${points} VNE Points 已发放至您的学习钱包！`,
    }),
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
      message: tx({
        vi: `Cần ${safeCost} VNE Points (bạn đang có ${current.totalPoints} VNE). Hãy điểm danh, đọc bài hoặc làm Quiz để tích thêm điểm.`,
        en: `Need ${safeCost} VNE Points (you have ${current.totalPoints} VNE). Check in, read articles, or take quizzes to earn more.`,
        zh: `需要 ${safeCost} VNE Points（当前拥有 ${current.totalPoints} VNE）。请通过签到、阅读或答题获取更多积分。`,
      }),
      state: current,
    };
  }
  const next = mutatePoints(-safeCost, reason);
  return {
    ok: true,
    message: tx({
      vi: `Đã sử dụng ${safeCost} VNE Points: ${reason}`,
      en: `Spent ${safeCost} VNE Points: ${reason}`,
      zh: `已使用 ${safeCost} VNE Points：${reason}`,
    }),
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
    return {
      ok: true,
      message: tx({
        vi: 'Tài nguyên đã được mở khóa từ trước.',
        en: 'This resource is already unlocked.',
        zh: '该资源已解锁。',
      }),
      state: getPointsState(),
    };
  }
  const state = getPointsState();
  if (state.totalPoints < cost) {
    return {
      ok: false,
      message: tx({
        vi: `Cần ${cost} VNE Points (bạn đang có ${state.totalPoints} VNE). Hãy trả lời câu hỏi cuối bài, điểm danh hoặc luyện tập để tích thêm điểm.`,
        en: `Need ${cost} VNE Points (you have ${state.totalPoints} VNE). Complete article quizzes, check in, or practice to earn more.`,
        zh: `需要 ${cost} VNE Points（当前拥有 ${state.totalPoints} VNE）。请完成文章测验、签到或练习以赚取更多积分。`,
      }),
      state,
    };
  }
  const unlocked = getUnlockedItemKeys();
  unlocked.push(itemKey);
  safeWriteJson(KEY_UNLOCKED_ITEMS, unlocked);
  const next = mutatePoints(
    -cost,
    tx({
      vi: `Mở khóa học liệu: ${label.slice(0, 50)}`,
      en: `Unlocked resource: ${label.slice(0, 50)}`,
      zh: `解锁学习资源：${label.slice(0, 50)}`,
    }),
  );
  return {
    ok: true,
    message: tx({
      vi: `Đã mở khóa "${label}" bằng ${cost} VNE Points!`,
      en: `Unlocked "${label}" for ${cost} VNE Points!`,
      zh: `已消耗 ${cost} VNE Points 解锁“${label}”！`,
    }),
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
    return {
      ok: false,
      message: tx({
        vi: 'Mã giao dịch Testnet (txHash) không hợp lệ.',
        en: 'Invalid Testnet transaction hash (txHash).',
        zh: '无效的测试网交易哈希（txHash）。',
      }),
      state: getPointsState(),
    };
  }
  const history = getSwapHistory();
  if (history.some((h) => h.txHash.toLowerCase() === cleanHash)) {
    return {
      ok: false,
      message: tx({
        vi: 'Giao dịch Testnet này đã được quy đổi trước đó.',
        en: 'This Testnet transaction has already been redeemed.',
        zh: '该测试网交易此前已兑换过。',
      }),
      state: getPointsState(),
    };
  }
  const todaySwapped = getTodaySwappedVne();
  if (todaySwapped + params.points > DAILY_SWAP_CAP_VNE) {
    return {
      ok: false,
      message: tx({
        vi: `Đã đạt hạn mức quy đổi Testnet ${DAILY_SWAP_CAP_VNE} VNE/ngày.`,
        en: `Daily Testnet swap limit reached (${DAILY_SWAP_CAP_VNE} VNE/day).`,
        zh: `已达到每日测试网兑换上限（${DAILY_SWAP_CAP_VNE} VNE/天）。`,
      }),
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
    message: tx({
      vi: `Quy đổi thành công +${params.points} VNE Points từ giao dịch Testnet!`,
      en: `Successfully swapped +${params.points} VNE Points from Testnet transaction!`,
      zh: `已成功通过测试网交易兑换 +${params.points} VNE Points！`,
    }),
    state,
  };
}
