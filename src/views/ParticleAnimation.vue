<template>
  <div class="particle-container">
    <!-- Canvas 粒子动画 -->
    <canvas 
      ref="canvasRef" 
      class="particle-canvas" 
      aria-label="Interactive particle effect with Vercel and AWS logos"
      @mousemove="handleMouseMove"
      @mouseleave="handleMouseLeave"
      @touchmove="handleTouchMove"
      @touchstart="handleTouchStart"
      @touchend="handleTouchEnd"
    />
    
    <!-- 底部信息栏 -->
    <div class="info-container">
      <p class="info-text">
        Join the{' '}
        <a 
          href="https://vercel.fyi/v0-reinvent"
          target="_blank"
          class="invite-link"
        >
          v0 Happy Hour
        </a>{' '}
        <span>at</span>
        <span class="aws-text">
          aws re:invent
        </span> 
        <br />
        <a 
          href="https://v0.dev/chat/RqstUbkUVcB?b=b_BoU5qmQ0ehp" 
          class="fork-link" 
          target="_blank"
        >
          (fork this v0)
        </a>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

// Canvas 引用
const canvasRef = ref<HTMLCanvasElement | null>(null)

// 鼠标/触摸状态
const mousePosition = ref({ x: 0, y: 0 })
const isTouching = ref(false)
const isMobile = ref(false)

// AWS Logo 路径数据 (简化版，完整版在原始文件中)
const AWS_LOGO_PATH = 'M283 140l-17-24h-34l-17 24h-16l34-48h16l34 48h-16zm-69-24l-17 24h-34l34-48 17 24zm-101 0l-17 24h-16l17-24 16 24zm-67 0l-17 24h-16l17-24 16 24zm-67 0l-17 24h-16l17-24 16 24zm-67 0l-17 24h-16l17-24 16 24z'

// 粒子类型定义
interface Particle {
  x: number
  y: number
  baseX: number
  baseY: number
  size: number
  color: string
  scatteredColor: string
  life: number
  isAWS: boolean
}

// 动画状态
let animationFrameId: number = 0
let particles: (Particle | undefined)[] = []
let textImageData: ImageData | null = null
let ctx: CanvasRenderingContext2D | null = null

// 响应式尺寸更新
const updateCanvasSize = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  isMobile.value = window.innerWidth < 768
}

// 创建文本图像
const createTextImage = () => {
  const canvas = canvasRef.value
  if (!ctx || !canvas) return 0

  ctx.fillStyle = 'white'
  ctx.save()
  
  const logoHeight = isMobile.value ? 60 : 120
  const vercelLogoWidth = logoHeight * (40 / 19.7762)
  const awsLogoWidth = logoHeight * (283 / 140)
  const logoSpacing = isMobile.value ? 30 : 60
  const totalWidth = vercelLogoWidth + awsLogoWidth + logoSpacing
  
  ctx.translate(canvas.width / 2 - totalWidth / 2, canvas.height / 2 - logoHeight / 2)

  // 绘制 Vercel Logo
  ctx.save()
  const vercelScale = logoHeight / 19.7762
  ctx.scale(vercelScale, vercelScale)
  ctx.beginPath()
  ctx.moveTo(23.3919, 0)
  ctx.lineTo(32.9188, 0)
  ctx.bezierCurveTo(36.7819, 0, 39.9136, 3.13165, 39.9136, 6.99475)
  ctx.lineTo(39.9136, 16.0805)
  ctx.lineTo(36.0006, 16.0805)
  ctx.lineTo(36.0006, 6.99475)
  ctx.bezierCurveTo(36.0006, 6.90167, 35.9969, 6.80925, 35.9898, 6.71766)
  ctx.lineTo(26.4628, 16.079)
  ctx.bezierCurveTo(26.4949, 16.08, 26.5272, 16.0805, 26.5595, 16.0805)
  ctx.lineTo(36.0006, 16.0805)
  ctx.lineTo(36.0006, 19.7762)
  ctx.lineTo(26.5595, 19.7762)
  ctx.bezierCurveTo(22.6964, 19.7762, 19.4788, 16.6139, 19.4788, 12.7508)
  ctx.lineTo(19.4788, 3.68923)
  ctx.lineTo(23.3919, 3.68923)
  ctx.lineTo(23.3919, 12.7508)
  ctx.bezierCurveTo(23.3919, 12.9253, 23.4054, 13.0977, 23.4316, 13.2668)
  ctx.lineTo(33.1682, 3.6995)
  ctx.bezierCurveTo(33.0861, 3.6927, 33.003, 3.68923, 32.9188, 3.68923)
  ctx.lineTo(23.3919, 3.68923)
  ctx.lineTo(23.3919, 0)
  ctx.closePath()

  ctx.moveTo(13.7688, 19.0956)
  ctx.lineTo(0, 3.68759)
  ctx.lineTo(5.53933, 3.68759)
  ctx.lineTo(13.6231, 12.7337)
  ctx.lineTo(13.6231, 3.68759)
  ctx.lineTo(17.7535, 3.68759)
  ctx.lineTo(17.7535, 17.5746)
  ctx.bezierCurveTo(17.7535, 19.6705, 15.1654, 20.6584, 13.7688, 19.0956)
  ctx.closePath()

  ctx.fill()
  ctx.restore()

  // 绘制 AWS Logo
  ctx.save()
  ctx.translate(vercelLogoWidth + logoSpacing, 0)
  const awsScale = logoHeight / 140
  ctx.scale(awsScale, awsScale)
  const path = new Path2D(AWS_LOGO_PATH)
  ctx.fill(path)
  ctx.restore()

  ctx.restore()

  textImageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  return Math.max(vercelScale, awsScale)
}

// 创建单个粒子
const createParticle = (): Particle | null => {
  const canvas = canvasRef.value
  if (!ctx || !canvas || !textImageData) return null

  const data = textImageData?.data

  for (let attempt = 0; attempt < 100; attempt++) {
    const canvasWidth = canvas?.width || 0
    const canvasHeight = canvas?.height || 0
    const x = Math.floor(Math.random() * canvasWidth)
    const y = Math.floor(Math.random() * canvasHeight)

    if (data && (y * canvasWidth + x) * 4 + 3 < (data?.length || 0) && (data[(y * canvasWidth + x) * 4 + 3] || 0) > 128) {
      const logoHeight = isMobile.value ? 60 : 120
      const vercelLogoWidth = logoHeight * (40 / 19.7762)
      const awsLogoWidth = logoHeight * (283 / 140)
      const logoSpacing = isMobile.value ? 30 : 60
      const totalWidth = vercelLogoWidth + awsLogoWidth + logoSpacing
      const centerX = canvasWidth / 2
      const isAWSLogo = x >= centerX + (totalWidth / 2) - awsLogoWidth
      
      return {
        x: x,
        y: y,
        baseX: x,
        baseY: y,
        size: Math.random() * 1 + 0.5,
        color: 'white', 
        scatteredColor: isAWSLogo ? '#FF9900' : '#00DCFF', 
        isAWS: isAWSLogo,
        life: Math.random() * 100 + 50
      }
    }
  }

  return null
}

// 创建初始粒子
const createInitialParticles = () => {
  const canvas = canvasRef.value
  if (!canvas) return

  const baseParticleCount = 7000
  const particleCount = Math.floor(baseParticleCount * Math.sqrt((canvas.width * canvas.height) / (1920 * 1080)))
  
  for (let i = 0; i < particleCount; i++) {
    const particle = createParticle()
    if (particle) particles.push(particle)
  }
}

// 动画循环
const animate = () => {
  const canvas = canvasRef.value
  if (!ctx || !canvas) return
  
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = 'black'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const { x: mouseX, y: mouseY } = mousePosition.value
  const maxDistance = 240

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]
    if (!p) continue
    const dx = mouseX - p.x
    const dy = mouseY - p.y
    const distance = Math.sqrt(dx * dx + dy * dy)

    if (distance < maxDistance && (isTouching.value || !('ontouchstart' in window))) {
      const force = (maxDistance - distance) / maxDistance
      const angle = Math.atan2(dy, dx)
      const moveX = Math.cos(angle) * force * 60
      const moveY = Math.sin(angle) * force * 60
      p.x = p.baseX - moveX
      p.y = p.baseY - moveY
      
      ctx.fillStyle = p.scatteredColor
    } else {
      p.x += (p.baseX - p.x) * 0.1
      p.y += (p.baseY - p.y) * 0.1
      ctx.fillStyle = 'white' 
    }

    ctx.fillRect(p.x, p.y, p.size, p.size)

    p.life--
    if (p.life <= 0) {
      const newParticle = createParticle()
      if (newParticle) {
        particles[i] = newParticle
      } else {
        particles.splice(i, 1)
        i--
      }
    }
  }

  const baseParticleCount = 7000
  const targetParticleCount = Math.floor(baseParticleCount * Math.sqrt((canvas.width * canvas.height) / (1920 * 1080)))
  while (particles.length < targetParticleCount) {
    const newParticle = createParticle()
    if (newParticle) particles.push(newParticle)
  }

  animationFrameId = requestAnimationFrame(() => animate())
}

// 事件处理函数
const handleMove = (x: number, y: number) => {
  mousePosition.value = { x, y }
}

const handleMouseMove = (e: MouseEvent) => {
  handleMove(e.clientX, e.clientY)
}

const handleTouchMove = (e: TouchEvent) => {
  if (e.touches.length > 0 && e.touches[0]) {
    e.preventDefault()
    handleMove(e.touches[0].clientX || 0, e.touches[0].clientY || 0)
  }
}

const handleTouchStart = () => {
  isTouching.value = true
}

const handleTouchEnd = () => {
  isTouching.value = false
  mousePosition.value = { x: 0, y: 0 }
}

const handleMouseLeave = () => {
  if (!('ontouchstart' in window)) {
    mousePosition.value = { x: 0, y: 0 }
  }
}

// 窗口大小变化处理
const handleResize = () => {
  updateCanvasSize()
  createTextImage()
  particles = []
  createInitialParticles()
}

// 初始化
const initCanvas = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  
  ctx = canvas.getContext('2d')
  if (!ctx) return
  
  updateCanvasSize()
  createTextImage()
  createInitialParticles()
  animate()
}

// 清理函数
const cleanup = () => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId)
  }
  window.removeEventListener('resize', handleResize)
}

// 生命周期
onMounted(() => {
  initCanvas()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  cleanup()
})
</script>

<style>
/* Tailwind CSS 基础样式和设计系统 */
.particle-container {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #000;
}

.particle-canvas {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  touch-action: none;
}

.info-container {
  position: absolute;
  bottom: 100px;
  text-align: center;
  z-index: 10;
}

.info-text {
  font-family: 'Courier New', monospace;
  color: #9ca3af;
  font-size: 12px;
}

@media (min-width: 640px) {
  .info-text {
    font-size: 16px;
  }
}

@media (min-width: 768px) {
  .info-text {
    font-size: 14px;
  }
}

.invite-link {
  color: #d1d5db;
  transition: color 0.3s;
}

.invite-link:hover {
  color: #22d3ee;
}

.aws-text {
  transition: color 0.3s;
}

.invite-link:hover + span + .aws-text {
  color: #f97316;
}

.fork-link {
  color: #6b7280;
  font-size: 12px;
  margin-top: 10px;
  display: inline-block;
}

/* 设计系统 CSS 变量 */
:root {
  --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  --font-mono: 'Courier New', Courier, monospace;
  --background: 0 0% 100%;
  --foreground: 0 0% 3.9%;
  --primary: 0 0% 9%;
  --primary-foreground: 0 0% 98%;
  --secondary: 0 0% 96.1%;
  --secondary-foreground: 0 0% 9%;
  --muted: 0 0% 96.1%;
  --muted-foreground: 0 0% 45.1%;
  --accent: 0 0% 96.1%;
  --accent-foreground: 0 0% 9%;
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 0 0% 98%;
  --border: 0 0% 89.8%;
  --input: 0 0% 89.8%;
  --ring: 0 0% 3.9%;
  --radius: 0.5rem;
}

.dark {
  --background: 0 0% 3.9%;
  --foreground: 0 0% 98%;
  --primary: 0 0% 98%;
  --primary-foreground: 0 0% 9%;
  --secondary: 0 0% 14.9%;
  --secondary-foreground: 0 0% 98%;
  --muted: 0 0% 14.9%;
  --muted-foreground: 0 0% 63.9%;
  --accent: 0 0% 14.9%;
  --accent-foreground: 0 0% 98%;
  --destructive: 0 62.8% 30.6%;
  --destructive-foreground: 0 0% 98%;
  --border: 0 0% 14.9%;
  --input: 0 0% 14.9%;
  --ring: 0 0% 83.1%;
}

/* 基础样式 */
* {
  border-color: hsl(var(--border));
  box-sizing: border-box;
}

body {
  background-color: hsl(var(--background));
  color: hsl(var(--foreground));
  font-family: var(--font-sans);
  margin: 0;
  overflow-x: hidden;
}

.text-balance {
  text-wrap: balance;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .particle-container {
    height: 100dvh;
  }
  
  .info-container {
    bottom: 60px;
  }
  
  .info-text {
    font-size: 11px;
  }
}
</style>