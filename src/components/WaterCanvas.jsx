import { useEffect, useRef } from 'react';

/**
 * Real-time interactive water-molecule & polymer-dispersion canvas
 * tailored for water treatment chemical visuals.
 */
export default function WaterCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const mouse = { x: width * 0.5, y: height * 0.5, active: false };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const particleCount = Math.min(68, Math.floor((width * height) / 18000) + 28);
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: -0.15 - Math.random() * 0.45,
      radius: 1.8 + Math.random() * 3.4,
      alpha: 0.25 + Math.random() * 0.55,
      type: Math.random() > 0.72 ? 'molecule' : 'droplet',
      phase: Math.random() * Math.PI * 2,
    }));

    let time = 0;

    const draw = () => {
      time += 0.014;
      ctx.clearRect(0, 0, width, height);

      // Soft flowing caustic wave bands
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        const baseY = height * (0.38 + w * 0.2);
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= width; x += 28) {
          const y =
            baseY +
            Math.sin(x * 0.0045 + time * (0.9 + w * 0.25) + w) * (18 + w * 8) +
            Math.cos(x * 0.002 - time * 0.6) * 12;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          w === 0
            ? 'rgba(56, 189, 248, 0.14)'
            : w === 1
            ? 'rgba(34, 211, 238, 0.11)'
            : 'rgba(14, 165, 233, 0.08)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Draw molecular connections & rising droplets
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(time + p.phase) * 0.22;
        p.y += p.vy;

        // Gentle mouse repulsion / swirl
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            const force = (140 - dist) / 140;
            p.x += (dx / dist) * force * 1.4;
            p.y += (dy / dist) * force * 1.4;
          }
        }

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        // Connect nearby molecules (chemical polymer network)
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 115) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (p.type === 'molecule') {
          ctx.fillStyle = `rgba(34, 211, 238, ${p.alpha})`;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius + 3.5, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(125, 211, 252, ${p.alpha * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(125, 211, 252, ${p.alpha * 0.85})`;
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'auto',
        zIndex: 0,
      }}
    />
  );
}

