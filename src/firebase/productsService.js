import {
  collection,
  getDocs,
  doc,
  setDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './config';
import { PRODUCTS as DEFAULT_PRODUCTS, sortProductsByCategory } from '../data/productsData';

const slugify = (code) =>
  code
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export async function fetchProductsList() {
  if (!isFirebaseConfigured || !db) return DEFAULT_PRODUCTS;
  try {
    const snap = await getDocs(collection(db, 'products'));
    if (snap.empty) return DEFAULT_PRODUCTS;
    return sortProductsByCategory(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  } catch {
    return DEFAULT_PRODUCTS;
  }
}

export async function saveProductItem(product) {
  const id = product.id || slugify(product.code);
  const record = {
    code: product.code.trim(),
    categoryId: product.categoryId,
    subCategory: product.subCategory.trim(),
    application: product.application.trim(),
    summary: product.summary.trim(),
    updatedAt: new Date().toISOString(),
  };
  await setDoc(doc(db, 'products', id), { ...record, serverUpdatedAt: serverTimestamp() }, { merge: true });
  return { id, ...record };
}

export async function deleteProductItem(id) {
  await deleteDoc(doc(db, 'products', id));
}

export async function seedAllDefaultProducts() {
  for (const p of DEFAULT_PRODUCTS) {
    const id = slugify(p.code);
    await setDoc(
      doc(db, 'products', id),
      { ...p, id, updatedAt: new Date().toISOString() },
      { merge: true }
    );
  }
  return DEFAULT_PRODUCTS.map((p) => ({ ...p, id: slugify(p.code) }));
}

