import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wrench, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import SeoHead from '../components/SeoHead';

export default function ServicesPage() {
  const { content } = useSiteContent();
  const servicesList = content.services || [];
  return (
    <div className="glass-page-bg" style={{ paddingTop: '96px', paddingBottom: '88px', minHeight: '100vh' }}>
      <SeoHead
        title={`Water Treatment Engineering Services | ${content.companyName || 'INTECH CHEMICALS'}`}
        description={content.servicesPageDescription}
        keywords="water treatment services Hyderabad, boiler chemical dosing, RO membrane CIP cleaning, cooling tower treatment, ETP STP plant audit, descaling service"
        path="/services"
      />
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mobile-card-pad"
          style={{
            background: 'linear-gradient(135deg, #061830 0%, #0b305a 100%)',
            borderRadius: '24px',
            padding: '44px 36px',
            color: '#ffffff',
            marginBottom: '40px',
          }}
        >
          <div style={{ color: '#38bdf8', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '10px' }}>
            Engineering &amp; Field Support
          </div>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.65rem)', fontWeight: 800, marginBottom: '12px' }}>
            {content.servicesPageTitle}
          </h1>
          <p style={{ color: '#cbd5e1', maxWidth: '720px', fontSize: '1.02rem', lineHeight: 1.7 }}>
            {content.servicesPageDescription}
          </p>
        </motion.div>

        <div className="grid-3" style={{ marginBottom: '48px' }}>
          {servicesList.map((svc, idx) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
              className="glass-card"
              style={{
                borderRadius: '22px',
                padding: '28px',
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(2, 132, 199, 0.1)',
                  color: '#0284c7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                }}
              >
                <Wrench size={20} />
              </div>
              <h3 className="font-display" style={{ fontSize: '1.18rem', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>
                {svc.title}
              </h3>
              <p style={{ color: '#475569', fontSize: '0.94rem', lineHeight: 1.65 }}>{svc.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Plant Equipment & Field Coverage */}
        <div
          className="glass-card mobile-card-pad"
          style={{
            borderRadius: '24px',
            padding: '34px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#059669', fontSize: '0.82rem', fontWeight: 700, marginBottom: '10px' }}>
              <Clock size={15} />
              <span>24 × 7 × 365 DAYS TECHNICAL AVAILABILITY</span>
            </div>
            <h2 className="font-display" style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0f172a', marginBottom: '14px' }}>
              {content.servicesCoverageTitle || 'Single-Source Partner for Water & Wastewater Systems'}
            </h2>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px', color: '#334155', fontSize: '0.95rem' }}>
              {(content.servicesCoverageItems || [
                'Chemical feed & control equipment servicing',
                'Pretreatment plants: Softeners, RO systems & chemical flushing',
                'Swimming pool & recreational water treatment',
                'ETP / STP biological & chemical optimization',
              ]).map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="#0284c7" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn-primary">
              <span>Schedule a Plant Audit</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-2" style={{ gap: '14px' }}>
            <img src={content.serviceChillerImageUrl || '/assets/chiller-plant.jpeg'} alt="Chilling Plant" style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '14px' }} />
            <img src={content.serviceRoImageUrl || '/assets/ro-plant.jpeg'} alt="RO Plant" style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '14px' }} />
            <img src={content.serviceBoilerImageUrl || '/assets/boiler-unit.jpeg'} alt="Boiler System" style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '14px' }} />
            <img src={content.serviceCoolingImageUrl || '/assets/cooling-towers.jpeg'} alt="Cooling Towers" style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '14px' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

