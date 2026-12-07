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
  onSnapshot,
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
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel('intech-live-sync');
      ch.postMessage({ type: 'ENQUIRY_SUBMITTED' });
      ch.close();
    }
    return { id: docRef.id, mode: 'firebase', ...record };
  }

  const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
  const id = `demo-${Date.now()}`;
  const saved = { id, mode: 'demo', ...record };
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([saved, ...existing]));
  if (typeof BroadcastChannel !== 'undefined') {
    const ch = new BroadcastChannel('intech-live-sync');
    ch.postMessage({ type: 'ENQUIRY_SUBMITTED' });
    ch.close();
  }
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

/**
 * Real-time subscription to enquiries for the Admin Panel.
 */
export function subscribeEnquiries(callback, onError) {
  if (isFirebaseConfigured && db) {
    const q = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'));
    return onSnapshot(
      q,
      (snap) => {
        callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
      (err) => {
        if (onError) onError(err);
      }
    );
  }

  callback(JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]'));
  let ch = null;
  if (typeof BroadcastChannel !== 'undefined') {
    ch = new BroadcastChannel('intech-live-sync');
    ch.onmessage = (e) => {
      if (e?.data?.type === 'ENQUIRY_SUBMITTED') {
        callback(JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]'));
      }
    };
  }
  return () => {
    if (ch) ch.close();
  };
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
