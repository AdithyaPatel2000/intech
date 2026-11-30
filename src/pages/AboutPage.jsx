import { motion } from 'framer-motion';
import { ShieldCheck, Award, Building2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { useSiteContent } from '../context/SiteContentContext';

export default function AboutPage() {
  const { content } = useSiteContent();
  const paragraphs = [content.aboutPara1, content.aboutPara2, content.aboutPara3, content.aboutPara4].filter(Boolean);
  return (
    <div style={{ paddingTop: '96px', paddingBottom: '88px', background: '#f4f8fc', minHeight: '100vh' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mobile-card-pad"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '42px',
            border: '1px solid rgba(2, 132, 199, 0.14)',
            boxShadow: 'var(--shadow-card)',
            marginBottom: '32px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '28px', alignItems: 'center', marginBottom: '28px' }}>
            <img
              src="/assets/intech-droplet.png"
              alt="INTECH Droplet"
              style={{ width: '88px', height: '88px', objectFit: 'contain' }}
            />
            <div>
              <div style={{ color: '#0284c7', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '6px' }}>
                Company Profile • Since {COMPANY_INFO.established}
              </div>
              <h1 className="font-display" style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', fontWeight: 800, color: '#0f172a' }}>
                About {COMPANY_INFO.name}
              </h1>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: '#334155', fontSize: '1.01rem', lineHeight: 1.75, marginBottom: '28px' }}>
            {paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Guarantees & Team Departments from ABOUT US.doc */}
          <div className="grid-2" style={{ gap: '20px', paddingTop: '22px', borderTop: '1px solid #e2e8f0' }}>
            <div>
              <h2 className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', marginBottom: '12px' }}>
                Our Customer Assurance
              </h2>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', color: '#334155', fontSize: '0.92rem' }}>
                {COMPANY_INFO.guarantees.map((g) => (
                  <li key={g} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <ShieldCheck size={16} color="#0284c7" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', marginBottom: '12px' }}>
                Dedicated Organisational Divisions
              </h2>
              <p style={{ fontSize: '0.9rem', color: '#475569', marginBottom: '12px', lineHeight: 1.6 }}>
                Our young, energetic, and experienced team operates across:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {COMPANY_INFO.departments.map((dept) => (
                  <span
                    key={dept}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '999px',
                      background: '#f1f5f9',
                      border: '1px solid #cbd5e1',
                      color: '#0f172a',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                    }}
                  >
                    {dept}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid-2" style={{ gap: '28px' }}>
          <div
            style={{
              background: '#ffffff',
              borderRadius: '22px',
              padding: '32px',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Award size={22} color="#0284c7" />
              <h2 className="font-display" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>
                Quality Policy
              </h2>
            </div>
            <p style={{ color: '#334155', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '20px' }}>
              “{content.qualityPolicy}”
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <img src="/assets/quality-seal.jpeg" alt="Quality Seal" style={{ width: '76px', height: '76px', borderRadius: '50%' }} />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {COMPANY_INFO.values.map((v) => (
                  <span
                    key={v}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '6px 12px',
                      borderRadius: '999px',
                      background: 'rgba(2, 132, 199, 0.1)',
                      color: '#0369a1',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                    }}
                  >
                    <ShieldCheck size={14} />
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              background: '#ffffff',
              borderRadius: '22px',
              padding: '32px',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Building2 size={22} color="#0284c7" />
              <h2 className="font-display" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>
                Our Hyderabad Facilities
              </h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: '#475569', fontSize: '0.95rem', lineHeight: 1.65 }}>
              <div>
                <strong style={{ color: '#0f172a', display: 'block' }}>{COMPANY_INFO.officeAddress.title}</strong>
                {content.officeAddressLine1} {content.officeAddressLine2} {content.officeAddressLine3}
              </div>
              <div>
                <strong style={{ color: '#0f172a', display: 'block' }}>{COMPANY_INFO.factoryAddress.title}</strong>
                {content.factoryAddressLine1} {content.factoryAddressLine2} {content.factoryAddressLine3}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

