import { useEffect, useRef } from 'react';

const GenerativeBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Responsive helpers
    const getParticleCount = () => {
      const w = window.innerWidth;
      // Desktop: 300, large tablet/laptop: 200, small tablet: 100, mobile: 40
      if (w >= 1400) return 300;
      if (w >= 1024) return 200;
      if (w >= 640) return 100;
      return 40;
    };

    const getShadowBlur = () => {
      // Reduce blur on small devices for performance
      return window.innerWidth < 640 ? 2 : 8;
    };

    // Animation variables
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      opacity: number;
      size: number;
    }> = [];

    // Initialize particles with a responsive count
    const initParticles = (count: number) => {
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.3 + 0.1,
          size: Math.random() * 2 + 1
        });
      }
    };

    initParticles(getParticleCount());

    // Re-init particles when viewport size category changes
    let lastCount = getParticleCount();
    const handleResize = () => {
      resizeCanvas();
      const count = getParticleCount();
      if (count !== lastCount) {
        initParticles(count);
        lastCount = count;
      }
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    const animate = () => {
      if (!canvas || !ctx) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

  // Draw particle (sakura pink on dark background)
  ctx.beginPath();
  ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
  // subtle glow (responsive)
  ctx.save();
  ctx.shadowColor = `rgba(255, 145, 190, ${particle.opacity * 0.9})`;
  ctx.shadowBlur = getShadowBlur();
  ctx.fillStyle = `rgba(255, 145, 190, ${particle.opacity})`;
  ctx.fill();
  ctx.restore();

        // (connection lines removed) particles will render as standalone petals
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0"
      style={{ background: 'transparent' }}
    />
  );
};

export default GenerativeBackground;