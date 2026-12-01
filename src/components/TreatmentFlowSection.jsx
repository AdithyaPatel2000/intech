import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, Flame, Wind, Recycle, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const STAGES = [
  {
    id: 'ro',
    step: '01',
    title: 'RO & Membrane Pretreatment',
    subtitle: 'High-Silica & Potable Water Recovery',
    icon: Droplets,
    color: '#2563eb',
    glow: 'rgba(37, 99, 235, 0.35)',
    image: '/assets/ro-plant.jpeg',
    mechanism:
      'Threshold dispersion & crystal-lattice distortion prevents silica, calcium carbonate, and barium sulfate scaling on thin-film membranes.',
    metrics: [
      { label: 'ANSI/NSF-60 Grade', value: 'RC-907' },
      { label: 'CIP Temp Range', value: 'Up to 120°F' },
      { label: 'Bio-Clean Solution', value: '3% MC-536' },
    ],
    codes: ['INTECH RC-907', 'INTECH RC-908', 'INTECH MC-534', 'INTECH MC-535', 'INTECH CC-537', 'INTECH DC-538'],
    categoryLink: '/products?category=ro-antiscalant',
  },
  {
    id: 'boiler',
    step: '02',
    title: 'Boiler & Steam Circuit',
    subtitle: 'Zero-Scale Tubes & Oxygen Scavenging',
    icon: Flame,
    color: '#0284c7',
    glow: 'rgba(2, 132, 199, 0.35)',
    image: '/assets/boiler-unit.jpeg',
    mechanism:
      'Catalyzed instant oxygen scavengers strip dissolved O₂ while polymeric sludge conditioners & volatile amines protect boiler tubes and condensate return lines.',
    metrics: [
      { label: 'Feed Water Types', value: 'Raw / Soft / RO' },
      { label: 'Condensate Guard', value: 'BC-451 / BC-453' },
      { label: 'Fireside Additive', value: 'FS-809 / FS-819' },
    ],
    codes: ['INTECH BC-411', 'INTECH BC-416', 'INTECH BC-424P', 'INTECH BC-451', 'INTECH BC-453', 'INTECH DS-656L'],
    categoryLink: '/products?category=boiler',
  },
  {
    id: 'cooling',
    step: '03',
    title: 'Cooling Tower & Chiller Loop',
    subtitle: 'Multi-Metal Protection & Bio-Control',
    icon: Wind,
    color: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.35)',
    image: '/assets/cooling-towers.jpeg',
    mechanism:
      'Poly/organic phosphate + zinc stabilizers passivate MS, Admiralty Brass & copper while dual-action biocides and non-ionic dispersants strip biofilm.',
    metrics: [
      { label: 'Multi-Metal Shield', value: 'MS / AB / Cu' },
      { label: 'Closed-Loop Nitrite', value: 'CT-808' },
      { label: 'Bio-Dispersant', value: 'CT-831' },
    ],
    codes: ['INTECH CT-825P', 'INTECH CT-826', 'INTECH CT-803', 'INTECH CT-824', 'INTECH CT-805', 'INTECH CT-808'],
    categoryLink: '/products?category=cooling-tower',
  },
  {
    id: 'etp',
    step: '04',
    title: 'ETP, STP & ZLD Evaporator',
    subtitle: 'Foam Control, Clarification & Reuse',
    icon: Recycle,
    color: '#059669',
    glow: 'rgba(5, 150, 105, 0.35)',
    image: '/assets/etp-plant.jpeg',
    mechanism:
      'Aerobic/anaerobic defoamers, PAC/Alum coagulants, enzymatic biocultures, and polymeric evaporator antiscalants ensure compliant discharge and water recovery.',
    metrics: [
      { label: 'Non-Silicon Defoamer', value: 'DFC-829' },
      { label: 'Evaporator Guard', value: 'EA-522' },
      { label: 'STP Clarifiers', value: 'PAC & Bioculture' },
    ],
    codes: ['INTECH DFC-829', 'INTECH DFC-829S', 'INTECH EA-522', 'STP Chemical Range', 'Water Testing Kits'],
    categoryLink: '/products?category=etp-evaporator',
  },
];

export default function TreatmentFlowSection() {
  const { content } = useSiteContent();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const stageImages = {
    ro: content.flowRoImageUrl || '/assets/ro-plant.jpeg',
    boiler: content.flowBoilerImageUrl || '/assets/boiler-unit.jpeg',
    cooling: content.flowCoolingImageUrl || '/assets/cooling-towers.jpeg',
    etp: content.flowEtpImageUrl || '/assets/etp-plant.jpeg',
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STAGES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused]);

  const baseActive = STAGES[activeIdx];
  const active = { ...baseActive, image: stageImages[baseActive.id] || baseActive.image };
  const ActiveIcon = active.icon;

  return (
    <section
      className="mobile-section"
      style={{
        padding: '96px 0',
        background: 'linear-gradient(180deg, #f4f8fc 0%, #eaf3fb 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', maxWidth: '740px', margin: '0 auto 52px' }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '999px',
              background: 'rgba(2, 132, 199, 0.1)',
              color: '#0369a1',
              fontSize: '0.8rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: '14px',
            }}
          >
            <Sparkles size={14} />
            <span>{content.flowSectionBadge || 'Interactive Plant Treatment Loop'}</span>
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', fontWeight: 800, color: '#0f172a', marginBottom: '14px' }}>
            {content.flowSectionTitle || 'End-to-End Water Chemistry Across Every Stage'}
          </h2>
          <p style={{ color: '#475569', fontSize: '1.03rem', lineHeight: 1.65 }}>
            {content.flowSectionSubtitle || 'Explore how INTECH CHEMICALS protects every drop—from raw water RO pretreatment and high-pressure boilers to cooling towers and zero-liquid-discharge recovery.'}
          </p>
        </motion.div>

        {/* Animated Pipeline Stepper */}
        <div style={{ position: 'relative', marginBottom: '36px' }}>
          {/* Animated Connecting Flow Line (Desktop) */}
          <div
            className="flow-track"
            style={{
              position: 'absolute',
              top: '32px',
              left: '8%',
              right: '8%',
              height: '4px',
              background: 'rgba(148, 163, 184, 0.25)',
              borderRadius: '999px',
              overflow: 'hidden',
              zIndex: 0,
            }}
          >
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
              style={{
                width: '45%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, #0284c7, #22d3ee, transparent)',
              }}
            />
          </div>

          <div className="grid-mobile-2 stage-selector-grid" style={{ position: 'relative', zIndex: 1 }}>
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveIdx(idx)}
                  className="stage-selector-btn"
                  style={{
                    textAlign: 'left',
                    padding: '18px 18px 20px',
                    borderRadius: '18px',
                    border: isSelected ? `1.5px solid ${stage.color}` : '1px solid rgba(148, 163, 184, 0.24)',
                    background: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.7)',
                    boxShadow: isSelected ? `0 18px 36px -12px ${stage.glow}` : '0 4px 12px rgba(15, 23, 42, 0.04)',
                    transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                    position: 'relative',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: isSelected ? stage.color : 'rgba(2, 132, 199, 0.08)',
                        color: isSelected ? '#ffffff' : stage.color,
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: isSelected ? stage.color : '#64748b',
                      }}
                    >
                      STAGE {stage.step}
                    </span>
                  </div>
                  <div className="font-display" style={{ fontWeight: 700, fontSize: '1rem', color: '#0f172a', marginBottom: '4px' }}>
                    {stage.title}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{stage.subtitle}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.99 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              padding: '32px',
              boxShadow: '0 24px 60px -18px rgba(15, 23, 42, 0.12)',
              border: '1px solid rgba(2, 132, 199, 0.14)',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.25fr) minmax(0, 0.95fr)',
              gap: '32px',
              alignItems: 'center',
            }}
            className="stage-detail-grid"
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '5px 12px',
                    borderRadius: '999px',
                    background: `${active.color}18`,
                    color: active.color,
                    fontSize: '0.78rem',
                    fontWeight: 700,
                  }}
                >
                  <ActiveIcon size={14} />
                  STAGE {active.step} MECHANISM
                </span>
              </div>

              <h3 className="font-display" style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0f172a', marginBottom: '12px' }}>
                {active.title}
              </h3>

              <p style={{ color: '#475569', fontSize: '0.98rem', lineHeight: 1.7, marginBottom: '22px' }}>
                {active.mechanism}
              </p>

              {/* Key Telemetry Metrics */}
              <div className="grid-3 stage-metrics-grid" style={{ gap: '12px', marginBottom: '22px' }}>
                {active.metrics.map((m) => (
                  <div
                    key={m.label}
                    style={{
                      padding: '12px 14px',
                      borderRadius: '12px',
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                    }}
                  >
                    <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600, marginBottom: '4px' }}>
                      {m.label}
                    </div>
                    <div className="font-mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Recommended Codes */}
              <div style={{ marginBottom: '22px' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
                  Key Formulations
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {active.codes.map((code) => (
                    <span
                      key={code}
                      className="font-mono"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '6px 11px',
                        borderRadius: '8px',
                        background: `${active.color}12`,
                        color: active.color,
                        fontSize: '0.8rem',
                        fontWeight: 600,
                      }}
                    >
                      <CheckCircle2 size={13} />
                      {code}
                    </span>
                  ))}
                </div>
              </div>

              <Link to={active.categoryLink} className="btn-primary">
                <span>Explore {active.title}</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Stage Equipment Visual with Smooth Water Overlay */}
            <div
              className="stage-visual-box"
              style={{
                position: 'relative',
                borderRadius: '18px',
                overflow: 'hidden',
                height: '330px',
                background: '#07192f',
              }}
            >
              <motion.img
                src={active.image}
                alt={active.title}
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.7 }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(3,11,23,0.08) 0%, rgba(3,11,23,0.78) 100%)',
                }}
              />
              <div style={{ position: 'absolute', bottom: '18px', left: '18px', right: '18px', color: '#ffffff' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#7dd3fc', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Industrial Field Application
                </div>
                <div className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700 }}>
                  {active.subtitle}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .flow-track { display: none !important; }
          .stage-detail-grid { grid-template-columns: 1fr !important; padding: 20px !important; gap: 20px !important; }
        }
        @media (max-width: 768px) {
          .stage-selector-btn { padding: 13px !important; border-radius: 14px !important; }
          .stage-visual-box { height: 210px !important; }
          .stage-metrics-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 8px !important; }
        }
        @media (max-width: 460px) {
          .stage-metrics-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

