import { deleteField, doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { SUPER_ADMIN_EMAILS } from './adminEmails';

const COLLECTION_ADMIN = 'm2s_admin_config';
const DOC_SETTINGS = 'settings';

export interface AdminConfigDoc {
  extraAdminEmails: string[];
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

export async function updateAdminConfig(params: { extraAdminEmails: string[] }): Promise<void> {
  await setDoc(
    doc(db, COLLECTION_ADMIN, DOC_SETTINGS),
    {
      extraAdminEmails: params.extraAdminEmails.map((e) => e.trim().toLowerCase()).filter(Boolean),
      updatedAt: new Date().toISOString(),
      updatedBy: auth.currentUser?.email || 'admin',
      // Dọn hàm băm của passcode dự phòng cũ (đã bỏ).
      passcodeSha256: deleteField(),
    },
    { merge: true },
  );
}
