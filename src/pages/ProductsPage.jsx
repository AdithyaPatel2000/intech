import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FlaskConical, ArrowRight, CheckCircle2, Filter } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/productsData';
import { useSiteContent } from '../context/SiteContentContext';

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
    return products.filter((p) => {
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
  }, [products, selectedCategory, query]);

  const activeCategoryObj = PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div style={{ paddingTop: '96px', paddingBottom: '88px', background: '#f4f8fc', minHeight: '100vh' }}>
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
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                style={{
                  padding: '8px 15px',
                  borderRadius: '999px',
                  border: active ? 'none' : '1px solid #cbd5e1',
                  background: active ? cat.accent : '#ffffff',
                  color: active ? '#ffffff' : '#334155',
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
              const accent = cat ? cat.accent : '#0284c7';
              return (
                <motion.div
                  layout
                  key={product.code}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28 }}
                  style={{
                    background: '#ffffff',
                    borderRadius: '20px',
                    padding: '24px',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    boxShadow: '0 8px 24px -10px rgba(15, 23, 42, 0.06)',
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
                          background: `${accent}16`,
                          color: accent,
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

                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', fontWeight: 600, color: '#0369a1', marginBottom: '12px' }}>
                      <CheckCircle2 size={13} />
                      <span>{product.application}</span>
                    </div>

                    <p style={{ fontSize: '0.89rem', color: '#475569', lineHeight: 1.62, marginBottom: '18px' }}>
                      {product.summary}
                    </p>
                  </div>

                  <Link
                    to={`/contact?product=${encodeURIComponent(product.code)}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      color: accent,
                    }}
                  >
                    <FlaskConical size={15} />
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

