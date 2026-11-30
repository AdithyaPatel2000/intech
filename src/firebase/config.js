import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDZuSvAiOBtcQjP7Bhv6fIiiZAV7dlFCww',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'intech-15962.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'intech-15962',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'intech-15962.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '721801619054',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:721801619054:web:ca118bdd6f97ea80eca87f',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-5CL8X2PFLF',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export let analytics = null;
if (typeof window !== 'undefined') {
  isSupported()
    .then((yes) => {
      if (yes) analytics = getAnalytics(app);
    })
    .catch(() => {});
}
