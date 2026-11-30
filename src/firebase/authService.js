import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  updateEmail,
  verifyBeforeUpdateEmail,
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
} from 'firebase/auth';
import { doc, getDoc, setDoc, deleteField, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './config';

export const ADMIN_PROFILE_UPDATED_EVENT = 'intech-admin-profile-updated';

const mapAuthError = (error) => {
  const code = error?.code || '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password. Please check your credentials.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please wait a few minutes and try again.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters long.';
    case 'auth/email-already-in-use':
      return 'That email address is already registered to another account.';
    case 'auth/requires-recent-login':
      return 'For security, please enter your Current Password below (or sign out and sign in again) to update email/password.';
    case 'auth/operation-not-allowed':
      return 'Verification email required by Firebase settings for email updates.';
    default:
      return error?.message || 'Authentication failed. Please try again.';
  }
};

const notifyProfileUpdated = (data) => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(ADMIN_PROFILE_UPDATED_EVENT, { detail: data }));
  }
};

export const subscribeToAuth = (callback) => onAuthStateChanged(auth, callback);

export const signInAdmin = async (email, password) => {
  try {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    return cred.user;
  } catch (err) {
    throw new Error(mapAuthError(err));
  }
};

export const signOutAdmin = async () => {
  await signOut(auth);
};

export const getAdminProfile = async (user) => {
  if (!user) return null;
  const defaults = {
    uid: user.uid,
    email: user.email || '',
    displayName: user.displayName || 'Super Admin',
    phone: '+91 98495 52922',
    roleTitle: 'Super Admin',
    role: 'superadmin',
  };

  try {
    const ref = doc(db, 'admin', user.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const merged = {
        ...defaults,
        ...snap.data(),
        email: user.email || snap.data().email || defaults.email,
        displayName: user.displayName || snap.data().displayName || snap.data().name || defaults.displayName,
      };
      notifyProfileUpdated(merged);
      return merged;
    }
    await setDoc(ref, { ...defaults, createdAt: serverTimestamp() }, { merge: true });
    return defaults;
  } catch {
    return defaults;
  }
};

export const saveAdminProfile = async ({ displayName, phone, roleTitle }) => {
  const user = auth.currentUser;
  if (!user) throw new Error('No authenticated administrator session found.');

  const cleanName = (displayName || '').trim() || 'Super Admin';
  const cleanPhone = (phone || '').trim();
  const cleanRole = (roleTitle || '').trim() || 'Super Admin';

  try {
    if (cleanName !== user.displayName) {
      await updateProfile(user, { displayName: cleanName });
    }
    const payload = {
      uid: user.uid,
      email: user.email || '',
      displayName: cleanName,
      name: cleanName,
      phone: cleanPhone,
      roleTitle: cleanRole,
      role: 'superadmin',
      updatedAt: new Date().toISOString(),
    };
    await setDoc(doc(db, 'admin', user.uid), payload, { merge: true });
    notifyProfileUpdated(payload);
    return payload;
  } catch (err) {
    throw new Error(mapAuthError(err));
  }
};

export const updateAdminCredentials = async ({ currentPassword, newEmail, newPassword }) => {
  const user = auth.currentUser;
  if (!user || !user.email) throw new Error('No authenticated administrator session found.');

  try {
    // Re-authenticate if currentPassword is provided (prevents auth/requires-recent-login)
    if (currentPassword) {
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);
    }

    const cleanEmail = (newEmail || '').trim();
    let emailMessage = '';
    let verificationSent = false;
    let updatedEmail = user.email;
    let pendingEmail = null;

    if (cleanEmail && cleanEmail !== user.email) {
      try {
        await updateEmail(user, cleanEmail);
        await user.reload();
        updatedEmail = auth.currentUser?.email || cleanEmail;
        emailMessage = `Login email updated to ${updatedEmail} in Firebase Authentication & Firestore.`;
      } catch (emailErr) {
        if (emailErr?.code === 'auth/operation-not-allowed') {
          await verifyBeforeUpdateEmail(user, cleanEmail);
          verificationSent = true;
          pendingEmail = cleanEmail;
          emailMessage = `Verification link sent to ${cleanEmail}. Open the link in your inbox to complete switching your sign-in email.`;
        } else {
          throw emailErr;
        }
      }
    }

    let passwordUpdated = false;
    if (newPassword) {
      await updatePassword(user, newPassword);
      passwordUpdated = true;
    }

    const adminUpdate = {
      uid: user.uid,
      email: updatedEmail,
      updatedAt: new Date().toISOString(),
      ...(pendingEmail ? { pendingEmail } : { pendingEmail: deleteField() }),
    };
    await setDoc(doc(db, 'admin', user.uid), adminUpdate, { merge: true });
    notifyProfileUpdated(adminUpdate);

    return {
      email: updatedEmail,
      emailMessage,
      verificationSent,
      passwordUpdated,
    };
  } catch (err) {
    throw new Error(mapAuthError(err));
  }
};

