import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage, isFirebaseConfigured } from '../../lib/firebase';
import { DEMO_STORAGE_KEYS, PUBLIC_ELIGIBLE_STATUSES } from '../../lib/constants';
import { SAMPLE_PROPERTIES } from '../../lib/sampleData';
import { slugify } from '../../utils/validators';
import { isPublicProperty } from './propertyUtils';

const COLLECTION_NAME = 'properties';

function readDemoProperties() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEYS.properties);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore corrupted local storage and reseed
  }
  localStorage.setItem(DEMO_STORAGE_KEYS.properties, JSON.stringify(SAMPLE_PROPERTIES));
  return [...SAMPLE_PROPERTIES];
}

function writeDemoProperties(items) {
  localStorage.setItem(DEMO_STORAGE_KEYS.properties, JSON.stringify(items));
}

function normalizeDoc(snap) {
  return { id: snap.id, ...snap.data() };
}

function makeId() {
  return `prop-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export async function fetchPublicProperties() {
  if (!isFirebaseConfigured) {
    return readDemoProperties()
      .filter(isPublicProperty)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  const q = query(
    collection(db, COLLECTION_NAME),
    where('visibility', '==', 'published'),
    where('status', 'in', PUBLIC_ELIGIBLE_STATUSES),
    orderBy('createdAt', 'desc'),
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(normalizeDoc);
}

export async function fetchFeaturedProperties(limitCount = 4) {
  const published = await fetchPublicProperties();
  const featured = published.filter((p) => p.featured);
  return (featured.length > 0 ? featured : published).slice(0, limitCount);
}

export async function fetchAllPropertiesForAdmin() {
  if (!isFirebaseConfigured) {
    return readDemoProperties().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(normalizeDoc);
}

export async function fetchPropertyById(propertyId, { allowDraft = false } = {}) {
  if (!propertyId) return null;

  if (!isFirebaseConfigured) {
    const found = readDemoProperties().find((p) => p.id === propertyId || p.slug === propertyId);
    if (!found) return null;
    if (!allowDraft && !isPublicProperty(found)) return null;
    return found;
  }

  const snap = await getDoc(doc(db, COLLECTION_NAME, propertyId));
  if (!snap.exists()) return null;
  const item = normalizeDoc(snap);
  if (!allowDraft && !isPublicProperty(item)) return null;
  return item;
}

export async function createProperty(payload, userId = 'admin') {
  const cleanSlug = payload.slug?.trim() ? slugify(payload.slug) : slugify(payload.title);
  const isPublished = payload.visibility === 'published';
  const orderedImages = (payload.images || []).map((img, idx) => ({ ...img, order: idx }));

  if (!isFirebaseConfigured) {
    const now = new Date().toISOString();
    const record = {
      ...payload,
      id: makeId(),
      slug: cleanSlug,
      images: orderedImages,
      createdBy: userId,
      updatedBy: userId,
      createdAt: now,
      updatedAt: now,
      publishedAt: isPublished ? now : null,
    };
    const all = readDemoProperties();
    writeDemoProperties([record, ...all]);
    return record;
  }

  const docData = {
    ...payload,
    slug: cleanSlug,
    images: orderedImages,
    createdBy: userId,
    updatedBy: userId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    publishedAt: isPublished ? serverTimestamp() : null,
  };
  const createdRef = await addDoc(collection(db, COLLECTION_NAME), docData);
  return { id: createdRef.id, ...docData };
}

export async function updateProperty(propertyId, payload, userId = 'admin') {
  const cleanSlug = payload.slug?.trim() ? slugify(payload.slug) : payload.title ? slugify(payload.title) : undefined;
  const updates = {
    ...payload,
    ...(cleanSlug !== undefined ? { slug: cleanSlug } : {}),
    ...(Array.isArray(payload.images)
      ? { images: payload.images.map((img, idx) => ({ ...img, order: idx })) }
      : {}),
    updatedBy: userId,
  };

  if (!isFirebaseConfigured) {
    const all = readDemoProperties();
    const index = all.findIndex((p) => p.id === propertyId);
    if (index === -1) throw new Error('Property not found.');
    const prev = all[index];
    const now = new Date().toISOString();
    const next = {
      ...prev,
      ...updates,
      updatedAt: now,
      publishedAt:
        updates.visibility === 'published' ? prev.publishedAt || now : prev.publishedAt || null,
    };
    all[index] = next;
    writeDemoProperties(all);
    return next;
  }

  const refDoc = doc(db, COLLECTION_NAME, propertyId);
  const patch = {
    ...updates,
    updatedAt: serverTimestamp(),
  };
  if (updates.visibility === 'published') {
    patch.publishedAt = serverTimestamp();
  }
  await updateDoc(refDoc, patch);
  return { id: propertyId, ...patch };
}

export async function archiveProperty(propertyId, userId = 'admin') {
  return updateProperty(
    propertyId,
    { status: 'archived', visibility: 'draft', featured: false },
    userId,
  );
}

export async function togglePropertyFeatured(propertyId, featured, userId = 'admin') {
  return updateProperty(propertyId, { featured }, userId);
}

export async function deleteProperty(propertyId) {
  if (!isFirebaseConfigured) {
    const all = readDemoProperties();
    const next = all.filter((p) => p.id !== propertyId);
    writeDemoProperties(next);
    return true;
  }
  await deleteDoc(doc(db, COLLECTION_NAME, propertyId));
  return true;
}

/**
 * Upload a property image to Firebase Storage (or read as data URL in local Demo Mode).
 * Reports progress via callback (0-100).
 */
export function uploadPropertyImage(file, propertyFolder = 'drafts', onProgress) {
  if (!isFirebaseConfigured) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof onProgress === 'function') onProgress(100);
        resolve({
          url: String(reader.result),
          storagePath: '',
          alt: file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
        });
      };
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.readAsDataURL(file);
    });
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storagePath = `properties/${propertyFolder}/${Date.now()}-${safeName}`;
  const fileRef = ref(storage, storagePath);
  const task = uploadBytesResumable(fileRef, file, { contentType: file.type });

  return new Promise((resolve, reject) => {
    task.on(
      'state_changed',
      (snap) => {
        const pct = Math.round((snap.bytesTransferred / snap.totalBytes) * 100);
        if (typeof onProgress === 'function') onProgress(pct);
      },
      (err) => reject(err),
      async () => {
        try {
          const url = await getDownloadURL(task.snapshot.ref);
          resolve({
            url,
            storagePath,
            alt: file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
          });
        } catch (err) {
          reject(err);
        }
      },
    );
  });
}

export async function deletePropertyImageAsset(storagePath) {
  if (!isFirebaseConfigured || !storagePath) return;
  try {
    await deleteObject(ref(storage, storagePath));
  } catch {
    // Ignore missing object errors when removing image metadata
  }
}
