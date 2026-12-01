import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, PhoneCall, ArrowRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Enquiries & Contact' },
];

export default function Navbar() {
  const { content } = useSiteContent();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const solidHeader = scrolled || !isHome;

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        background: solidHeader ? 'rgba(255, 255, 255, 0.94)' : 'rgba(3, 11, 23, 0.5)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: solidHeader
          ? '1px solid rgba(2, 132, 199, 0.12)'
          : '1px solid rgba(125, 211, 252, 0.14)',
        boxShadow: solidHeader ? '0 10px 30px -12px rgba(15, 23, 42, 0.1)' : 'none',
      }}
    >
      <div
        className="container nav-inner"
        style={{
          height: '70px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            minWidth: 0,
          }}
        >
          <img
            src={content.companyLogoUrl || '/assets/intech-hex-badge.jpeg'}
            alt={content.companyName || 'INTECH Chemicals Badge'}
            className="nav-logo-img"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              objectFit: 'cover',
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(2, 132, 199, 0.25)',
            }}
          />
          <div style={{ minWidth: 0 }}>
            <div
              className="font-display nav-brand-title"
              style={{
                fontSize: '1.02rem',
                fontWeight: 800,
                letterSpacing: '0.02em',
                color: solidHeader ? '#0369a1' : '#ffffff',
                lineHeight: 1.15,
                whiteSpace: 'nowrap',
              }}
            >
              {content.companyName}
            </div>
            <div
              className="nav-brand-sub"
              style={{
                fontSize: '0.66rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: solidHeader ? '#0284c7' : '#7dd3fc',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              Water Treatment • Since 2005
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          {NAV_LINKS.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                style={{
                  position: 'relative',
                  padding: '9px 14px',
                  fontSize: '0.9rem',
                  fontWeight: active ? 600 : 500,
                  color: active
                    ? solidHeader
                      ? '#0284c7'
                      : '#38bdf8'
                    : solidHeader
                    ? '#334155'
                    : '#e2e8f0',
                  borderRadius: '10px',
                  transition: 'color 0.2s ease',
                }}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '10px',
                      background: solidHeader
                        ? 'rgba(2, 132, 199, 0.1)'
                        : 'rgba(56, 189, 248, 0.14)',
                      zIndex: -1,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link to="/contact" className="btn-primary" style={{ padding: '10px 18px', fontSize: '0.86rem', minHeight: '40px' }}>
            <span>Get Quote</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="mobile-toggle" style={{ display: 'none', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <a
            href="tel:+919849552922"
            aria-label="Call INTECH Chemicals"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: solidHeader ? 'rgba(2, 132, 199, 0.1)' : 'rgba(56, 189, 248, 0.16)',
              color: solidHeader ? '#0284c7' : '#38bdf8',
            }}
          >
            <PhoneCall size={18} />
          </a>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: solidHeader ? 'rgba(15, 23, 42, 0.05)' : 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              color: solidHeader ? '#0f172a' : '#ffffff',
            }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              overflow: 'hidden',
              background: '#07192f',
              borderTop: '1px solid rgba(56, 189, 248, 0.2)',
            }}
          >
            <div className="container" style={{ padding: '14px 16px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    color: location.pathname === item.to ? '#38bdf8' : '#e2e8f0',
                    background: location.pathname === item.to ? 'rgba(56, 189, 248, 0.12)' : 'transparent',
                    fontWeight: 600,
                    fontSize: '0.96rem',
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '6px' }}>
                <a
                  href="tel:+919849552922"
                  className="btn-secondary-dark"
                  style={{ fontSize: '0.86rem', padding: '10px 12px' }}
                >
                  <PhoneCall size={15} />
                  <span>Call Now</span>
                </a>
                <Link to="/contact" className="btn-primary" style={{ fontSize: '0.86rem', padding: '10px 12px' }}>
                  <span>Get Quote</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: inline-flex !important; }
        }
        @media (max-width: 420px) {
          .nav-brand-title { font-size: 0.94rem !important; }
          .nav-brand-sub { font-size: 0.6rem !important; }
          .nav-logo-img { width: 36px !important; height: 36px !important; }
        }
      `}</style>
    </header>
  );
}
