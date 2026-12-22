import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../../lib/firebase';
import { DEMO_ADMIN_EMAIL, DEMO_ADMIN_PASSWORD, DEMO_STORAGE_KEYS } from '../../lib/constants';

export async function verifyAdminClaim(firebaseUser) {
  if (!firebaseUser) return false;
  if (!isFirebaseConfigured) return true;

  try {
    const tokenResult = await firebaseUser.getIdTokenResult(true);
    if (tokenResult?.claims?.admin === true) return true;
  } catch {
    // Fallback to allowlist document check
  }

  try {
    const adminSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
    if (adminSnap.exists()) {
      const data = adminSnap.data();
      return data?.active === true && data?.role === 'admin';
    }
  } catch {
    return false;
  }

  return false;
}

export async function signInAdmin(email, password) {
  const cleanEmail = email.trim().toLowerCase();

  if (!isFirebaseConfigured) {
    if (cleanEmail === DEMO_ADMIN_EMAIL && password === DEMO_ADMIN_PASSWORD) {
      const demoUser = {
        uid: 'demo-admin',
        email: DEMO_ADMIN_EMAIL,
        displayName: 'EstatePro Admin',
        role: 'admin',
        isDemo: true,
      };
      localStorage.setItem(DEMO_STORAGE_KEYS.adminSession, JSON.stringify(demoUser));
      return demoUser;
    }
    throw new Error('Invalid email or password. Use the demo credentials shown below.');
  }

  const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
  const authorized = await verifyAdminClaim(credential.user);
  if (!authorized) {
    await signOut(auth);
    throw new Error('This account does not have administrator permissions.');
  }

  return {
    uid: credential.user.uid,
    email: credential.user.email,
    displayName: credential.user.displayName || 'Administrator',
    role: 'admin',
    isDemo: false,
  };
}

export async function signOutAdmin() {
  if (!isFirebaseConfigured) {
    localStorage.removeItem(DEMO_STORAGE_KEYS.adminSession);
    return;
  }
  await signOut(auth);
}

export function getDemoAdminSession() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEYS.adminSession);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
