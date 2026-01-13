<!-- BarnaclesLoadingAnimation.vue - 简化修复版 -->
<template>
  <div class="loading-animation" v-if="isLoading" ref="loadingAnimation">
    <!-- 预加载器 - 黑色背景在这里 -->
    <div class="preloader" ref="preloader">
      <div class="progress-bar"></div>

      <div class="preloader-images">
        <div class="img"><img src="/images/x.webp" alt="Loading image 1"></div>
        <div class="img"><img src="/images/s.webp" alt="Loading image 2"></div>
        <div class="img"><img src="/images/b.webp" alt="Loading image 3"></div>
        <div class="img"><img src="/images/a.webp" alt="Loading image 4"></div>
      </div>

      <div class="preloader-copy">
        <p>藤壶 - 发现创意，分享灵感</p>
      </div>
    </div>

    <div class="preloader-header">
      <a href="#">Barnacles</a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'

// 扩展Window接口以包含GSAP插件
interface CustomWindow extends Window {
  gsap: any;
  CustomEase: any;
}

declare const window: CustomWindow

// 动态加载GSAP及其插件
const loadGSAP = async () => {
  return new Promise<void>((resolve) => {
    if (window.gsap) {
      resolve()
      return
    }

    // 按原版顺序加载
    const loadScript = (src: string) => {
      return new Promise<void>((resolveScript) => {
        const script = document.createElement('script')
        script.src = src
        script.onload = () => resolveScript()
        document.head.appendChild(script)
      })
    }

    const loadInOrder = async () => {
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js')
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/CustomEase.min.js')
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js')
      // 移除SplitText.min.js依赖，使用自定义splitText函数
      resolve()
    }

    loadInOrder()
  })
}

const isLoading = ref(true)
const router = useRouter()
const emit = defineEmits<{
  'animation-complete': []
}>()

// 精确复制原版的splitText函数
function splitText(element: HTMLElement, type: 'chars' | 'lines' = 'chars') {
  if (!element) return { chars: [], lines: [] }

  const text = element.textContent?.trim() || ''
  element.innerHTML = ''

  if (type === 'chars') {
    const chars = text.split('')
    chars.forEach((char) => {
      const span = document.createElement('span')
      span.textContent = char === ' ' ? '\u00A0' : char
      span.classList.add('char')
      span.style.display = 'inline-block'
      element.appendChild(span)
    })
    return { chars: Array.from(element.querySelectorAll('.char')) as HTMLElement[] }
  } else if (type === 'lines') {
    const words = text.split(/\s+/).filter(word => word.length > 0)
    if (words.length === 0) {
      return { lines: [] }
    }

    const computedStyle = getComputedStyle(element)
    const elementWidth = element.offsetWidth || parseFloat(computedStyle.width) || element.clientWidth

    const measureEl = document.createElement('div')
    measureEl.style.position = 'absolute'
    measureEl.style.visibility = 'hidden'
    measureEl.style.width = elementWidth + 'px'
    Object.assign(measureEl.style, {
      fontSize: computedStyle.fontSize,
      fontFamily: computedStyle.fontFamily,
      fontWeight: computedStyle.fontWeight,
      fontStyle: computedStyle.fontStyle,
      letterSpacing: computedStyle.letterSpacing,
      wordSpacing: computedStyle.wordSpacing,
      lineHeight: computedStyle.lineHeight,
      whiteSpace: 'normal',
      wordWrap: computedStyle.wordWrap,
      overflowWrap: computedStyle.overflowWrap
    })
    
    document.body.appendChild(measureEl)

    const lines: HTMLDivElement[] = []
    let currentLine: string[] = []
    let currentLineText = ''
    let lastHeight = 0

    words.forEach((word) => {
      const testText = currentLineText + (currentLineText ? ' ' : '') + word
      measureEl.textContent = testText
      void measureEl.offsetHeight

      const currentHeight = measureEl.offsetHeight
      const lineHeight = parseFloat(computedStyle.lineHeight) || parseFloat(computedStyle.fontSize) * 1.2

      if (currentHeight > lastHeight + lineHeight * 0.5 && currentLine.length > 0) {
        const lineDiv = document.createElement('div')
        lineDiv.classList.add('line')
        Object.assign(lineDiv.style, {
          display: 'block',
          overflow: 'hidden',
          width: '100%'
        })

        currentLine.forEach((w, i) => {
          const wordSpan = document.createElement('span')
          wordSpan.textContent = w
          wordSpan.style.whiteSpace = 'nowrap'
          if (i < currentLine.length - 1) {
            wordSpan.textContent += ' '
          }
          lineDiv.appendChild(wordSpan)
        })

        element.appendChild(lineDiv)
        lines.push(lineDiv)

        currentLine = [word]
        currentLineText = word
        measureEl.textContent = word
        lastHeight = measureEl.offsetHeight
      } else {
        currentLine.push(word)
        currentLineText = testText
        lastHeight = currentHeight
      }
    })

    if (currentLine.length > 0) {
      const lineDiv = document.createElement('div')
      lineDiv.classList.add('line')
      Object.assign(lineDiv.style, {
        display: 'block',
        overflow: 'hidden',
        width: '100%'
      })

      currentLine.forEach((w, i) => {
        const wordSpan = document.createElement('span')
        wordSpan.textContent = w
        wordSpan.style.whiteSpace = 'nowrap'
        if (i < currentLine.length - 1) {
          wordSpan.textContent += ' '
        }
        lineDiv.appendChild(wordSpan)
      })

      element.appendChild(lineDiv)
      lines.push(lineDiv)
    }

    document.body.removeChild(measureEl)
    return { lines: lines }
  }

  return { chars: [], lines: [] }
}

const initAnimations = async () => {
  await loadGSAP()
  
  // 确保GSAP已加载
  if (!window.gsap) {
    console.error('GSAP未正确加载')
    return
  }

  // 注册CustomEase插件（如果可用）
  if (window.CustomEase) {
    window.gsap.registerPlugin(window.CustomEase)
  }

  // 创建原版的hop缓动函数（如果CustomEase可用）
  if (window.CustomEase) {
    window.CustomEase.create("hop", "0.9, 0, 0.1, 1")
  }

  // 获取DOM元素
  const preloaderHeaderEl = document.querySelector('.preloader-header a') as HTMLElement
  const preloaderCopyEl = document.querySelector('.preloader-copy p') as HTMLElement

  if (!preloaderHeaderEl || !preloaderCopyEl) {
    console.error('无法找到预加载器元素')
    return
  }

  // 分割文本
  const splitPreloaderHeader = splitText(preloaderHeaderEl, 'chars')
  const splitPreloaderCopy = splitText(preloaderCopyEl, 'lines')

  const chars = splitPreloaderHeader.chars
  const lines = splitPreloaderCopy.lines

  if (!chars || !lines) {
    console.error('文本分割失败')
    return
  }

  // 设置初始状态（与原版完全一致）
  chars.forEach((char, index) => {
    window.gsap.set(char, { yPercent: index % 2 === 0 ? -100 : 100 })
  })

  window.gsap.set(lines, { yPercent: 100 })

  // 获取图片元素
  const preloaderImages = window.gsap.utils.toArray('.preloader-images .img') as HTMLElement[]

  // 创建主时间线（与原版完全一致的时序）
  const t1 = window.gsap.timeline({ delay: 0.25 })

  // 进度条动画（与原版完全一致）
  t1.to('.progress-bar', {
    scaleX: 1,
    duration: 4,
    ease: "power3.inOut",
  })
  .set('.progress-bar', { transformOrigin: 'right' })
  .to('.progress-bar', {
    scaleX: 0,
    duration: 1,
    ease: "power3.in",
  })

  // 图片动画（与原版完全一致，使用hop缓动或备用缓动）
  preloaderImages.forEach((preloaderImg, index) => {
    t1.to(
      preloaderImg, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1,
        ease: window.CustomEase ? "hop" : "power3.out",  // 使用原版的hop缓动或备用缓动
        delay: index * 0.75,
      },
      '-=5'
    )
  })

  // 文字动画（与原版完全一致）
  t1.to(chars, {
    yPercent: 0,
    duration: 1.2,
    ease: "power3.out",
    stagger: 0.02,
  }, '-=3')
  .to(lines, {
    yPercent: 0,
    duration: 1,
    ease: "power3.out",
    stagger: 0.1,
  }, '-=1')

  // 隐藏预加载器（与原版完全一致）
  t1.to('.preloader', {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
    duration: 1.5,
    ease: "power3.inOut",
  }, '-=0.5')
  .to('.preloader-header', {
    yPercent: -140,
    duration: 1,
    ease: "power3.inOut",
  }, '-=1.5')
  .set('.preloader', { display: 'none' })

  // 动画完成后立即隐藏组件并发出事件，然后导航到主页
  t1.call(() => {
    isLoading.value = false
    emit('animation-complete')
    
    // 确保动画完全结束后再导航
      setTimeout(() => {
        router.push('/home').catch((error: any) => {
          console.warn('路由跳转失败，尝试重定向:', error)
          // 如果push失败，尝试使用replace
          router.replace('/home')
        })
      }, 800) // 增加延迟时间确保动画完全结束
  })
}

onMounted(async () => {
  // 等待DOM渲染
  await nextTick()
  setTimeout(() => {
    initAnimations()
  }, 100)
})

onUnmounted(() => {
  // 彻底清理GSAP
  if (window.gsap) {
    window.gsap.globalTimeline.getChildren().forEach((tl: any) => tl.kill())
    window.gsap.killTweensOf('*')
  }
})
</script>

<style scoped>
/* 与原版完全一致的样式 */
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600&family=Raleway:wght@400;550&display=swap');

:root {
  --light: #fff;
  --dark: #000;
}

.loading-animation {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  z-index: 9999;
  font-family: 'Raleway', sans-serif;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

h1 {
  font-size: 8rem;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: -0.5rem;
}

p {
  text-transform: uppercase;
  text-align: center;
  font-size: 0.8rem;
  font-weight: 550;
}

a {
  text-decoration: none;
  text-transform: uppercase;
  color: var(--light);
  font-family: 'Oswald', sans-serif;
  font-size: 7.5rem;
  font-weight: 600;
  line-height: 0.9;
  display: block;
}

/* 预加载器 - 黑色背景 */
.preloader {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100svh;
  background-color: var(--dark); /* 这里是黑色背景 */
  clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);
  will-change: clip-path;
  overflow: hidden;
  z-index: 2;
}

.progress-bar {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 7px;
  transform: scaleX(0);
  transform-origin: left;
  will-change: transform;
  background-color: var(--light);
}

.preloader-images {
  position: absolute;
  top: 45%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 25rem;
  height: 25rem;
  clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);
  will-change: clip-path;
  overflow: hidden;
}

.preloader-images .img {
  position: absolute;
  width: 100%;
  height: 100%;
  clip-path: polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%);
  will-change: clip-path;
  overflow: hidden;
}

.preloader-images .img img {
  position: relative;
  transform: scale(2);
  will-change: transform;
}

.preloader-copy {
  position: absolute;
  bottom: 5rem;
  left: 50%;
  transform: translateX(-50%);
  width: 30%;
  color: var(--light);
}

.preloader-header {
  position: fixed;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  transform: translateY(60svh);
  transform-origin: top;
  will-change: transform;
  z-index: 3;
}

.char {
  display: inline-block;
}

.line {
  display: block;
  overflow: hidden;
  width: 100%;
}

.preloader-header a .char,
.preloader-copy p .line {
  display: inline-block;
  position: relative;
  transform: translateY(0);
  will-change: transform;
}

/* 响应式设计 */
@media (max-width: 1000px) {
  h1 {
    font-size: 2rem;
    letter-spacing: 0;
  }
  .preloader-images {
    top: 35%;
    width: 10rem;
    height: 10rem;
  }
  .preloader-copy {
    width: 80%;
  }
  .preloader-header {
    transform: translateY(50svh);
  }
  .preloader-header a {
    font-size: 4rem;
  }
}

@media (max-width: 768px) {
  h1 {
    font-size: 4rem;
    letter-spacing: -0.2rem;
  }
  
  a {
    font-size: 4rem;
  }
  
  .preloader-images {
    width: 15rem;
    height: 15rem;
  }
  
  .preloader-header {
    top: 20px;
    left: 20px;
  }
}

@media (max-width: 480px) {
  h1 {
    font-size: 2.5rem;
    letter-spacing: -0.1rem;
  }
  
  a {
    font-size: 2.5rem;
  }
  
  .preloader-images {
    width: 10rem;
    height: 10rem;
  }
  
  .preloader-copy p {
    font-size: 0.6rem;
  }
}

/* 全局样式，确保页面初始为白色 */
html, body {
  margin: 0;
  padding: 0;
  background-color: white;
}

/* 当加载动画显示时，页面背景为黑色 */
.loading-animation {
  background-color: black;
}

/* 修复CSS选择器语法问题 */
.loading-animation ~ * {
  animation: revealBackground 0.5s 5s forwards;
}

@keyframes revealBackground {
  from { background-color: black; }
  to { background-color: white; }
}
</style>