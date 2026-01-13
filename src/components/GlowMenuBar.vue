<!-- GlowMenuBar.vue - 全屏明暗控制组件 -->
<template>
  <nav ref="navRef" class="glow-menu-bar">
    <!-- 全屏明暗遮罩层 - 增强版 -->
    <div 
      class="fullscreen-theme-overlay" 
      :class="{ active: isDarkMode }"
      ref="overlayRef"
    >
      <div class="overlay-gradient"></div>
    </div>
    
    <!-- 左上角主题切换按钮 -->
    <div class="top-left-theme-toggle" @click="toggleFullscreenTheme">
      <div class="theme-control-wrapper">
        <div class="theme-indicator" :class="{ active: isDarkMode }">
          <!-- <span class="theme-label">{{ isDarkMode ? '暗色' : '亮色' }}</span> -->
          <div class="theme-switch">
            <div class="switch-track"></div>
            <div class="switch-thumb" :class="{ active: isDarkMode }"></div>
          </div>
        </div>
        <div class="theme-icons">
          <div class="theme-icon sun" :class="{ active: !isDarkMode }">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
          </div>
          <div class="theme-icon moon" :class="{ active: isDarkMode }">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'

// 主题状态
const isDarkMode = ref(false)

// Refs
const overlayRef = ref<HTMLElement>()

// 全屏主题切换
const toggleFullscreenTheme = () => {
  isDarkMode.value = !isDarkMode.value
  
  // 应用全屏明暗效果
  if (isDarkMode.value) {
    // 切换到暗色模式
    document.documentElement.classList.add('dark-mode')
    document.body.classList.add('dark-mode')
    
    // 全屏遮罩动画
    if (overlayRef.value) {
      gsap.to(overlayRef.value, {
        opacity: 0.8,
        duration: 1.2,
        ease: 'power2.inOut'
      })
    }
  } else {
    // 切换到亮色模式
    document.documentElement.classList.remove('dark-mode')
    document.body.classList.remove('dark-mode')
    
    // 全屏遮罩动画
    if (overlayRef.value) {
      gsap.to(overlayRef.value, {
        opacity: 0,
        duration: 1.2,
        ease: 'power2.inOut'
      })
    }
  }
  
  // 保存主题设置
  localStorage.setItem('darkMode', isDarkMode.value ? 'true' : 'false')
}

// Lifecycle hooks
onMounted(() => {
  // 初始化主题
  const savedTheme = localStorage.getItem('darkMode')
  if (savedTheme === 'true') {
    isDarkMode.value = true
    document.documentElement.classList.add('dark-mode')
    document.body.classList.add('dark-mode')
  }
})
</script>

<style scoped>
.glow-menu-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: auto;
  background: transparent;
  z-index: 1000;
  pointer-events: none;
}

/* 增强版全屏明暗遮罩层 */
.fullscreen-theme-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  opacity: 0;
  pointer-events: none;
  z-index: 999;
  transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.fullscreen-theme-overlay.active {
  opacity: 0.95;
}

.overlay-gradient {
  width: 100%;
  height: 100%;
  background: linear-gradient(
    135deg, 
    rgba(0, 0, 0, 0.98) 0%, 
    rgba(5, 5, 15, 0.96) 25%, 
    rgba(10, 10, 20, 0.94) 50%, 
    rgba(15, 15, 25, 0.92) 75%, 
    rgba(20, 20, 30, 0.9) 100%
  );
}

.nav-glow {
  position: absolute;
  inset: -0.5rem;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(168, 85, 247, 0.3) 50%, rgba(239, 68, 68, 0.3) 100%);
  border-radius: 1.5rem;
  pointer-events: none;
  z-index: 0;
}

/* 居中菜单内容 */
.centered-menu-content {
  position: relative;
  width: 100%;
  height: 6rem;
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: auto;
}

/* .menu-wrapper {
  display: flex;
  align-items: center;
  gap: 3rem;
  padding: 1rem 2rem;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border-radius: 0 0 2rem 2rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-top: none;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
} */

.glow-menu-bar ul {
  display: flex;
  gap: 2rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.menu-item-container {
  position: relative;
  perspective: 600px;
  overflow: visible;
}

.menu-item-glow {
  position: absolute;
  inset: 0;
  border-radius: 0.75rem;
  pointer-events: none;
  z-index: 0;
  filter: blur(10px);
  opacity: 0;
}

.menu-item-link, .menu-item-back {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    border-radius: 0.75rem;
    background: rgba(255, 255, 255, 0.05);
    color: var(--text-color, #fff);
    text-decoration: none;
    position: relative;
    z-index: 1;
    transition: color 0.3s ease, background-color 0.3s ease;
    font-family: 'Oswald', sans-serif;
    font-size: 1.2rem;
    font-weight: 500;
    backdrop-filter: blur(10px);
  }

.menu-item-link:hover, .menu-item-back:hover {
  color: var(--text-color, #fff);
  opacity: 0.8;
}

.menu-item-back {
  position: absolute;
  inset: 0;
  text-align: center;
  justify-content: center;
}

/* 左上角主题切换按钮 */
.top-left-theme-toggle {
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(15px);
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
  pointer-events: auto;
  z-index: 1001;
}

.top-left-theme-toggle:hover {
  background: rgba(255, 255, 255, 0.12);
  transform: translateY(-1px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.theme-control-wrapper {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.theme-indicator {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.3s ease;
}

.theme-label {
  font-family: 'Oswald', sans-serif;
  font-size: 1rem;
  font-weight: 500;
  color: var(--text-color, #fff);
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.theme-indicator.active .theme-label {
  opacity: 1;
  color: #60a5fa;
}

.theme-switch {
  position: relative;
  width: 3.5rem;
  height: 1.75rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 0.875rem;
  transition: all 0.3s ease;
}

.theme-indicator.active .theme-switch {
  background: rgba(59, 130, 246, 0.3);
}

.switch-track {
  position: absolute;
  inset: 0;
  border-radius: 0.875rem;
  background: linear-gradient(135deg, 
    rgba(255, 255, 255, 0.1) 0%, 
    rgba(255, 255, 255, 0.05) 100%
  );
}

.switch-thumb {
  position: absolute;
  top: 0.25rem;
  left: 0.25rem;
  width: 1.25rem;
  height: 1.25rem;
  background: white;
  border-radius: 50%;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.switch-thumb.active {
  left: calc(100% - 1.5rem);
  background: #60a5fa;
  transform: scale(1.1);
}

.theme-icons {
  display: flex;
  gap: 0.5rem;
}

.theme-icon {
  width: 1.5rem;
  height: 1.5rem;
  opacity: 0.5;
  transition: all 0.3s ease;
}

.theme-icon.active {
  opacity: 1;
  transform: scale(1.1);
}

.theme-icon.sun {
  color: #fbbf24;
}

.theme-icon.moon {
  color: #60a5fa;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .centered-menu-content {
    height: 5rem;
  }
  
  /* .menu-wrapper {
    gap: 1.5rem;
    padding: 1rem 1.5rem;
    border-radius: 0 0 1.5rem 1.5rem;
  } */
  
  .glow-menu-bar ul {
    gap: 0.75rem;
  }
  
  .menu-item-link, .menu-item-back {
    padding: 0.5rem 1rem;
    font-size: 1rem;
  }
  
  .fullscreen-theme-toggle {
    padding: 0.4rem 0.8rem;
  }
  
  .theme-control-wrapper {
    gap: 0.75rem;
  }
  
  .theme-label {
    font-size: 0.9rem;
  }
  
  .theme-switch {
    width: 3rem;
    height: 1.5rem;
  }
  
  .switch-thumb {
    width: 1rem;
    height: 1rem;
    top: 0.25rem;
    left: 0.25rem;
  }
  
  .switch-thumb.active {
    left: calc(100% - 1.25rem);
  }
  
  .theme-icon {
    width: 1.2rem;
    height: 1.2rem;
  }
}

@media 
(max-width: 480px) {
  /* .menu-wrapper {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
    border-radius: 0 0 1rem 1rem;
  } */
  
  .centered-menu-content {
    height: auto;
    min-height: 7rem;
  }
  
  .glow-menu-bar ul {
    gap: 0.5rem;
  }
  
  .menu-item-link, .menu-item-back {
    padding: 0.4rem 0.8rem;
    font-size: 0.9rem;
  }
  
  .theme-control-wrapper {
    gap: 0.5rem;
  }
  
  .theme-label {
    font-size: 0.8rem;
  }
}
</style>

<style>
/* 全局全屏明暗效果 - 增强版 */
.dark-mode {
  --text-color: #ffffff !important;
  --bg-color: #000000 !important;
  --border-color: rgba(255, 255, 255, 0.1) !important;
  --shadow-color: rgba(0, 0, 0, 0.5) !important;
}

/* 确保根元素应用主题 */
.dark-mode,
.dark-mode html,
.dark-mode body {
  background-color: #000000 !important;
  color: #ffffff !important;
  transition: background-color 0.8s cubic-bezier(0.4, 0, 0.2, 1), 
              color 0.8s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

/* 强制所有元素继承主题 */
.dark-mode * {
  color: inherit !important;
  background-color: transparent !important;
  border-color: var(--border-color) !important;
  transition: color 0.8s cubic-bezier(0.4, 0, 0.2, 1), 
              background-color 0.8s cubic-bezier(0.4, 0, 0.2, 1),
              border-color 0.8s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

/* 特定组件样式覆盖 */
.dark-mode .animation-page {
  background-color: #000000 !important;
  color: #ffffff !important;
}

.dark-mode .copy-block p {
  color: #ffffff !important;
}

.dark-mode .word {
  color: rgba(255, 255, 255, 0.824) !important;
}

.dark-mode .word.active {
  color: #ff6b6b !important;
}

.dark-mode .glow-menu-bar {
  background: transparent !important;
}

/* .dark-mode .menu-wrapper {
  background: rgba(0, 0, 0, 0.3) !important;
  border-color: rgba(255, 255, 255, 0.15) !important;
} */

.dark-mode .menu-item-link,
.dark-mode .menu-item-back {
  background: rgba(0, 0, 0, 0.2) !important;
  color: #ffffff !important;
}

.dark-mode .fullscreen-theme-toggle {
  background: rgba(0, 0, 0, 0.3) !important;
  border-color: rgba(255, 255, 255, 0.15) !important;
}

/* 亮色模式默认样式 */
:not(.dark-mode) {
  --text-color: #000000 !important;
  --bg-color: #ffffff !important;
  --border-color: rgba(0, 0, 0, 0.1) !important;
  --shadow-color: rgba(0, 0, 0, 0.1) !important;
}

:not(.dark-mode) html,
:not(.dark-mode) body {
  background-color: #ffffff !important;
  color: #000000 !important;
  transition: background-color 0.8s cubic-bezier(0.4, 0, 0.2, 1), 
              color 0.8s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

:not(.dark-mode) * {
  color: inherit !important;
  background-color: transparent !important;
  border-color: var(--border-color) !important;
  transition: color 0.8s cubic-bezier(0.4, 0, 0.2, 1), 
              background-color 0.8s cubic-bezier(0.4, 0, 0.2, 1),
              border-color 0.8s cubic-bezier(0.4, 0, 0.2, 1) !important;
}
</style>