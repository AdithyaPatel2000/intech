import { useState, useEffect } from 'react';
import { User, KeyRound, Save, CheckCircle2, AlertCircle, ShieldCheck, Mail, Phone, BadgeCheck } from 'lucide-react';
import { auth } from '../../firebase/config';
import {
  getAdminProfile,
  saveAdminProfile,
  updateAdminCredentials,
  subscribeToAuth,
} from '../../firebase/authService';
import { isValidEmail, isValidPhone } from '../../utils/validation';

export default function AdminProfileTab() {
  const [user, setUser] = useState(auth?.currentUser || null);
  const [profile, setProfile] = useState({
    displayName: '',
    roleTitle: 'Super Admin',
    phone: '',
    email: '',
  });
  const [profileStatus, setProfileStatus] = useState({ type: '', text: '' });
  const [savingProfile, setSavingProfile] = useState(false);

  const [credForm, setCredForm] = useState({
    currentPassword: '',
    newEmail: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [credStatus, setCredStatus] = useState({ type: '', text: '' });
  const [savingCreds, setSavingCreds] = useState(false);

  useEffect(() => {
    const loadUser = async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const data = await getAdminProfile(currentUser);
        if (data) {
          setProfile({
            displayName: data.displayName || '',
            roleTitle: data.roleTitle || 'Super Admin',
            phone: data.phone || '',
            email: data.email || currentUser.email || '',
          });
          setCredForm((prev) => ({
            ...prev,
            newEmail: data.email || currentUser.email || '',
          }));
        }
      }
    };
    if (auth?.currentUser) loadUser(auth.currentUser);
    const unsub = subscribeToAuth(loadUser);
    return () => unsub();
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setProfileStatus({ type: '', text: '' });
    if (!(profile.displayName || '').trim() || profile.displayName.trim().length < 2) {
      setProfileStatus({ type: 'error', text: 'Display name must be at least 2 characters.' });
      return;
    }
    if ((profile.phone || '').trim() && !isValidPhone(profile.phone)) {
      setProfileStatus({ type: 'error', text: 'Enter a valid 10–15 digit contact phone number.' });
      return;
    }
    setSavingProfile(true);
    try {
      const updated = await saveAdminProfile({
        displayName: profile.displayName,
        phone: profile.phone,
        roleTitle: profile.roleTitle,
      });
      setProfile((prev) => ({ ...prev, ...updated }));
      setProfileStatus({
        type: 'success',
        text: 'Administrator profile saved to Firebase Auth & Firestore `admin` collection.',
      });
    } catch (err) {
      setProfileStatus({ type: 'error', text: err.message || 'Failed to update profile.' });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleUpdateCredentials = async (e) => {
    e.preventDefault();
    setCredStatus({ type: '', text: '' });

    const targetEmail = credForm.newEmail.trim();
    const isChangingEmail = Boolean(targetEmail && targetEmail !== (user?.email || ''));
    const isChangingPassword = Boolean(credForm.newPassword);

    if (!isChangingEmail && !isChangingPassword) {
      setCredStatus({
        type: 'error',
        text: 'Please modify your login email or enter a new password to update.',
      });
      return;
    }

    if (isChangingEmail && !isValidEmail(targetEmail)) {
      setCredStatus({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    if (!(credForm.currentPassword || '').trim()) {
      setCredStatus({
        type: 'error',
        text: 'Current password is required to verify your identity.',
      });
      return;
    }

    if (isChangingPassword && credForm.newPassword.length < 6) {
      setCredStatus({
        type: 'error',
        text: 'New password must be at least 6 characters long.',
      });
      return;
    }

    if (isChangingPassword && credForm.newPassword !== credForm.confirmPassword) {
      setCredStatus({
        type: 'error',
        text: 'New password and confirmation password do not match.',
      });
      return;
    }

    setSavingCreds(true);
    try {
      const result = await updateAdminCredentials({
        currentPassword: credForm.currentPassword,
        newEmail: targetEmail,
        newPassword: credForm.newPassword,
      });

      const parts = [];
      if (result.emailMessage) parts.push(result.emailMessage);
      if (result.passwordUpdated) parts.push('Login password updated in Firebase Authentication.');

      setProfile((prev) => ({ ...prev, email: result.email || prev.email }));
      setCredForm({
        currentPassword: '',
        newEmail: result.email || targetEmail,
        newPassword: '',
        confirmPassword: '',
      });
      setCredStatus({
        type: 'success',
        text: parts.join(' ') || 'Credentials updated in Firebase Authentication & synced to Firestore.',
      });
    } catch (err) {
      setCredStatus({ type: 'error', text: err.message || 'Could not update credentials.' });
    } finally {
      setSavingCreds(false);
    }
  };

  return (
    <div style={{ maxWidth: '880px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Card 1: Administrator Profile */}
      <form
        onSubmit={handleSaveProfile}
        style={{ background: '#ffffff', borderRadius: '20px', padding: '26px', border: '1px solid #e2e8f0' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <User size={20} color="#0284c7" />
          <h2 className="font-display" style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
            Administrator Profile (`admin` Collection)
          </h2>
        </div>

        {profileStatus.text && <StatusBanner status={profileStatus} />}

        <div className="grid-2" style={{ gap: '14px' }}>
          <div>
            <label style={lbl}>Display Name</label>
            <input
              value={profile.displayName}
              onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
              placeholder="Super Admin"
              style={inp}
            />
          </div>
          <div>
            <label style={lbl}>Role Title</label>
            <div style={{ position: 'relative' }}>
              <BadgeCheck size={16} color="#64748b" style={iconPos} />
              <input
                value={profile.roleTitle}
                onChange={(e) => setProfile({ ...profile, roleTitle: e.target.value })}
                placeholder="Super Admin"
                style={{ ...inp, paddingLeft: '36px' }}
              />
            </div>
          </div>
          <div>
            <label style={lbl}>Contact Phone</label>
            <div style={{ position: 'relative' }}>
              <Phone size={16} color="#64748b" style={iconPos} />
              <input
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                placeholder="+91 98495 52922"
                style={{ ...inp, paddingLeft: '36px' }}
              />
            </div>
          </div>
          <div>
            <label style={lbl}>Current Login Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} color="#64748b" style={iconPos} />
              <input value={profile.email} disabled style={{ ...inp, paddingLeft: '36px', background: '#f1f5f9', color: '#64748b' }} />
            </div>
          </div>
        </div>

        <div style={{ marginTop: '14px', fontSize: '0.78rem', color: '#64748b' }}>
          Firebase Auth UID: <span className="font-mono">{user?.uid}</span>
        </div>

        <div style={{ marginTop: '18px' }}>
          <button type="submit" disabled={savingProfile} className="btn-primary" style={{ minHeight: '42px' }}>
            <Save size={16} />
            <span>{savingProfile ? 'Saving...' : 'Save Profile'}</span>
          </button>
        </div>
      </form>

      {/* Card 2: Login Email & Password Change */}
      <form
        onSubmit={handleUpdateCredentials}
        style={{ background: '#ffffff', borderRadius: '20px', padding: '26px', border: '1px solid #e2e8f0' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <KeyRound size={20} color="#0284c7" />
          <h2 className="font-display" style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
            Change Login Email &amp; Password
          </h2>
        </div>
        <p style={{ fontSize: '0.86rem', color: '#64748b', marginBottom: '18px' }}>
          Updates your Firebase Authentication sign-in credentials and syncs the new email to Firestore `admin` collection.
        </p>

        {credStatus.text && <StatusBanner status={credStatus} />}

        <div className="grid-2" style={{ gap: '14px' }}>
          <div>
            <label style={lbl}>Current Password (recommended for security)</label>
            <input
              type="password"
              value={credForm.currentPassword}
              onChange={(e) => setCredForm({ ...credForm, currentPassword: e.target.value })}
              placeholder="Enter current password"
              style={inp}
            />
          </div>
          <div>
            <label style={lbl}>Login Email</label>
            <input
              type="email"
              value={credForm.newEmail}
              onChange={(e) => setCredForm({ ...credForm, newEmail: e.target.value })}
              placeholder="superadmin@gmail.com"
              style={inp}
            />
          </div>
          <div>
            <label style={lbl}>New Password (min 6 chars)</label>
            <input
              type="password"
              value={credForm.newPassword}
              onChange={(e) => setCredForm({ ...credForm, newPassword: e.target.value })}
              placeholder="Leave blank to keep current password"
              style={inp}
            />
          </div>
          <div>
            <label style={lbl}>Confirm New Password</label>
            <input
              type="password"
              value={credForm.confirmPassword}
              onChange={(e) => setCredForm({ ...credForm, confirmPassword: e.target.value })}
              placeholder="Re-enter new password"
              style={inp}
            />
          </div>
        </div>

        <div style={{ marginTop: '18px' }}>
          <button type="submit" disabled={savingCreds} className="btn-primary" style={{ minHeight: '42px' }}>
            <ShieldCheck size={16} />
            <span>{savingCreds ? 'Updating Credentials...' : 'Update Email & Password'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

function StatusBanner({ status }) {
  const ok = status.type === 'success';
  return (
    <div
      style={{
        padding: '11px 14px',
        borderRadius: '10px',
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '0.86rem',
        fontWeight: 600,
        background: ok ? '#ecfdf5' : '#fef2f2',
        border: `1px solid ${ok ? '#a7f3d0' : '#fecaca'}`,
        color: ok ? '#065f46' : '#dc2626',
      }}
    >
      {ok ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
      <span>{status.text}</span>
    </div>
  );
}

const lbl = { display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#334155', marginBottom: '6px' };
const inp = { width: '100%', padding: '12px 15px', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#f8fafc', fontFamily: 'inherit', fontSize: '0.96rem', lineHeight: 1.5 };
const iconPos = { position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' };

