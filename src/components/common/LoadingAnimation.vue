<template>
  <div class="loading-animation" v-if="isLoading">
    <div class="preloader">
      <div class="progress-bar"></div>

      <div class="preloader-images">
        <div class="img"><img src="/images/x.webp" alt="Loading image 1"></div>
        <div class="img"><img src="/images/s.webp" alt="Loading image 2"></div>
        <div class="img"><img src="/images/b.webp" alt="Loading image 3"></div>
        <div class="img"><img src="/images/a.webp" alt="Loading image 4"></div>
      </div>

      <div class="preloader-copy">
        <p>
          藤壶 - 发现创意，分享灵感
        </p>
      </div>
    </div>

    <div class="preloader-header">
      <a href="#">藤壶 Barnacles</a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'

const isLoading = ref(true)

// 定义事件
const emit = defineEmits<{
  'animation-complete': []
}>()

// 手动实现文本分割功能
function splitText(element: HTMLElement, type: 'chars' | 'lines' = 'chars') {
  if (!element) return { chars: [], lines: [] }

  const text = element.textContent?.trim() || ''
  element.innerHTML = ''

  if (type === 'chars') {
    // 按字符分割
    const chars = text.split('')
    chars.forEach((char) => {
      const span = document.createElement('span')
      span.textContent = char === ' ' ? '\u00A0' : char
      span.classList.add('char')
      span.style.display = 'inline-block'
      element.appendChild(span)
    })
    return { chars: Array.from(element.querySelectorAll('.char')) }
  } else if (type === 'lines') {
    // 智能行分割 - 根据实际渲染情况分割文本
    const words = text.split(/\s+/).filter(word => word.length > 0)
    if (words.length === 0) {
      return { lines: [] }
    }

    // 保存原始样式
    const computedStyle = getComputedStyle(element)
    const elementWidth = element.offsetWidth || parseFloat(computedStyle.width) || element.clientWidth

    // 创建测量元素
    const measureEl = document.createElement('div')
    measureEl.style.position = 'absolute'
    measureEl.style.visibility = 'hidden'
    measureEl.style.width = elementWidth + 'px'
    measureEl.style.height = 'auto'
    measureEl.style.fontSize = computedStyle.fontSize
    measureEl.style.fontFamily = computedStyle.fontFamily
    measureEl.style.fontWeight = computedStyle.fontWeight
    measureEl.style.fontStyle = computedStyle.fontStyle
    measureEl.style.letterSpacing = computedStyle.letterSpacing
    measureEl.style.wordSpacing = computedStyle.wordSpacing
    measureEl.style.lineHeight = computedStyle.lineHeight
    measureEl.style.whiteSpace = 'normal'
    measureEl.style.wordWrap = computedStyle.wordWrap
    measureEl.style.overflowWrap = computedStyle.overflowWrap
    document.body.appendChild(measureEl)

    // 分割文本为行
    const lines: HTMLDivElement[] = []
    let currentLine: string[] = []
    let currentLineText = ''
    let lastHeight = 0

    words.forEach((word) => {
      const testText = currentLineText + (currentLineText ? ' ' : '') + word
      measureEl.textContent = testText

      // 强制重排以获取准确高度
      void measureEl.offsetHeight

      const currentHeight = measureEl.offsetHeight
      const lineHeight = parseFloat(computedStyle.lineHeight) || parseFloat(computedStyle.fontSize) * 1.2

      // 如果高度增加超过行高的50%，说明发生了换行
      if (currentHeight > lastHeight + lineHeight * 0.5 && currentLine.length > 0) {
        // 创建当前行
        const lineDiv = document.createElement('div')
        lineDiv.classList.add('line')
        lineDiv.style.display = 'block'
        lineDiv.style.overflow = 'hidden'
        lineDiv.style.width = '100%'

        // 添加单词到行中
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

        // 开始新行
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

    // 添加最后一行
    if (currentLine.length > 0) {
      const lineDiv = document.createElement('div')
      lineDiv.classList.add('line')
      lineDiv.style.display = 'block'
      lineDiv.style.overflow = 'hidden'
      lineDiv.style.width = '100%'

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

    // 清理测量元素
    document.body.removeChild(measureEl)

    return { lines: lines }
  }

  return { chars: [], lines: [] }
}

const initAnimations = () => {
  // 分割文本元素
  const preloaderHeaderEl = document.querySelector('.preloader-header a') as HTMLElement
  const preloaderCopyEl = document.querySelector('.preloader-copy p') as HTMLElement

  if (!preloaderHeaderEl || !preloaderCopyEl) {
    console.error('无法找到预加载器元素')
    return
  }

  const splitPreloaderHeader = splitText(preloaderHeaderEl, 'chars')
  const splitPreloaderCopy = splitText(preloaderCopyEl, 'lines')

  const chars = splitPreloaderHeader.chars
  const lines = splitPreloaderCopy.lines

  // 检查元素是否存在
  if (!chars || !lines) {
    console.error('文本分割失败')
    return
  }

  // 设置初始状态
  chars.forEach((char, index) => {
    gsap.set(char, { yPercent: index % 2 === 0 ? -100 : 100 })
  })

  gsap.set(lines, { yPercent: 100 })

  const preloaderImages = gsap.utils.toArray('.preloader-images .img') as HTMLElement[]

  // 创建主时间线
  const t1 = gsap.timeline({ delay: 0.25 })

  // 进度条动画
  t1.to('.progress-bar', {
    scaleX: 1,
    duration: 4,
    ease: 'power3.inOut',
  })
  .set('.progress-bar', { transformOrigin: 'right' })
  .to('.progress-bar', {
    scaleX: 0,
    duration: 1,
    ease: 'power3.in',
  })

  // 图片动画
  preloaderImages.forEach((preloaderImg, index) => {
    t1.to(
      preloaderImg, {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        duration: 1,
        ease: 'power3.out',
        delay: index * 0.75,
      },
      '-=5'
    )
  })

  // 预加载器文字动画
  t1.to(chars as any, {
    yPercent: 0,
    duration: 1.2,
    ease: 'power3.out',
    stagger: 0.02,
  }, '-=3')
  .to(lines as any, {
    yPercent: 0,
    duration: 1,
    ease: 'power3.out',
    stagger: 0.1,
  }, '-=1')

  // 隐藏预加载器
  t1.to('.preloader', {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
    duration: 1.5,
    ease: 'power3.inOut',
  }, '-=0.5')
  .to('.preloader-header', {
    yPercent: -140,
    duration: 1,
    ease: 'power3.inOut',
  }, '-=1.5')
  .set('.preloader', { display: 'none' })

  // 动画完成后隐藏加载组件并发出事件
  t1.call(() => {
    isLoading.value = false
    emit('animation-complete')
  })
}

onMounted(() => {
  // 延迟启动动画以确保DOM已渲染
  setTimeout(() => {
    initAnimations()
  }, 100)
})

onUnmounted(() => {
  // 清理GSAP动画
  gsap.globalTimeline.clear()
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600&family=Raleway:wght@400;550&display=swap');

.loading-animation {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  z-index: 9999;
  background-color: var(--light);
  font-family: 'Raleway', sans-serif;
}

:root {
  --light: #fff;
  --dark: #000;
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

.preloader {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100svh;
  background-color: var(--dark);
  clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);
  will-change: clip-path;
  overflow: hidden;
  z-index: 10000;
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
  bottom: 20%;
  left: 50%;
  transform: translateX(-50%);
  color: var(--light);
  width: 100%;
  text-align: center;
}

.preloader-header {
  position: fixed;
  top: 50px;
  left: 50px;
  z-index: 10001;
}

.char {
  display: inline-block;
}

.line {
  display: block;
  overflow: hidden;
  width: 100%;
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
</style>