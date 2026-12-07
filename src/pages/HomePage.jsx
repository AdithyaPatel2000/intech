import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Droplets,
  ShieldCheck,
  Award,
  Clock,
  FlaskConical,
  Factory,
  Handshake,
  ChevronRight,
} from 'lucide-react';
import WaterCanvas from '../components/WaterCanvas';
import TreatmentFlowSection from '../components/TreatmentFlowSection';
import BrandWordmark from '../components/BrandWordmark';
import { PRODUCT_CATEGORIES } from '../data/productsData';
import { COMPANY_INFO } from '../data/companyData';
import { useSiteContent } from '../context/SiteContentContext';

const STATS = [
  { value: '2005', label: 'Established Heritage', sub: '20+ Years Excellence' },
  { value: '44+', label: 'Specialty Formulations', sub: 'BC, CT, RC, MC, DS, FS' },
  { value: '9', label: 'Treatment Divisions', sub: 'Total Water Solutions' },
  { value: '24×7', label: '365 Days Support', sub: 'Pan-India Service' },
];

export default function HomePage() {
  const { content } = useSiteContent();
  return (
    <div>
      {/* 1. HERO SECTION — Full-Screen Water Treatment Banner Video + Molecular Overlay */}
      <section
        className="hero-section"
        style={{
          position: 'relative',
          minHeight: '100vh',
          paddingTop: '120px',
          paddingBottom: '120px',
          background: '#030b17',
          color: '#ffffff',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {/* Full-Screen Background Video */}
        <video
          key={content.heroVideoUrl || '/assets/hero-water-treatment.mp4'}
          src={content.heroVideoUrl || '/assets/hero-water-treatment.mp4'}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={content.heroPosterUrl || '/assets/water-droplet-hero.jpeg'}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
            zIndex: 0,
          }}
        />

        {/* Cinematic Gradient Scrim for Crisp Text Readability */}
        <div
          aria-hidden="true"
          className="hero-scrim"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(105deg, rgba(3, 11, 23, 0.88) 0%, rgba(3, 11, 23, 0.62) 48%, rgba(6, 24, 48, 0.34) 100%)',
            zIndex: 1,
          }}
        />

        {/* Subtle Molecular Particle Overlay */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.42,
            mixBlendMode: 'screen',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        >
          <WaterCanvas />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            className="hero-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.9fr)',
              gap: '48px',
              alignItems: 'center',
            }}
          >
            {/* Left Copy */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '8px 16px',
                  borderRadius: '999px',
                  background: 'rgba(14, 165, 233, 0.16)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  color: '#7dd3fc',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  marginBottom: '22px',
                }}
              >
                <Droplets size={15} />
                <span>{content.heroBadge}</span>
              </motion.div>

              <motion.h1
                className="font-display"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                style={{
                  fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)',
                  fontWeight: 800,
                  lineHeight: 1.08,
                  marginBottom: '22px',
                }}
              >
                {content.heroTitleLine1} <br />
                <span className="text-gradient-water">{content.heroTitleHighlight}</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                style={{
                  fontSize: '1.08rem',
                  lineHeight: 1.72,
                  color: '#cbd5e1',
                  maxWidth: '600px',
                  marginBottom: '32px',
                }}
              >
                {content.heroDescription}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.3 }}
                className="hero-cta-row"
                style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '36px' }}
              >
                <Link to="/products" className="btn-primary mobile-cta-full">
                  <FlaskConical size={17} />
                  <span>Explore 44+ Formulations</span>
                  <ArrowRight size={17} />
                </Link>
                <Link to="/contact" className="btn-secondary-dark mobile-cta-full">
                  <Handshake size={17} />
                  <span>Dealership &amp; Quote</span>
                </Link>
              </motion.div>

              {/* Stats Strip */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="grid-mobile-2"
              >
                {(content.stats || STATS).map((stat) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ y: -3, borderColor: 'rgba(56, 189, 248, 0.5)' }}
                    transition={{ duration: 0.2 }}
                    className="glass-dark"
                    style={{
                      padding: '14px 16px',
                      borderRadius: '14px',
                    }}
                  >
                    <div className="font-display" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#38bdf8' }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#ffffff' }}>{stat.label}</div>
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{stat.sub}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right Glassmorphic Chemical Program & Quality Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-dark mobile-card-pad"
              style={{
                background: 'rgba(4, 16, 34, 0.62)',
                borderRadius: '26px',
                padding: '28px',
                position: 'relative',
                boxShadow: '0 30px 80px -20px rgba(2, 132, 199, 0.4)',
              }}
            >
              {/* Brand Header from Documentation */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px',
                  paddingBottom: '18px',
                  marginBottom: '20px',
                  borderBottom: '1px solid rgba(125, 211, 252, 0.16)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img
                    src={content.companyLogoUrl || '/assets/intech-hex-badge.jpeg'}
                    alt={content.companyName || 'INTECH Chemicals Since 2005'}
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '12px',
                      objectFit: 'contain',
                      display: 'block',
                      border: '1px solid rgba(56, 189, 248, 0.35)',
                    }}
                  />
                  <div>
                    <div style={{ lineHeight: 1, marginBottom: '4px' }}>
                      <BrandWordmark
                        name={content.companyName || 'INTECH CHEMICALS'}
                        color="#ffffff"
                        height={19}
                      />
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#7dd3fc', fontWeight: 600 }}>
                      {content.heroCardLocation || 'IDA Jeedimetla, Hyderabad • Since 2005'}
                    </div>
                  </div>
                </div>
                <img
                  src={content.qualitySealUrl || '/assets/quality-seal.jpeg'}
                  alt="Confidence Commitment Responsibility"
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '1px solid rgba(250, 204, 21, 0.45)',
                    flexShrink: 0,
                  }}
                />
              </div>

              {/* Animated Brand Logo Reveal Showcase */}
              <div
                style={{
                  position: 'relative',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  aspectRatio: '16 / 9',
                  marginBottom: '18px',
                  background: '#030b17',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  boxShadow: '0 14px 32px -10px rgba(6, 182, 212, 0.35)',
                }}
              >
                <video
                  key={content.brandVideoUrl || '/assets/brand-logo-reveal.mp4'}
                  src={content.brandVideoUrl || '/assets/brand-logo-reveal.mp4'}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  poster={content.companyLogoUrl || '/assets/intech-hex-badge.jpeg'}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                    boxShadow: 'inset 0 0 24px rgba(2, 132, 199, 0.22)',
                  }}
                />
              </div>

              {/* Core Treatment Programs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                {[
                  { label: 'Boiler Scale & O₂ Inhibition', pct: 99, code: 'BC-411 / BC-451', to: '/products?category=boiler' },
                  { label: 'Cooling Tower Corrosion Shield', pct: 98, code: 'CT-825P / CT-826', to: '/products?category=cooling-tower' },
                  { label: 'RO Silica & Bio-Fouling Control', pct: 97, code: 'RC-907 / MC-536', to: '/products?category=ro-antiscalant' },
                  { label: 'ETP, STP & Evaporator Care', pct: 96, code: 'DFC-829 / EA-522', to: '/products?category=etp-evaporator' },
                ].map((bar, i) => (
                  <Link key={bar.label} to={bar.to} style={{ display: 'block' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '6px', gap: '8px' }}>
                      <span style={{ color: '#e2e8f0', fontWeight: 500 }}>{bar.label}</span>
                      <span className="font-mono" style={{ color: '#38bdf8', fontWeight: 600, flexShrink: 0 }}>
                        {bar.code}
                      </span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(148, 163, 184, 0.2)', overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${bar.pct}%` }}
                        transition={{ duration: 1.1, delay: 0.45 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          height: '100%',
                          borderRadius: '999px',
                          background: 'linear-gradient(90deg, #0284c7, #22d3ee)',
                        }}
                      />
                    </div>
                  </Link>
                ))}
              </div>

              {/* Credibility Footer Strip */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  paddingTop: '14px',
                  borderTop: '1px solid rgba(125, 211, 252, 0.16)',
                  fontSize: '0.78rem',
                  color: '#cbd5e1',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#34d399', fontWeight: 600 }}>
                  <ShieldCheck size={15} />
                  Confidence • Commitment • Responsibility
                </span>
                <span className="font-mono" style={{ color: '#7dd3fc', fontWeight: 600 }}>
                  24×7 Support
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Animated Fluid Wave Bottom Divider */}
        <div
          style={{
            position: 'absolute',
            bottom: -1,
            left: 0,
            width: '100%',
            overflow: 'hidden',
            lineHeight: 0,
            zIndex: 3,
          }}
        >
          <svg
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            style={{ width: '200%', height: '68px', display: 'block' }}
            className="wave-animate-slow"
          >
            <path
              d="M0,48 C240,90 480,6 720,48 C960,90 1200,6 1440,48 L1440,90 L0,90 Z"
              fill="#f4f8fc"
              fillOpacity="0.4"
            />
            <path
              d="M0,56 C240,12 480,88 720,56 C960,12 1200,88 1440,56 L1440,90 L0,90 Z"
              fill="#f4f8fc"
            />
          </svg>
        </div>
      </section>

      {/* 2. INTERACTIVE WATER TREATMENT FLOW SECTION */}
      <TreatmentFlowSection />

      {/* 3. 9 CHEMICAL DIVISIONS SHOWCASE */}
      <section
        className="mobile-section"
        style={{
          padding: '92px 0',
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #edf6fc 0%, #e3f0fb 52%, #f1f7fd 100%)',
        }}
      >
        {/* Subtle ambient orbs so frosted glass cards blur real depth */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '8%',
            left: '-6%',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(56, 189, 248, 0) 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '4%',
            right: '-6%',
            width: '460px',
            height: '460px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.22) 0%, rgba(6, 182, 212, 0) 70%)',
            pointerEvents: 'none',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '20px',
              marginBottom: '44px',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: '#0284c7',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: '10px',
                }}
              >
                Complete Product Portfolio
              </div>
              <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 800, color: '#0f172a' }}>
                9 Specialized Chemical Divisions
              </h2>
            </div>
            <Link to="/products" className="btn-primary">
              <span>View Full Catalog</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {PRODUCT_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                whileHover={{
                  y: -6,
                  boxShadow: '0 24px 48px -12px rgba(2, 132, 199, 0.24), inset 0 1px 0 rgba(255, 255, 255, 1)',
                }}
                style={{
                  borderRadius: '22px',
                  padding: '26px',
                  background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.74) 0%, rgba(236, 247, 255, 0.44) 100%)',
                  backdropFilter: 'blur(18px) saturate(165%)',
                  WebkitBackdropFilter: 'blur(18px) saturate(165%)',
                  border: '1px solid rgba(255, 255, 255, 0.88)',
                  boxShadow:
                    '0 16px 38px -14px rgba(2, 132, 199, 0.16), 0 4px 14px rgba(15, 23, 42, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <span
                      className="font-mono"
                      style={{
                        padding: '5px 11px',
                        borderRadius: '8px',
                        background: `${cat.accent}18`,
                        color: cat.accent,
                        fontSize: '0.76rem',
                        fontWeight: 700,
                      }}
                    >
                      {cat.badge}
                    </span>
                    <Droplets size={18} color={cat.accent} />
                  </div>
                  <h3 className="font-display" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
                    {cat.name}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, marginBottom: '18px' }}>
                    {cat.description}
                  </p>
                </div>

                <Link
                  to={`/products?category=${cat.id}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    color: cat.accent,
                  }}
                >
                  <span>Browse Formulations</span>
                  <ChevronRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES SERVED */}
      <section
        className="mobile-section"
        style={{
          padding: '88px 0',
          background: 'linear-gradient(135deg, #061830 0%, #0b294d 100%)',
          color: '#ffffff',
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
            <div style={{ color: '#38bdf8', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '10px' }}>
              Sectors We Empower
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '12px' }}>
              Trusted Across Heavy &amp; Process Industries
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.6 }}>
              Tailored chemical programs engineered for Indian water conditions—from high-TDS bore water to zero-liquid-discharge plants.
            </p>
          </div>

          <div className="grid-3">
            {COMPANY_INFO.industries.map((ind, idx) => (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                className="glass-dark"
                style={{
                  padding: '26px',
                  borderRadius: '20px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <Factory size={20} color="#38bdf8" />
                  <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                    {ind.name}
                  </h3>
                </div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#7dd3fc', marginBottom: '8px' }}>
                  {ind.focus}
                </div>
                <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6 }}>{ind.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. QUALITY POLICY & DEALERSHIP CTA */}
      <section className="mobile-section glass-page-bg" style={{ padding: '88px 0' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '32px', alignItems: 'stretch' }}>
            {/* Quality Policy Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="glass-card"
              style={{
                borderRadius: '24px',
                padding: '34px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Award size={24} color="#0284c7" />
                    <h3 className="font-display" style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0f172a' }}>
                      Our Quality Policy
                    </h3>
                  </div>
                  <img
                    src={content.qualitySealUrl || '/assets/quality-seal.jpeg'}
                    alt="Confidence Commitment Responsibility Seal"
                    style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                </div>
                <blockquote
                  style={{
                    fontSize: '1.05rem',
                    lineHeight: 1.7,
                    color: '#334155',
                    fontStyle: 'italic',
                    paddingLeft: '18px',
                    borderLeft: '4px solid #0284c7',
                    marginBottom: '24px',
                  }}
                >
                  “{content.qualityPolicy}”
                </blockquote>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {(content.values || COMPANY_INFO.values).map((val) => (
                  <span
                    key={val}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 14px',
                      borderRadius: '999px',
                      background: 'rgba(2, 132, 199, 0.08)',
                      color: '#0369a1',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                    }}
                  >
                    <ShieldCheck size={15} />
                    {val}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Dealership & 24x7 Support Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              style={{
                background: 'linear-gradient(135deg, #0369a1 0%, #0284c7 55%, #06b6d4 100%)',
                borderRadius: '24px',
                padding: '34px',
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 24px 50px -16px rgba(2, 132, 199, 0.45)',
              }}
            >
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '999px', background: 'rgba(255,255,255,0.16)', fontSize: '0.78rem', fontWeight: 700, marginBottom: '18px' }}>
                  <Clock size={14} />
                  <span>24 × 7 × 365 DAYS AVAILABILITY</span>
                </div>
                <h3 className="font-display" style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '14px' }}>
                  {content.dealershipHeadline}
                </h3>
                <p style={{ fontSize: '1rem', lineHeight: 1.7, color: '#e0f2fe', marginBottom: '26px' }}>
                  {content.dealershipDescription}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <Link
                  to="/contact"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '13px 22px',
                    borderRadius: '12px',
                    background: '#ffffff',
                    color: '#0369a1',
                    fontWeight: 700,
                    fontSize: '0.94rem',
                  }}
                >
                  <span>Apply for Dealership / Quote</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={`tel:${content.phonePrimary.replace(/\s+/g, '')}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '13px 20px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.45)',
                    color: '#ffffff',
                    fontWeight: 600,
                    fontSize: '0.94rem',
                  }}
                >
                  <span>Call {content.phonePrimary}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
        }
        @media (max-width: 768px) {
          .hero-section {
            min-height: 92vh !important;
            padding-top: 94px !important;
            padding-bottom: 92px !important;
          }
          .hero-scrim {
            background: linear-gradient(180deg, rgba(3, 11, 23, 0.78) 0%, rgba(3, 11, 23, 0.58) 55%, rgba(3, 11, 23, 0.85) 100%) !important;
          }
        }
      `}</style>
    </div>
  );
}

