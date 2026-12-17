import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FlaskConical, ArrowRight, CheckCircle2, Filter } from 'lucide-react';
import { PRODUCT_CATEGORIES, sortProductsByCategory } from '../data/productsData';
import { useSiteContent } from '../context/SiteContentContext';
import SeoHead from '../components/SeoHead';

function isLightHex(hex) {
  if (!hex || typeof hex !== 'string' || !hex.startsWith('#') || hex.length < 7) return false;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.65;
}

export default function ProductsPage() {
  const { products, content } = useSiteContent();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [query, setQuery] = useState('');

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((p) => {
      const matchesCat = selectedCategory === 'all' || p.categoryId === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.code.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q) ||
        p.application.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
    return sortProductsByCategory(filtered);
  }, [products, selectedCategory, query]);

  const activeCategoryObj = PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="glass-page-bg" style={{ paddingTop: '96px', paddingBottom: '88px', minHeight: '100vh' }}>
      <SeoHead
        title={
          activeCategoryObj
            ? `${activeCategoryObj.name} | ${content.companyName || 'INTECH CHEMICALS'}`
            : `44+ Water Treatment Chemicals & Formulations | ${content.companyName || 'INTECH CHEMICALS'}`
        }
        description={
          activeCategoryObj
            ? `${activeCategoryObj.name} by INTECH CHEMICALS: ${activeCategoryObj.description}`
            : content.productsPageDescription
        }
        keywords="INTECH BC-411, INTECH CT-825P, INTECH RC-907, boiler chemicals, cooling tower biocides, RO antiscalant, descaling chemicals, ETP defoamer, STP bioculture"
        path={selectedCategory === 'all' ? '/products' : `/products?category=${selectedCategory}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: activeCategoryObj ? activeCategoryObj.name : 'INTECH CHEMICALS Product Catalog',
          numberOfItems: filteredProducts.length,
          itemListElement: filteredProducts.slice(0, 20).map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${p.code} — ${p.subCategory} (${p.application})`,
          })),
        }}
      />
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mobile-card-pad"
          style={{
            background: 'linear-gradient(135deg, #061830 0%, #0c2d56 100%)',
            borderRadius: '24px',
            padding: '40px 36px',
            color: '#ffffff',
            marginBottom: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <div style={{ maxWidth: '660px' }}>
            <div style={{ color: '#38bdf8', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: '8px' }}>
              INTECH CHEMICALS • Product Catalog
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.6rem)', fontWeight: 800, marginBottom: '10px' }}>
              {activeCategoryObj ? activeCategoryObj.name : content.productsPageTitle}
            </h1>
            <p style={{ color: '#cbd5e1', fontSize: '0.98rem', lineHeight: 1.65 }}>
              {activeCategoryObj ? activeCategoryObj.description : content.productsPageDescription}
            </p>
          </div>

          {/* Search Box */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '360px', flex: '1 1 240px' }}>
            <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search code (e.g., BC-411, RC-907)..."
              style={{
                width: '100%',
                padding: '13px 16px 13px 42px',
                borderRadius: '12px',
                border: '1px solid rgba(125, 211, 252, 0.3)',
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                fontSize: '0.92rem',
                outline: 'none',
              }}
            />
          </div>
        </motion.div>

        {/* Category Filter Pills — Horizontal scroll on mobile */}
        <div
          className="hide-scrollbar products-filter-bar"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            marginBottom: '24px',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem', fontWeight: 700, color: '#475569', marginRight: '6px' }}>
            <Filter size={15} />
            Filter:
          </span>
          <button
            onClick={() => handleCategoryChange('all')}
            style={{
              padding: '8px 15px',
              borderRadius: '999px',
              border: selectedCategory === 'all' ? 'none' : '1px solid #cbd5e1',
              background: selectedCategory === 'all' ? '#0284c7' : '#ffffff',
              color: selectedCategory === 'all' ? '#ffffff' : '#334155',
              fontWeight: 600,
              fontSize: '0.84rem',
            }}
          >
            All ({products.length})
          </button>
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            const catAccent = content.categoryColors?.[cat.id] || cat.accent;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                style={{
                  padding: '8px 15px',
                  borderRadius: '999px',
                  border: active ? 'none' : '1px solid #cbd5e1',
                  background: active ? catAccent : '#ffffff',
                  color: active ? (isLightHex(catAccent) ? '#0f172a' : '#ffffff') : '#334155',
                  fontWeight: 600,
                  fontSize: '0.84rem',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <motion.div layout className="grid-3">
          <AnimatePresence>
            {filteredProducts.map((product) => {
              const cat = PRODUCT_CATEGORIES.find((c) => c.id === product.categoryId);
              const accent = content.categoryColors?.[product.categoryId] || (cat ? cat.accent : '#0284c7');
              const lightAccent = isLightHex(accent);
              return (
                <motion.div
                  layout
                  key={product.code}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.28 }}
                  className="glass-card"
                  style={{
                    borderRadius: '22px',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px' }}>
                      <span
                        className="font-mono"
                        style={{
                          padding: '5px 10px',
                          borderRadius: '8px',
                          background: accent,
                          color: lightAccent ? '#0f172a' : '#ffffff',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                        }}
                      >
                        {product.code}
                      </span>
                      <span style={{ fontSize: '0.76rem', fontWeight: 600, color: '#64748b' }}>
                        {cat?.shortName}
                      </span>
                    </div>

                    <h3 className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
                      {product.subCategory}
                    </h3>

                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', fontWeight: 600, color: lightAccent ? '#0f172a' : accent, marginBottom: '12px' }}>
                      <CheckCircle2 size={13} />
                      <span>{product.application}</span>
                    </div>

                    <p style={{ fontSize: '0.89rem', color: '#475569', lineHeight: 1.62, marginBottom: '18px', textAlign: 'justify' }}>
                      {product.summary}
                    </p>
                  </div>

                  <Link
                    to={`/quote?product=${encodeURIComponent(product.code)}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      alignSelf: 'flex-start',
                      padding: '9px 15px',
                      borderRadius: '10px',
                      background: '#0f172a',
                      color: '#ffffff',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      boxShadow: '0 4px 12px rgba(15, 23, 42, 0.16)',
                    }}
                  >
                    <FlaskConical size={14} />
                    <span>Request TDS &amp; Quote</span>
                    <ArrowRight size={14} />
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div style={{ textAlign: 'center', padding: '64px 20px', background: '#ffffff', borderRadius: '20px', marginTop: '20px' }}>
            <h3 className="font-display" style={{ fontSize: '1.2rem', color: '#0f172a', marginBottom: '8px' }}>
              No matching formulations found
            </h3>
            <p style={{ color: '#64748b', marginBottom: '18px' }}>
              Try clearing your search or contact our technical team for custom formulations.
            </p>
            <button
              onClick={() => {
                setQuery('');
                handleCategoryChange('all');
              }}
              className="btn-primary"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
      <style>{`
        @media (max-width: 768px) {
          .products-filter-bar {
            flex-wrap: nowrap !important;
            overflow-x: auto !important;
            padding-bottom: 6px;
          }
          .products-filter-bar button {
            flex-shrink: 0;
            white-space: nowrap;
          }
        }
      `}</style>
    </div>
  );
}

