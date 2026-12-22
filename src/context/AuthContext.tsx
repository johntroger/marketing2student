import { tx } from '../i18n/i18nService';
import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { syncPointsFromFirestore } from '../services/vnePointsService';
import { firstRender } from '../utils/firstRender';

const loadAuth = () => import('../services/firebaseAuthClient');

// Chờ trang đầu hiện nội dung và trình duyệt rảnh rồi mới tải Firebase.
async function whenPageIdle(): Promise<void> {
  await firstRender;
  await new Promise<void>((resolve) => {
    if ('requestIdleCallback' in window) window.requestIdleCallback(() => resolve(), { timeout: 2000 });
    else setTimeout(resolve, 300);
  });
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signInWithGoogle: async () => {},
  logout: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe = () => {};
    whenPageIdle()
      .then(() => (cancelled ? null : loadAuth()))
      .then((client) => {
        if (cancelled || !client) return;
        unsubscribe = client.watchAuth((currentUser) => {
          setUser(currentUser);
          setLoading(false);
          if (currentUser) {
            void syncPointsFromFirestore(currentUser.uid);
          }
        });
      })
      .catch((error) => {
        console.warn('Firebase Auth load error:', error);
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  const signInWithGoogle = async () => {
    try {
      const { signInPopup } = await loadAuth();
      await signInPopup();
    } catch (error: any) {
      console.warn('Google Sign-In Popup Warning/Error:', error);
      if (error.code === 'auth/popup-blocked') {
        const { signInRedirect } = await loadAuth();
        await signInRedirect();
      } else if (error.code !== 'auth/popup-closed-by-user') {
        alert(`${tx({ vi: 'Đăng nhập Google', en: 'Google Sign-In', zh: 'Google 登录' })}: ${error.message}`);
      }
    }
  };

  const logout = async () => {
    try {
      const { signOutUser } = await loadAuth();
      await signOutUser();
    } catch (error) {
      console.error('Sign Out Error:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
