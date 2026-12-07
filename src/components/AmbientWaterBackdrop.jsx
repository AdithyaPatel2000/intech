import { motion } from 'framer-motion';

export default function AmbientWaterBackdrop() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #d3eaf9 0%, #c3e1f6 52%, #daedfa 100%)',
      }}
    >
      {/* Subtle Precision Engineering Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(2, 132, 199, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(2, 132, 199, 0.055) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at 50% 35%, black 35%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 35%, black 35%, transparent 90%)',
        }}
      />

      {/* Drifting Luminous Water / Cyan Orbs */}
      <motion.div
        animate={{
          x: [0, 60, -30, 0],
          y: [0, 40, -25, 0],
          scale: [1, 1.12, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '-8%',
          left: '-6%',
          width: '540px',
          height: '540px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(2, 132, 199, 0.28) 0%, rgba(2, 132, 199, 0) 70%)',
          filter: 'blur(24px)',
        }}
      />

      <motion.div
        animate={{
          x: [0, -55, 35, 0],
          y: [0, -45, 30, 0],
          scale: [1, 0.94, 1.1, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '-10%',
          right: '-5%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.26) 0%, rgba(6, 182, 212, 0) 70%)',
          filter: 'blur(28px)',
        }}
      />

      <motion.div
        animate={{
          x: [0, 45, -40, 0],
          y: [0, -30, 35, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '38%',
          left: '42%',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(56, 189, 248, 0) 70%)',
          filter: 'blur(24px)',
        }}
      />

      {/* Smooth Flowing Water Wave Ribbons */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '200%',
          height: '240px',
          opacity: 0.35,
        }}
        className="wave-animate-slow"
      >
        <path
          d="M0,160 C240,220 480,100 720,160 C960,220 1200,100 1440,160 L1440,320 L0,320 Z"
          fill="rgba(255, 255, 255, 0.45)"
        />
        <path
          d="M0,210 C240,150 480,270 720,210 C960,150 1200,270 1440,210 L1440,320 L0,320 Z"
          fill="rgba(56, 189, 248, 0.16)"
        />
      </svg>

      {/* Subtle Rising Micro-Bubbles */}
      {[
        { left: '8%', size: 10, dur: 11, delay: 0 },
        { left: '22%', size: 14, dur: 14, delay: 2 },
        { left: '38%', size: 8, dur: 10, delay: 4 },
        { left: '56%', size: 16, dur: 16, delay: 1 },
        { left: '74%', size: 11, dur: 12, delay: 3 },
        { left: '89%', size: 13, dur: 15, delay: 5 },
      ].map((b, idx) => (
        <motion.span
          key={idx}
          animate={{
            y: ['105vh', '-10vh'],
            x: [0, idx % 2 === 0 ? 18 : -18, 0],
            opacity: [0, 0.55, 0.55, 0],
          }}
          transition={{
            duration: b.dur,
            repeat: Infinity,
            delay: b.delay,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: b.left,
            width: `${b.size}px`,
            height: `${b.size}px`,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), rgba(56, 189, 248, 0.25))',
            border: '1px solid rgba(255, 255, 255, 0.7)',
          }}
        />
      ))}
    </div>
  );
}

