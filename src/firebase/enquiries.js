import {
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  query,
  orderBy,
  doc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './config';

const LOCAL_STORAGE_KEY = 'intech_enquiries_fallback';

/**
 * Submit a customer, quote, or dealership enquiry to Firestore.
 * Falls back gracefully to localStorage if Firebase is unavailable.
 */
export async function submitEnquiry(payload) {
  const record = {
    ...payload,
    createdAtIso: new Date().toISOString(),
    status: 'new',
  };

  if (isFirebaseConfigured && db) {
    const docRef = await addDoc(collection(db, 'enquiries'), {
      ...record,
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id, mode: 'firebase', ...record };
  }

  const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
  const id = `demo-${Date.now()}`;
  const saved = { id, mode: 'demo', ...record };
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([saved, ...existing]));
  return saved;
}

/**
 * Fetch enquiries for the Admin Panel (Firestore when configured, localStorage otherwise).
 */
export async function fetchEnquiries() {
  if (isFirebaseConfigured && db) {
    const q = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }
  return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
}

export async function updateEnquiryStatus(id, status) {
  if (isFirebaseConfigured && db) {
    await updateDoc(doc(db, 'enquiries', id), { status });
  }
}

export async function deleteEnquiry(id) {
  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, 'enquiries', id));
  }
}
