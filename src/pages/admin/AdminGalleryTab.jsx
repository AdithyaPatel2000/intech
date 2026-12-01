import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  Video,
  ExternalLink,
  Edit3,
  Trash2,
  Save,
  X,
  CheckCircle2,
  RefreshCw,
  Play,
  Image as ImageIcon,
  AlertCircle,
} from 'lucide-react';
import { GALLERY_CATEGORIES } from '../../data/galleryDefaults';
import { validateGalleryForm } from '../../utils/validation';
import {
  fetchGalleryItems,
  saveGalleryItem,
  deleteGalleryItem,
  seedDefaultGallery,
  compressImageFile,
  uploadMediaToStorage,
} from '../../firebase/galleryService';

const EMPTY_MEDIA = {
  id: '',
  title: '',
  description: '',
  category: 'ETP & Water Lab',
  mediaType: 'photo',
  url: '',
  posterUrl: '',
  tileSize: 'square',
  duration: '',
};

export default function AdminGalleryTab() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'photo' | 'video'
  const [editing, setEditing] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [uploadPct, setUploadPct] = useState(0);
  const [notice, setNotice] = useState('');

  const photoInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const loadItems = async () => {
    const list = await fetchGalleryItems();
    setItems(list);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleFileUpload = async (file, mediaType) => {
    if (!file) return;
    if (mediaType === 'photo' && !file.type.startsWith('image/')) {
      setNotice('Please select a valid image file (PNG, JPEG, WebP).');
      return;
    }
    if (mediaType === 'video' && !file.type.startsWith('video/')) {
      setNotice('Please select a valid video file (MP4, WebM, MOV).');
      return;
    }
    const maxBytes = mediaType === 'video' ? 80 * 1024 * 1024 : 10 * 1024 * 1024;
    if (file.size > maxBytes) {
      setNotice(`File is too large. Max size is ${mediaType === 'video' ? '80 MB' : '10 MB'}.`);
      return;
    }

    setSaving(true);
    setUploadPct(5);
    setNotice('');
    try {
      const processed = mediaType === 'photo' ? await compressImageFile(file) : file;
      const downloadUrl = await uploadMediaToStorage(processed, 'gallery', setUploadPct);
      const baseTitle = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
      setEditing({
        ...EMPTY_MEDIA,
        title: baseTitle,
        mediaType,
        url: downloadUrl,
        duration: mediaType === 'video' ? '0:08' : '',
      });
      setFormErrors({});
      setNotice(`${mediaType === 'photo' ? 'Photo' : 'Video'} uploaded to Firebase Storage! Complete the details and click Save.`);
    } catch (err) {
      setNotice(`Upload notice: ${err.message}. You can also paste any media URL below.`);
    } finally {
      setSaving(false);
      setUploadPct(0);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const errs = validateGalleryForm(editing);
    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }
    setFormErrors({});
    setSaving(true);
    setNotice('');
    try {
      await saveGalleryItem(editing);
      await loadItems();
      setNotice(`Saved "${editing.title}" to Firestore gallery.`);
      setEditing(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    await deleteGalleryItem(item.id);
    await loadItems();
    setNotice(`Removed "${item.title}" from Firestore gallery.`);
  };

  const handleSeedDefaults = async () => {
    setSaving(true);
    try {
      await seedDefaultGallery();
      await loadItems();
      setNotice('Seeded default INTECH gallery photos & videos to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const photoCount = items.filter((i) => i.mediaType === 'photo').length;
  const videoCount = items.filter((i) => i.mediaType === 'video').length;
  const filtered = filter === 'all' ? items : items.filter((i) => i.mediaType === filter);

  return (
    <div style={{ background: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0' }}>
      {/* Header */}
      <div style={{ marginBottom: '18px' }}>
        <h2 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>
          Plant Media &amp; Video Gallery
        </h2>
        <p style={{ fontSize: '0.86rem', color: '#64748b', marginBottom: '14px' }}>
          Upload plant photos and treatment reels directly to Firebase Storage CDN, or manage existing gallery items.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <Link
            to="/gallery"
            target="_blank"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '9px 14px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              color: '#0f172a',
              fontWeight: 600,
              fontSize: '0.85rem',
            }}
          >
            <ExternalLink size={15} />
            <span>View Public Gallery</span>
          </Link>

          <button
            type="button"
            onClick={() => photoInputRef.current?.click()}
            disabled={saving}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '9px 14px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              color: '#0f172a',
              fontWeight: 600,
              fontSize: '0.85rem',
            }}
          >
            <Camera size={15} />
            <span>Upload Photo</span>
          </button>

          <button
            type="button"
            onClick={() => videoInputRef.current?.click()}
            disabled={saving}
            className="btn-primary"
            style={{ minHeight: '40px', padding: '9px 16px', fontSize: '0.85rem' }}
          >
            <Video size={15} />
            <span>Upload Video / Media</span>
          </button>

          <button
            type="button"
            onClick={handleSeedDefaults}
            disabled={saving}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '9px 14px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              background: '#f8fafc',
              color: '#475569',
              fontWeight: 600,
              fontSize: '0.84rem',
            }}
          >
            <RefreshCw size={14} />
            <span>Sync Defaults</span>
          </button>

          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={(e) => handleFileUpload(e.target.files?.[0], 'photo')}
          />
          <input
            ref={videoInputRef}
            type="file"
            accept="video/*"
            style={{ display: 'none' }}
            onChange={(e) => handleFileUpload(e.target.files?.[0], 'video')}
          />
        </div>
      </div>

      {uploadPct > 0 && (
        <div style={{ marginBottom: '14px' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#0284c7', marginBottom: '4px' }}>
            Uploading to Firebase Storage: {uploadPct}%
          </div>
          <div style={{ height: '6px', borderRadius: '999px', background: '#e2e8f0', overflow: 'hidden' }}>
            <div style={{ width: `${uploadPct}%`, height: '100%', background: '#0284c7' }} />
          </div>
        </div>
      )}

      {notice && (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: '10px',
            background: '#ecfdf5',
            border: '1px solid #a7f3d0',
            color: '#065f46',
            fontSize: '0.85rem',
            fontWeight: 600,
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <CheckCircle2 size={16} />
          <span>{notice}</span>
        </div>
      )}

      {/* Filter Pills */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '18px' }}>
        {[
          { id: 'all', label: `All Media (${items.length})` },
          { id: 'photo', label: `Photos (${photoCount})` },
          { id: 'video', label: `Videos (${videoCount})` },
        ].map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              style={{
                padding: '7px 14px',
                borderRadius: '999px',
                border: active ? 'none' : '1px solid #cbd5e1',
                background: active ? '#0284c7' : '#f8fafc',
                color: active ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: '0.82rem',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Add / Edit Media Form */}
      {editing && (
        <form
          onSubmit={handleSave}
          noValidate
          style={{
            padding: '20px',
            borderRadius: '16px',
            background: '#f8fafc',
            border: '1.5px solid #0284c7',
            marginBottom: '20px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0369a1' }}>
              {editing.id ? `Edit: ${editing.title}` : 'Save Uploaded Media Item'}
            </h3>
            <button type="button" onClick={() => { setEditing(null); setFormErrors({}); }} style={{ background: 'transparent', border: 'none', color: '#64748b' }}>
              <X size={18} />
            </button>
          </div>

          <div className="grid-2" style={{ gap: '12px' }}>
            <div>
              <label style={lbl}>Title *</label>
              <input
                value={editing.title}
                onChange={(e) => { setEditing({ ...editing, title: e.target.value }); setFormErrors((p) => ({ ...p, title: '' })); }}
                style={{ ...inp, borderColor: formErrors.title ? '#ef4444' : '#cbd5e1' }}
              />
              {formErrors.title && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#dc2626', fontSize: '0.76rem', fontWeight: 600, marginTop: '4px' }}>
                  <AlertCircle size={12} /><span>{formErrors.title}</span>
                </div>
              )}
            </div>
            <div>
              <label style={lbl}>Category</label>
              <select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} style={inp}>
                {GALLERY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={lbl}>Media Type</label>
              <select value={editing.mediaType} onChange={(e) => setEditing({ ...editing, mediaType: e.target.value })} style={inp}>
                <option value="photo">Photo</option>
                <option value="video">Video</option>
              </select>
            </div>
            <div>
              <label style={lbl}>Tile Layout Size</label>
              <select value={editing.tileSize} onChange={(e) => setEditing({ ...editing, tileSize: e.target.value })} style={inp}>
                <option value="square">Square</option>
                <option value="wide">Wide (2 Columns)</option>
                <option value="tall">Tall (2 Rows)</option>
              </select>
            </div>
          </div>

          <div style={{ marginTop: '12px' }}>
            <label style={lbl}>Media URL *</label>
            <input
              value={editing.url}
              onChange={(e) => { setEditing({ ...editing, url: e.target.value }); setFormErrors((p) => ({ ...p, url: '' })); }}
              style={{ ...inp, borderColor: formErrors.url ? '#ef4444' : '#cbd5e1' }}
            />
            {formErrors.url && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#dc2626', fontSize: '0.76rem', fontWeight: 600, marginTop: '4px' }}>
                <AlertCircle size={12} /><span>{formErrors.url}</span>
              </div>
            )}
          </div>

          <div style={{ marginTop: '12px' }}>
            <label style={lbl}>Description</label>
            <textarea rows={2} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} style={inp} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
            <button type="button" onClick={() => setEditing(null)} style={{ padding: '8px 14px', borderRadius: '9px', border: '1px solid #cbd5e1', background: '#ffffff' }}>
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary" style={{ minHeight: '38px', padding: '8px 16px' }}>
              <Save size={15} />
              <span>{saving ? 'Saving...' : 'Save Media'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Gallery Cards Grid */}
      <div className="grid-4" style={{ gap: '16px' }}>
        {filtered.map((item) => (
          <div
            key={item.id}
            style={{
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              background: '#ffffff',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ position: 'relative', height: '160px', background: '#061830' }}>
                {item.mediaType === 'video' ? (
                  <video
                    src={item.url}
                    poster={item.posterUrl || undefined}
                    muted
                    playsInline
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <img src={item.url} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                )}
                <span
                  style={{
                    position: 'absolute',
                    top: '8px',
                    left: '8px',
                    padding: '3px 8px',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.92)',
                    color: '#0f172a',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                  }}
                >
                  {item.category}
                </span>
                <span
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '3px 8px',
                    borderRadius: '999px',
                    background: 'rgba(3,11,23,0.78)',
                    color: '#ffffff',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                  }}
                >
                  {item.mediaType === 'video' ? <Play size={10} /> : <ImageIcon size={10} />}
                  <span>{item.mediaType === 'video' ? item.duration || 'VIDEO' : 'PHOTO'}</span>
                </span>
              </div>

              <div style={{ padding: '14px' }}>
                <div className="font-display" style={{ fontWeight: 700, fontSize: '0.94rem', color: '#0f172a', marginBottom: '5px' }}>
                  {item.title}
                </div>
                <p style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.45 }}>
                  {item.description}
                </p>
              </div>
            </div>

            <div
              style={{
                padding: '10px 14px',
                borderTop: '1px solid #f1f5f9',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span className="font-mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                TILE: {item.tileSize || 'square'}
              </span>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  type="button"
                  onClick={() => setEditing({ ...item })}
                  style={{ padding: '6px 8px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', color: '#0f172a' }}
                  title="Edit"
                >
                  <Edit3 size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  style={{ padding: '6px 8px', borderRadius: '8px', border: '1px solid #fecaca', background: '#fef2f2', color: '#dc2626' }}
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const lbl = { display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#334155', marginBottom: '6px' };
const inp = { width: '100%', padding: '12px 15px', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff', fontFamily: 'inherit', fontSize: '0.96rem', lineHeight: 1.55 };
