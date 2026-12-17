import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { doc, setDoc, onSnapshot, collection, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/config';
import { COMPANY_INFO } from '../data/companyData';
import { PRODUCTS as DEFAULT_PRODUCTS, PRODUCT_CATEGORIES, sortProductsByCategory } from '../data/productsData';
import { fetchProductsList, seedAllDefaultProducts } from '../firebase/productsService';

export const DEFAULT_SITE_CONTENT = {
  companyName: COMPANY_INFO.name,
  shortName: COMPANY_INFO.shortName,
  established: COMPANY_INFO.established,
  tagline: COMPANY_INFO.tagline,
  navSubtitle: 'ISO 9001:2015 Certified • Since 2005',
  companyLogoUrl: '/assets/intech-hex-badge.jpeg',
  aboutLogoUrl: '/assets/intech-droplet.png',
  qualitySealUrl: '/assets/quality-seal.jpeg',
  heroBadge: 'Manufacturing of Water Treatment Chemicals',
  heroTitleLine1: 'Pure Efficiency for',
  heroTitleHighlight: 'Industrial Water & Steam',
  heroDescription:
    'INTECH CHEMICALS engineers high-performance formulations for Boilers, Cooling Towers, Chilling Plants, RO Membranes, ETP, STP & Fuel Systems—protecting Power, Pharma, Sugar, and Rice Mill plants across India with 24×7 technical support.',
  heroPrimaryBtn: 'Explore 44+ Formulations',
  heroSecondaryBtn: 'Dealership & Quote',
  heroVideoUrl: '/assets/hero-water-treatment.mp4',
  heroPosterUrl: '/assets/water-droplet-hero.jpeg',
  brandVideoUrl: '/assets/brand-logo-reveal.mp4',
  heroCardLocation: 'IDA Jeedimetla, Hyderabad • Since 2005',
  heroCardFooterText: 'Customer-Certified Sales & Service Credibility',
  stats: [
    { value: '2005', label: 'Established Year', sub: '20+ Years Experience' },
    { value: '32+', label: 'Satisfied Customers', sub: 'Power & Pharma Sector' },
    { value: 'AP & TS', label: 'States We Serve', sub: 'Andhra & Telangana' },
    { value: '44+', label: 'Specialty Formulations', sub: '24×7 Technical Support' },
  ],
  flowSectionBadge: 'Interactive Treatment Process',
  flowSectionTitle: 'Precision Chemistry Across Every Plant Stage',
  flowSectionSubtitle:
    'Explore how INTECH CHEMICALS protects every drop—from raw water RO pretreatment and high-pressure boilers to cooling towers and zero-liquid-discharge recovery.',
  flowRoImageUrl: '/assets/ro-plant.jpeg',
  flowBoilerImageUrl: '/assets/boiler-unit.jpeg',
  flowCoolingImageUrl: '/assets/cooling-towers.jpeg',
  flowEtpImageUrl: '/assets/etp-plant.jpeg',
  productsPageTitle: 'All Water Treatment & Specialty Chemicals',
  productsPageDescription:
    'Browse our complete unified range of Boiler, Cooling Tower, Chilling Plant, RO Antiscalant, Membrane Cleaning, Descaling, Fuel Additive, ETP, STP & Water Testing solutions.',
  servicesPageTitle: 'Our Water Treatment Services',
  servicesPageDescription:
    'We combine quality specialty chemicals with experienced sales & service engineers to deliver prompt, courteous, and cost-effective support across water, boiler, cooling, RO, and sewage systems.',
  servicesCoverageTitle: 'Single-Source Partner for Water & Wastewater Systems',
  servicesCoverageItems: [
    'Chemical feed & control equipment servicing',
    'Pretreatment plants: Softeners, RO systems & chemical flushing',
    'Swimming pool & recreational water treatment',
    'ETP / STP biological & chemical optimization',
  ],
  serviceChillerImageUrl: '/assets/chiller-plant.jpeg',
  serviceRoImageUrl: '/assets/ro-plant.jpeg',
  serviceBoilerImageUrl: '/assets/boiler-unit.jpeg',
  serviceCoolingImageUrl: '/assets/cooling-towers.jpeg',
  contactPageTitle: 'Enquiries & Contact Us',
  contactPageDescription:
    'We are open for Dealerships or Agencies in any state in India. Reach out for product quotes, Technical Data Sheets (TDS), plant audits, or dealership partnerships.',
  quotePageBadge: 'Factory-Direct Pricing & Technical Data Sheets',
  quotePageTitle: 'Request a Product Quote & TDS',
  quotePageDescription:
    'Select your chemical formulations, preferred pack size, and plant parameters for an instant commercial quotation and Technical Data Sheet.',
  quotePackSizes: [
    '35 / 50 Litre Carboy',
    '200 Litre HDPE Drum',
    '1000 Litre IBC Tank',
    'Trial / Sample Pack',
    'Annual Rate Contract (ARC)',
  ],
  quoteBenefits: [
    { title: 'Factory-Direct Manufacturing', desc: 'Formulated at our IDA Jeedimetla facility in 35L, 50L, 200L & bulk packs.' },
    { title: 'ISO 9001:2015 Certified Quality', desc: 'Every batch ships with Technical Data Sheet (TDS) & performance guarantee.' },
    { title: 'Rapid Dispatch Across AP & Telangana', desc: 'Fast industrial supply across Hyderabad, AP, Telangana & pan-India.' },
    { title: '24 × 7 Engineering Support', desc: 'On-site water testing, dosing calibration & boiler/RO audits included.' },
  ],
  contactPerson: COMPANY_INFO.contactPerson,
  phonePrimary: COMPANY_INFO.phones[0],
  phoneSecondary: COMPANY_INFO.phones[1],
  email: COMPANY_INFO.email,
  availability: COMPANY_INFO.availability,
  officeTitle: COMPANY_INFO.officeAddress.title,
  officeAddressLine1: COMPANY_INFO.officeAddress.lines[0],
  officeAddressLine2: COMPANY_INFO.officeAddress.lines[1],
  officeAddressLine3: COMPANY_INFO.officeAddress.lines[2],
  factoryTitle: COMPANY_INFO.factoryAddress.title,
  factoryAddressLine1: COMPANY_INFO.factoryAddress.lines[0],
  factoryAddressLine2: COMPANY_INFO.factoryAddress.lines[1],
  factoryAddressLine3: COMPANY_INFO.factoryAddress.lines[2],
  mapLocationName: COMPANY_INFO.name,
  mapQuery: '17.5221633, 78.4571507',
  mapDirectionsUrl: 'https://maps.app.goo.gl/k2QzDdVcNhYZr5TB9',
  qualityPolicy: COMPANY_INFO.qualityPolicy,
  values: COMPANY_INFO.values,
  aboutPara1: COMPANY_INFO.aboutParagraphs[0],
  aboutPara2: COMPANY_INFO.aboutParagraphs[1],
  aboutPara3: COMPANY_INFO.aboutParagraphs[2],
  aboutPara4: COMPANY_INFO.aboutParagraphs[3],
  guarantees: COMPANY_INFO.guarantees,
  departments: COMPANY_INFO.departments,
  services: COMPANY_INFO.services,
  industries: COMPANY_INFO.industries,
  dealershipHeadline: 'Open for Dealerships & Agencies Across India',
  dealershipDescription:
    'Partner with INTECH CHEMICALS in any state across India. We assure factory-direct formulations, affordable pricing, and dedicated 24×7 engineering support.',
  footerTagline:
    'Manufacturing and supplying high-performance water treatment, boiler, cooling tower, RO membrane, ETP, STP, and fuel additive chemicals across India.',
  footerCopyright: 'INTECH CHEMICALS. All rights reserved.',
  footerLocationLabel: 'Total Water Treatment Chemical Manufacturers • Hyderabad, Telangana',
  categoryColors: Object.fromEntries(PRODUCT_CATEGORIES.map((c) => [c.id, c.accent])),
};

const SiteContentContext = createContext({
  content: DEFAULT_SITE_CONTENT,
  products: DEFAULT_PRODUCTS,
  loading: false,
  saveContent: async () => {},
  resetContent: async () => {},
  refreshProducts: async () => {},
  syncAllToFirestore: async () => {},
});

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(DEFAULT_SITE_CONTENT);
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [loading, setLoading] = useState(true);

  const refreshProducts = useCallback(async () => {
    const list = await fetchProductsList();
    setProducts(list);
    return list;
  }, []);

  useEffect(() => {
    let channel = null;
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel('intech-live-sync');
      channel.onmessage = (e) => {
        if (e?.data?.type === 'SITE_CONTENT_UPDATED' && e.data.content) {
          setContent((prev) => ({ ...prev, ...e.data.content }));
        }
      };
    }

    if (!isFirebaseConfigured || !db) {
      setLoading(false);
      return () => {
        if (channel) channel.close();
      };
    }

    // Real-time Firestore listener so edits in /admin update all open tabs instantly without refresh
    const unsubContent = onSnapshot(
      doc(db, 'siteContent', 'main'),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          if (data.companyLogoUrl === '/assets/intech-hex-badge.svg') {
            data.companyLogoUrl = '/assets/intech-hex-badge.jpeg';
          }
          if (!data.navSubtitle || data.navSubtitle.trim().toLowerCase() === 'water treatment • since 2005') {
            data.navSubtitle = DEFAULT_SITE_CONTENT.navSubtitle;
          }
          if (
            !data.heroBadge ||
            data.heroBadge.trim().toLowerCase().startsWith('total water treatment chemical manufacturers') ||
            data.heroBadge.trim().toLowerCase().startsWith('iso 9001:2015 certified • water treatment')
          ) {
            data.heroBadge = DEFAULT_SITE_CONTENT.heroBadge;
          }
          if (
            !Array.isArray(data.stats) ||
            (data.stats.length === 4 && data.stats[1]?.value === '44+' && data.stats[2]?.value === '9')
          ) {
            data.stats = DEFAULT_SITE_CONTENT.stats;
          }
          setContent((prev) => ({
            ...prev,
            ...data,
            categoryColors: {
              ...DEFAULT_SITE_CONTENT.categoryColors,
              ...(data.categoryColors || {}),
            },
          }));
        }
        setLoading(false);
      },
      () => setLoading(false)
    );

    const unsubProducts = onSnapshot(
      collection(db, 'products'),
      (snap) => {
        if (!snap.empty) {
          setProducts(sortProductsByCategory(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
        }
      },
      () => {}
    );

    return () => {
      if (channel) channel.close();
      unsubContent();
      unsubProducts();
    };
  }, []);

  const broadcastContent = (nextContent) => {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel('intech-live-sync');
      ch.postMessage({ type: 'SITE_CONTENT_UPDATED', content: nextContent });
      ch.close();
    }
  };

  const saveContent = async (updated) => {
    const merged = { ...content, ...updated };
    const cleanPayload = Object.fromEntries(
      Object.entries(merged).filter(([, v]) => v !== undefined)
    );
    if (isFirebaseConfigured && db) {
      await setDoc(
        doc(db, 'siteContent', 'main'),
        { ...cleanPayload, updatedAt: serverTimestamp() },
        { merge: true }
      );
    }
    setContent(cleanPayload);
    broadcastContent(cleanPayload);
    return cleanPayload;
  };

  const resetContent = async () => {
    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'siteContent', 'main'), {
        ...DEFAULT_SITE_CONTENT,
        updatedAt: serverTimestamp(),
      });
    }
    setContent(DEFAULT_SITE_CONTENT);
    broadcastContent(DEFAULT_SITE_CONTENT);
    return DEFAULT_SITE_CONTENT;
  };

  const syncAllToFirestore = async () => {
    await saveContent(content);
    const seeded = await seedAllDefaultProducts();
    setProducts(seeded);
    return { productsCount: seeded.length };
  };

  return (
    <SiteContentContext.Provider
      value={{
        content,
        products,
        loading,
        saveContent,
        resetContent,
        refreshProducts,
        syncAllToFirestore,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
