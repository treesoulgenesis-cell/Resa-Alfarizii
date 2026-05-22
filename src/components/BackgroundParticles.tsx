import { useEffect, useRef } from 'react';

interface BackgroundParticlesProps {
  isLightMode: boolean;
}

export default function BackgroundParticles({ isLightMode }: BackgroundParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
      decay: number;
    }> = [];

    const numParticles = Math.min(Math.floor((width * height) / 15000), 100);

    // Color choices depending on theme
    const colors = isLightMode
      ? ['rgba(99, 102, 241, opacity)', 'rgba(168, 85, 247, opacity)', 'rgba(59, 130, 246, opacity)']
      : ['rgba(0, 240, 255, opacity)', 'rgba(188, 60, 243, opacity)', 'rgba(139, 92, 246, opacity)'];

    // Initialize particles
    for (let i = 0; i < numParticles; i++) {
      const colorIndex = Math.floor(Math.random() * colors.length);
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        color: colors[colorIndex],
        alpha: Math.random() * 0.5 + 0.2,
        decay: Math.random() * 0.01 + 0.002,
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        // Move particle
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around borders
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace('opacity', p.alpha.toString());
        ctx.shadowColor = p.color.replace('opacity', '1');
        ctx.shadowBlur = isLightMode ? 0 : 4;
        ctx.fill();

        // Subtle alpha pulse
        p.alpha += p.decay;
        if (p.alpha > 0.8 || p.alpha < 0.2) {
          p.decay = -p.decay;
        }
      });

      // Subtle networking lines connecting close particles for "cyber networking" vibes (dark mode only)
      if (!isLightMode) {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 120) {
              const alpha = (1 - dist / 120) * 0.12;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
              ctx.shadowBlur = 0; // Performance preservation
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLightMode]);

  return (
    <canvas
      ref={canvasRef}
      id="bg-starfield-canvas"
      className="fixed inset-0 w-full h-full pointer-events-none -z-10 transition-opacity duration-500"
    />
  );
}
