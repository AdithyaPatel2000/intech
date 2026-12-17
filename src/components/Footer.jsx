import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, Clock } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import BrandWordmark from './BrandWordmark';

export default function Footer() {
  const { content } = useSiteContent();
  const phone1Href = `tel:${content.phonePrimary.replace(/\s+/g, '')}`;
  const phone2Href = `tel:${content.phoneSecondary.replace(/\s+/g, '')}`;
  return (
    <footer
      className="site-footer"
      style={{
        background: 'linear-gradient(180deg, #041020 0%, #020813 100%)',
        color: '#cbd5e1',
        borderTop: '1px solid rgba(56, 189, 248, 0.16)',
        paddingTop: '68px',
        paddingBottom: '32px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '40px',
            paddingBottom: '48px',
            borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
          }}
        >
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <img
                src={content.companyLogoUrl || '/assets/intech-hex-badge.jpeg'}
                alt={content.companyName || 'INTECH Chemicals'}
                style={{ width: '56px', height: '56px', borderRadius: '10px', objectFit: 'contain', display: 'block' }}
              />
              <div>
                <div style={{ lineHeight: 1, marginBottom: '5px' }}>
                  <BrandWordmark name={content.companyName} color="#ffffff" height={19} />
                </div>
                <div style={{ color: '#38bdf8', fontSize: '0.78rem', fontWeight: 600 }}>
                  ISO 9001:2015 CERTIFIED • EST. {content.established}
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.65, color: '#94a3b8', marginBottom: '16px' }}>
              {content.footerTagline}
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '0.84rem', fontWeight: 600 }}>
              <Clock size={15} color="#38bdf8" style={{ flexShrink: 0 }} />
              <span>{content.availability}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display" style={{ color: '#ffffff', fontSize: '1rem', fontWeight: 700, marginBottom: '16px' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
              <li><Link to="/" style={{ color: '#94a3b8' }}>Home</Link></li>
              <li><Link to="/products" style={{ color: '#94a3b8' }}>Product Catalog</Link></li>
              <li><Link to="/services" style={{ color: '#94a3b8' }}>Engineering Services</Link></li>
              <li><Link to="/gallery" style={{ color: '#94a3b8' }}>Media Gallery</Link></li>
              <li><Link to="/about" style={{ color: '#94a3b8' }}>About &amp; Quality Policy</Link></li>
              <li><Link to="/contact" style={{ color: '#94a3b8' }}>Dealerships &amp; Contact</Link></li>
            </ul>
          </div>

          {/* Office & Factory */}
          <div>
            <h4 className="font-display" style={{ color: '#ffffff', fontSize: '1rem', fontWeight: 700, marginBottom: '16px' }}>
              Hyderabad Facilities
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.88rem', color: '#94a3b8' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <MapPin size={16} color="#38bdf8" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <strong style={{ color: '#e2e8f0', display: 'block', marginBottom: '2px' }}>Office:</strong>
                  {content.officeAddressLine1} {content.officeAddressLine2} {content.officeAddressLine3}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <MapPin size={16} color="#22d3ee" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <strong style={{ color: '#e2e8f0', display: 'block', marginBottom: '2px' }}>Factory:</strong>
                  {content.factoryAddressLine1} {content.factoryAddressLine2} {content.factoryAddressLine3}
                </div>
              </div>
            </div>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="font-display" style={{ color: '#ffffff', fontSize: '1rem', fontWeight: 700, marginBottom: '16px' }}>
              Direct Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
              <div style={{ color: '#e2e8f0', fontWeight: 600 }}>{content.contactPerson}</div>
              <a href={phone1Href} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#7dd3fc' }}>
                <Phone size={15} />
                <span>{content.phonePrimary}</span>
              </a>
              <a href={phone2Href} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#7dd3fc' }}>
                <Phone size={15} />
                <span>{content.phoneSecondary}</span>
              </a>
              <a href={`mailto:${content.email}`} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8' }}>
                <Mail size={15} color="#38bdf8" />
                <span>{content.email}</span>
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '0.82rem', marginTop: '4px' }}>
                <ShieldCheck size={15} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>Confidence • Commitment • Responsibility</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            fontSize: '0.82rem',
            color: '#64748b',
          }}
        >
          <span>© {new Date().getFullYear()} {content.footerCopyright}</span>
          <span>{content.footerLocationLabel}</span>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .site-footer { padding-bottom: 92px !important; padding-top: 48px !important; }
        }
      `}</style>
    </footer>
  );
}

