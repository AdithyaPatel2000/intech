import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Phone, Mail, MapPin, CheckCircle2, Database, Clock, AlertCircle, Navigation } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { submitEnquiry } from '../firebase/enquiries';
import { isFirebaseConfigured } from '../firebase/config';
import { useSiteContent } from '../context/SiteContentContext';
import { validateContactForm } from '../utils/validation';
import BrandWordmark from '../components/BrandWordmark';
import SeoHead from '../components/SeoHead';

export default function ContactPage() {
  const { content } = useSiteContent();
  const [searchParams] = useSearchParams();
  const prefilledProduct = searchParams.get('product') || '';

  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    enquiryType: prefilledProduct ? 'Product Quote / TDS' : 'General Enquiry',
    productInterest: prefilledProduct,
    state: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState(null);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [mapInteractive, setMapInteractive] = useState(false);

  const updateField = (key, value) => {
    const nextForm = { ...form, [key]: value };
    setForm(nextForm);
    if (fieldErrors[key]) {
      const nextErrors = validateContactForm(nextForm);
      setFieldErrors((prev) => ({ ...prev, [key]: nextErrors[key] || '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmittedResult(null);

    const errors = validateContactForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setError('Please fix the highlighted fields before submitting.');
      return;
    }
    setFieldErrors({});

    setSubmitting(true);
    try {
      const res = await submitEnquiry(form);
      setSubmittedResult(res);
      setForm({
        name: '',
        company: '',
        phone: '',
        email: '',
        enquiryType: 'General Enquiry',
        productInterest: '',
        state: '',
        message: '',
      });
    } catch (err) {
      setError(err?.message || 'Unable to submit enquiry. Please call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="glass-page-bg" style={{ paddingTop: '96px', paddingBottom: '88px', minHeight: '100vh' }}>
      <SeoHead
        title={`Enquiries & Contact Us | ${content.companyName || 'INTECH CHEMICALS'} Hyderabad`}
        description="Contact INTECH CHEMICALS in IDA Jeedimetla, Hyderabad (+91 98495 52922) for water treatment chemical enquiries, plant audits, and state dealerships across India."
        keywords="INTECH CHEMICALS contact, Jeedimetla Hyderabad chemical factory, water treatment dealership India, +91 98495 52922"
        path="/contact"
      />
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{ marginBottom: '32px' }}
        >
          <div style={{ color: '#0284c7', fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '8px' }}>
            24 × 7 × 365 Days Support &amp; Pan-India Dealerships
          </div>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
            {content.contactPageTitle}
          </h1>
          <p style={{ color: '#475569', maxWidth: '680px', fontSize: '1rem', lineHeight: 1.65 }}>
            {content.contactPageDescription}
          </p>
        </motion.div>

        <div className="grid-2" style={{ gap: '32px', alignItems: 'start' }}>
          {/* Enquiry Form */}
          <div
            className="glass-card mobile-card-pad"
            style={{
              borderRadius: '24px',
              padding: '32px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '8px' }}>
              <h2 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a' }}>
                Send an Enquiry
              </h2>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 10px',
                  borderRadius: '999px',
                  background: isFirebaseConfigured ? 'rgba(16, 185, 129, 0.12)' : 'rgba(2, 132, 199, 0.1)',
                  color: isFirebaseConfigured ? '#059669' : '#0369a1',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                }}
              >
                <Database size={13} />
                {isFirebaseConfigured ? 'Firebase Firestore Live' : 'Firebase Ready (Demo Mode)'}
              </span>
            </div>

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
                  <strong>Enquiry Recorded ({submittedResult.id})</strong>
                  <div>Thank you! Our engineering &amp; sales team will contact you shortly.</div>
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

            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="grid-2" style={{ gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Your Name *</label>
                  <input
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Full name"
                    className={`field-input ${fieldErrors.name ? 'field-input-error' : ''}`}
                    style={{ ...inputStyle, borderColor: fieldErrors.name ? '#ef4444' : '#cbd5e1' }}
                  />
                  {fieldErrors.name && <FieldError text={fieldErrors.name} />}
                </div>
                <div>
                  <label style={labelStyle}>Company / Plant Name</label>
                  <input
                    value={form.company}
                    onChange={(e) => updateField('company', e.target.value)}
                    placeholder="Industry / Organization"
                    className="field-input"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Phone / Mobile *</label>
                  <input
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 98495 52922"
                    className={`field-input ${fieldErrors.phone ? 'field-input-error' : ''}`}
                    style={{ ...inputStyle, borderColor: fieldErrors.phone ? '#ef4444' : '#cbd5e1' }}
                  />
                  {fieldErrors.phone && <FieldError text={fieldErrors.phone} />}
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@company.com"
                    className={`field-input ${fieldErrors.email ? 'field-input-error' : ''}`}
                    style={{ ...inputStyle, borderColor: fieldErrors.email ? '#ef4444' : '#cbd5e1' }}
                  />
                  {fieldErrors.email && <FieldError text={fieldErrors.email} />}
                </div>
              </div>

              <div className="grid-2" style={{ gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Enquiry Type</label>
                  <select
                    value={form.enquiryType}
                    onChange={(e) => updateField('enquiryType', e.target.value)}
                    className="field-input"
                    style={inputStyle}
                  >
                    <option>General Enquiry</option>
                    <option>Product Quote / TDS</option>
                    <option>Dealership / State Agency</option>
                    <option>Plant Water Audit &amp; Services</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>
                    State / Location {form.enquiryType.includes('Dealership') ? '*' : ''}
                  </label>
                  <input
                    value={form.state}
                    onChange={(e) => updateField('state', e.target.value)}
                    placeholder="e.g., Telangana, AP, Maharashtra"
                    className={`field-input ${fieldErrors.state ? 'field-input-error' : ''}`}
                    style={{ ...inputStyle, borderColor: fieldErrors.state ? '#ef4444' : '#cbd5e1' }}
                  />
                  {fieldErrors.state && <FieldError text={fieldErrors.state} />}
                </div>
              </div>

              <div>
                <label style={labelStyle}>Product Code / System of Interest</label>
                <input
                  value={form.productInterest}
                  onChange={(e) => updateField('productInterest', e.target.value)}
                  placeholder="e.g., INTECH BC-411, CT-825P, RC-907"
                  className="field-input"
                  style={inputStyle}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={labelStyle}>Requirements / Water Parameters *</label>
                  <span style={{ fontSize: '0.72rem', color: form.message.length > 1500 ? '#dc2626' : '#64748b' }}>
                    {form.message.length}/1500
                  </span>
                </div>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Share your boiler/cooling/RO capacity, feed water source, or dealership interest..."
                  className={`field-input ${fieldErrors.message ? 'field-input-error' : ''}`}
                  style={{ ...inputStyle, resize: 'vertical', borderColor: fieldErrors.message ? '#ef4444' : '#cbd5e1' }}
                />
                {fieldErrors.message && <FieldError text={fieldErrors.message} />}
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
                  fontSize: '1.04rem',
                  fontWeight: 800,
                  letterSpacing: '0.02em',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #0369a1 0%, #0284c7 48%, #06b6d4 100%)',
                  boxShadow: '0 14px 32px -6px rgba(2, 132, 199, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.35)',
                }}
              >
                <Send size={18} strokeWidth={2.4} />
                <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
              </motion.button>
            </form>
          </div>

          {/* Contact Details + Glassy Google Map */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="glass-card mobile-card-pad"
              style={{
                borderRadius: '26px',
                padding: '28px',
                color: '#0f172a',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px',
                  flexWrap: 'wrap',
                  marginBottom: '20px',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      letterSpacing: '0.07em',
                      textTransform: 'uppercase',
                      color: '#0284c7',
                      marginBottom: '4px',
                    }}
                  >
                    Direct Engineering Desk
                  </div>
                  <h2 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a' }}>
                    {content.contactPerson}
                  </h2>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    background: 'rgba(16, 185, 129, 0.12)',
                    border: '1px solid rgba(16, 185, 129, 0.25)',
                    color: '#059669',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                  }}
                >
                  <Clock size={13} />
                  <span>24 × 7 Support</span>
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {/* Helpline Numbers Tile */}
                <div style={glassSubTile}>
                  <div style={iconBadgeSky}>
                    <Phone size={17} />
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#64748b', marginBottom: '6px' }}>
                      24 × 7 Helpline Numbers
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      <a
                        href={`tel:${content.phonePrimary.replace(/\s+/g, '')}`}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '10px',
                          background: 'rgba(2, 132, 199, 0.08)',
                          border: '1px solid rgba(2, 132, 199, 0.18)',
                          color: '#0369a1',
                          fontWeight: 700,
                          fontSize: '0.88rem',
                        }}
                      >
                        {content.phonePrimary}
                      </a>
                      {content.phoneSecondary && (
                        <a
                          href={`tel:${content.phoneSecondary.replace(/\s+/g, '')}`}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '10px',
                            background: 'rgba(2, 132, 199, 0.08)',
                            border: '1px solid rgba(2, 132, 199, 0.18)',
                            color: '#0369a1',
                            fontWeight: 700,
                            fontSize: '0.88rem',
                          }}
                        >
                          {content.phoneSecondary}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Email Tile */}
                <div style={glassSubTile}>
                  <div style={iconBadgeSky}>
                    <Mail size={17} />
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#64748b', marginBottom: '2px' }}>
                      Official Technical &amp; Sales Email
                    </div>
                    <a
                      href={`mailto:${content.email}`}
                      style={{
                        fontWeight: 700,
                        color: '#0284c7',
                        fontSize: '0.94rem',
                        wordBreak: 'break-word',
                      }}
                    >
                      {content.email}
                    </a>
                  </div>
                </div>

                {/* Office & Factory Tiles */}
                <div className="grid-2" style={{ gap: '12px' }}>
                  <div style={{ ...glassSubTile, flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ ...iconBadgeSky, width: '32px', height: '32px', borderRadius: '9px' }}>
                        <MapPin size={15} />
                      </div>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0369a1' }}>
                        {content.officeTitle || COMPANY_INFO.officeAddress.title}
                      </span>
                    </div>
                    <div style={{ color: '#475569', fontSize: '0.84rem', lineHeight: 1.55 }}>
                      {content.officeAddressLine1} {content.officeAddressLine2} {content.officeAddressLine3}
                    </div>
                  </div>

                  <div style={{ ...glassSubTile, flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ ...iconBadgeSky, width: '32px', height: '32px', borderRadius: '9px' }}>
                        <MapPin size={15} />
                      </div>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0369a1' }}>
                        {content.factoryTitle || COMPANY_INFO.factoryAddress.title}
                      </span>
                    </div>
                    <div style={{ color: '#475569', fontSize: '0.84rem', lineHeight: 1.55 }}>
                      {content.factoryAddressLine1} {content.factoryAddressLine2} {content.factoryAddressLine3}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    paddingTop: '6px',
                    color: '#059669',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2 size={15} />
                  <span>{content.availability}</span>
                </div>
              </div>
            </motion.div>

            {/* Glassy Google Maps Card for Admin-Configured Industry Location */}
            {(() => {
              const fallbackAddress = [
                content.factoryAddressLine1,
                content.factoryAddressLine2,
                content.factoryAddressLine3,
              ]
                .filter(Boolean)
                .join(' ');
              const mapDirectionsUrl = (content.mapDirectionsUrl || '').trim();
              const extractCoordsFromUrl = (url) => {
                if (!url) return '';
                const d34 = url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
                if (d34) return `${d34[1]},${d34[2]}`;
                const atCoords = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
                if (atCoords) return `${atCoords[1]},${atCoords[2]}`;
                const qCoords = url.match(/[?&](?:q|query|ll)=(-?\d+\.\d+),(-?\d+\.\d+)/);
                if (qCoords) return `${qCoords[1]},${qCoords[2]}`;
                if (url.includes('k2QzDdVcNhYZr5TB9')) return '17.5221633,78.4571507';
                return '';
              };
              const mapQuery = (
                extractCoordsFromUrl(mapDirectionsUrl) ||
                content.mapQuery ||
                fallbackAddress ||
                '17.5221633,78.4571507'
              ).trim();
              const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=17&output=embed`;
              const navigateHref =
                mapDirectionsUrl ||
                `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
              const mapTitle = content.mapLocationName || content.companyName || 'INTECH CHEMICALS';
              const mapSubtitle = fallbackAddress || mapQuery;

              return (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  style={{
                    background: 'rgba(255, 255, 255, 0.78)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderRadius: '26px',
                    padding: '14px',
                    border: '1px solid rgba(255, 255, 255, 0.9)',
                    boxShadow: '0 24px 56px -16px rgba(2, 132, 199, 0.2), 0 4px 16px rgba(15, 23, 42, 0.06)',
                  }}
                >
                  <div
                    onClick={() => setMapInteractive(true)}
                    onMouseLeave={() => setMapInteractive(false)}
                    style={{
                      position: 'relative',
                      borderRadius: '18px',
                      overflow: 'hidden',
                      border: '1px solid rgba(148, 163, 184, 0.22)',
                      background: '#e2e8f0',
                      height: '310px',
                      cursor: mapInteractive ? 'grab' : 'pointer',
                    }}
                  >
                    <iframe
                      title={`${mapTitle} Location Map`}
                      src={embedSrc}
                      width="100%"
                      height="100%"
                      style={{
                        border: 0,
                        display: 'block',
                        pointerEvents: mapInteractive ? 'auto' : 'none',
                      }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />

                    {/* Centered Location Pin Icon (always marks the admin-configured industry location) */}
                    {!mapInteractive && (
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -100%)',
                          pointerEvents: 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          zIndex: 2,
                        }}
                      >
                        <motion.div
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                          style={{
                            filter: 'drop-shadow(0 6px 10px rgba(15, 23, 42, 0.35))',
                          }}
                        >
                          <svg width="38" height="48" viewBox="0 0 38 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M19 0C8.506 0 0 8.506 0 19C0 33.25 19 48 19 48C19 48 38 33.25 38 19C38 8.506 29.494 0 19 0Z"
                              fill="#EA4335"
                            />
                            <circle cx="19" cy="18.5" r="7.5" fill="#FFFFFF" />
                            <circle cx="19" cy="18.5" r="3.5" fill="#B31412" />
                          </svg>
                        </motion.div>
                      </div>
                    )}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      padding: '14px 8px 6px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0, flex: '1 1 200px' }}>
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '12px',
                          background: 'rgba(2, 132, 199, 0.1)',
                          border: '1px solid rgba(2, 132, 199, 0.2)',
                          color: '#0284c7',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <MapPin size={19} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            lineHeight: 1,
                            marginBottom: '4px',
                            overflow: 'hidden',
                          }}
                        >
                          <BrandWordmark
                            name={mapTitle}
                            color="#074785"
                            height={17}
                          />
                        </div>
                        <div
                          style={{
                            fontSize: '0.79rem',
                            color: '#64748b',
                            lineHeight: 1.4,
                            marginTop: '2px',
                          }}
                        >
                          {mapSubtitle}
                        </div>
                      </div>
                    </div>

                    <motion.a
                      href={navigateHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-primary"
                      style={{
                        minHeight: '42px',
                        padding: '10px 18px',
                        borderRadius: '12px',
                        fontSize: '0.88rem',
                        flexShrink: 0,
                      }}
                    >
                      <Navigation size={15} />
                      <span>Navigate</span>
                    </motion.a>
                  </div>
                </motion.div>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}

function FieldError({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
        color: '#dc2626',
        fontSize: '0.76rem',
        fontWeight: 600,
        marginTop: '5px',
      }}
    >
      <AlertCircle size={12} />
      <span>{text}</span>
    </motion.div>
  );
}

const glassSubTile = {
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
  padding: '14px 16px',
  borderRadius: '16px',
  background: 'rgba(255, 255, 255, 0.62)',
  border: '1px solid rgba(2, 132, 199, 0.14)',
  boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.85)',
};

const iconBadgeSky = {
  width: '40px',
  height: '40px',
  borderRadius: '12px',
  background: 'rgba(2, 132, 199, 0.1)',
  border: '1px solid rgba(2, 132, 199, 0.2)',
  color: '#0284c7',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
};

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

