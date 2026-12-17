import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FileText,
  FlaskConical,
  Send,
  CheckCircle2,
  AlertCircle,
  Package,
  ShieldCheck,
  Truck,
  Clock,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/productsData';
import { useSiteContent } from '../context/SiteContentContext';
import { submitEnquiry } from '../firebase/enquiries';
import { isValidEmail, isValidPhone } from '../utils/validation';
import SeoHead from '../components/SeoHead';

const PACK_SIZES = [
  '35 / 50 Litre Carboy',
  '200 Litre HDPE Drum',
  '1000 Litre IBC Tank',
  'Trial / Sample Pack',
  'Annual Rate Contract (ARC)',
];

export default function QuotePage() {
  const { content, products } = useSiteContent();
  const [searchParams] = useSearchParams();
  const prefilledProduct = searchParams.get('product') || '';

  const initialCat = useMemo(() => {
    const found = products.find((p) => p.code.toLowerCase() === prefilledProduct.toLowerCase());
    return found ? found.categoryId : PRODUCT_CATEGORIES[0]?.id || 'boiler';
  }, [products, prefilledProduct]);

  const packSizes = content.quotePackSizes?.length ? content.quotePackSizes : PACK_SIZES;
  const quoteBenefits = content.quoteBenefits?.length
    ? content.quoteBenefits
    : [
        { title: 'Factory-Direct Manufacturing', desc: 'Formulated at our IDA Jeedimetla facility in 35L, 50L, 200L & bulk packs.' },
        { title: 'ISO 9001:2015 Certified Quality', desc: 'Every batch ships with Technical Data Sheet (TDS) & performance guarantee.' },
        { title: 'Rapid Dispatch Across AP & Telangana', desc: 'Fast industrial supply across Hyderabad, AP, Telangana & pan-India.' },
        { title: '24 × 7 Engineering Support', desc: 'On-site water testing, dosing calibration & boiler/RO audits included.' },
      ];

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedProducts, setSelectedProducts] = useState(prefilledProduct ? [prefilledProduct] : []);
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    state: 'Telangana',
    packSize: packSizes[0],
    quantity: '',
    plantDetails: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState(null);

  const categoryProducts = useMemo(
    () => products.filter((p) => p.categoryId === selectedCategory),
    [products, selectedCategory]
  );

  const toggleProduct = (code) => {
    setSelectedProducts((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
    if (fieldErrors.products) {
      setFieldErrors((prev) => ({ ...prev, products: '' }));
    }
  };

  const validateQuote = () => {
    const errs = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      errs.name = 'Full name is required (min 2 characters).';
    }
    if (!form.phone.trim() || !isValidPhone(form.phone)) {
      errs.phone = 'Enter a valid 10–15 digit phone or WhatsApp number.';
    }
    if (form.email.trim() && !isValidEmail(form.email)) {
      errs.email = 'Enter a valid email address.';
    }
    if (!form.state.trim()) {
      errs.state = 'Delivery state / location is required.';
    }
    if (selectedProducts.length === 0 && !form.plantDetails.trim()) {
      errs.products = 'Select at least one product or describe your requirement below.';
    }
    if (!form.plantDetails.trim() || form.plantDetails.trim().length < 10) {
      errs.plantDetails = 'Please enter plant capacity / dosage requirements (min 10 chars).';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmittedResult(null);

    const errs = validateQuote();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setError('Please fix the highlighted fields before requesting your quote.');
      return;
    }
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await submitEnquiry({
        name: form.name,
        company: form.company,
        phone: form.phone,
        email: form.email,
        enquiryType: 'Product Quote / TDS',
        productInterest: selectedProducts.join(', ') || selectedCategory,
        state: form.state,
        message: `Pack Size: ${form.packSize}${form.quantity ? ` | Qty: ${form.quantity}` : ''}\n${form.plantDetails}`,
      });
      setSubmittedResult(res);
      setForm({
        name: '',
        company: '',
        phone: '',
        email: '',
        state: 'Telangana',
        packSize: PACK_SIZES[0],
        quantity: '',
        plantDetails: '',
      });
      setSelectedProducts([]);
    } catch (err) {
      setError(err?.message || 'Unable to submit quote request. Please call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="glass-page-bg" style={{ paddingTop: '96px', paddingBottom: '88px', minHeight: '100vh' }}>
      <SeoHead
        title={`Request Product Quote & TDS | ${content.companyName || 'INTECH CHEMICALS'}`}
        description="Get factory-direct quotes and Technical Data Sheets (TDS) for Boiler, Cooling Tower, Chiller, RO Antiscalant, Descaling & ETP/STP chemicals from INTECH CHEMICALS."
        keywords="water treatment chemical quote, Technical Data Sheet TDS, boiler chemical price, RO antiscalant quote, INTECH CHEMICALS"
        path="/quote"
      />
      <div className="container">
        {/* Distinct Dark Hero Header for Quote & TDS */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mobile-card-pad"
          style={{
            background: 'linear-gradient(135deg, #061830 0%, #0b2d56 100%)',
            borderRadius: '24px',
            padding: '38px 34px',
            color: '#ffffff',
            marginBottom: '28px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '20px',
            boxShadow: '0 22px 48px -16px rgba(6, 24, 48, 0.4)',
          }}
        >
          <div style={{ maxWidth: '680px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', color: '#38bdf8', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '8px' }}>
              <FileText size={14} />
              <span>{content.quotePageBadge || 'Factory-Direct Pricing & Technical Data Sheets'}</span>
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.55rem)', fontWeight: 800, marginBottom: '10px' }}>
              {content.quotePageTitle || 'Request a Product Quote & TDS'}
            </h1>
            <p style={{ color: '#cbd5e1', fontSize: '0.98rem', lineHeight: 1.65 }}>
              {content.quotePageDescription || 'Select your chemical formulations, preferred pack size, and plant parameters for an instant commercial quotation and Technical Data Sheet.'}
            </p>
          </div>
          <Link
            to="/products"
            className="btn-secondary-dark"
            style={{ flexShrink: 0 }}
          >
            <FlaskConical size={16} />
            <span>Browse All 44+ Products</span>
          </Link>
        </motion.div>

        <div className="grid-2" style={{ gap: '28px', alignItems: 'start' }}>
          {/* Left: Interactive Product Quote Form */}
          <div className="glass-card mobile-card-pad" style={{ borderRadius: '24px', padding: '30px' }}>
            {submittedResult && (
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: '12px',
                  background: '#ecfdf5',
                  border: '1px solid #a7f3d0',
                  color: '#065f46',
                  marginBottom: '20px',
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'flex-start',
                  fontSize: '0.9rem',
                }}
              >
                <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Quote Request Recorded ({submittedResult.id})</strong>
                  <div>Our sales &amp; technical team will send your quotation &amp; TDS shortly.</div>
                </div>
              </div>
            )}

            {error && (
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '10px',
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#991b1b',
                  marginBottom: '16px',
                  fontSize: '0.88rem',
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Step 1: Select Division & Formulations */}
              <div>
                <label style={labelStyle}>1. Select Chemical Division &amp; Formulations</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
                  {PRODUCT_CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        style={{
                          padding: '6px 11px',
                          borderRadius: '999px',
                          border: active ? 'none' : '1px solid #cbd5e1',
                          background: active ? '#0284c7' : '#ffffff',
                          color: active ? '#ffffff' : '#334155',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                        }}
                      >
                        {cat.shortName}
                      </button>
                    );
                  })}
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '7px',
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.7)',
                    border: fieldErrors.products ? '1px solid #ef4444' : '1px solid #cbd5e1',
                    maxHeight: '150px',
                    overflowY: 'auto',
                  }}
                >
                  {categoryProducts.map((p) => {
                    const picked = selectedProducts.includes(p.code);
                    return (
                      <button
                        key={p.code}
                        type="button"
                        onClick={() => toggleProduct(p.code)}
                        style={{
                          padding: '5px 10px',
                          borderRadius: '8px',
                          border: picked ? '1px solid #0284c7' : '1px solid #cbd5e1',
                          background: picked ? '#e0f2fe' : '#f8fafc',
                          color: picked ? '#0369a1' : '#334155',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                        }}
                      >
                        {picked ? '✓ ' : '+ '}
                        {p.code}
                      </button>
                    );
                  })}
                </div>
                {fieldErrors.products && <QuoteError text={fieldErrors.products} />}
              </div>

              {/* Step 2: Pack Size & Quantity */}
              <div className="grid-2" style={{ gap: '14px' }}>
                <div>
                  <label style={labelStyle}>2. Preferred Pack Size</label>
                  <select
                    value={form.packSize}
                    onChange={(e) => setForm({ ...form, packSize: e.target.value })}
                    className="field-input"
                    style={inputStyle}
                  >
                    {packSizes.map((sz) => (
                      <option key={sz}>{sz}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Estimated Monthly Qty</label>
                  <input
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    placeholder="e.g., 200 Litres / 5 Drums"
                    className="field-input"
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Step 3: Contact Info */}
              <div className="grid-2" style={{ gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Your Name *</label>
                  <input
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      setFieldErrors((p) => ({ ...p, name: '' }));
                    }}
                    placeholder="Full name"
                    className={`field-input ${fieldErrors.name ? 'field-input-error' : ''}`}
                    style={{ ...inputStyle, borderColor: fieldErrors.name ? '#ef4444' : '#cbd5e1' }}
                  />
                  {fieldErrors.name && <QuoteError text={fieldErrors.name} />}
                </div>
                <div>
                  <label style={labelStyle}>Company / Plant Name</label>
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Industry / Organization"
                    className="field-input"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Phone / WhatsApp *</label>
                  <input
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      setFieldErrors((p) => ({ ...p, phone: '' }));
                    }}
                    placeholder="+91 98495 52922"
                    className={`field-input ${fieldErrors.phone ? 'field-input-error' : ''}`}
                    style={{ ...inputStyle, borderColor: fieldErrors.phone ? '#ef4444' : '#cbd5e1' }}
                  />
                  {fieldErrors.phone && <QuoteError text={fieldErrors.phone} />}
                </div>
                <div>
                  <label style={labelStyle}>Delivery State *</label>
                  <input
                    value={form.state}
                    onChange={(e) => {
                      setForm({ ...form, state: e.target.value });
                      setFieldErrors((p) => ({ ...p, state: '' }));
                    }}
                    placeholder="e.g., Telangana, Andhra Pradesh"
                    className={`field-input ${fieldErrors.state ? 'field-input-error' : ''}`}
                    style={{ ...inputStyle, borderColor: fieldErrors.state ? '#ef4444' : '#cbd5e1' }}
                  />
                  {fieldErrors.state && <QuoteError text={fieldErrors.state} />}
                </div>
              </div>

              <div>
                <label style={labelStyle}>Official Email (for TDS &amp; Quotation PDF)</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    setFieldErrors((p) => ({ ...p, email: '' }));
                  }}
                  placeholder="procurement@company.com"
                  className={`field-input ${fieldErrors.email ? 'field-input-error' : ''}`}
                  style={{ ...inputStyle, borderColor: fieldErrors.email ? '#ef4444' : '#cbd5e1' }}
                />
                {fieldErrors.email && <QuoteError text={fieldErrors.email} />}
              </div>

              <div>
                <label style={labelStyle}>Plant System &amp; Water Parameters *</label>
                <textarea
                  rows={3}
                  value={form.plantDetails}
                  onChange={(e) => {
                    setForm({ ...form, plantDetails: e.target.value });
                    setFieldErrors((p) => ({ ...p, plantDetails: '' }));
                  }}
                  placeholder="Share boiler TPH / cooling tower TR / RO LPH & feed water TDS..."
                  className={`field-input ${fieldErrors.plantDetails ? 'field-input-error' : ''}`}
                  style={{ ...inputStyle, resize: 'vertical', borderColor: fieldErrors.plantDetails ? '#ef4444' : '#cbd5e1' }}
                />
                {fieldErrors.plantDetails && <QuoteError text={fieldErrors.plantDetails} />}
              </div>

              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ y: -2, boxShadow: '0 18px 38px -6px rgba(2, 132, 199, 0.75)' }}
                whileTap={{ scale: 0.985 }}
                className="btn-primary"
                style={{
                  justifyContent: 'center',
                  minHeight: '54px',
                  fontSize: '1.02rem',
                  fontWeight: 800,
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #0369a1 0%, #0284c7 48%, #06b6d4 100%)',
                }}
              >
                <Send size={18} strokeWidth={2.3} />
                <span>{submitting ? 'Sending Quote Request...' : 'Request Official Quote & TDS'}</span>
              </motion.button>
            </form>
          </div>

          {/* Right: Quote Summary & Supply Guarantees */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="glass-card mobile-card-pad" style={{ borderRadius: '24px', padding: '26px' }}>
              <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#0284c7', marginBottom: '6px' }}>
                Selected Formulations ({selectedProducts.length})
              </div>
              {selectedProducts.length === 0 ? (
                <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.55 }}>
                  Click any product code on the left to add it to your quotation list.
                </p>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                  {selectedProducts.map((code) => (
                    <span
                      key={code}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 12px',
                        borderRadius: '999px',
                        background: '#0284c7',
                        color: '#ffffff',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                      }}
                    >
                      {code}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="glass-card mobile-card-pad" style={{ borderRadius: '24px', padding: '26px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2 className="font-display" style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>
                Why Source Direct from {content.companyName}?
              </h2>
              {quoteBenefits.map((item, idx) => {
                const icons = [Package, ShieldCheck, Truck, Clock];
                const Icon = icons[idx % icons.length];
                return (
                  <div key={item.title} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '11px',
                        background: 'rgba(2, 132, 199, 0.1)',
                        color: '#0284c7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0f172a' }}>{item.title}</div>
                      <div style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>{item.desc}</div>
                    </div>
                  </div>
                );
              })}

              <div style={{ paddingTop: '12px', borderTop: '1px solid rgba(2, 132, 199, 0.14)', display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'space-between', alignItems: 'center' }}>
                <a
                  href={`tel:${content.phonePrimary.replace(/\s+/g, '')}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontWeight: 700, color: '#0369a1', fontSize: '0.92rem' }}
                >
                  <Phone size={15} />
                  <span>Urgent Quote? {content.phonePrimary}</span>
                </a>
                <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 700, color: '#0284c7', fontSize: '0.86rem' }}>
                  <span>General Enquiries &amp; Map</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuoteError({ text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#dc2626', fontSize: '0.76rem', fontWeight: 600, marginTop: '5px' }}>
      <AlertCircle size={12} />
      <span>{text}</span>
    </div>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: '0.82rem',
  fontWeight: 600,
  color: '#334155',
  marginBottom: '6px',
};

const inputStyle = {
  width: '100%',
  padding: '11px 14px',
  borderRadius: '10px',
  border: '1px solid #cbd5e1',
  background: '#f8fafc',
  color: '#0f172a',
  fontSize: '0.92rem',
  outline: 'none',
};

