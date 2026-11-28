import React, { useEffect, useRef, useState } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  swingAmplitude: number;
  swingSpeed: number;
  swingAngle: number;
  colorType: 'burgundy' | 'blush' | 'champagne' | 'rose';
}

export const FloatingPetals: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const petalColors = {
      burgundy: 'rgba(118, 46, 67, ',
      blush: 'rgba(232, 213, 196, ',
      champagne: 'rgba(198, 165, 138, ',
      rose: 'rgba(214, 126, 148, ',
    };

    const count = Math.min(28, Math.floor(width / 45));
    const petals: Petal[] = [];

    const createPetal = (startY?: number): Petal => ({
      x: Math.random() * width,
      y: startY !== undefined ? startY : Math.random() * height,
      size: 10 + Math.random() * 14,
      speedY: 0.6 + Math.random() * 0.9,
      speedX: -0.3 + Math.random() * 0.6,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 1.5,
      opacity: 0.25 + Math.random() * 0.45,
      swingAmplitude: 15 + Math.random() * 25,
      swingSpeed: 0.015 + Math.random() * 0.02,
      swingAngle: Math.random() * Math.PI * 2,
      colorType: (['burgundy', 'blush', 'champagne', 'rose'] as const)[Math.floor(Math.random() * 4)],
    });

    for (let i = 0; i < count; i++) {
      petals.push(createPetal());
    }

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);

      // Draw curved rose petal shape
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.7, -p.size * 0.7, p.size * 0.8, p.size * 0.4, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.4, -p.size * 0.7, -p.size * 0.7, 0, -p.size);

      const baseColor = petalColors[p.colorType];
      ctx.fillStyle = `${baseColor}${p.opacity})`;
      ctx.fill();

      // Delicate petal central vein
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.8);
      ctx.quadraticCurveTo(p.size * 0.1, 0, 0, p.size * 0.85);
      ctx.strokeStyle = `rgba(255, 255, 255, ${p.opacity * 0.35})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (isActive) {
        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          p.swingAngle += p.swingSpeed;
          p.x += Math.sin(p.swingAngle) * 0.8 + p.speedX;
          p.y += p.speedY;
          p.rotation += p.rotationSpeed;

          if (p.y > height + 30) {
            petals[i] = createPetal(-20);
          }
          if (p.x < -30) p.x = width + 20;
          if (p.x > width + 30) p.x = -20;

          drawPetal(p);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isActive]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 h-full w-full opacity-80"
      />
      <button
        onClick={() => setIsActive((prev) => !prev)}
        title={isActive ? 'Pause floating petals' : 'Resume floating petals'}
        aria-label={isActive ? 'Pause floating petals' : 'Resume floating petals'}
        className="fixed bottom-4 left-4 z-40 flex h-9 w-9 items-center justify-center rounded-full border border-[#C6A58A]/40 bg-[#F8F0E7]/80 text-[#762E43] shadow-sm backdrop-blur-md transition-all hover:scale-105 active:scale-95 text-xs font-medium"
      >
        {isActive ? '🌸' : '⏸️'}
      </button>
    </>
  );
};
