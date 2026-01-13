import React, { useEffect, useRef, useCallback } from "react";

interface Character {
  char: string;
  x: number;
  y: number;
  speed: number;
}

const RainingLetters: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const charactersRef = useRef<Character[]>([]);
  const activeIndicesRef = useRef<Set<number>>(new Set());

  const allChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";

  const initCharacters = useCallback((width: number, height: number) => {
    const charCount = 150; // Reduced for better performance
    charactersRef.current = [];

    for (let i = 0; i < charCount; i++) {
      charactersRef.current.push({
        char: allChars[Math.floor(Math.random() * allChars.length)],
        x: Math.random() * width,
        y: Math.random() * height,
        speed: 0.5 + Math.random() * 1.5,
      });
    }
  }, [allChars]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Cache dimensions
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      if (charactersRef.current.length === 0) {
        initCharacters(width, height);
      }
    };

    resizeCanvas();

    // Update active indices less frequently
    const flickerInterval = setInterval(() => {
      const newActiveIndices = new Set<number>();
      const numActive = Math.floor(Math.random() * 3) + 3;
      for (let i = 0; i < numActive; i++) {
        newActiveIndices.add(Math.floor(Math.random() * charactersRef.current.length));
      }
      activeIndicesRef.current = newActiveIndices;
    }, 100);

    // Check theme
    let isDark = document.documentElement.classList.contains("dark");
    const themeInterval = setInterval(() => {
      isDark = document.documentElement.classList.contains("dark");
    }, 1000);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const baseColor = isDark ? "rgba(255, 255, 255," : "rgba(0, 0, 0,";
      const primaryColor = isDark ? "rgba(147, 51, 234," : "rgba(124, 58, 237,";

      ctx.font = "1.8rem monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      charactersRef.current.forEach((char, index) => {
        // Update position
        char.y += char.speed;

        if (char.y > height + 20) {
          char.y = -20;
          char.x = Math.random() * width;
          char.char = allChars[Math.floor(Math.random() * allChars.length)];
        }

        const isActive = activeIndicesRef.current.has(index);

        if (isActive) {
          ctx.fillStyle = `${primaryColor} 1)`;
          ctx.shadowColor = `${primaryColor} 0.8)`;
          ctx.shadowBlur = 12;
        } else {
          ctx.fillStyle = `${baseColor} 0.3)`;
          ctx.shadowBlur = 0;
        }

        ctx.fillText(char.char, char.x, char.y);
      });

      ctx.shadowBlur = 0;
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      clearInterval(flickerInterval);
      clearInterval(themeInterval);
    };
  }, [initCharacters, allChars]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.4 }}
    />
  );
};

export default RainingLetters;
