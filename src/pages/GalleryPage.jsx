import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Image as ImageIcon, Film, X, LayoutGrid } from 'lucide-react';
import { GALLERY_CATEGORIES, DEFAULT_GALLERY_ITEMS } from '../data/galleryDefaults';
import { fetchGalleryItems } from '../firebase/galleryService';

export default function GalleryPage() {
  const [items, setItems] = useState(DEFAULT_GALLERY_ITEMS);
  const [typeFilter, setTypeFilter] = useState('all'); // 'all' | 'photo' | 'video'
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    fetchGalleryItems().then(setItems).catch(() => {});
  }, []);

  const photoCount = items.filter((i) => i.mediaType === 'photo').length;
  const videoCount = items.filter((i) => i.mediaType === 'video').length;

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchType = typeFilter === 'all' || item.mediaType === typeFilter;
      const matchCat = categoryFilter === 'all' || item.category === categoryFilter;
      return matchType && matchCat;
    });
  }, [items, typeFilter, categoryFilter]);

  return (
    <div className="glass-page-bg" style={{ paddingTop: '96px', paddingBottom: '88px', minHeight: '100vh' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mobile-card-pad"
          style={{
            background: 'linear-gradient(135deg, #061830 0%, #0c2d56 100%)',
            borderRadius: '24px',
            padding: '40px 36px',
            color: '#ffffff',
            marginBottom: '26px',
          }}
        >
          <div style={{ color: '#38bdf8', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: '8px' }}>
            INTECH CHEMICALS • Visual Showcase
          </div>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.6rem)', fontWeight: 800, marginBottom: '10px' }}>
            Plant Media &amp; Treatment Gallery
          </h1>
          <p style={{ color: '#cbd5e1', maxWidth: '720px', fontSize: '0.98rem', lineHeight: 1.65 }}>
            Explore water treatment process reels, boiler &amp; cooling tower chemical programs, RO plants, chilling circuits, and ETP operations from INTECH CHEMICALS.
          </p>
        </motion.div>

        {/* Filter Bar: Media Type (Left) + Categories (Right) */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '24px',
          }}
        >
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[
              { id: 'all', label: `All (${items.length})`, icon: LayoutGrid },
              { id: 'photo', label: `Photos (${photoCount})`, icon: ImageIcon },
              { id: 'video', label: `Videos (${videoCount})`, icon: Film },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = typeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setTypeFilter(tab.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '9px 15px',
                    borderRadius: '999px',
                    border: active ? 'none' : '1px solid #cbd5e1',
                    background: active ? '#0284c7' : '#ffffff',
                    color: active ? '#ffffff' : '#334155',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    boxShadow: active ? '0 6px 16px rgba(2, 132, 199, 0.28)' : 'none',
                  }}
                >
                  <Icon size={15} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hide-scrollbar products-filter-bar" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setCategoryFilter('all')}
              style={{
                padding: '8px 14px',
                borderRadius: '999px',
                border: categoryFilter === 'all' ? 'none' : '1px solid #cbd5e1',
                background: categoryFilter === 'all' ? '#0f172a' : '#ffffff',
                color: categoryFilter === 'all' ? '#ffffff' : '#334155',
                fontWeight: 600,
                fontSize: '0.82rem',
              }}
            >
              All
            </button>
            {GALLERY_CATEGORIES.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '999px',
                    border: active ? 'none' : '1px solid #cbd5e1',
                    background: active ? '#0f172a' : '#ffffff',
                    color: active ? '#ffffff' : '#334155',
                    fontWeight: 600,
                    fontSize: '0.82rem',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Gallery Grid */}
        <div className="intech-gallery-bento">
          {filtered.map((item) => {
            const tileClass =
              item.tileSize === 'wide'
                ? 'tile-wide'
                : item.tileSize === 'tall'
                ? 'tile-tall'
                : 'tile-square';
            return (
              <motion.div
                key={item.id}
                layout
                whileHover={{ y: -4 }}
                onClick={() => setLightboxItem(item)}
                className={`gallery-tile ${tileClass}`}
                style={{
                  position: 'relative',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  background: '#061830',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  boxShadow: '0 12px 30px -10px rgba(15, 23, 42, 0.14)',
                }}
              >
                {item.mediaType === 'video' ? (
                  <video
                    src={item.url}
                    poster={item.posterUrl || undefined}
                    muted
                    loop
                    playsInline
                    autoPlay
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                ) : (
                  <img
                    src={item.url}
                    alt={item.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                )}

                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(3,11,23,0.12) 0%, rgba(3,11,23,0.15) 45%, rgba(3,11,23,0.85) 100%)',
                  }}
                />

                {/* Top Category & Media Badges */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    right: '12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: '999px',
                      background: 'rgba(3, 11, 23, 0.72)',
                      backdropFilter: 'blur(8px)',
                      color: '#e0f2fe',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                    }}
                  >
                    {item.category}
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 9px',
                      borderRadius: '999px',
                      background: item.mediaType === 'video' ? '#0284c7' : 'rgba(15, 23, 42, 0.72)',
                      color: '#ffffff',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                    }}
                  >
                    {item.mediaType === 'video' ? <Play size={11} /> : <ImageIcon size={11} />}
                    <span>{item.mediaType === 'video' ? item.duration || 'VIDEO' : 'PHOTO'}</span>
                  </span>
                </div>

                {/* Center Play Icon for Video */}
                {item.mediaType === 'video' && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '54px',
                      height: '54px',
                      borderRadius: '50%',
                      background: 'rgba(2, 132, 199, 0.85)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 8px 24px rgba(2, 132, 199, 0.5)',
                    }}
                  >
                    <Play size={22} fill="#ffffff" />
                  </div>
                )}

                {/* Bottom Caption */}
                <div style={{ position: 'absolute', bottom: '14px', left: '14px', right: '14px', color: '#ffffff' }}>
                  <div className="font-display" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '3px' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#cbd5e1', lineHeight: 1.4 }}>
                    {item.description}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              background: 'rgba(2, 8, 19, 0.88)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '900px',
                background: '#061830',
                borderRadius: '20px',
                overflow: 'hidden',
                border: '1px solid rgba(56, 189, 248, 0.3)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid rgba(148, 163, 184, 0.16)', color: '#ffffff' }}>
                <div>
                  <div className="font-display" style={{ fontWeight: 700, fontSize: '1.05rem' }}>{lightboxItem.title}</div>
                  <div style={{ fontSize: '0.78rem', color: '#7dd3fc' }}>{lightboxItem.category}</div>
                </div>
                <button
                  type="button"
                  aria-label="Close lightbox"
                  onClick={() => setLightboxItem(null)}
                  style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff', width: '34px', height: '34px', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <X size={18} />
                </button>
              </div>
              <div style={{ background: '#020813', maxHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {lightboxItem.mediaType === 'video' ? (
                  <video src={lightboxItem.url} controls autoPlay playsInline style={{ width: '100%', maxHeight: '70vh' }} />
                ) : (
                  <img src={lightboxItem.url} alt={lightboxItem.title} style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain' }} />
                )}
              </div>
              {lightboxItem.description && (
                <div style={{ padding: '14px 18px', color: '#cbd5e1', fontSize: '0.9rem' }}>
                  {lightboxItem.description}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .intech-gallery-bento {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-auto-rows: 240px;
          gap: 18px;
        }
        .tile-wide {
          grid-column: span 2;
        }
        .tile-tall {
          grid-row: span 2;
        }
        @media (max-width: 900px) {
          .intech-gallery-bento {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-auto-rows: 220px;
          }
        }
        @media (max-width: 600px) {
          .intech-gallery-bento {
            grid-template-columns: 1fr;
            grid-auto-rows: 240px;
          }
          .tile-wide, .tile-tall {
            grid-column: span 1;
            grid-row: span 1;
          }
          .products-filter-bar {
            flex-wrap: nowrap !important;
            overflow-x: auto !important;
            padding-bottom: 4px;
            width: 100%;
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

