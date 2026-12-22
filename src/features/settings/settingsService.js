import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../../lib/firebase';
import { DEFAULT_BUSINESS_SETTINGS, DEMO_STORAGE_KEYS } from '../../lib/constants';

export async function fetchBusinessSettings() {
  if (!isFirebaseConfigured) {
    try {
      const raw = localStorage.getItem(DEMO_STORAGE_KEYS.settings);
      if (raw) return { ...DEFAULT_BUSINESS_SETTINGS, ...JSON.parse(raw) };
    } catch {
      // ignore invalid JSON
    }
    return { ...DEFAULT_BUSINESS_SETTINGS };
  }

  try {
    const snap = await getDoc(doc(db, 'businessSettings', 'public'));
    if (snap.exists()) {
      return { ...DEFAULT_BUSINESS_SETTINGS, ...snap.data() };
    }
  } catch {
    // Fallback to defaults if doc has not yet been seeded
  }
  return { ...DEFAULT_BUSINESS_SETTINGS };
}

export async function saveBusinessSettings(settings) {
  const payload = {
    ...DEFAULT_BUSINESS_SETTINGS,
    ...settings,
    social: {
      ...DEFAULT_BUSINESS_SETTINGS.social,
      ...(settings.social || {}),
    },
  };

  if (!isFirebaseConfigured) {
    localStorage.setItem(DEMO_STORAGE_KEYS.settings, JSON.stringify(payload));
    return payload;
  }

  await setDoc(
    doc(db, 'businessSettings', 'public'),
    { ...payload, updatedAt: serverTimestamp() },
    { merge: true },
  );
  return payload;
}
