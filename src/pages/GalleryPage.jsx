import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Image as ImageIcon, Film, X, LayoutGrid, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_CATEGORIES, DEFAULT_GALLERY_ITEMS } from '../data/galleryDefaults';
import { subscribeGalleryItems } from '../firebase/galleryService';

export default function GalleryPage() {
  const [items, setItems] = useState(DEFAULT_GALLERY_ITEMS);
  const [typeFilter, setTypeFilter] = useState('all'); // 'all' | 'photo' | 'video'
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    const unsub = subscribeGalleryItems(setItems);
    return () => unsub();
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

        {/* Glassy Filter Bar */}
        <div
          className="glass-card"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            padding: '14px 18px',
            borderRadius: '20px',
            marginBottom: '28px',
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

        {/* Clean Frosted-Glass Media Grid */}
        <motion.div layout className="grid-3" style={{ gap: '22px' }}>
          <AnimatePresence>
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, delay: (idx % 3) * 0.04 }}
                onClick={() => setLightboxItem(item)}
                className="glass-card gallery-glass-card"
                style={{
                  borderRadius: '22px',
                  padding: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  {/* Crisp 16:10 Media Frame */}
                  <div
                    style={{
                      position: 'relative',
                      aspectRatio: '16 / 10',
                      borderRadius: '15px',
                      overflow: 'hidden',
                      background: '#061830',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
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
                        className="gallery-media-zoom"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    ) : (
                      <img
                        src={item.url}
                        alt={item.title}
                        className="gallery-media-zoom"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    )}

                    {/* Top Glass Corner Badges */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        right: '10px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '8px',
                        pointerEvents: 'none',
                      }}
                    >
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: 'rgba(3, 11, 23, 0.68)',
                          backdropFilter: 'blur(8px)',
                          color: '#e0f2fe',
                          fontSize: '0.7rem',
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
                          background: item.mediaType === 'video' ? 'rgba(2, 132, 199, 0.9)' : 'rgba(15, 23, 42, 0.7)',
                          backdropFilter: 'blur(8px)',
                          color: '#ffffff',
                          fontSize: '0.7rem',
                          fontWeight: 700,
                        }}
                      >
                        {item.mediaType === 'video' ? <Play size={10} /> : <ImageIcon size={10} />}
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
                          width: '50px',
                          height: '50px',
                          borderRadius: '50%',
                          background: 'rgba(2, 132, 199, 0.85)',
                          backdropFilter: 'blur(8px)',
                          border: '2px solid rgba(255, 255, 255, 0.65)',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 10px 26px rgba(2, 132, 199, 0.5)',
                        }}
                      >
                        <Play size={20} fill="#ffffff" />
                      </div>
                    )}
                  </div>

                  {/* Clean Card Content Below Image */}
                  <div style={{ padding: '14px 6px 6px' }}>
                    <h3
                      className="font-display"
                      style={{
                        fontSize: '1.03rem',
                        fontWeight: 700,
                        color: '#0f172a',
                        marginBottom: '6px',
                        lineHeight: 1.3,
                      }}
                    >
                      {item.title}
                    </h3>
                    {item.description && (
                      <p
                        style={{
                          fontSize: '0.84rem',
                          color: '#475569',
                          lineHeight: 1.55,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 6px 4px',
                    marginTop: '6px',
                    borderTop: '1px solid rgba(2, 132, 199, 0.1)',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: '#0284c7',
                  }}
                >
                  <span>{item.mediaType === 'video' ? 'Play Video Reel' : 'View Fullscreen'}</span>
                  <Maximize2 size={14} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal with Prev/Next Navigation */}
      <AnimatePresence>
        {lightboxItem && (() => {
          const currentIdx = filtered.findIndex((i) => i.id === lightboxItem.id);
          const hasPrev = filtered.length > 1;
          const goPrev = () => setLightboxItem(filtered[(currentIdx - 1 + filtered.length) % filtered.length]);
          const goNext = () => setLightboxItem(filtered[(currentIdx + 1) % filtered.length]);

          return (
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
                backdropFilter: 'blur(12px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                style={{
                  width: '100%',
                  maxWidth: '920px',
                  background: 'linear-gradient(145deg, rgba(10, 30, 58, 0.94), rgba(4, 16, 34, 0.96))',
                  borderRadius: '22px',
                  overflow: 'hidden',
                  border: '1px solid rgba(125, 211, 252, 0.3)',
                  boxShadow: '0 32px 80px rgba(0, 0, 0, 0.6)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid rgba(148, 163, 184, 0.16)', color: '#ffffff' }}>
                  <div>
                    <div className="font-display" style={{ fontWeight: 700, fontSize: '1.05rem' }}>{lightboxItem.title}</div>
                    <div style={{ fontSize: '0.78rem', color: '#7dd3fc' }}>{lightboxItem.category}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {hasPrev && (
                      <>
                        <button
                          type="button"
                          aria-label="Previous media"
                          onClick={goPrev}
                          style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff', width: '34px', height: '34px', borderRadius: '9px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          type="button"
                          aria-label="Next media"
                          onClick={goNext}
                          style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff', width: '34px', height: '34px', borderRadius: '9px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                          <ChevronRight size={18} />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      aria-label="Close lightbox"
                      onClick={() => setLightboxItem(null)}
                      style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff', width: '34px', height: '34px', borderRadius: '9px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <X size={18} />
                    </button>
                  </div>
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
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      <style>{`
        .gallery-media-zoom {
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .gallery-glass-card:hover .gallery-media-zoom {
          transform: scale(1.05);
        }
        @media (max-width: 600px) {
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

