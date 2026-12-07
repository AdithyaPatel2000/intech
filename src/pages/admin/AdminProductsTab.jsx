import { useState } from 'react';
import { Plus, Edit3, Trash2, Search, CheckCircle2, X, Save, RefreshCw, AlertCircle, Palette, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../../data/productsData';
import { saveProductItem, deleteProductItem } from '../../firebase/productsService';
import { useSiteContent } from '../../context/SiteContentContext';
import { validateProductForm } from '../../utils/validation';

const EMPTY_FORM = {
  id: '',
  code: '',
  categoryId: 'boiler',
  subCategory: '',
  application: '',
  summary: '',
};

const COLOR_PRESETS = [
  // Dark
  '#0f172a', '#1e3a8a', '#14532d', '#581c87', '#7c2d12',
  // Normal
  '#0284c7', '#059669', '#d97706', '#dc2626', '#7c3aed',
  // Light
  '#7dd3fc', '#6ee7b7', '#fde68a', '#c4b5fd', '#f9a8d4',
];

export default function AdminProductsTab() {
  const { products, content, saveContent, refreshProducts, syncAllToFirestore } = useSiteContent();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [savingColors, setSavingColors] = useState(false);
  const [showColorPanel, setShowColorPanel] = useState(false);
  const [notice, setNotice] = useState('');

  const categoryColors = {
    ...Object.fromEntries(PRODUCT_CATEGORIES.map((c) => [c.id, c.accent])),
    ...(content.categoryColors || {}),
  };

  const handleCategoryColorChange = async (catId, hex) => {
    const nextColors = { ...categoryColors, [catId]: hex };
    setSavingColors(true);
    try {
      await saveContent({ categoryColors: nextColors });
      setNotice(`Updated color for "${PRODUCT_CATEGORIES.find((c) => c.id === catId)?.shortName || catId}" live on website.`);
    } catch (err) {
      setNotice(`Failed to save color: ${err?.message || 'Firestore error'}`);
    } finally {
      setSavingColors(false);
    }
  };

  const handleResetCategoryColors = async () => {
    const defaults = Object.fromEntries(PRODUCT_CATEGORIES.map((c) => [c.id, c.accent]));
    setSavingColors(true);
    try {
      await saveContent({ categoryColors: defaults });
      setNotice('Reset all category colors to defaults live on website.');
    } finally {
      setSavingColors(false);
    }
  };

  const filtered = products.filter((p) => {
    const matchCat = catFilter === 'all' || p.categoryId === catFilter;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      p.code.toLowerCase().includes(q) ||
      p.subCategory.toLowerCase().includes(q) ||
      p.application.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const handleSave = async (e) => {
    e.preventDefault();
    const errs = validateProductForm(editing);
    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }
    setFormErrors({});
    setSaving(true);
    setNotice('');
    try {
      await saveProductItem(editing);
      await refreshProducts();
      setNotice(`Saved "${editing.code}" to Firestore.`);
      setEditing(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    const docId =
      item.id ||
      item.code
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    await deleteProductItem(docId);
    await refreshProducts();
    setNotice(`Deleted "${item.code}" from Firestore.`);
  };

  const handleSeedAll = async () => {
    setSaving(true);
    setNotice('');
    try {
      const res = await syncAllToFirestore();
      setNotice(`Synced ${res.productsCount} products to Firestore.`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ background: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
        <div>
          <h2 className="font-display" style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>
            Products &amp; Formulations ({products.length})
          </h2>
          <p style={{ fontSize: '0.86rem', color: '#64748b' }}>
            Add, edit, or delete chemical products in Firestore. Changes reflect live on the Products page.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setShowColorPanel((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 14px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              background: showColorPanel ? '#f0f9ff' : '#ffffff',
              color: showColorPanel ? '#0369a1' : '#334155',
              fontWeight: 600,
              fontSize: '0.84rem',
            }}
          >
            <Palette size={14} />
            <span>Category Colors</span>
            {showColorPanel ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          <button
            type="button"
            onClick={handleSeedAll}
            disabled={saving}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 14px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              color: '#334155',
              fontWeight: 600,
              fontSize: '0.84rem',
            }}
          >
            <RefreshCw size={14} />
            <span>Sync Defaults</span>
          </button>
          <button
            type="button"
            onClick={() => setEditing({ ...EMPTY_FORM })}
            className="btn-primary"
            style={{ minHeight: '40px', padding: '9px 16px', fontSize: '0.86rem' }}
          >
            <Plus size={16} />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {notice && (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: '10px',
            background: '#ecfdf5',
            border: '1px solid #a7f3d0',
            color: '#065f46',
            fontSize: '0.86rem',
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

      {showColorPanel && (
        <div
          style={{
            marginBottom: '20px',
            padding: '16px',
            borderRadius: '16px',
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.94rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '7px' }}>
                <Palette size={16} color="#0284c7" />
                <span>Category Badge &amp; Accent Colors (Instant Live Update)</span>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                Select dark, normal, or light colors per category. Changes update the live Products page immediately.
              </div>
            </div>
            <button
              type="button"
              onClick={handleResetCategoryColors}
              disabled={savingColors}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '7px 12px',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                color: '#475569',
                fontSize: '0.78rem',
                fontWeight: 600,
              }}
            >
              <RotateCcw size={13} />
              <span>Reset Colors</span>
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '10px',
            }}
          >
            {PRODUCT_CATEGORIES.map((cat) => {
              const current = categoryColors[cat.id] || cat.accent;
              return (
                <div
                  key={cat.id}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '10px 12px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.82rem', color: '#0f172a' }}>
                      {cat.shortName}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <input
                        type="color"
                        value={current}
                        onChange={(e) => handleCategoryColorChange(cat.id, e.target.value)}
                        title={`Pick custom color for ${cat.shortName}`}
                        style={{
                          width: '28px',
                          height: '24px',
                          border: '1px solid #cbd5e1',
                          borderRadius: '6px',
                          padding: 0,
                          background: 'transparent',
                          cursor: 'pointer',
                        }}
                      />
                      <span className="font-mono" style={{ fontSize: '0.72rem', color: '#64748b' }}>
                        {current}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {COLOR_PRESETS.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => handleCategoryColorChange(cat.id, hex)}
                        title={hex}
                        style={{
                          width: '16px',
                          height: '16px',
                          borderRadius: '4px',
                          background: hex,
                          border: current.toLowerCase() === hex.toLowerCase() ? '2px solid #0f172a' : '1px solid rgba(15,23,42,0.18)',
                          padding: 0,
                        }}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Search + Category Filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '18px' }}>
        <div style={{ position: 'relative', flex: '1 1 240px' }}>
          <Search size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product code or application..."
            style={{
              width: '100%',
              padding: '9px 12px 9px 36px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              fontSize: '0.88rem',
            }}
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          style={{
            padding: '9px 12px',
            borderRadius: '10px',
            border: '1px solid #cbd5e1',
            background: '#f8fafc',
            fontSize: '0.88rem',
            fontWeight: 600,
          }}
        >
          <option value="all">All Categories</option>
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Add / Edit Product Modal */}
      {editing && (
        <div
          onClick={() => { setEditing(null); setFormErrors({}); }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            background: 'rgba(15, 23, 42, 0.58)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '18px',
          }}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSave}
            noValidate
            style={{
              width: '100%',
              maxWidth: '680px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '24px',
              borderRadius: '20px',
              background: '#ffffff',
              border: '1.5px solid #0284c7',
              boxShadow: '0 28px 60px -15px rgba(15, 23, 42, 0.45)',
            }}
          >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700, color: '#0369a1' }}>
              {editing.id ? `Edit ${editing.code}` : 'Add New Product'}
            </h3>
            <button type="button" onClick={() => { setEditing(null); setFormErrors({}); }} style={{ background: 'transparent', border: 'none', color: '#64748b' }}>
              <X size={18} />
            </button>
          </div>
          <div className="grid-2" style={{ gap: '12px' }}>
            <div>
              <label style={lbl}>Product Code *</label>
              <input
                value={editing.code}
                onChange={(e) => { setEditing({ ...editing, code: e.target.value }); setFormErrors((p) => ({ ...p, code: '' })); }}
                placeholder="e.g., INTECH BC-411"
                style={{ ...inp, borderColor: formErrors.code ? '#ef4444' : '#cbd5e1' }}
              />
              {formErrors.code && <ErrText text={formErrors.code} />}
            </div>
            <div>
              <label style={lbl}>Category *</label>
              <select
                value={editing.categoryId}
                onChange={(e) => setEditing({ ...editing, categoryId: e.target.value })}
                style={inp}
              >
                {PRODUCT_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={lbl}>Sub-Category / Type *</label>
              <input
                value={editing.subCategory}
                onChange={(e) => { setEditing({ ...editing, subCategory: e.target.value }); setFormErrors((p) => ({ ...p, subCategory: '' })); }}
                placeholder="e.g., Antiscalants"
                style={{ ...inp, borderColor: formErrors.subCategory ? '#ef4444' : '#cbd5e1' }}
              />
              {formErrors.subCategory && <ErrText text={formErrors.subCategory} />}
            </div>
            <div>
              <label style={lbl}>Application *</label>
              <input
                value={editing.application}
                onChange={(e) => { setEditing({ ...editing, application: e.target.value }); setFormErrors((p) => ({ ...p, application: '' })); }}
                placeholder="e.g., Raw / Bore Feed Water"
                style={{ ...inp, borderColor: formErrors.application ? '#ef4444' : '#cbd5e1' }}
              />
              {formErrors.application && <ErrText text={formErrors.application} />}
            </div>
          </div>
          <div style={{ marginTop: '12px' }}>
            <label style={lbl}>Description *</label>
            <textarea
              rows={3}
              value={editing.summary}
              onChange={(e) => { setEditing({ ...editing, summary: e.target.value }); setFormErrors((p) => ({ ...p, summary: '' })); }}
              style={{ ...inp, resize: 'vertical', borderColor: formErrors.summary ? '#ef4444' : '#cbd5e1' }}
            />
            {formErrors.summary && <ErrText text={formErrors.summary} />}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
            <button
              type="button"
              onClick={() => setEditing(null)}
              style={{ padding: '9px 16px', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff', fontWeight: 600 }}
            >
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary" style={{ minHeight: '40px', padding: '9px 18px' }}>
              <Save size={15} />
              <span>{saving ? 'Saving...' : 'Save Product'}</span>
            </button>
          </div>
          </form>
        </div>
      )}

      {/* Products List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {filtered.map((item) => {
          const cat = PRODUCT_CATEGORIES.find((c) => c.id === item.categoryId);
          return (
            <div
              key={item.id || item.code}
              style={{
                padding: '14px 16px',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                background: '#f8fafc',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div style={{ flex: '1 1 320px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span className="font-mono" style={{ fontWeight: 700, color: '#0369a1', fontSize: '0.88rem' }}>
                    {item.code}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>• {item.subCategory}</span>
                  <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '999px', background: '#e0f2fe', color: '#0369a1', fontWeight: 600 }}>
                    {cat?.shortName || item.categoryId}
                  </span>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                  {item.application} — {item.summary.slice(0, 120)}
                  {item.summary.length > 120 ? '...' : ''}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setEditing({ ...item, id: item.id || item.code.toLowerCase().replace(/[^a-z0-9]+/g, '-') })}
                  style={{ padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', color: '#0f172a' }}
                  title="Edit Product"
                >
                  <Edit3 size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  style={{ padding: '7px 10px', borderRadius: '8px', border: '1px solid #fecaca', background: '#fef2f2', color: '#dc2626' }}
                  title="Delete Product"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ErrText({ text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#dc2626', fontSize: '0.76rem', fontWeight: 600, marginTop: '4px' }}>
      <AlertCircle size={12} />
      <span>{text}</span>
    </div>
  );
}

const lbl = { display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#334155', marginBottom: '6px' };
const inp = { width: '100%', padding: '12px 15px', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff', fontFamily: 'inherit', fontSize: '0.96rem', lineHeight: 1.55 };

