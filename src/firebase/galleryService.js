import {
  collection,
  getDocs,
  doc,
  setDoc,
  deleteDoc,
  serverTimestamp,
  onSnapshot,
} from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { db, storage, isFirebaseConfigured } from './config';
import { DEFAULT_GALLERY_ITEMS } from '../data/galleryDefaults';

export async function fetchGalleryItems() {
  if (!isFirebaseConfigured || !db) return DEFAULT_GALLERY_ITEMS;
  try {
    const snap = await getDocs(collection(db, 'gallery'));
    if (snap.empty) return DEFAULT_GALLERY_ITEMS;
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch {
    return DEFAULT_GALLERY_ITEMS;
  }
}

export function subscribeGalleryItems(callback, onError) {
  if (!isFirebaseConfigured || !db) {
    callback(DEFAULT_GALLERY_ITEMS);
    return () => {};
  }
  return onSnapshot(
    collection(db, 'gallery'),
    (snap) => {
      if (snap.empty) {
        callback(DEFAULT_GALLERY_ITEMS);
      } else {
        callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      }
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function saveGalleryItem(item) {
  const id =
    item.id ||
    `${item.mediaType || 'media'}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const record = {
    id,
    title: (item.title || '').trim(),
    description: (item.description || '').trim(),
    category: item.category || 'ETP & Water Lab',
    mediaType: item.mediaType || 'photo',
    url: (item.url || '').trim(),
    posterUrl: item.posterUrl || '',
    tileSize: item.tileSize || 'square',
    duration: item.duration || '',
    updatedAt: new Date().toISOString(),
  };
  await setDoc(
    doc(db, 'gallery', id),
    { ...record, serverUpdatedAt: serverTimestamp() },
    { merge: true }
  );
  return record;
}

export async function deleteGalleryItem(id) {
  await deleteDoc(doc(db, 'gallery', id));
}

export async function seedDefaultGallery() {
  for (const item of DEFAULT_GALLERY_ITEMS) {
    await setDoc(
      doc(db, 'gallery', item.id),
      { ...item, updatedAt: new Date().toISOString() },
      { merge: true }
    );
  }
  return DEFAULT_GALLERY_ITEMS;
}

/**
 * Compress an image file client-side before uploading to Firebase Storage.
 */
export function compressImageFile(file, maxWidth = 1400, quality = 0.82) {
  return new Promise((resolve) => {
    if (!file.type.startsWith('image/')) {
      resolve(file);
      return;
    }
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width, height } = img;
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(new File([blob], file.name.replace(/\.[^.]+$/, '.jpg'), { type: 'image/jpeg' }));
          } else {
            resolve(file);
          }
        },
        'image/jpeg',
        quality
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });
}

/**
 * Upload a file (photo or video) to Firebase Storage and return its download URL.
 */
export function uploadMediaToStorage(file, folder = 'gallery', onProgress) {
  return new Promise((resolve, reject) => {
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const storageRef = ref(storage, `${folder}/${safeName}`);
    const task = uploadBytesResumable(storageRef, file);

    task.on(
      'state_changed',
      (snapshot) => {
        if (onProgress && snapshot.totalBytes > 0) {
          onProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100));
        }
      },
      (error) => reject(error),
      async () => {
        const downloadUrl = await getDownloadURL(task.snapshot.ref);
        resolve(downloadUrl);
      }
    );
  });
}

