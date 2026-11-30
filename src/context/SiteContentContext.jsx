import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { doc, setDoc, onSnapshot, collection, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/config';
import { COMPANY_INFO } from '../data/companyData';
import { PRODUCTS as DEFAULT_PRODUCTS } from '../data/productsData';
import { fetchProductsList, seedAllDefaultProducts } from '../firebase/productsService';

export const DEFAULT_SITE_CONTENT = {
  companyName: COMPANY_INFO.name,
  shortName: COMPANY_INFO.shortName,
  established: COMPANY_INFO.established,
  tagline: COMPANY_INFO.tagline,
  navSubtitle: 'Water Treatment • Since 2005',
  heroBadge: 'Total Water Treatment Chemical Manufacturers • Since 2005',
  heroTitleLine1: 'Pure Efficiency for',
  heroTitleHighlight: 'Industrial Water & Steam',
  heroDescription:
    'INTECH CHEMICALS engineers high-performance formulations for Boilers, Cooling Towers, Chilling Plants, RO Membranes, ETP, STP & Fuel Systems—protecting Power, Pharma, Sugar, and Rice Mill plants across India with 24×7 technical support.',
  heroPrimaryBtn: 'Explore 44+ Formulations',
  heroSecondaryBtn: 'Dealership & Quote',
  heroVideoUrl: '/assets/hero-water-treatment.mp4',
  productsPageTitle: 'All Water Treatment & Specialty Chemicals',
  productsPageDescription:
    'Browse our complete unified range of Boiler, Cooling Tower, Chilling Plant, RO Antiscalant, Membrane Cleaning, Descaling, Fuel Additive, ETP, STP & Water Testing solutions.',
  servicesPageTitle: 'Our Water Treatment Services',
  servicesPageDescription:
    'We combine quality specialty chemicals with experienced sales & service engineers to deliver prompt, courteous, and cost-effective support across water, boiler, cooling, RO, and sewage systems.',
  contactPageTitle: 'Enquiries & Contact Us',
  contactPageDescription:
    'We are open for Dealerships or Agencies in any state in India. Reach out for product quotes, Technical Data Sheets (TDS), plant audits, or dealership partnerships.',
  contactPerson: COMPANY_INFO.contactPerson,
  phonePrimary: COMPANY_INFO.phones[0],
  phoneSecondary: COMPANY_INFO.phones[1],
  email: COMPANY_INFO.email,
  availability: COMPANY_INFO.availability,
  officeAddressLine1: COMPANY_INFO.officeAddress.lines[0],
  officeAddressLine2: COMPANY_INFO.officeAddress.lines[1],
  officeAddressLine3: COMPANY_INFO.officeAddress.lines[2],
  factoryAddressLine1: COMPANY_INFO.factoryAddress.lines[0],
  factoryAddressLine2: COMPANY_INFO.factoryAddress.lines[1],
  factoryAddressLine3: COMPANY_INFO.factoryAddress.lines[2],
  qualityPolicy: COMPANY_INFO.qualityPolicy,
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
    if (!isFirebaseConfigured || !db) {
      setLoading(false);
      return;
    }

    // Real-time Firestore listener so edits in /admin update all open tabs instantly without refresh
    const unsubContent = onSnapshot(
      doc(db, 'siteContent', 'main'),
      (snap) => {
        if (snap.exists()) {
          setContent((prev) => ({ ...prev, ...snap.data() }));
        }
        setLoading(false);
      },
      () => setLoading(false)
    );

    const unsubProducts = onSnapshot(
      collection(db, 'products'),
      (snap) => {
        if (!snap.empty) {
          setProducts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        }
      },
      () => {}
    );

    return () => {
      unsubContent();
      unsubProducts();
    };
  }, []);

  const saveContent = async (updated) => {
    const merged = { ...content, ...updated };
    if (isFirebaseConfigured && db) {
      await setDoc(
        doc(db, 'siteContent', 'main'),
        { ...merged, updatedAt: serverTimestamp() },
        { merge: true }
      );
    }
    setContent(merged);
    return merged;
  };

  const resetContent = async () => {
    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'siteContent', 'main'), {
        ...DEFAULT_SITE_CONTENT,
        updatedAt: serverTimestamp(),
      });
    }
    setContent(DEFAULT_SITE_CONTENT);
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
