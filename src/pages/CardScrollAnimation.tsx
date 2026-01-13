import React, { useEffect, useRef, useState, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigate, Link } from 'react-router-dom';
import './CardScrollAnimation.css';

// Register ScrollTrigger immediately
gsap.registerPlugin(ScrollTrigger);

// --- Physics Particle Class ---
class Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  color: string;
  accentColor: string;
  currentColor: string;
  size: number;
  vx: number;
  vy: number;
  friction: number;
  ease: number;

  constructor(x: number, y: number, color: string, accentColor: string) {
    this.x = Math.random() * window.innerWidth;
    this.y = Math.random() * window.innerHeight;
    this.baseX = x;
    this.baseY = y;
    this.color = 'white';
    this.accentColor = accentColor;
    this.currentColor = 'white';
    this.size = Math.random() * 1.2 + 0.8;
    this.vx = 0;
    this.vy = 0;
    this.friction = 0.9;
    this.ease = 0.12;
  }

  update(mouse: { x: number; y: number }) {
    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const maxDistance = 100;

    if (distance < maxDistance) {
      const force = (maxDistance - distance) / maxDistance;
      const angle = Math.atan2(dy, dx);
      this.vx -= Math.cos(angle) * force * 12;
      this.vy -= Math.sin(angle) * force * 12;
      this.currentColor = this.accentColor;
    } else {
      this.vx += (this.baseX - this.x) * this.ease;
      this.vy += (this.baseY - this.y) * this.ease;
      this.currentColor = 'white';
    }

    this.vx *= this.friction;
    this.vy *= this.friction;
    this.x += this.vx;
    this.y += this.vy;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.currentColor;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

interface ParticleSystem {
  particles: Particle[];
  mouse: { x: number; y: number };
  raf: number | null;
}

const CardScrollAnimation = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  
  const cardContainerRef = useRef<HTMLDivElement>(null);
  const stickyHeaderRef = useRef<HTMLHeadingElement>(null);
  const stickySectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  
  const introCanvasRef = useRef<HTMLCanvasElement>(null);
  const outroCanvasRef = useRef<HTMLCanvasElement>(null);

  const particleSystems = useRef<{ [key: string]: ParticleSystem }>({
    intro: { particles: [], mouse: { x: -1000, y: -1000 }, raf: null },
    outro: { particles: [], mouse: { x: -1000, y: -1000 }, raf: null }
  });

  const cards = useMemo(() => [
    { id: 'card-1', image: 'images/1111.webp', title: '简单' },
    { id: 'card-2', image: 'images/2222.webp', title: '可控' },
    { id: 'card-3', image: 'images/3333.webp', title: '极致' }
  ], []);

  const progressWidth = `${progress * 100}%`;

  // --- PARTICLE LOGIC ---
  const setupParticleSystem = (key: string, canvas: HTMLCanvasElement, text: string, accent: string) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement?.getBoundingClientRect();
    if (!rect) return;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Draw hidden text for sampling
    ctx.fillStyle = 'white';
    const fontSize = Math.min(rect.width / (text.length * 0.7), 70);
    ctx.font = `bold ${fontSize}px "Ruslan Display", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, rect.width / 2, rect.height / 2);

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    ctx.clearRect(0, 0, rect.width, rect.height);

    const particles: Particle[] = [];
    const step = 4; // Particle density

    for (let y = 0; y < canvas.height; y += step * dpr) {
      for (let x = 0; x < canvas.width; x += step * dpr) {
        const index = (Math.floor(y) * canvas.width + Math.floor(x)) * 4;
        if (data[index + 3] > 128) {
          particles.push(new Particle(x / dpr, y / dpr, 'white', accent));
        }
      }
    }

    particleSystems.current[key].particles = particles;
    
    const animate = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      const sys = particleSystems.current[key];
      sys.particles.forEach(p => {
        p.update(sys.mouse);
        p.draw(ctx);
      });
      sys.raf = requestAnimationFrame(animate);
    };
    animate();
  };

  const initAllParticles = () => {
    if (introCanvasRef.current) setupParticleSystem('intro', introCanvasRef.current, "我因你而存在", '#00DCFF');
    if (outroCanvasRef.current) setupParticleSystem('outro', outroCanvasRef.current, "生·活", '#FF4081');
  };

  // --- EVENT HANDLERS ---
  const handleMouseMove = (key: string, e: React.MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    particleSystems.current[key].mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseLeave = (key: string) => {
    particleSystems.current[key].mouse = { x: -1000, y: -1000 };
  };

  const handleTouchMove = (key: string, e: React.TouchEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    particleSystems.current[key].mouse = { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
  };

  const handleCardClick = (index: number) => {
    console.log('Card clicked:', index);
    if (index === 0) {
      navigate('/');
    } else if (index === 1) {
      navigate('/animation');
    }
  };

  // --- GSAP ANIMATION ---
  useEffect(() => {
    // Init particles
    initAllParticles();

    // Init Lenis
    const initLenis = async () => {
        try {
            const { default: Lenis } = await import('lenis');
            const lenis = new Lenis({ duration: 1.2 });
            lenis.on('scroll', ScrollTrigger.update);
            gsap.ticker.add((t: number) => lenis.raf(t * 1000));
        } catch {
            console.warn('Lenis import failed or unavailable');
        }
    };
    initLenis();

    const handleResize = () => {
      Object.values(particleSystems.current).forEach(s => {
        if (s.raf) cancelAnimationFrame(s.raf);
      });
      initAllParticles();
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    // GSAP ScrollTrigger
    const cardContainer = cardContainerRef.current;
    const stickyHeader = stickyHeaderRef.current;
    const currentCards = cardRefs.current.filter(c => c);

    if (!cardContainer || !stickyHeader || currentCards.length === 0) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1000px)", () => {
        // Initial States
        gsap.set(stickyHeader, { y: 60, opacity: 0, scale: 0.8 });
        gsap.set(cardContainer, { width: '75%', gap: '0px' });
        currentCards.forEach((card, i) => {
            if (card) {
                gsap.set(card, { rotationY: 0 });
                if (i === 0) gsap.set(card, { borderRadius: '20px 0 0 20px' });
                if (i === 1) gsap.set(card, { borderRadius: '0px' });
                if (i === 2) gsap.set(card, { borderRadius: '0 20px 20px 0' });
            }
        });

        ScrollTrigger.create({
            trigger: stickySectionRef.current,
            start: 'top top',
            end: `+=${window.innerHeight}px`,
            scrub: 1,
            pin: true,
            onUpdate: (self) => {
                const p = self.progress;
                setProgress(p);

                // Reset for safety (though GSAP scrub handles interpolation)
                // We rely on scrub for interpolation, but logic based on P needs manual set if using conditional blocks
                // Re-implementing logic from Vue:

                // 1. Header Fade (5-20%)
                if (p >= 0.05 && p <= 0.2) {
                    const hp = (p - 0.05) / 0.15;
                    gsap.set(stickyHeader, { y: 60 - (hp * 60), opacity: hp, scale: 0.8 + (hp * 0.2) });
                } else if (p > 0.2) {
                    gsap.set(stickyHeader, { y: 0, opacity: 1, scale: 1 });
                } else if (p < 0.05) {
                     gsap.set(stickyHeader, { y: 60, opacity: 0, scale: 0.8 });
                }

                // 2. Container Width (0-20%)
                if (p >= 0 && p <= 0.2) {
                    gsap.set(cardContainer, { width: `${75 - (p / 0.2 * 15)}%` });
                } else if (p > 0.2) {
                    gsap.set(cardContainer, { width: '60%' });
                }

                // 3. Gap & Radius (25-40%)
                if (p >= 0.25 && p <= 0.4) {
                    const gp = (p - 0.25) / 0.15;
                    gsap.set(cardContainer, { gap: `${gp * 20}px` });
                    currentCards.forEach(c => gsap.set(c, { borderRadius: `${gp * 20}px` }));
                } else if (p > 0.4) {
                    gsap.set(cardContainer, { gap: '20px' });
                    currentCards.forEach(c => gsap.set(c, { borderRadius: '20px' }));
                } else if (p < 0.25) {
                    gsap.set(cardContainer, { gap: '0px' });
                    // Radius reset is handled by init or reverse scrub? 
                    // Manual reset for ranges below 0.25
                     currentCards.forEach((c, i) => {
                        if (i === 0) gsap.set(c, { borderRadius: '20px 0 0 20px' });
                        else if (i === 1) gsap.set(c, { borderRadius: '0px' });
                        else if (i === 2) gsap.set(c, { borderRadius: '0 20px 20px 0' });
                    });
                }

                // 4. Card Flip (60-85%)
                if (p >= 0.6 && p <= 0.85) {
                    const fp = (p - 0.6) / 0.25;
                    currentCards.forEach((c, i) => {
                        const cp = Math.min(1, fp + (i * 0.1));
                        gsap.set(c, { rotationY: cp * 180 });
                        if (i === 0 || i === 2) {
                            gsap.set(c, { y: cp * 30, rotationZ: cp * (i === 0 ? -15 : 15) });
                        }
                    });
                } else if (p > 0.85) {
                    currentCards.forEach((c, i) => {
                        gsap.set(c, { rotationY: 180 });
                        if (i === 0 || i === 2) {
                            gsap.set(c, { y: 30, rotationZ: i === 0 ? -15 : 15 });
                        }
                    });
                } else if (p < 0.6) {
                    currentCards.forEach(c => gsap.set(c, { rotationY: 0, y: 0, rotationZ: 0 }));
                }
            }
        });
    });

    const systems = particleSystems.current;
    return () => {
        window.removeEventListener('resize', handleResize);
        Object.values(systems).forEach(s => {
            if (s.raf) cancelAnimationFrame(s.raf);
        });
        mm.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards]);

  return (
    <div className="card-scroll-animation-page">
      <div className="progress-indicator">
        <div className="progress-bar" style={{ width: progressWidth }}></div>
      </div>

      {/* Intro Section */}
      <section className="intro">
        <div className="particle-wrapper">
          <canvas 
            ref={introCanvasRef} 
            className="particle-canvas" 
            onMouseMove={(e) => handleMouseMove('intro', e)}
            onMouseLeave={() => handleMouseLeave('intro')}
            onTouchMove={(e) => handleTouchMove('intro', e)}
          />
          <h1 className="hidden-text">I'm because you are</h1>
        </div>
      </section>

      {/* Sticky Section */}
      <section className="sticky" ref={stickySectionRef}>
        <div className="sticky-header" ref={stickyHeaderRef}>
          <div className="header-content">
            <h1 className="hidden-text">创造源于自身</h1>
          </div>
        </div>

        <div className="card-container" ref={cardContainerRef}>
          {cards.map((card, index) => {
            const to = index === 0 ? '/' : index === 1 ? '/animation' : undefined;
            return (
              <Link
                key={card.id}
                to={to || '#'}
                className="card"
                id={card.id}
                ref={el => { cardRefs.current[index] = el as HTMLDivElement | null }}
                style={{ cursor: 'pointer' }}
              >
                <div className="card-front">
                  <img src={card.image} alt={card.title} />
                </div>
                <div className={`card-back card-back-${index + 1}`}>
                  <span>( {`0${index + 1}`} )</span>
                  <p>{card.title}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Outro Section */}
      <section className="outro">
        <div className="particle-wrapper">
          <canvas 
            ref={outroCanvasRef} 
            className="particle-canvas"
            onMouseMove={(e) => handleMouseMove('outro', e)}
            onMouseLeave={() => handleMouseLeave('outro')}
            onTouchMove={(e) => handleTouchMove('outro', e)}
          />
          <h1 className="hidden-text">The·Life</h1>
        </div>
      </section>
    </div>
  );
};

export default CardScrollAnimation;
