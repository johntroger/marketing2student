import { doc, getDoc, setDoc, type DocumentData } from 'firebase/firestore';
import { auth, db } from './firebase';

// Chỉ nạp module này bằng import() để Firebase không nằm trong gói JS đầu trang.
const COLLECTION_POINTS = 'm2s_user_points';

export const getCurrentUser = () => auth.currentUser;

export async function readPoints(uid: string): Promise<DocumentData | null> {
  const snap = await getDoc(doc(db, COLLECTION_POINTS, uid));
  return snap.exists() ? snap.data() : null;
}

export async function writePoints(uid: string, data: DocumentData): Promise<void> {
  await setDoc(doc(db, COLLECTION_POINTS, uid), data, { merge: true });
}
