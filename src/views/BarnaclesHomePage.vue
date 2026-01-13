<template>
  <div class="animation-page">
    <!-- 固定在左上角的GlowMenuBar组件 -->
    <GlowMenuBar />

    <!-- 右上角Continue按钮 -->
    <div class="continue-button-container" @click="goToAnimation">
      <div class="continue-button">
        <span class="button-text">Continue</span>
        <div class="button-arrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14m-7-7l7 7-7 7"/>
          </svg>
        </div>
      </div>
    </div>

    <div class="container">
      <section class="hero">
        <div class="about-copy">
          <div class="copy-block" :class="{ active: activeBlock === 0 }">
            <p>
              <span v-for="(word, index) in splitTexts[0]" 
                    :key="index" 
                    class="word" 
                    :class="{ active: isWordActive(0, index) }">
                {{ word }}
              </span>
            </p>
          </div>
          <div class="copy-block" :class="{ active: activeBlock === 1 }">
            <p>
              <span v-for="(word, index) in splitTexts[1]" 
                    :key="index" 
                    class="word" 
                    :class="{ active: isWordActive(1, index) }">
                {{ word }}
              </span>
            </p>
          </div>
          <div class="copy-block" :class="{ active: activeBlock === 2 }">
            <p>
              <span v-for="(word, index) in splitTexts[2]" 
                    :key="index" 
                    class="word" 
                    :class="{ active: isWordActive(2, index) }">
                {{ word }}
              </span>
            </p>
          </div>
        </div>



        <div class="scroll-indicator" :style="{ '--progress': scrollProgress }"></div>
      </section>
    </div>

    <!-- 进度提示圆环 -->
    <!-- <div class="progress-tooltip">
      <span class="progress-text">{{ Math.round(scrollProgress * 100) }}%</span>
      <div class="progress-circle" :style="{ background: `conic-gradient(#ff6b6b ${scrollProgress * 360}deg, transparent 0deg)` }"></div>
    </div> -->
  </div>
</template>

<script>
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useRouter } from 'vue-router'
import GlowMenuBar from '@/components/GlowMenuBar.vue'

export default {
  name: 'AnimationPage',
  components: {
    GlowMenuBar
  },
  
  setup() {
    const router = useRouter()
    
    const goToAnimation = () => {
      router.push('/animation')
    }
    
    return {
      goToAnimation
    }
  },
  
  data() {
    return {
      // 文字内容
      textBlocks: [
        "君不见，黄河之水天上来，奔流到海不复回。君不见，高堂明镜悲白发，朝如青丝暮成雪。人生得意须尽欢，莫使金樽空对月。天生我材必有用，千金散尽还复来。",
        "烹羊宰牛且为乐，会须一饮三百杯。岑夫子，丹丘生，将进酒，杯莫停。与君歌一曲，请君为我倾耳听。钟鼓馔玉不足贵，但愿长醉不复醒。",
        "古来圣贤皆寂寞，惟有饮者留其名。陈王昔时宴平乐，斗酒十千恣欢谑。主人何为言少钱，径须沽取对君酌。五花马、千金裘，呼儿将出换美酒，与尔同销万古愁。"
      ],
      

      
      // 动画相关状态
      scrollProgress: 0,
      activeBlock: 0,
      scrollVelocity: 0,
      lastScrollY: 0,
      lastTimestamp: 0,
      animationId: null,
      
      // GSAP实例
      gsapInstances: [],
      
      // 文字分割
      splitTexts: [[], [], []]
    }
  },
  
  mounted() {
    this.init()
  },
  
  beforeDestroy() {
    this.cleanup()
  },
  
  methods: {
    // 初始化所有动画
    init() {
      console.log('开始初始化所有动画...')
      
      // 注册GSAP插件
      gsap.registerPlugin(ScrollTrigger, SplitText)
      
      // 初始化文字效果
      this.initTextEffects()
      

      
      // 初始化滚动动画
      this.initScrollAnimations()
      
      // 添加视差效果
      this.addParallaxEffect()
      
      // 添加键盘支持
      this.addKeyboardSupport()
      
      console.log('所有动画初始化成功！')
    },
    
    // 清理资源
    cleanup() {
      console.log('清理动画资源...')
      
      // 取消动画帧
      if (this.animationId) {
        cancelAnimationFrame(this.animationId)
        this.animationId = null
      }
      

      
      // 销毁GSAP实例
      this.gsapInstances.forEach(instance => {
        if (instance && instance.kill) {
          instance.kill()
        }
      })
      this.gsapInstances = []
      
      // 销毁ScrollTrigger
      ScrollTrigger.getAll().forEach(trigger => {
        trigger.kill()
      })
    },
    
    // 初始化文字效果
    initTextEffects() {
      console.log('初始化文字效果...')
      
      // 分割文本为单词（支持中英文）
      this.splitTexts = this.textBlocks.map(text => {
        // 判断是否为中文文本（包含中文字符）
        const isChinese = /[\u4e00-\u9fff]/.test(text)
        
        if (isChinese) {
          // 中文：按字符分割，每2-3个字符为一组
          const chars = text.split('')
          const words = []
          let currentWord = ''
          
          for (let i = 0; i < chars.length; i++) {
            currentWord += chars[i]
            
            // 每2-3个字符为一组，或者遇到标点符号
            if ((i + 1) % 3 === 0 || i === chars.length - 1 || /[，。！？；：]/.test(chars[i])) {
              words.push(currentWord)
              currentWord = ''
            }
          }
          
          return words.map(word => word + ' ')
        } else {
          // 英文：按空格分割
          return text.split(' ').map(word => word + ' ')
        }
      })
      
      // 使用Vue的$nextTick确保DOM已更新
      this.$nextTick(() => {
        // 为每个单词添加初始动画状态
        const wordElements1 = document.querySelectorAll('.copy-block:nth-child(1) .word')
        const wordElements2 = document.querySelectorAll('.copy-block:nth-child(2) .word')
        const wordElements3 = document.querySelectorAll('.copy-block:nth-child(3) .word')
        
        gsap.set(wordElements1, {
          yPercent: 0,
          opacity: 1
        })
        
        gsap.set(wordElements2, {
          yPercent: 100,
          opacity: 0
        })
        
        gsap.set(wordElements3, {
          yPercent: -100,
          opacity: 0
        })
        
        console.log('文字效果初始化完成')
      })
    },
    

    
    // 添加视差效果
    addParallaxEffect() {
      window.addEventListener('scroll', () => {
        const scrollY = window.scrollY
        const windowHeight = window.innerHeight
        
        const copyBlocks = document.querySelectorAll('.copy-block')
        
        copyBlocks.forEach((block, index) => {
          const rect = block.getBoundingClientRect()
          const blockCenter = rect.top + rect.height / 2
          const distanceFromCenter = (blockCenter - windowHeight / 2) / windowHeight
          
          // 微妙的视差移动
          gsap.to(block, {
            duration: 0.1,
            y: distanceFromCenter * 30,
            ease: "none"
          })
        })
      })
    },
    
    // 添加键盘导航支持
    addKeyboardSupport() {
      document.addEventListener('keydown', (e) => {
        switch (e.key) {
          case 'ArrowDown':
            window.scrollBy({ top: 100, behavior: 'smooth' })
            break
          case 'ArrowUp':
            window.scrollBy({ top: -100, behavior: 'smooth' })
            break
          case ' ':
            e.preventDefault()
            window.scrollBy({
              top: window.innerHeight * 0.8,
              behavior: 'smooth'
            })
            break
        }
      })
    },
    
    // 初始化滚动动画
    initScrollAnimations() {
      console.log('初始化滚动动画...')
      
      // 监听滚动事件计算速度
      const calculateScrollVelocity = () => {
        const currentScrollY = window.scrollY
        const currentTimestamp = performance.now()
        const timeDiff = currentTimestamp - this.lastTimestamp
        
        if (timeDiff > 0) {
          const scrollDiff = currentScrollY - this.lastScrollY
          // 计算每秒滚动的像素数
          this.scrollVelocity = (scrollDiff / timeDiff) * 1000
          
          // 更新上一次的值
          this.lastScrollY = currentScrollY
          this.lastTimestamp = currentTimestamp
        }
        
        // 继续监听
        requestAnimationFrame(calculateScrollVelocity)
      }
      
      // 开始计算滚动速度
      calculateScrollVelocity()
      
      // 创建滚动触发器
      const scrollTrigger = ScrollTrigger.create({
        trigger: '.container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.1,
        onUpdate: (self) => {
          this.scrollProgress = self.progress
          
          // 高亮当前活跃的文字区块
          if (this.scrollProgress <= 0.33) {
            this.activeBlock = 0
          } else if (this.scrollProgress <= 0.66) {
            this.activeBlock = 1
          } else {
            this.activeBlock = 2
          }
          
          // 文字动画逻辑
          if (this.scrollProgress <= 0.5) {
            // 第一阶段：第一段淡出，第二段淡入
            const phase1 = this.scrollProgress / 0.5
            this.animateWords(0, 1, phase1)
          } else {
            // 第二阶段：第二段淡出，第三段淡入
            const phase2 = (this.scrollProgress - 0.5) / 0.5
            this.animateWords(1, 2, phase2)
          }
        }
      })
      
      this.gsapInstances.push(scrollTrigger)
      
      console.log('滚动动画初始化完成')
    },
    
    // 文字动画函数
    animateWords(outBlockIndex, inBlockIndex, phaseProgress) {
      this.$nextTick(() => {
        const outWords = document.querySelectorAll(`.copy-block:nth-child(${outBlockIndex + 1}) .word`)
        const inWords = document.querySelectorAll(`.copy-block:nth-child(${inBlockIndex + 1}) .word`)
        
        // 淡出文字的动画
        if (outWords && outWords.length > 0) {
          outWords.forEach((word, i) => {
            const progress = this.getWordProgress(phaseProgress, i, outWords.length)
            gsap.to(word, {
              duration: 0.1,
              yPercent: progress * 100,
              opacity: 1 - progress * 0.8,
              ease: "none"
            })
          })
        }
        
        // 淡入文字的动画
        if (inWords && inWords.length > 0) {
          inWords.forEach((word, i) => {
            const progress = this.getWordProgress(phaseProgress, i, inWords.length)
            gsap.to(word, {
              duration: 0.1,
              yPercent: 100 - progress * 100,
              opacity: 0.2 + progress * 0.8,
              ease: "none"
            })
          })
        }
      })
    },
    
    // 计算单词进度
    getWordProgress(phaseProgress, wordIndex, totalWords) {
      const overlapCount = 3
      const totalLength = 1 + overlapCount / totalWords
      const scale = 1 / Math.min(totalLength, 1 + (totalWords - 1) / totalWords + overlapCount / totalWords)
      
      const startTime = (wordIndex / totalWords) * scale
      const endTime = startTime + (overlapCount / totalWords) * scale
      const duration = endTime - startTime
      
      if (phaseProgress <= startTime) return 0
      if (phaseProgress >= endTime) return 1
      return (phaseProgress - startTime) / duration
    },
    
    // 判断单词是否活跃
    isWordActive(blockIndex, wordIndex) {
      if (this.activeBlock !== blockIndex) return false
      
      const totalWords = this.splitTexts[blockIndex].length
      const progress = this.scrollProgress
      
      // 简化逻辑：根据滚动进度判断
      if (blockIndex === 0 && progress <= 0.33) {
        const wordProgress = (progress / 0.33) * (wordIndex / totalWords)
        return wordProgress > 0.3 && wordProgress < 0.7
      } else if (blockIndex === 1 && progress > 0.33 && progress <= 0.66) {
        const wordProgress = ((progress - 0.33) / 0.33) * (wordIndex / totalWords)
        return wordProgress > 0.3 && wordProgress < 0.7
      } else if (blockIndex === 2 && progress > 0.66) {
        const wordProgress = ((progress - 0.66) / 0.34) * (wordIndex / totalWords)
        return wordProgress > 0.3 && wordProgress < 0.7
      }
      
      return false
    }
  }
}
</script>

<style scoped>
/* 字体导入 */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Zhi+Mang+Xing&display=swap');

/* 原CSS样式保持不变，添加Vue相关调整 */

/* 美化滚动条 */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #1a1a1a;
}

::-webkit-scrollbar-thumb {
  background: #ff6b6b;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #ff5252;
}

.animation-page {
  font-family: 'Playfair Display', 'Zhi Mang Xing', serif;
  background-color: #0f0f0f;
  color: #fff;
  overflow-x: hidden;
  position: relative;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

nav {
  position: fixed;
  top: 0;
  left: 0;
  padding: 2rem;
  width: 45%;
  display: flex;
  justify-content: space-between;
  z-index: 100;
}

nav p {
  text-transform: uppercase;
  font-family: "Zhi Mang Xing", "Playfair Display", serif;
  font-size: 0.8rem;
  line-height: 1;
}

.container {
  position: relative;
  width: 100%;
  height: 300vh;
}

.hero {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.about-copy {
  position: absolute;
  top: 55%;
  left: 0;
  transform: translateY(-50%);
  width: 100%;
  padding: 2rem;
  display: flex;
  gap: 4rem;
}

.copy-block {
  flex: 1;
  transition: all 0.3s ease;
}

.copy-block p {
  font-weight: 450;
  font-size: 4rem;
  line-height: 1.1;
  letter-spacing: -0.025em;
}

/* 文字动画的基础样式 */
.word {
  display: inline-block;
  will-change: transform, opacity;
  transition: color 0.3s ease;
}

/* 当前活跃的文字高亮 */
.word.active {
  color: #ff6b6b !important;
  text-shadow: 0 0 10px rgba(255, 107, 107, 0.5) !important;
}

.copy-block.active .word {
  color: #fff;
}

.copy-block:not(.active) .word {
  color: rgba(255, 255, 255, 0.35);
}

.scroll-indicator {
  position: absolute;
  width: 10rem;
  height: 0.1rem;
  top: 2rem;
  right: 2rem;
  background-color: #2f2f2f;
  z-index: 50;
}

.scroll-indicator::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #fff;
  transform-origin: left;
  transform: scaleX(var(--progress, 0));
  will-change: transform;
}



/* 进度提示圆环 */
/* .progress-tooltip {
  position: fixed;
  right: 30px;
  bottom: 30px;
  width: 40px;
  height: 40px;
  background: rgba(15, 15, 15, 0.8);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
} */
/* 
.progress-circle {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
} */

.progress-text {
  font-size: 10px;
  font-family: 'Roboto Slab', serif;
  color: white;
  z-index: 1;
}

@media (max-width: 1200px) {
  .copy-block p {
    font-size: 3rem;
  }
}

@media (max-width: 1000px) {
  nav {
    flex-direction: column-reverse;
    width: 100%;
    padding: 1rem;
  }
  
  .about-copy {
    top: 20rem;
    flex-direction: column;
    gap: 3rem;
    padding: 1rem;
  }
  
  .copy-block p {
    font-size: 2.5rem;
  }
  
  .marquee {
    height: 250px;
    bottom: 1rem;
  }
  
  .marquee-item {
    width: 300px;
    height: 200px;
  }
  
  .progress-tooltip {
    right: 15px;
    bottom: 15px;
    width: 30px;
    height: 30px;
  }
  
  .progress-text {
    font-size: 8px;
  }
}

/* Continue按钮样式 */
.continue-button-container {
  position: fixed;
  top: 1.5rem;
  right: 1.5rem;
  z-index: 1000;
  cursor: pointer;
  transition: all 0.3s ease;
}

.continue-button {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 2rem;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.continue-button:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
  box-shadow: 0 6px 25px rgba(0, 0, 0, 0.15);
}

.button-text {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  color: white;
  letter-spacing: 0.025em;
}

.button-arrow {
  width: 1rem;
  height: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.button-arrow svg {
  width: 100%;
  height: 100%;
  stroke: white;
  transition: transform 0.3s ease;
}

.continue-button:hover .button-arrow svg {
  transform: translateX(2px);
}

@media (max-width: 768px) {
  .continue-button-container {
    top: 1rem;
    right: 1rem;
  }
  
  .continue-button {
    padding: 0.5rem 1rem;
    gap: 0.5rem;
  }
  
  .button-text {
    font-size: 0.75rem;
  }
  
  .button-arrow {
    width: 0.875rem;
    height: 0.875rem;
  }
}

@media (max-width: 768px) {
  .copy-block p {
    font-size: 2rem;
  }
  
  .marquee-item {
    width: 250px;
    height: 170px;
  }
}
</style>