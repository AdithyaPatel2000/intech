import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin, CheckCircle2, Database, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { submitEnquiry } from '../firebase/enquiries';
import { isFirebaseConfigured } from '../firebase/config';
import { useSiteContent } from '../context/SiteContentContext';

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please provide your name and contact phone number.');
      return;
    }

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
    <div style={{ paddingTop: '96px', paddingBottom: '88px', background: '#f4f8fc', minHeight: '100vh' }}>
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
            className="mobile-card-pad"
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              padding: '32px',
              border: '1px solid rgba(2, 132, 199, 0.14)',
              boxShadow: 'var(--shadow-card)',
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

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="grid-2" style={{ gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Your Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Company / Plant Name</label>
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Industry / Organization"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Phone / Mobile *</label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 ..."
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Enquiry Type</label>
                  <select
                    value={form.enquiryType}
                    onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                    style={inputStyle}
                  >
                    <option>General Enquiry</option>
                    <option>Product Quote / TDS</option>
                    <option>Dealership / State Agency</option>
                    <option>Plant Water Audit &amp; Services</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>State / Location</label>
                  <input
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    placeholder="e.g., Telangana, AP, Maharashtra"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Product Code / System of Interest</label>
                <input
                  value={form.productInterest}
                  onChange={(e) => setForm({ ...form, productInterest: e.target.value })}
                  placeholder="e.g., INTECH BC-411, CT-825P, RC-907"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Requirements / Water Parameters</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share your boiler/cooling/RO capacity, feed water source, or dealership interest..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              <button type="submit" disabled={submitting} className="btn-primary" style={{ justifyContent: 'center' }}>
                <Send size={16} />
                <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
              </button>
            </form>
          </div>

          {/* Contact Details + Recent Enquiries */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div
              style={{
                background: 'linear-gradient(135deg, #061830 0%, #0b2d56 100%)',
                borderRadius: '24px',
                padding: '32px',
                color: '#ffffff',
              }}
            >
              <h2 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '18px' }}>
                Direct Contact — {content.contactPerson}
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.95rem' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Phone size={18} color="#38bdf8" style={{ marginTop: '3px' }} />
                  <div>
                    <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>24 × 7 Helpline Numbers</div>
                    <a href={`tel:${content.phonePrimary.replace(/\s+/g, '')}`} style={{ display: 'block', fontWeight: 700, color: '#ffffff' }}>
                      {content.phonePrimary}
                    </a>
                    <a href={`tel:${content.phoneSecondary.replace(/\s+/g, '')}`} style={{ display: 'block', fontWeight: 700, color: '#ffffff' }}>
                      {content.phoneSecondary}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Mail size={18} color="#38bdf8" style={{ marginTop: '3px' }} />
                  <div>
                    <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Email</div>
                    <a href={`mailto:${content.email}`} style={{ fontWeight: 600, color: '#7dd3fc' }}>
                      {content.email}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <MapPin size={18} color="#38bdf8" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <div>
                    <div style={{ color: '#7dd3fc', fontWeight: 700, fontSize: '0.82rem' }}>{COMPANY_INFO.officeAddress.title}</div>
                    <div style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>
                      {content.officeAddressLine1} {content.officeAddressLine2} {content.officeAddressLine3}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <MapPin size={18} color="#22d3ee" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <div>
                    <div style={{ color: '#7dd3fc', fontWeight: 700, fontSize: '0.82rem' }}>{COMPANY_INFO.factoryAddress.title}</div>
                    <div style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>
                      {content.factoryAddressLine1} {content.factoryAddressLine2} {content.factoryAddressLine3}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#34d399', fontSize: '0.84rem', fontWeight: 600, marginTop: '6px' }}>
                  <Clock size={15} />
                  <span>{content.availability}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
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

