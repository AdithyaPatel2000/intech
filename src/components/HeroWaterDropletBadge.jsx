import { motion } from 'framer-motion';

export default function HeroWaterDropletBadge({ text = 'Manufacturing of Water Treatment Chemicals' }) {
  const isDefault =
    !text || text.trim().toLowerCase() === 'manufacturing of water treatment chemicals';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="hero-droplet-wrap"
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 18px',
        position: 'relative',
        perspective: '900px',
      }}
    >
      {/* Top Glassy Meniscus Arc + Glossy 3D Falling Micro-Drop */}
      <div
        className="hero-droplet-meniscus"
        style={{
          position: 'relative',
          width: '88px',
          height: '24px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          marginBottom: '-5px',
        }}
      >
        <svg width="88" height="20" viewBox="0 0 104 22" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="meniscusStroke" x1="10" y1="2" x2="94" y2="2" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(125, 211, 252, 0)" />
              <stop offset="30%" stopColor="rgba(186, 230, 253, 0.65)" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="70%" stopColor="rgba(186, 230, 253, 0.65)" />
              <stop offset="100%" stopColor="rgba(125, 211, 252, 0)" />
            </linearGradient>
            <radialGradient id="meniscusFill" cx="50%" cy="0%" r="90%">
              <stop offset="0%" stopColor="rgba(186, 230, 253, 0.45)" />
              <stop offset="100%" stopColor="rgba(2, 132, 199, 0)" />
            </radialGradient>
          </defs>
          <path d="M14 2 C28 17, 76 17, 90 2 Z" fill="url(#meniscusFill)" />
          <path d="M14 2 C28 17, 76 17, 90 2" stroke="url(#meniscusStroke)" strokeWidth="2" strokeLinecap="round" />
        </svg>

        <motion.span
          aria-hidden="true"
          animate={{
            y: [5, 20],
            opacity: [0, 1, 0],
            scale: [0.55, 1, 0.45],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: [0.4, 0, 0.2, 1],
            repeatDelay: 0.7,
          }}
          style={{
            position: 'absolute',
            top: 0,
            width: '7px',
            height: '10px',
            borderRadius: '50% 50% 50% 50% / 65% 65% 35% 35%',
            background: 'radial-gradient(circle at 32% 30%, #ffffff 0%, #7dd3fc 55%, #0284c7 100%)',
            boxShadow: '0 0 12px rgba(125, 211, 252, 0.95)',
          }}
        />
      </div>

      {/* Main 3D Crystal-Glass Water Droplet (scales cleanly on all viewports) */}
      <motion.div
        animate={{
          y: [0, -5, 0],
          rotateX: [0, 2.5, 0],
          rotateY: [0, -2.5, 0],
        }}
        transition={{
          duration: 5.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{ scale: 1.035 }}
        className="hero-droplet-body"
        style={{
          position: 'relative',
          width: '188px',
          height: '208px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Soft 3D Ambient Cyan Aura + Expanding Water Ripple Ring */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            bottom: '4px',
            width: '86%',
            height: '80%',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(56, 189, 248, 0.42) 0%, rgba(6, 182, 212, 0.16) 52%, transparent 75%)',
            filter: 'blur(18px)',
            pointerEvents: 'none',
          }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.78, 1.18], opacity: [0.55, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            bottom: '-2px',
            width: '130px',
            height: '26px',
            borderRadius: '50%',
            border: '1.5px solid rgba(125, 211, 252, 0.65)',
            pointerEvents: 'none',
          }}
        />

        {/* 3D Volumetric Glass SVG (scales 100% proportionally across all screen sizes) */}
        <svg
          viewBox="0 0 216 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            overflow: 'visible',
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="glass3dCore" cx="34%" cy="34%" r="68%">
              <stop offset="0%" stopColor="rgba(186, 230, 253, 0.34)" />
              <stop offset="45%" stopColor="rgba(14, 165, 233, 0.2)" />
              <stop offset="100%" stopColor="rgba(4, 20, 44, 0.68)" />
            </radialGradient>

            <linearGradient id="glass3dRim" x1="40" y1="20" x2="176" y2="230" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.92)" />
              <stop offset="35%" stopColor="rgba(125, 211, 252, 0.6)" />
              <stop offset="70%" stopColor="rgba(2, 132, 199, 0.38)" />
              <stop offset="100%" stopColor="rgba(186, 230, 253, 0.82)" />
            </linearGradient>

            <radialGradient id="causticBounce" cx="62%" cy="78%" r="48%">
              <stop offset="0%" stopColor="rgba(125, 211, 252, 0.52)" />
              <stop offset="45%" stopColor="rgba(34, 211, 238, 0.22)" />
              <stop offset="100%" stopColor="rgba(34, 211, 238, 0)" />
            </radialGradient>

            <linearGradient id="topSpecular" x1="50" y1="65" x2="90" y2="155" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.88)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            </linearGradient>

            <linearGradient id="sheenSweep" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="50%" stopColor="rgba(224,242,254,0.22)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>

            <clipPath id="drop3dClip">
              <path d="M108 6 C108 6 22 106 22 158 C22 204 60 232 108 232 C156 232 194 204 194 158 C194 106 108 6 108 6 Z" />
            </clipPath>
          </defs>

          {/* 3D Translucent Glass Body */}
          <path
            d="M108 6 C108 6 22 106 22 158 C22 204 60 232 108 232 C156 232 194 204 194 158 C194 106 108 6 108 6 Z"
            fill="url(#glass3dCore)"
          />

          {/* Internal Caustic Bounce & Animated Liquid Sheen */}
          <g clipPath="url(#drop3dClip)">
            <ellipse cx="122" cy="188" rx="68" ry="44" fill="url(#causticBounce)" />
            <motion.path
              animate={{ x: [0, -68, 0] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
              d="M-20 190 Q 38 180 96 190 T 212 190 T 328 190 L 328 245 L -20 245 Z"
              fill="rgba(56, 189, 248, 0.14)"
            />
            <motion.rect
              animate={{ x: [-180, 230] }}
              transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 2.8, ease: 'easeInOut' }}
              x="-180"
              y="0"
              width="75"
              height="245"
              fill="url(#sheenSweep)"
              transform="skewX(-22)"
            />
          </g>

          {/* Inner Glass Rim (3D Bevel Effect) */}
          <path
            d="M108 9 C108 9 25 107 25 158 C25 202 62 229 108 229 C154 229 191 202 191 158 C191 107 108 9 108 9 Z"
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="3"
          />

          {/* Crisp Outer Fresnel Glass Edge */}
          <path
            d="M108 6 C108 6 22 106 22 158 C22 204 60 232 108 232 C156 232 194 204 194 158 C194 106 108 6 108 6 Z"
            stroke="url(#glass3dRim)"
            strokeWidth="1.6"
          />

          {/* Glossy 3D Specular Highlights */}
          <path
            d="M46 146 C43 122 57 92 84 56"
            stroke="url(#topSpecular)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse
            cx="50"
            cy="166"
            rx="3.2"
            ry="5"
            transform="rotate(-12 50 166)"
            fill="rgba(255, 255, 255, 0.72)"
          />
          <path
            d="M148 198 C164 188 174 172 176 154"
            stroke="rgba(186, 230, 253, 0.52)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>

        {/* Crisp Centered Typography */}
        <div
          className="font-display hero-droplet-text"
          style={{
            position: 'relative',
            zIndex: 2,
            textAlign: 'center',
            paddingTop: '38px',
            paddingLeft: '20px',
            paddingRight: '20px',
            textShadow: '0 2px 14px rgba(2, 10, 24, 0.8)',
          }}
        >
          {isDefault ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'center' }}>
              <span className="drop-line-1" style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.02em', color: '#f0f9ff' }}>
                Manufacturing
              </span>
              <span className="drop-line-2" style={{ fontSize: '0.68rem', fontWeight: 600, fontStyle: 'italic', color: '#bae6fd' }}>
                of
              </span>
              <span className="drop-line-3" style={{ fontSize: '0.86rem', fontWeight: 800, letterSpacing: '0.01em', color: '#ffffff', lineHeight: 1.14 }}>
                Water Treatment
              </span>
              <span className="drop-line-4" style={{ fontSize: '0.94rem', fontWeight: 800, letterSpacing: '0.02em', color: '#7dd3fc', lineHeight: 1.14 }}>
                Chemicals
              </span>
            </div>
          ) : (
            <div style={{ fontSize: '0.8rem', fontWeight: 700, lineHeight: 1.32, color: '#ffffff' }}>
              {text}
            </div>
          )}
        </div>
      </motion.div>

      <style>{`
        @media (max-width: 960px) {
          .hero-droplet-wrap {
            display: flex !important;
            margin: 0 auto 14px !important;
          }
        }
        @media (max-width: 600px) {
          .hero-droplet-body {
            width: 156px !important;
            height: 174px !important;
          }
          .hero-droplet-meniscus {
            width: 74px !important;
            height: 20px !important;
          }
          .hero-droplet-text {
            padding-top: 32px !important;
            padding-left: 16px !important;
            padding-right: 16px !important;
          }
          .drop-line-1 { font-size: 0.72rem !important; }
          .drop-line-2 { font-size: 0.62rem !important; }
          .drop-line-3 { font-size: 0.76rem !important; }
          .drop-line-4 { font-size: 0.84rem !important; }
        }
      `}</style>
    </motion.div>
  );
}
