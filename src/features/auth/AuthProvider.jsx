import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../../lib/firebase';
import { AuthContext } from './authContext';
import {
  getDemoAdminSession,
  signInAdmin,
  signOutAdmin,
  verifyAdminClaim,
} from './authService';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      const demo = getDemoAdminSession();
      setUser(demo);
      setIsAdmin(Boolean(demo));
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      const authorized = await verifyAdminClaim(firebaseUser);
      if (authorized) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName || 'Administrator',
          role: 'admin',
          isDemo: false,
        });
        setIsAdmin(true);
      } else {
        setUser(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = useCallback(async (email, password) => {
    const adminUser = await signInAdmin(email, password);
    setUser(adminUser);
    setIsAdmin(true);
    return adminUser;
  }, []);

  const logout = useCallback(async () => {
    await signOutAdmin();
    setUser(null);
    setIsAdmin(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        isAuthenticated: Boolean(user && isAdmin),
        loading,
        isFirebaseConfigured,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
