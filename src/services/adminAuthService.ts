import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { computeSha256Hex } from './web3Service';

const COLLECTION_ADMIN = 'm2s_admin_config';
const DOC_SETTINGS = 'settings';
const KEY_ADMIN_SESSION = 'm2s_admin_session_unlocked';

// Super Admin email của ThS. Trần Thanh Tùng (đồng bộ với hệ sinh thái VNEconomics)
export const SUPER_ADMIN_EMAILS = ['tranthanhtung37@gmail.com'];

export interface AdminConfigDoc {
  extraAdminEmails: string[];
  passcodeSha256?: string;
  updatedAt?: string;
}

export async function fetchAdminConfig(): Promise<AdminConfigDoc> {
  try {
    const snap = await getDoc(doc(db, COLLECTION_ADMIN, DOC_SETTINGS));
    if (snap.exists()) {
      const d = snap.data();
      return {
        extraAdminEmails: Array.isArray(d.extraAdminEmails)
          ? d.extraAdminEmails.map((x: unknown) => String(x).trim().toLowerCase()).filter(Boolean)
          : [],
        passcodeSha256: typeof d.passcodeSha256 === 'string' ? d.passcodeSha256 : undefined,
        updatedAt: typeof d.updatedAt === 'string' ? d.updatedAt : undefined,
      };
    }
  } catch {
    // Offline fallback
  }
  return { extraAdminEmails: [] };
}

export async function isEmailWhitelistedAdmin(email?: string | null): Promise<boolean> {
  const clean = (email || '').trim().toLowerCase();
  if (!clean) return false;
  if (SUPER_ADMIN_EMAILS.includes(clean)) return true;
  const cfg = await fetchAdminConfig();
  return cfg.extraAdminEmails.includes(clean);
}

export async function verifyAdminPasscode(rawPasscode: string): Promise<boolean> {
  const clean = rawPasscode.trim();
  if (clean.length < 6) return false;
  const hash = await computeSha256Hex(clean);
  const cfg = await fetchAdminConfig();
  if (!cfg.passcodeSha256) {
    return false;
  }
  return hash === cfg.passcodeSha256;
}

export async function updateAdminConfig(params: {
  extraAdminEmails?: string[];
  newPasscode?: string;
}): Promise<void> {
  const current = await fetchAdminConfig();
  const payload: Record<string, unknown> = {
    extraAdminEmails: params.extraAdminEmails
      ? params.extraAdminEmails.map((e) => e.trim().toLowerCase()).filter(Boolean)
      : current.extraAdminEmails,
    updatedAt: new Date().toISOString(),
    updatedBy: auth.currentUser?.email || 'admin',
  };
  if (params.newPasscode && params.newPasscode.trim().length >= 6) {
    payload.passcodeSha256 = await computeSha256Hex(params.newPasscode.trim());
  }
  await setDoc(doc(db, COLLECTION_ADMIN, DOC_SETTINGS), payload, { merge: true });
}

export function getSavedAdminPasscodeSession(): boolean {
  try {
    return sessionStorage.getItem(KEY_ADMIN_SESSION) === '1';
  } catch {
    return false;
  }
}

export function setSavedAdminPasscodeSession(unlocked: boolean): void {
  try {
    if (unlocked) {
      sessionStorage.setItem(KEY_ADMIN_SESSION, '1');
    } else {
      sessionStorage.removeItem(KEY_ADMIN_SESSION);
    }
  } catch {
    // Ignore sessionStorage errors
  }
}
