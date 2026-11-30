import { Link, useLocation } from 'react-router-dom';
import { FlaskConical, PhoneCall, MessageSquare } from 'lucide-react';

/**
 * Sticky glassmorphic bottom action bar for mobile users (< 768px)
 * giving 1-tap access to Products, 24x7 Call, and Enquiries.
 */
export default function MobileActionBar() {
  const { pathname } = useLocation();

  return (
    <div
      className="mobile-bottom-bar"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 45,
        background: 'rgba(6, 24, 48, 0.94)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderTop: '1px solid rgba(56, 189, 248, 0.25)',
        padding: '8px 12px calc(8px + env(safe-area-inset-bottom, 0px))',
        display: 'none',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '8px',
        boxShadow: '0 -10px 30px rgba(3, 11, 23, 0.35)',
      }}
    >
      <Link
        to="/products"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '3px',
          padding: '6px 4px',
          borderRadius: '10px',
          background: pathname === '/products' ? 'rgba(56, 189, 248, 0.18)' : 'transparent',
          color: pathname === '/products' ? '#38bdf8' : '#e2e8f0',
          fontSize: '0.72rem',
          fontWeight: 600,
        }}
      >
        <FlaskConical size={18} />
        <span>Products</span>
      </Link>

      <a
        href="tel:+919849552922"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '3px',
          padding: '6px 4px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #0284c7 0%, #06b6d4 100%)',
          color: '#ffffff',
          fontSize: '0.72rem',
          fontWeight: 700,
          boxShadow: '0 4px 14px rgba(6, 182, 212, 0.4)',
        }}
      >
        <PhoneCall size={18} />
        <span>Call 24×7</span>
      </a>

      <Link
        to="/contact"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '3px',
          padding: '6px 4px',
          borderRadius: '10px',
          background: pathname === '/contact' ? 'rgba(56, 189, 248, 0.18)' : 'transparent',
          color: pathname === '/contact' ? '#38bdf8' : '#e2e8f0',
          fontSize: '0.72rem',
          fontWeight: 600,
        }}
      >
        <MessageSquare size={18} />
        <span>Get Quote</span>
      </Link>

      <style>{`
        @media (max-width: 768px) {
          .mobile-bottom-bar { display: grid !important; }
        }
      `}</style>
    </div>
  );
}

