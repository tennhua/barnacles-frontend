<template>
  <div id="app">
    <div class="progress-indicator">
      <div class="progress-bar" :style="{ width: progressWidth }"></div>
    </div>

    <!-- Intro Section -->
    <section class="intro">
      <div class="particle-wrapper">
        <canvas ref="introCanvas" class="particle-canvas" 
          @mousemove="handleMouseMove('intro', $event)" 
          @mouseleave="handleMouseLeave('intro')"
          @touchmove.prevent="handleTouchMove('intro', $event)">
        </canvas>
        <h1 class="hidden-text">I'm because you are</h1>
      </div>
    </section>

    <!-- Sticky Section -->
    <section class="sticky" ref="stickySection">
      <div class="sticky-header">
        <div class="header-content">
          <!-- 粒子效果已注释掉
          <canvas ref="headerCanvas" class="particle-canvas"
            @mousemove="handleMouseMove('header', $event)"
            @mouseleave="handleMouseLeave('header')"
            @touchmove.prevent="handleTouchMove('header', $event)">
          </canvas>
          -->
          <h1 ref="stickyHeader" class="hidden-text">创造源于自身</h1>
        </div>
      </div>

      <div class="card-container" ref="cardContainer">
        <div v-for="(card, index) in cards" :key="card.id" class="card" :id="card.id"
          :ref="el => { if (el) cardRefs[index] = el }"
          @click="handleCardClick(index)"
          style="cursor: pointer;">
          <div class="card-front">
            <img :src="card.image" :alt="card.title">
          </div>
          <div class="card-back" :class="`card-back-${index + 1}`">
            <span>( {{ `0${index + 1}` }} )</span>
            <p>{{ card.title }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Outro Section -->
    <section class="outro">
      <div class="particle-wrapper">
        <canvas ref="outroCanvas" class="particle-canvas"
          @mousemove="handleMouseMove('outro', $event)"
          @mouseleave="handleMouseLeave('outro')"
          @touchmove.prevent="handleTouchMove('outro', $event)">
        </canvas>
        <h1 class="hidden-text">The·Life</h1>
      </div>
    </section>
  </div>
</template>

<script>
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// --- Physics Particle Class ---
class Particle {
  constructor(x, y, color, accentColor) {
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

  update(mouse) {
    let dx = mouse.x - this.x;
    let dy = mouse.y - this.y;
    let distance = Math.sqrt(dx * dx + dy * dy);
    let maxDistance = 100;

    if (distance < maxDistance) {
      let force = (maxDistance - distance) / maxDistance;
      let angle = Math.atan2(dy, dx);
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

  draw(ctx) {
    ctx.fillStyle = this.currentColor;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

export default {
  name: 'UnifiedAnimation',
  data() {
    return {
      cards: [
        { id: 'card-1', image: 'images/1111.webp', title: '简单' },
        { id: 'card-2', image: 'images/2222.webp', title: '可控' },
        { id: 'card-3', image: 'images/3333.webp', title: '极致' }
      ],
      progress: 0,
      cardRefs: [],
    }
  },
  computed: {
    progressWidth() { return `${this.progress * 100}%` }
  },
  created() {
    // Non-reactive storage for performance
    this.particleSystems = {
      intro: { particles: [], mouse: { x: -1000, y: -1000 }, raf: null },
      // header: { particles: [], mouse: { x: -1000, y: -1000 }, raf: null },
      outro: { particles: [], mouse: { x: -1000, y: -1000 }, raf: null }
    };
  },
  mounted() {
    gsap.registerPlugin(ScrollTrigger);
    this.initLenis();
    
    // 使用$nextTick确保DOM完全渲染后再初始化动画
    this.$nextTick(() => {
      this.initGSAPAnimations();
      this.initAllParticles();
    });
    
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize);
    Object.values(this.particleSystems).forEach(s => cancelAnimationFrame(s.raf));
  },
  methods: {
    handleCardClick(index) {
      console.log('Card clicked:', index); // Debug log
      if (index === 0) {
        this.$router.push('/home');
      } else if (index === 1) {
        this.$router.push('/animation');
      }
    },
    // --- PARTICLE LOGIC ---
    initAllParticles() {
      this.setupParticleSystem('intro', 'introCanvas', "我因你而存在", '#00DCFF');
      // this.setupParticleSystem('header', 'headerCanvas', "我因你而存在", '#FF9900');
      this.setupParticleSystem('outro', 'outroCanvas', "生·活", '#FF4081');
    },

    setupParticleSystem(key, canvasRef, text, accent) {
      const canvas = this.$refs[canvasRef];
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.parentElement.getBoundingClientRect();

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

      const particles = [];
      const step = 4; // Particle density

      for (let y = 0; y < canvas.height; y += step * dpr) {
        for (let x = 0; x < canvas.width; x += step * dpr) {
          const index = (Math.floor(y) * canvas.width + Math.floor(x)) * 4;
          if (data[index + 3] > 128) {
            particles.push(new Particle(x / dpr, y / dpr, 'white', accent));
          }
        }
      }

      this.particleSystems[key].particles = particles;
      
      const animate = () => {
        ctx.clearRect(0, 0, rect.width, rect.height);
        const sys = this.particleSystems[key];
        sys.particles.forEach(p => {
          p.update(sys.mouse);
          p.draw(ctx);
        });
        sys.raf = requestAnimationFrame(animate);
      };
      animate();
    },

    // --- GSAP SCROLL LOGIC ---
    initGSAPAnimations() {
      // 获取DOM元素引用
      const cardContainer = this.$refs.cardContainer;
      const stickyHeader = this.$refs.stickyHeader;
      const cards = this.cardRefs.filter(c => c);
      
      if (!cardContainer || !stickyHeader || cards.length === 0) {
        console.warn('DOM元素未找到，延迟初始化');
        setTimeout(() => this.initGSAPAnimations(), 100);
        return;
      }

      this.mm = gsap.matchMedia();
      this.mm.add("(min-width: 1000px)", () => {
        // Initial States
        gsap.set(stickyHeader, { y: 60, opacity: 0, scale: 0.8 });
        gsap.set(cardContainer, { width: '75%', gap: '0px' });
        // 设置卡片初始旋转角度为0
        cards.forEach(card => {
          if (card) gsap.set(card, { rotationY: 0 });
        });
        if (cards[0]) gsap.set(cards[0], { borderRadius: '20px 0 0 20px' });
        if (cards[1]) gsap.set(cards[1], { borderRadius: '0px' });
        if (cards[2]) gsap.set(cards[2], { borderRadius: '0 20px 20px 0' });

        ScrollTrigger.create({
          trigger: '.sticky',
          start: 'top top',
          end: `+=${window.innerHeight}px`,
          scrub: 1,
          pin: true,
          onUpdate: (self) => {
            const p = self.progress;
            this.progress = p;

            // 重置所有状态为初始值
            gsap.set(stickyHeader, { y: 60, opacity: 0, scale: 0.8 });
            gsap.set(cardContainer, { width: '75%', gap: '0px' });
            cards.forEach((c, i) => {
              if (c) {
                gsap.set(c, { 
                  rotationY: 0, 
                  rotationZ: 0, 
                  y: 0,
                  borderRadius: i === 0 ? '20px 0 0 20px' : i === 1 ? '0px' : '0 20px 20px 0'
                });
              }
            });

            // 1. Header Fade (5-20%)
            if (p >= 0.05 && p <= 0.2) {
              const hp = (p - 0.05) / 0.15;
              gsap.set(stickyHeader, { y: 60 - (hp * 60), opacity: hp, scale: 0.8 + (hp * 0.2) });
            } else if (p > 0.2) {
              gsap.set(stickyHeader, { y: 0, opacity: 1, scale: 1 });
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
              cards.forEach(c => gsap.set(c, { borderRadius: `${gp * 20}px` }));
            } else if (p > 0.4) {
              gsap.set(cardContainer, { gap: '20px' });
              cards.forEach(c => gsap.set(c, { borderRadius: '20px' }));
            }

            // 4. Card Flip (60-85%)
            if (p >= 0.6 && p <= 0.85) {
              const fp = (p - 0.6) / 0.25;
              cards.forEach((c, i) => {
                const cp = Math.min(1, fp + (i * 0.1));
                gsap.set(c, { rotationY: cp * 180 });
                if (i === 0 || i === 2) {
                  gsap.set(c, { y: cp * 30, rotationZ: cp * (i === 0 ? -15 : 15) });
                }
              });
            } else if (p > 0.85) {
              // 动画完成后的最终状态
              cards.forEach((c, i) => {
                gsap.set(c, { rotationY: 180 });
                if (i === 0 || i === 2) {
                  gsap.set(c, { y: 30, rotationZ: i === 0 ? -15 : 15 });
                }
              });
            }
          }
        });
      });
    },

    // --- UTILS ---
    async initLenis() {
      const Lenis = (await import('lenis')).default;
      const lenis = new Lenis({ duration: 1.2 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
    },
    handleMouseMove(key, e) {
      const rect = e.target.getBoundingClientRect();
      this.particleSystems[key].mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    },
    handleMouseLeave(key) {
      this.particleSystems[key].mouse = { x: -1000, y: -1000 };
    },
    handleTouchMove(key, e) {
      const rect = e.target.getBoundingClientRect();
      this.particleSystems[key].mouse = { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    },
    handleResize() {
      Object.values(this.particleSystems).forEach(s => cancelAnimationFrame(s.raf));
      this.initAllParticles();
      ScrollTrigger.refresh();
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Indie+Flower&family=Ruslan+Display&display=swap');

:root {
  --bg: #000000;
  --fg: #fff;
}

#app {
  background-color: #000000 !important;
  color: var(--fg);
  font-family: 'Indie Flower', cursive;
  overflow-x: hidden;
}

section {
  position: relative;
  width: 100%;
  min-height: 100svh;
  padding: 2rem;
  background-color: #000000 !important;
  color: var(--fg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

/* Particle Containers */
.particle-wrapper {
  position: relative;
  width: 100%;
  height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.particle-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  cursor: crosshair;
}

.hidden-text {
  opacity: 1; /* 恢复文字显示 */
  pointer-events: none;
  font-family: 'Ruslan Display', cursive;
  font-size: clamp(2rem, 8vw, 4rem);
  text-align: center;
  width: 100%;
}

/* Card Logic Styles */
.sticky { perspective: 1000px; }
.sticky-header {
  position: absolute;
  top: 15%;
  width: 100%;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
}

.header-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.card-container {
  display: flex;
  transform-style: preserve-3d;
  z-index: 5;
}

.card {
  position: relative;
  flex: 1;
  aspect-ratio: 5/7;
  transform-style: preserve-3d;
  background: #111;
  border-radius: 20px;
}

.card-front, .card-back {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: inherit;
  overflow: hidden;
}

.card-back {
  transform: rotateY(180deg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 1rem;
}

.card-back-1 { background: #fff; color: #000; }
.card-back-2 { background: #ce2017; color: #fff; }
.card-back-3 { background: #d39000; color: #fff; }

.card img { width: 100%; height: 100%; object-fit: cover; }

.progress-indicator {
  position: fixed;
  top: 20px;
  right: 20px;
  width: 100px;
  height: 4px;
  background: rgba(255,255,255,0.2);
  z-index: 1000;
}
.progress-bar {
  height: 100%;
  background: #ce2017;
  transition: width 0.1s linear;
}

@media (max-width: 999px) {
  .card-container { flex-direction: column; width: 90% !important; gap: 20px !important; }
  .particle-canvas { display: none; }
  .hidden-text { opacity: 1; }
}
</style>
