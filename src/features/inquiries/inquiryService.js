import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
  arrayUnion,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../../lib/firebase';
import { DEMO_STORAGE_KEYS } from '../../lib/constants';
import { SAMPLE_INQUIRIES } from '../../lib/sampleData';

const COLLECTION_NAME = 'inquiries';

function readDemoInquiries() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEYS.inquiries);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore corrupted data
  }
  localStorage.setItem(DEMO_STORAGE_KEYS.inquiries, JSON.stringify(SAMPLE_INQUIRIES));
  return [...SAMPLE_INQUIRIES];
}

function writeDemoInquiries(items) {
  localStorage.setItem(DEMO_STORAGE_KEYS.inquiries, JSON.stringify(items));
}

function normalizeDoc(snap) {
  return { id: snap.id, ...snap.data() };
}

export async function submitInquiry({
  propertyId = null,
  propertyTitleSnapshot = 'General Inquiry',
  customer,
  message,
  preferredContactMethod = 'phone',
  source = 'contact_page',
}) {
  const base = {
    propertyId: propertyId || null,
    propertyTitleSnapshot: propertyTitleSnapshot || 'General Inquiry',
    customer: {
      name: customer.name.trim(),
      email: customer.email.trim().toLowerCase(),
      phone: customer.phone.trim(),
    },
    message: message.trim(),
    preferredContactMethod,
    status: 'new',
    priority: 'normal',
    assignedTo: null,
    internalNotes: [],
    lastContactedAt: null,
    source,
  };

  if (!isFirebaseConfigured) {
    const now = new Date().toISOString();
    const record = {
      id: `inq-${Date.now().toString().slice(-6)}`,
      ...base,
      createdAt: now,
      updatedAt: now,
    };
    const all = readDemoInquiries();
    writeDemoInquiries([record, ...all]);
    return record;
  }

  const docData = {
    ...base,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  const createdRef = await addDoc(collection(db, COLLECTION_NAME), docData);
  return { id: createdRef.id, ...docData };
}

export async function fetchAllInquiries() {
  if (!isFirebaseConfigured) {
    return readDemoInquiries().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(normalizeDoc);
}

export async function fetchInquiryById(inquiryId) {
  if (!inquiryId) return null;
  if (!isFirebaseConfigured) {
    return readDemoInquiries().find((i) => i.id === inquiryId) || null;
  }
  const snap = await getDoc(doc(db, COLLECTION_NAME, inquiryId));
  return snap.exists() ? normalizeDoc(snap) : null;
}

export async function updateInquiry(inquiryId, patch) {
  if (!isFirebaseConfigured) {
    const all = readDemoInquiries();
    const idx = all.findIndex((i) => i.id === inquiryId);
    if (idx === -1) throw new Error('Inquiry not found.');
    const next = {
      ...all[idx],
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    all[idx] = next;
    writeDemoInquiries(all);
    return next;
  }

  await updateDoc(doc(db, COLLECTION_NAME, inquiryId), {
    ...patch,
    updatedAt: serverTimestamp(),
  });
  return fetchInquiryById(inquiryId);
}

export async function addInquiryNote(inquiryId, text, author = 'Admin') {
  const note = {
    id: `note-${Date.now()}`,
    text: text.trim(),
    author,
    createdAt: new Date().toISOString(),
  };

  if (!isFirebaseConfigured) {
    const all = readDemoInquiries();
    const idx = all.findIndex((i) => i.id === inquiryId);
    if (idx === -1) throw new Error('Inquiry not found.');
    const notes = Array.isArray(all[idx].internalNotes) ? all[idx].internalNotes : [];
    all[idx] = {
      ...all[idx],
      internalNotes: [...notes, note],
      updatedAt: new Date().toISOString(),
    };
    writeDemoInquiries(all);
    return all[idx];
  }

  await updateDoc(doc(db, COLLECTION_NAME, inquiryId), {
    internalNotes: arrayUnion(note),
    updatedAt: serverTimestamp(),
  });
  return fetchInquiryById(inquiryId);
}

export async function deleteInquiry(inquiryId) {
  if (!isFirebaseConfigured) {
    const next = readDemoInquiries().filter((i) => i.id !== inquiryId);
    writeDemoInquiries(next);
    return true;
  }
  await deleteDoc(doc(db, COLLECTION_NAME, inquiryId));
  return true;
}
