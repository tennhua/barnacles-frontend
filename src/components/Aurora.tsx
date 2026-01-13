import { useEffect, useRef, useCallback } from 'react';

interface AuroraProps {
  colorStops?: string[];
  amplitude?: number;
  blend?: number;
  speed?: number;
  className?: string;
}

const Aurora = ({
  colorStops = ["#475569", "#64748b", "#475569"],
  amplitude = 1.2,
  blend = 0.6,
  speed = 0.8,
  className = ""
}: AuroraProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const timeRef = useRef(0);

  const draw = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    timeRef.current += 0.01 * speed;
    const time = timeRef.current;

    ctx.clearRect(0, 0, width, height);

    // Create multiple aurora waves
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(0, height);

      const waveAmplitude = (height * 0.3) * amplitude;
      const frequency = 0.002 + i * 0.001;
      const phaseOffset = i * Math.PI * 0.5;
      const yOffset = height * (0.3 + i * 0.15);

      for (let x = 0; x <= width; x += 2) {
        const y = yOffset + 
          Math.sin(x * frequency + time + phaseOffset) * waveAmplitude +
          Math.sin(x * frequency * 2 + time * 1.5 + phaseOffset) * (waveAmplitude * 0.3);
        ctx.lineTo(x, y);
      }

      ctx.lineTo(width, height);
      ctx.closePath();

      // Create gradient for each wave
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      const colorIndex = i % colorStops.length;
      const nextColorIndex = (i + 1) % colorStops.length;
      
      gradient.addColorStop(0, `${colorStops[colorIndex]}${Math.round(blend * 100).toString(16).padStart(2, '0')}`);
      gradient.addColorStop(0.5, `${colorStops[nextColorIndex]}${Math.round(blend * 80).toString(16).padStart(2, '0')}`);
      gradient.addColorStop(1, `${colorStops[colorIndex]}${Math.round(blend * 60).toString(16).padStart(2, '0')}`);

      ctx.fillStyle = gradient;
      ctx.fill();
    }

    // Add subtle glow effect
    const glowGradient = ctx.createRadialGradient(
      width * 0.5, height * 0.3, 0,
      width * 0.5, height * 0.3, width * 0.6
    );
    glowGradient.addColorStop(0, `${colorStops[1]}30`);
    glowGradient.addColorStop(1, 'transparent');
    ctx.fillStyle = glowGradient;
    ctx.fillRect(0, 0, width, height);
  }, [colorStops, amplitude, blend, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      draw(ctx, rect.width, rect.height);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full ${className}`}
      style={{ display: 'block' }}
    />
  );
};

export default Aurora;
