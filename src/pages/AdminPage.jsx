import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  LogOut,
  Inbox,
  FileEdit,
  Save,
  RotateCcw,
  Trash2,
  RefreshCw,
  CheckCircle2,
  Phone,
  Mail,
  ExternalLink,
  LayoutDashboard,
  Layers,
  UserCircle2,
  Database,
  CloudUpload,
  Menu,
  X,
  Plus,
  Images,
  Eye,
  EyeOff,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  signInAdmin,
  signOutAdmin,
  subscribeToAuth,
  getAdminProfile,
  ADMIN_PROFILE_UPDATED_EVENT,
} from '../firebase/authService';
import { fetchEnquiries, subscribeEnquiries, updateEnquiryStatus, deleteEnquiry } from '../firebase/enquiries';
import { useSiteContent } from '../context/SiteContentContext';
import AdminProductsTab from './admin/AdminProductsTab';
import AdminProfileTab from './admin/AdminProfileTab';
import AdminGalleryTab from './admin/AdminGalleryTab';
import MediaUploadField from '../components/MediaUploadField';
import WaterCanvas from '../components/WaterCanvas';
import SeoHead from '../components/SeoHead';
import { isValidEmail, validateSiteContentForm } from '../utils/validation';

export default function AdminPage() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [adminBadge, setAdminBadge] = useState({ displayName: '', email: '' });

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginFieldErrors, setLoginFieldErrors] = useState({});
  const [loggingIn, setLoggingIn] = useState(false);

  // Navigation & mobile drawer
  const [activeTab, setActiveTab] = useState('overview');
  const [pageSectionTab, setPageSectionTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Enquiries state
  const [enquiries, setEnquiries] = useState([]);
  const [enquiriesLoading, setEnquiriesLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');

  // Site content editor state
  const { content, products, saveContent, resetContent, syncAllToFirestore } = useSiteContent();
  const [formState, setFormState] = useState(content);
  const [contentErrors, setContentErrors] = useState({});
  const [savingContent, setSavingContent] = useState(false);
  const [saveBanner, setSaveBanner] = useState('');
  const [syncingAll, setSyncingAll] = useState(false);
  const [syncNotice, setSyncNotice] = useState('');

  useEffect(() => {
    setFormState(content);
  }, [content]);

  useEffect(() => {
    const unsub = subscribeToAuth(async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const prof = await getAdminProfile(currentUser);
        setAdminBadge({
          displayName: prof?.displayName || currentUser.displayName || 'Super Admin',
          email: prof?.email || currentUser.email || '',
        });
      } else {
        setAdminBadge({ displayName: '', email: '' });
        setEnquiries([]);
      }
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user) return undefined;
    setEnquiriesLoading(true);
    const unsubEnquiries = subscribeEnquiries(
      (list) => {
        setEnquiries(list);
        setEnquiriesLoading(false);
      },
      () => {
        setEnquiriesLoading(false);
      }
    );
    return () => unsubEnquiries();
  }, [user]);

  useEffect(() => {
    const onUpdated = (e) => {
      if (e?.detail) {
        setAdminBadge((prev) => ({
          displayName: e.detail.displayName || prev.displayName,
          email: e.detail.email || prev.email,
        }));
      }
    };
    window.addEventListener(ADMIN_PROFILE_UPDATED_EVENT, onUpdated);
    return () => window.removeEventListener(ADMIN_PROFILE_UPDATED_EVENT, onUpdated);
  }, []);

  const loadEnquiries = async () => {
    setEnquiriesLoading(true);
    try {
      const list = await fetchEnquiries();
      setEnquiries(list);
    } finally {
      setEnquiriesLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    const errs = {};
    if (!email.trim() || !isValidEmail(email)) {
      errs.email = 'Enter a valid admin email address.';
    }
    if (!password || password.length < 6) {
      errs.password = 'Password must be at least 6 characters.';
    }
    if (Object.keys(errs).length > 0) {
      setLoginFieldErrors(errs);
      return;
    }
    setLoginFieldErrors({});
    setLoggingIn(true);
    try {
      await signInAdmin(email.trim(), password);
    } catch (err) {
      setLoginError(err.message || 'Sign-in failed.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    await updateEnquiryStatus(id, status);
    setEnquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  const handleDeleteEnquiry = async (id) => {
    await deleteEnquiry(id);
    setEnquiries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSaveContent = async (e) => {
    e.preventDefault();
    const errs = validateSiteContentForm(formState);
    if (Object.keys(errs).length > 0) {
      setContentErrors(errs);
      setSaveBanner('error:Please fix the highlighted validation errors (check Contact & Locations or Brand & Footer).');
      return;
    }
    setContentErrors({});
    setSavingContent(true);
    setSaveBanner('');
    try {
      await saveContent(formState);
      setSaveBanner('All website texts, logos, images, addresses, phones, and footer details saved to Firestore.');
    } catch (err) {
      setSaveBanner(`error:${err?.message || 'Failed to save changes to Firestore.'}`);
    } finally {
      setSavingContent(false);
    }
  };

  const handleResetContent = async () => {
    setSavingContent(true);
    setSaveBanner('');
    try {
      const def = await resetContent();
      setFormState(def);
      setSaveBanner('Website content reset to original defaults.');
    } catch (err) {
      setSaveBanner(`error:${err?.message || 'Failed to reset website content.'}`);
    } finally {
      setSavingContent(false);
    }
  };

  const handleSyncAll = async () => {
    setSyncingAll(true);
    setSyncNotice('');
    try {
      const res = await syncAllToFirestore();
      setSyncNotice(`All site content & ${res.productsCount} products synced to Cloud Firestore!`);
    } catch (err) {
      setSyncNotice(`Sync failed: ${err?.message || 'Unknown Firestore error'}`);
    } finally {
      setSyncingAll(false);
    }
  };

  if (authLoading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#030b17', color: '#7dd3fc' }}>
        Loading INTECH Admin Console...
      </div>
    );
  }

  // LOGIN VIEW
  if (!user) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          position: 'relative',
          overflow: 'hidden',
          background: 'radial-gradient(circle at 20% 20%, #092b54 0%, #05162d 52%, #020813 100%)',
        }}
      >
        <SeoHead title="Admin Portal | INTECH CHEMICALS" path="/admin" noindex />
        {/* Animated Molecular Water Particles */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.5,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <WaterCanvas />
        </div>

        {/* Drifting Luminous Aurora Orbs behind Glass Card */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 36, -18, 0], y: [0, -28, 20, 0], scale: [1, 1.12, 0.96, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '14%',
            left: '22%',
            width: '340px',
            height: '340px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.34) 0%, rgba(6, 182, 212, 0) 70%)',
            filter: 'blur(24px)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -32, 24, 0], y: [0, 26, -22, 0], scale: [1, 0.94, 1.1, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            bottom: '12%',
            right: '20%',
            width: '380px',
            height: '380px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(2, 132, 199, 0.36) 0%, rgba(2, 132, 199, 0) 70%)',
            filter: 'blur(28px)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* Ultra-Glassy Login Card */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'relative',
            zIndex: 1,
            width: '100%',
            maxWidth: '435px',
            borderRadius: '28px',
            padding: '36px 30px 30px',
            color: '#ffffff',
            background: 'linear-gradient(145deg, rgba(14, 37, 68, 0.66) 0%, rgba(6, 20, 42, 0.48) 100%)',
            backdropFilter: 'blur(26px) saturate(180%)',
            WebkitBackdropFilter: 'blur(26px) saturate(180%)',
            border: '1px solid rgba(125, 211, 252, 0.28)',
            boxShadow:
              '0 32px 84px -18px rgba(2, 132, 199, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.06) inset, inset 0 1px 0 rgba(255, 255, 255, 0.24)',
            overflow: 'hidden',
          }}
        >
          {/* Specular Top Glass Edge Highlight */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              left: '12%',
              right: '12%',
              height: '2px',
              background: 'linear-gradient(90deg, transparent, rgba(125, 211, 252, 0.85), transparent)',
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '22px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <motion.img
                animate={{ boxShadow: ['0 0 0 rgba(56,189,248,0)', '0 0 22px rgba(56,189,248,0.45)', '0 0 0 rgba(56,189,248,0)'] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                src={content.companyLogoUrl || '/assets/intech-hex-badge.jpeg'}
                alt={content.companyName || 'INTECH Chemicals'}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '13px',
                  objectFit: 'cover',
                  border: '1px solid rgba(125, 211, 252, 0.38)',
                }}
              />
              <div>
                <div className="font-display" style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                  <span className="font-brand" style={{ fontWeight: 400, letterSpacing: '0.03em' }}>INTECH</span>{' '}
                  <span style={{ color: '#38bdf8' }}>ADMIN</span>
                </div>
                <div style={{ fontSize: '0.76rem', color: '#7dd3fc' }}>
                  Website &amp; Chemical Catalog Portal
                </div>
              </div>
            </div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '5px 10px',
                borderRadius: '999px',
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(52, 211, 153, 0.35)',
                color: '#6ee7b7',
                fontSize: '0.7rem',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              <ShieldCheck size={12} />
              Secured
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
          >
            <h1 className="font-display" style={{ fontSize: '1.48rem', fontWeight: 800, marginBottom: '6px' }}>
              Sign in to Control Center
            </h1>
            <p style={{ fontSize: '0.86rem', color: '#94a3b8', lineHeight: 1.55, marginBottom: '22px' }}>
              Manage website texts, logos, images, products, enquiries, and admin credentials.
            </p>
          </motion.div>

          <AnimatePresence>
            {loginError && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6 }}
                style={{
                  padding: '10px 12px',
                  borderRadius: '12px',
                  background: 'rgba(239, 68, 68, 0.18)',
                  border: '1px solid rgba(248, 113, 113, 0.45)',
                  color: '#fecaca',
                  fontSize: '0.85rem',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <AlertCircle size={15} style={{ flexShrink: 0 }} />
                <span>{loginError}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.form
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            onSubmit={handleLogin}
            noValidate
            style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}
          >
            <div>
              <label htmlFor="admin-email" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                Admin Email
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="#7dd3fc" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setLoginFieldErrors((p) => ({ ...p, email: '' })); }}
                  placeholder="Enter admin email"
                  className="dark-field-input"
                  style={{
                    ...darkInputStyle,
                    paddingLeft: '40px',
                    borderColor: loginFieldErrors.email ? '#f87171' : 'rgba(125, 211, 252, 0.26)',
                  }}
                />
              </div>
              {loginFieldErrors.email && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: '#fca5a5', fontSize: '0.76rem', marginTop: '5px' }}>
                  {loginFieldErrors.email}
                </motion.div>
              )}
            </div>

            <div>
              <label htmlFor="admin-password" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} color="#7dd3fc" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setLoginFieldErrors((p) => ({ ...p, password: '' })); }}
                  placeholder="Enter password"
                  className="dark-field-input"
                  style={{
                    ...darkInputStyle,
                    paddingLeft: '40px',
                    paddingRight: '42px',
                    borderColor: loginFieldErrors.password ? '#f87171' : 'rgba(125, 211, 252, 0.26)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label="Toggle password visibility"
                  style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: '#94a3b8' }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {loginFieldErrors.password && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: '#fca5a5', fontSize: '0.76rem', marginTop: '5px' }}>
                  {loginFieldErrors.password}
                </motion.div>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={loggingIn}
              whileHover={{ y: -2, boxShadow: '0 16px 36px -6px rgba(56, 189, 248, 0.7)' }}
              whileTap={{ scale: 0.985 }}
              className="btn-primary"
              style={{ width: '100%', marginTop: '6px', borderRadius: '14px' }}
            >
              <Lock size={16} />
              <span>{loggingIn ? 'Signing In...' : 'Sign In to Control Center'}</span>
            </motion.button>
          </motion.form>

          <div style={{ marginTop: '22px', textAlign: 'center' }}>
            <Link to="/" style={{ fontSize: '0.84rem', color: '#7dd3fc', fontWeight: 500 }}>
              ← Back to INTECH Website
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'pages', label: 'Pages, Texts & Footer', icon: FileEdit },
    { id: 'products', label: 'Products & Formulations', icon: Layers },
    { id: 'gallery', label: 'Gallery Media', icon: Images },
    { id: 'enquiries', label: 'Enquiries Inbox', icon: Inbox, badge: enquiries.length },
    { id: 'profile', label: 'Profile & Password', icon: UserCircle2 },
  ];

  const filteredEnquiries =
    statusFilter === 'all' ? enquiries : enquiries.filter((e) => (e.status || 'new') === statusFilter);
  const newCount = enquiries.filter((e) => (e.status || 'new') === 'new').length;

  return (
    <div className="intech-admin-shell">
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(2, 8, 19, 0.6)', zIndex: 40 }}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`intech-admin-sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div style={{ padding: '18px 16px', borderBottom: '1px solid rgba(56, 189, 248, 0.16)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img
            src={content.companyLogoUrl || '/assets/intech-hex-badge.jpeg'}
            alt={content.companyName || 'INTECH'}
            style={{ width: '40px', height: '40px', borderRadius: '10px', objectFit: 'cover' }}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="font-display" style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff' }}>
              <span className="font-brand" style={{ fontWeight: 400, letterSpacing: '0.03em' }}>INTECH</span>{' '}
              <span style={{ color: '#38bdf8' }}>ADMIN</span>
            </div>
            <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Water Treatment Portal</div>
          </div>
          <button
            type="button"
            className="admin-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            style={{ background: 'transparent', border: 'none', color: '#94a3b8', display: 'none' }}
          >
            <X size={20} />
          </button>
        </div>

        <nav style={{ padding: '14px 10px', flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  width: '100%',
                  padding: '11px 14px',
                  borderRadius: '10px',
                  border: 'none',
                  textAlign: 'left',
                  fontSize: '0.9rem',
                  fontWeight: active ? 700 : 500,
                  background: active ? 'linear-gradient(135deg, #0284c7, #06b6d4)' : 'transparent',
                  color: active ? '#ffffff' : '#cbd5e1',
                  transition: 'all 0.2s ease',
                }}
              >
                <Icon size={17} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: '999px',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      background: active ? '#ffffff' : '#0284c7',
                      color: active ? '#0284c7' : '#ffffff',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div style={{ padding: '14px 12px', borderTop: '1px solid rgba(56, 189, 248, 0.14)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Link
            to="/"
            target="_blank"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '9px 12px',
              borderRadius: '10px',
              border: '1px solid rgba(125, 211, 252, 0.3)',
              color: '#e0f2fe',
              fontSize: '0.84rem',
              fontWeight: 600,
            }}
          >
            <span>View Live Website</span>
            <ExternalLink size={14} />
          </Link>
          <button
            type="button"
            onClick={signOutAdmin}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '9px 12px',
              borderRadius: '10px',
              background: 'rgba(239, 68, 68, 0.14)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              color: '#fca5a5',
              fontSize: '0.84rem',
              fontWeight: 600,
            }}
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="intech-admin-main">
        {/* Top Header Bar */}
        <header
          style={{
            background: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
            padding: '12px 24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            position: 'sticky',
            top: 0,
            zIndex: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              className="admin-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              style={{
                display: 'none',
                padding: '8px',
                borderRadius: '9px',
                border: '1px solid #cbd5e1',
                background: '#f8fafc',
                color: '#0f172a',
              }}
            >
              <Menu size={20} />
            </button>
            <span className="font-display" style={{ fontWeight: 700, fontSize: '1.02rem', color: '#0f172a' }}>
              INTECH Management Console
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '999px',
                border: '1px solid #cbd5e1',
                background: '#f8fafc',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: '#0f172a',
              }}
            >
              <UserCircle2 size={15} color="#0284c7" />
              <span>{adminBadge.displayName || adminBadge.email}</span>
            </button>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 12px',
                borderRadius: '999px',
                background: '#ecfdf5',
                border: '1px solid #a7f3d0',
                color: '#065f46',
                fontSize: '0.8rem',
                fontWeight: 700,
              }}
            >
              <Database size={13} />
              <span>Firestore Connected</span>
            </span>
          </div>
        </header>

        <main className="intech-admin-content" style={{ padding: '26px 32px', width: '100%', maxWidth: '1380px' }}>
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              <div>
                <h1 className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>
                  Admin <span className="text-gradient-brand">Control Center</span>
                </h1>
                <p style={{ color: '#475569', fontSize: '0.94rem' }}>
                  Update all website texts, contact details, footer, products, enquiries, and admin credentials—synced live with Cloud Firestore (`intech-15962`).
                </p>
              </div>

              {/* Cloud Sync Banner */}
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: '18px',
                  padding: '22px',
                  border: '1px solid #e2e8f0',
                  borderLeft: '4px solid #0284c7',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '16px',
                }}
              >
                <div>
                  <div className="font-display" style={{ fontWeight: 700, fontSize: '1.08rem', color: '#0f172a', marginBottom: '4px' }}>
                    Google Cloud Firestore Live Data
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#64748b' }}>
                    Products: <strong>{products.length}</strong> • Services: <strong>{content.services?.length || 0}</strong> • Enquiries: <strong>{enquiries.length}</strong> ({newCount} New)
                  </div>
                  {syncNotice && (
                    <div style={{ marginTop: '8px', color: '#059669', fontSize: '0.85rem', fontWeight: 600 }}>
                      ✓ {syncNotice}
                    </div>
                  )}
                </div>
                <button type="button" onClick={handleSyncAll} disabled={syncingAll} className="btn-primary">
                  <CloudUpload size={16} />
                  <span>{syncingAll ? 'Syncing...' : 'Upload All Data to Firestore'}</span>
                </button>
              </div>

              {/* KPI Cards */}
              <div className="grid-4" style={{ gap: '16px' }}>
                {[
                  { label: 'Total Formulations', val: products.length, action: () => setActiveTab('products'), cta: 'Manage Products' },
                  { label: 'Enquiries Received', val: enquiries.length, action: () => setActiveTab('enquiries'), cta: 'View Inbox' },
                  { label: 'New / Unread', val: newCount, action: () => setActiveTab('enquiries'), cta: 'Respond Now' },
                  { label: 'Services & Divisions', val: (content.services?.length || 0) + (content.industries?.length || 0), action: () => setActiveTab('pages'), cta: 'Edit Texts' },
                ].map((k) => (
                  <div
                    key={k.label}
                    onClick={k.action}
                    style={{
                      background: '#ffffff',
                      borderRadius: '18px',
                      padding: '20px',
                      border: '1px solid #e2e8f0',
                      cursor: 'pointer',
                    }}
                  >
                    <div className="font-display" style={{ fontSize: '2rem', fontWeight: 800, color: '#0284c7' }}>
                      {k.val}
                    </div>
                    <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.94rem', marginBottom: '6px' }}>{k.label}</div>
                    <div style={{ fontSize: '0.8rem', color: '#0369a1', fontWeight: 600 }}>{k.cta} →</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: COMPLETE DYNAMIC TEXTS & FOOTER EDITOR (GROUPED BY WEBSITE TAB) */}
          {activeTab === 'pages' && (
            <form onSubmit={handleSaveContent} noValidate style={{ background: '#ffffff', borderRadius: '20px', padding: '26px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
                <div>
                  <h2 className="font-display" style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>
                    Edit Website Pages, Texts &amp; Footer
                  </h2>
                  <p style={{ fontSize: '0.86rem', color: '#64748b' }}>
                    Select a website tab below to edit its live text, contact details, or footer.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={handleResetContent}
                    disabled={savingContent}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '10px 16px',
                      borderRadius: '10px',
                      border: '1px solid #cbd5e1',
                      background: '#ffffff',
                      color: '#334155',
                      fontWeight: 600,
                      fontSize: '0.86rem',
                    }}
                  >
                    <RotateCcw size={15} />
                    <span>Reset Defaults</span>
                  </button>
                  <button type="submit" disabled={savingContent} className="btn-primary">
                    <Save size={16} />
                    <span>{savingContent ? 'Saving...' : 'Save Live Changes'}</span>
                  </button>
                </div>
              </div>

              {/* Website Tab Selector */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  padding: '10px',
                  borderRadius: '14px',
                  background: '#f1f5f9',
                  marginBottom: '20px',
                }}
              >
                {[
                  { id: 'home', label: 'Home Page' },
                  { id: 'products-services', label: 'Products & Services' },
                  { id: 'about', label: 'About & Quality Policy' },
                  { id: 'quote', label: 'Quote Page' },
                  { id: 'contact', label: 'Contact & Locations' },
                  { id: 'brand-footer', label: 'Brand & Footer' },
                ].map((sec) => {
                  const active = pageSectionTab === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setPageSectionTab(sec.id)}
                      style={{
                        padding: '9px 15px',
                        borderRadius: '10px',
                        border: 'none',
                        background: active ? '#0284c7' : '#ffffff',
                        color: active ? '#ffffff' : '#334155',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        boxShadow: active ? '0 4px 12px rgba(2, 132, 199, 0.25)' : 'none',
                      }}
                    >
                      {sec.label}
                    </button>
                  );
                })}
              </div>

              {saveBanner && (
                <div
                  style={{
                    padding: '12px 16px',
                    borderRadius: '12px',
                    background: saveBanner.startsWith('error:') ? '#fef2f2' : '#ecfdf5',
                    border: saveBanner.startsWith('error:') ? '1px solid #fecaca' : '1px solid #a7f3d0',
                    color: saveBanner.startsWith('error:') ? '#991b1b' : '#065f46',
                    marginBottom: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                  }}
                >
                  {saveBanner.startsWith('error:') ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
                  <span>{saveBanner.replace(/^error:/, '')}</span>
                </div>
              )}

              {pageSectionTab === 'home' && (
                <EditorSection title="Home Hero Banner & Dealership CTA">
                  {/* Hero Background Video Selector */}
                  <div style={{ marginBottom: '18px' }}>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>
                      Hero Banner Background Video
                    </label>
                    <div className="grid-2" style={{ gap: '14px' }}>
                      {[
                        {
                          url: '/assets/hero-water-treatment.mp4',
                          label: 'Video 1 — Treatment Chamber Flow (3cf322d4)',
                        },
                        {
                          url: '/assets/treatment-plant-reel.mp4',
                          label: 'Video 2 — Industrial Water Process (e9944043)',
                        },
                      ].map((vid) => {
                        const selected = (formState.heroVideoUrl || '/assets/hero-water-treatment.mp4') === vid.url;
                        return (
                          <button
                            key={vid.url}
                            type="button"
                            onClick={() => setFormState({ ...formState, heroVideoUrl: vid.url })}
                            style={{
                              textAlign: 'left',
                              padding: '12px',
                              borderRadius: '14px',
                              border: selected ? '2px solid #0284c7' : '1px solid #cbd5e1',
                              background: selected ? '#f0f9ff' : '#ffffff',
                              boxShadow: selected ? '0 8px 20px -6px rgba(2, 132, 199, 0.28)' : 'none',
                            }}
                          >
                            <div style={{ borderRadius: '10px', overflow: 'hidden', aspectRatio: '16 / 9', width: '100%', background: '#030b17', marginBottom: '10px' }}>
                              <video
                                src={vid.url}
                                muted
                                loop
                                autoPlay
                                playsInline
                                controls
                                style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                              />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                              <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a' }}>{vid.label}</span>
                              {selected && (
                                <span
                                  style={{
                                    padding: '3px 9px',
                                    borderRadius: '999px',
                                    background: '#0284c7',
                                    color: '#ffffff',
                                    fontSize: '0.72rem',
                                    fontWeight: 700,
                                  }}
                                >
                                  ACTIVE
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid-3" style={{ gap: '14px' }}>
                    <Field label="Hero Top Badge" value={formState.heroBadge} onChange={(v) => setFormState({ ...formState, heroBadge: v })} />
                    <Field label="Hero Title Line 1" value={formState.heroTitleLine1} onChange={(v) => setFormState({ ...formState, heroTitleLine1: v })} />
                    <Field label="Hero Highlight Text" value={formState.heroTitleHighlight} onChange={(v) => setFormState({ ...formState, heroTitleHighlight: v })} />
                    <Field label="Hero Primary Button" value={formState.heroPrimaryBtn} onChange={(v) => setFormState({ ...formState, heroPrimaryBtn: v })} />
                    <Field label="Hero Secondary Button" value={formState.heroSecondaryBtn} onChange={(v) => setFormState({ ...formState, heroSecondaryBtn: v })} />
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <Field label="Hero Description" multiline value={formState.heroDescription} onChange={(v) => setFormState({ ...formState, heroDescription: v })} />
                  </div>
                  <div className="grid-2" style={{ gap: '14px', marginTop: '12px' }}>
                    <Field label="Dealership CTA Headline" value={formState.dealershipHeadline} onChange={(v) => setFormState({ ...formState, dealershipHeadline: v })} />
                    <Field label="Dealership CTA Description" multiline value={formState.dealershipDescription} onChange={(v) => setFormState({ ...formState, dealershipDescription: v })} />
                    <Field label="Hero Card Location Label" value={formState.heroCardLocation} onChange={(v) => setFormState({ ...formState, heroCardLocation: v })} />
                  </div>

                  {/* Hero Highlight Stats Cards (Editable) */}
                  <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>
                      Home Hero Stats Strip (Experience, Customers, States &amp; Formulations)
                    </div>
                    <div className="grid-2" style={{ gap: '12px' }}>
                      {(formState.stats || []).map((st, idx) => (
                        <div key={idx} style={{ padding: '12px', borderRadius: '12px', background: '#ffffff', border: '1px solid #e2e8f0' }}>
                          <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#0284c7', marginBottom: '8px' }}>
                            Stat Card {idx + 1}
                          </div>
                          <div className="grid-3" style={{ gap: '8px' }}>
                            <Field
                              label="Value"
                              value={st.value}
                              onChange={(v) => {
                                const next = [...(formState.stats || [])];
                                next[idx] = { ...next[idx], value: v };
                                setFormState({ ...formState, stats: next });
                              }}
                            />
                            <Field
                              label="Title"
                              value={st.label}
                              onChange={(v) => {
                                const next = [...(formState.stats || [])];
                                next[idx] = { ...next[idx], label: v };
                                setFormState({ ...formState, stats: next });
                              }}
                            />
                            <Field
                              label="Subtitle"
                              value={st.sub}
                              onChange={(v) => {
                                const next = [...(formState.stats || [])];
                                next[idx] = { ...next[idx], sub: v };
                                setFormState({ ...formState, stats: next });
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Custom Hero Video & Poster Upload */}
                  <div className="grid-2" style={{ gap: '14px', marginTop: '16px' }}>
                    <MediaUploadField
                      label="Custom Hero Video Upload (or URL)"
                      value={formState.heroVideoUrl}
                      defaultValue="/assets/hero-water-treatment.mp4"
                      onChange={(v) => setFormState({ ...formState, heroVideoUrl: v })}
                      accept="video/*"
                      mediaType="video"
                      folder="hero"
                      aspectHint="MP4/WebM (max 80 MB)"
                    />
                    <MediaUploadField
                      label="Hero Video Poster Image"
                      value={formState.heroPosterUrl}
                      defaultValue="/assets/water-droplet-hero.jpeg"
                      onChange={(v) => setFormState({ ...formState, heroPosterUrl: v })}
                      aspectHint="Shown while video loads"
                    />
                  </div>

                  {/* Treatment Flow Section Images & Text */}
                  <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>
                      Interactive Treatment Flow Section (Home Page)
                    </div>
                    <div className="grid-2" style={{ gap: '12px', marginBottom: '12px' }}>
                      <Field label="Section Badge" value={formState.flowSectionBadge} onChange={(v) => setFormState({ ...formState, flowSectionBadge: v })} />
                      <Field label="Section Title" value={formState.flowSectionTitle} onChange={(v) => setFormState({ ...formState, flowSectionTitle: v })} />
                    </div>
                    <Field label="Section Subtitle" multiline value={formState.flowSectionSubtitle} onChange={(v) => setFormState({ ...formState, flowSectionSubtitle: v })} />
                    <div className="grid-2" style={{ gap: '12px', marginTop: '12px' }}>
                      <MediaUploadField
                        label="Stage 1: RO & Membrane Image"
                        value={formState.flowRoImageUrl}
                        defaultValue="/assets/ro-plant.jpeg"
                        onChange={(v) => setFormState({ ...formState, flowRoImageUrl: v })}
                      />
                      <MediaUploadField
                        label="Stage 2: Boiler & Steam Image"
                        value={formState.flowBoilerImageUrl}
                        defaultValue="/assets/boiler-unit.jpeg"
                        onChange={(v) => setFormState({ ...formState, flowBoilerImageUrl: v })}
                      />
                      <MediaUploadField
                        label="Stage 3: Cooling Tower Image"
                        value={formState.flowCoolingImageUrl}
                        defaultValue="/assets/cooling-towers.jpeg"
                        onChange={(v) => setFormState({ ...formState, flowCoolingImageUrl: v })}
                      />
                      <MediaUploadField
                        label="Stage 4: ETP, STP & ZLD Image"
                        value={formState.flowEtpImageUrl}
                        defaultValue="/assets/etp-plant.jpeg"
                        onChange={(v) => setFormState({ ...formState, flowEtpImageUrl: v })}
                      />
                    </div>
                  </div>
                </EditorSection>
              )}

              {pageSectionTab === 'products-services' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <EditorSection title="Products & Services Page Headers">
                    <div className="grid-2" style={{ gap: '14px' }}>
                      <Field label="Products Page Title" value={formState.productsPageTitle} onChange={(v) => setFormState({ ...formState, productsPageTitle: v })} />
                      <Field label="Services Page Title" value={formState.servicesPageTitle} onChange={(v) => setFormState({ ...formState, servicesPageTitle: v })} />
                      <Field label="Products Page Subtitle" multiline value={formState.productsPageDescription} onChange={(v) => setFormState({ ...formState, productsPageDescription: v })} />
                      <Field label="Services Page Subtitle" multiline value={formState.servicesPageDescription} onChange={(v) => setFormState({ ...formState, servicesPageDescription: v })} />
                    </div>
                  </EditorSection>

                  <EditorSection title="Services List (Dynamic)">
                    {(formState.services || []).map((svc, idx) => (
                      <div key={idx} className="grid-2" style={{ gap: '12px', marginBottom: '10px', padding: '12px', background: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                        <Field
                          label={`Service ${idx + 1} Title`}
                          value={svc.title}
                          onChange={(v) => {
                            const next = [...formState.services];
                            next[idx] = { ...next[idx], title: v };
                            setFormState({ ...formState, services: next });
                          }}
                        />
                        <Field
                          label={`Service ${idx + 1} Description`}
                          multiline
                          rows={3}
                          value={svc.description}
                          onChange={(v) => {
                            const next = [...formState.services];
                            next[idx] = { ...next[idx], description: v };
                            setFormState({ ...formState, services: next });
                          }}
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        setFormState({
                          ...formState,
                          services: [...(formState.services || []), { title: 'New Service', description: '' }],
                        })
                      }
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '9px', border: '1px solid #cbd5e1', background: '#ffffff', fontWeight: 600, fontSize: '0.84rem' }}
                    >
                      <Plus size={14} /> Add Service
                    </button>
                  </EditorSection>

                  <EditorSection title="Services Page Facility Images & Coverage">
                    <Field
                      label="Coverage Section Headline"
                      value={formState.servicesCoverageTitle}
                      onChange={(v) => setFormState({ ...formState, servicesCoverageTitle: v })}
                    />
                    <div className="grid-2" style={{ gap: '12px', marginTop: '12px' }}>
                      <MediaUploadField
                        label="Chilling Plant Image"
                        value={formState.serviceChillerImageUrl}
                        defaultValue="/assets/chiller-plant.jpeg"
                        onChange={(v) => setFormState({ ...formState, serviceChillerImageUrl: v })}
                      />
                      <MediaUploadField
                        label="RO Plant Image"
                        value={formState.serviceRoImageUrl}
                        defaultValue="/assets/ro-plant.jpeg"
                        onChange={(v) => setFormState({ ...formState, serviceRoImageUrl: v })}
                      />
                      <MediaUploadField
                        label="Boiler System Image"
                        value={formState.serviceBoilerImageUrl}
                        defaultValue="/assets/boiler-unit.jpeg"
                        onChange={(v) => setFormState({ ...formState, serviceBoilerImageUrl: v })}
                      />
                      <MediaUploadField
                        label="Cooling Towers Image"
                        value={formState.serviceCoolingImageUrl}
                        defaultValue="/assets/cooling-towers.jpeg"
                        onChange={(v) => setFormState({ ...formState, serviceCoolingImageUrl: v })}
                      />
                    </div>
                  </EditorSection>
                </div>
              )}

              {pageSectionTab === 'about' && (
                <EditorSection title="About Us & Quality Policy">
                  <Field label="Quality Policy Quote" multiline value={formState.qualityPolicy} onChange={(v) => setFormState({ ...formState, qualityPolicy: v })} />
                  <div className="grid-2" style={{ gap: '14px', marginTop: '10px' }}>
                    <Field label="About Paragraph 1" multiline value={formState.aboutPara1} onChange={(v) => setFormState({ ...formState, aboutPara1: v })} />
                    <Field label="About Paragraph 2" multiline value={formState.aboutPara2} onChange={(v) => setFormState({ ...formState, aboutPara2: v })} />
                    <Field label="About Paragraph 3" multiline value={formState.aboutPara3} onChange={(v) => setFormState({ ...formState, aboutPara3: v })} />
                    <Field label="About Paragraph 4" multiline value={formState.aboutPara4} onChange={(v) => setFormState({ ...formState, aboutPara4: v })} />
                  </div>
                </EditorSection>
              )}

              {pageSectionTab === 'quote' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <EditorSection title="Get Quote Page Header & Pack Sizes">
                    <div className="grid-2" style={{ gap: '14px' }}>
                      <Field label="Quote Top Badge" value={formState.quotePageBadge} onChange={(v) => setFormState({ ...formState, quotePageBadge: v })} />
                      <Field label="Quote Page Title" value={formState.quotePageTitle} onChange={(v) => setFormState({ ...formState, quotePageTitle: v })} />
                    </div>
                    <Field label="Quote Page Description" multiline value={formState.quotePageDescription} onChange={(v) => setFormState({ ...formState, quotePageDescription: v })} />
                    <Field
                      label="Available Pack Sizes (one per line)"
                      multiline
                      rows={4}
                      value={(formState.quotePackSizes || []).join('\n')}
                      onChange={(v) =>
                        setFormState({
                          ...formState,
                          quotePackSizes: v.split('\n').map((s) => s.trim()).filter(Boolean),
                        })
                      }
                    />
                  </EditorSection>

                  <EditorSection title="Why Source Direct Benefits (Quote Page)">
                    {(formState.quoteBenefits || []).map((b, idx) => (
                      <div key={idx} className="grid-2" style={{ gap: '12px', marginBottom: '10px', padding: '12px', background: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                        <Field
                          label={`Benefit ${idx + 1} Title`}
                          value={b.title}
                          onChange={(v) => {
                            const next = [...(formState.quoteBenefits || [])];
                            next[idx] = { ...next[idx], title: v };
                            setFormState({ ...formState, quoteBenefits: next });
                          }}
                        />
                        <Field
                          label={`Benefit ${idx + 1} Description`}
                          value={b.desc}
                          onChange={(v) => {
                            const next = [...(formState.quoteBenefits || [])];
                            next[idx] = { ...next[idx], desc: v };
                            setFormState({ ...formState, quoteBenefits: next });
                          }}
                        />
                      </div>
                    ))}
                  </EditorSection>
                </div>
              )}

              {pageSectionTab === 'contact' && (
                <EditorSection title="Contact Details, Phones, Email & Locations">
                  <div className="grid-3" style={{ gap: '14px' }}>
                    <Field label="Contact Person *" value={formState.contactPerson} error={contentErrors.contactPerson} onChange={(v) => setFormState({ ...formState, contactPerson: v })} />
                    <Field label="Primary Phone *" value={formState.phonePrimary} error={contentErrors.phonePrimary} onChange={(v) => setFormState({ ...formState, phonePrimary: v })} />
                    <Field label="Secondary Phone" value={formState.phoneSecondary} error={contentErrors.phoneSecondary} onChange={(v) => setFormState({ ...formState, phoneSecondary: v })} />
                    <Field label="Email Address *" value={formState.email} error={contentErrors.email} onChange={(v) => setFormState({ ...formState, email: v })} />
                    <Field label="24×7 Support Label" value={formState.availability} onChange={(v) => setFormState({ ...formState, availability: v })} />
                    <Field label="Contact Page Title" value={formState.contactPageTitle} onChange={(v) => setFormState({ ...formState, contactPageTitle: v })} />
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <Field label="Contact Page Subtitle" multiline value={formState.contactPageDescription} onChange={(v) => setFormState({ ...formState, contactPageDescription: v })} />
                  </div>
                  <div className="grid-2" style={{ gap: '14px', marginTop: '12px' }}>
                    <div>
                      <Field label="Office Address Line 1" value={formState.officeAddressLine1} onChange={(v) => setFormState({ ...formState, officeAddressLine1: v })} />
                      <Field label="Office Address Line 2" value={formState.officeAddressLine2} onChange={(v) => setFormState({ ...formState, officeAddressLine2: v })} />
                      <Field label="Office Address Line 3" value={formState.officeAddressLine3} onChange={(v) => setFormState({ ...formState, officeAddressLine3: v })} />
                    </div>
                    <div>
                      <Field label="Factory Address Line 1" value={formState.factoryAddressLine1} onChange={(v) => setFormState({ ...formState, factoryAddressLine1: v })} />
                      <Field label="Factory Address Line 2" value={formState.factoryAddressLine2} onChange={(v) => setFormState({ ...formState, factoryAddressLine2: v })} />
                      <Field label="Factory Address Line 3" value={formState.factoryAddressLine3} onChange={(v) => setFormState({ ...formState, factoryAddressLine3: v })} />
                    </div>
                  </div>
                  <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>
                      Google Maps Industry Pin (Contact Page)
                    </div>
                    <div className="grid-2" style={{ gap: '14px' }}>
                      <Field
                        label="Map Card Title"
                        value={formState.mapLocationName}
                        onChange={(v) => setFormState({ ...formState, mapLocationName: v })}
                      />
                      <Field
                        label="Custom Google Maps Navigate URL (Optional)"
                        value={formState.mapDirectionsUrl}
                        onChange={(v) => setFormState({ ...formState, mapDirectionsUrl: v })}
                      />
                    </div>
                    <Field
                      label="Industry Location / Map Search Query (Used to Pin Google Map)"
                      value={formState.mapQuery}
                      onChange={(v) => setFormState({ ...formState, mapQuery: v })}
                    />
                  </div>
                </EditorSection>
              )}

              {pageSectionTab === 'brand-footer' && (
                <EditorSection title="Brand Logo, Seals, Header & Footer Details">
                  <div className="grid-3" style={{ gap: '14px', marginBottom: '16px' }}>
                    <MediaUploadField
                      label="Company Logo (Navbar & Footer)"
                      value={formState.companyLogoUrl}
                      defaultValue="/assets/intech-hex-badge.jpeg"
                      onChange={(v) => setFormState({ ...formState, companyLogoUrl: v })}
                      folder="brand"
                      aspectHint="Square PNG/JPEG"
                      error={contentErrors.companyLogoUrl}
                    />
                    <MediaUploadField
                      label="Quality Seal Badge"
                      value={formState.qualitySealUrl}
                      defaultValue="/assets/quality-seal.jpeg"
                      onChange={(v) => setFormState({ ...formState, qualitySealUrl: v })}
                      folder="brand"
                      aspectHint="Circular / Square"
                    />
                    <MediaUploadField
                      label="About Page Droplet Logo"
                      value={formState.aboutLogoUrl}
                      defaultValue="/assets/intech-droplet.png"
                      onChange={(v) => setFormState({ ...formState, aboutLogoUrl: v })}
                      folder="brand"
                      aspectHint="Transparent PNG"
                    />
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <MediaUploadField
                      label="Brand Logo Reveal Video (Home Hero Card)"
                      value={formState.brandVideoUrl}
                      defaultValue="/assets/brand-logo-reveal.mp4"
                      onChange={(v) => setFormState({ ...formState, brandVideoUrl: v })}
                      accept="video/*"
                      mediaType="video"
                      folder="brand"
                      aspectHint="16:9 MP4/WebM (max 80 MB)"
                    />
                  </div>
                  <div className="grid-3" style={{ gap: '14px' }}>
                    <Field label="Company Name *" value={formState.companyName} error={contentErrors.companyName} onChange={(v) => setFormState({ ...formState, companyName: v })} />
                    <Field label="Navbar Subtitle" value={formState.navSubtitle} onChange={(v) => setFormState({ ...formState, navSubtitle: v })} />
                    <Field label="Established Year" value={formState.established} onChange={(v) => setFormState({ ...formState, established: v })} />
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <Field label="Footer Brand Description" multiline value={formState.footerTagline} onChange={(v) => setFormState({ ...formState, footerTagline: v })} />
                  </div>
                  <div className="grid-2" style={{ gap: '14px', marginTop: '10px' }}>
                    <Field label="Footer Copyright Text" value={formState.footerCopyright} onChange={(v) => setFormState({ ...formState, footerCopyright: v })} />
                    <Field label="Footer Location Label" value={formState.footerLocationLabel} onChange={(v) => setFormState({ ...formState, footerLocationLabel: v })} />
                  </div>
                </EditorSection>
              )}
            </form>
          )}

          {/* TAB 3: PRODUCTS CRUD */}
          {activeTab === 'products' && <AdminProductsTab />}

          {/* TAB 4: GALLERY MEDIA */}
          {activeTab === 'gallery' && <AdminGalleryTab />}

          {/* TAB 5: ENQUIRIES INBOX */}
          {activeTab === 'enquiries' && (
            <div style={{ background: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <h2 className="font-display" style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>
                  Website Enquiries &amp; Dealership Requests
                </h2>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {['all', 'new', 'contacted', 'resolved'].map((st) => (
                    <button
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '999px',
                        border: statusFilter === st ? 'none' : '1px solid #cbd5e1',
                        background: statusFilter === st ? '#0f172a' : '#f8fafc',
                        color: statusFilter === st ? '#ffffff' : '#475569',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        textTransform: 'capitalize',
                      }}
                    >
                      {st}
                    </button>
                  ))}
                  <button
                    onClick={loadEnquiries}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '6px 12px',
                      borderRadius: '999px',
                      border: '1px solid #cbd5e1',
                      background: '#ffffff',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                    }}
                  >
                    <RefreshCw size={13} />
                    <span>Refresh</span>
                  </button>
                </div>
              </div>

              {enquiriesLoading ? (
                <p style={{ color: '#64748b' }}>Loading enquiries from Firestore...</p>
              ) : filteredEnquiries.length === 0 ? (
                <div style={{ padding: '40px 20px', textAlign: 'center', color: '#64748b', background: '#f8fafc', borderRadius: '14px' }}>
                  No enquiries found. Submissions from the website Enquiries form will appear here automatically.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {filteredEnquiries.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        padding: '18px',
                        borderRadius: '14px',
                        border: '1px solid #e2e8f0',
                        background: '#f8fafc',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        gap: '16px',
                      }}
                    >
                      <div style={{ flex: '1 1 320px' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                          <strong style={{ fontSize: '1.05rem', color: '#0f172a' }}>{item.name}</strong>
                          {item.company && <span style={{ fontSize: '0.85rem', color: '#475569' }}>• {item.company}</span>}
                          <span
                            style={{
                              padding: '3px 9px',
                              borderRadius: '999px',
                              fontSize: '0.74rem',
                              fontWeight: 700,
                              background: item.status === 'resolved' ? '#dcfce7' : item.status === 'contacted' ? '#fef3c7' : '#e0f2fe',
                              color: item.status === 'resolved' ? '#166534' : item.status === 'contacted' ? '#92400e' : '#0369a1',
                              textTransform: 'uppercase',
                            }}
                          >
                            {item.status || 'new'}
                          </span>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '0.86rem', color: '#334155', marginBottom: '8px' }}>
                          <a href={`tel:${item.phone}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#0284c7', fontWeight: 600 }}>
                            <Phone size={13} /> {item.phone}
                          </a>
                          {item.email && (
                            <a href={`mailto:${item.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#0284c7' }}>
                              <Mail size={13} /> {item.email}
                            </a>
                          )}
                          {item.state && <span>State: {item.state}</span>}
                          {item.enquiryType && <span>Type: {item.enquiryType}</span>}
                        </div>
                        {item.productInterest && (
                          <div className="font-mono" style={{ fontSize: '0.8rem', color: '#0369a1', fontWeight: 600, marginBottom: '6px' }}>
                            Product Interest: {item.productInterest}
                          </div>
                        )}
                        {item.message && <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.55 }}>{item.message}</p>}
                        {item.createdAtIso && (
                          <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '8px' }}>
                            Submitted: {new Date(item.createdAtIso).toLocaleString()}
                          </div>
                        )}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <select
                          value={item.status || 'new'}
                          onChange={(e) => handleStatusChange(item.id, e.target.value)}
                          style={{ padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.82rem', fontWeight: 600 }}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="resolved">Resolved</option>
                        </select>
                        <button
                          onClick={() => handleDeleteEnquiry(item.id)}
                          title="Delete Enquiry"
                          style={{ padding: '8px', borderRadius: '8px', border: '1px solid #fecaca', background: '#fef2f2', color: '#dc2626' }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: PROFILE, EMAIL & PASSWORD CHANGE */}
          {activeTab === 'profile' && <AdminProfileTab />}
        </main>
      </div>

      <style>{`
        .intech-admin-shell {
          display: flex;
          height: 100vh;
          overflow: hidden;
          background: #f1f5f9;
        }
        .intech-admin-sidebar {
          width: 264px;
          flex-shrink: 0;
          background: #061830;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          height: 100vh;
          overflow-y: auto;
          z-index: 45;
        }
        .intech-admin-main {
          flex: 1;
          min-width: 0;
          height: 100vh;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
        }
        @media (max-width: 900px) {
          .intech-admin-shell {
            height: auto;
            min-height: 100vh;
            overflow: visible;
          }
          .intech-admin-main {
            height: auto;
            overflow-y: visible;
          }
          .intech-admin-content {
            padding: 16px !important;
          }
          .intech-admin-sidebar {
            position: fixed;
            left: -280px;
            top: 0;
            bottom: 0;
            height: 100vh;
            transition: left 0.25s ease;
          }
          .intech-admin-sidebar.open {
            left: 0;
          }
          .admin-menu-btn, .admin-close-btn {
            display: inline-flex !important;
          }
        }
      `}</style>
    </div>
  );
}

function EditorSection({ title, children }) {
  return (
    <div style={{ padding: '20px', borderRadius: '16px', background: '#f8fafc', border: '1px solid #e2e8f0' }}>
      <h3 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0369a1', marginBottom: '14px' }}>
        {title}
      </h3>
      {children}
    </div>
  );
}

function Field({ label, value, onChange, multiline = false, rows = 4, error = '' }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={rows}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          style={{ ...lightInputStyle, resize: 'vertical', minHeight: '96px', borderColor: error ? '#ef4444' : '#cbd5e1' }}
        />
      ) : (
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          style={{ ...lightInputStyle, borderColor: error ? '#ef4444' : '#cbd5e1' }}
        />
      )}
      {error && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#dc2626', fontSize: '0.76rem', fontWeight: 600, marginTop: '4px' }}>
          <AlertCircle size={12} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

const darkInputStyle = {
  width: '100%',
  padding: '13px 15px',
  borderRadius: '10px',
  border: '1px solid rgba(125, 211, 252, 0.28)',
  background: 'rgba(15, 42, 74, 0.55)',
  color: '#ffffff',
  fontFamily: 'inherit',
  fontSize: '0.96rem',
  lineHeight: 1.5,
  outline: 'none',
};

const lightInputStyle = {
  width: '100%',
  padding: '12px 15px',
  borderRadius: '10px',
  border: '1px solid #cbd5e1',
  background: '#ffffff',
  color: '#0f172a',
  fontFamily: 'inherit',
  fontSize: '0.96rem',
  lineHeight: 1.55,
  outline: 'none',
};
