import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import { auth, googleProvider } from './firebase';

// Chỉ nạp module này bằng import() để Firebase không nằm trong gói JS đầu trang.
export const watchAuth = (onUser: (user: User | null) => void) => onAuthStateChanged(auth, onUser);
export const signInPopup = () => signInWithPopup(auth, googleProvider);
export const signInRedirect = () => signInWithRedirect(auth, googleProvider);
export const signOutUser = () => signOut(auth);
