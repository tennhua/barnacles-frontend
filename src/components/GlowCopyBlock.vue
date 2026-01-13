<!-- GlowCopyBlock.vue -->
<template>
  <div class="glow-copy-block-container">
    <div 
      class="glow-copy-block"
      ref="blockRef"
      @mouseenter="handleMouseEnter"
      @mouseleave="handleMouseLeave"
    >
      <div ref="glowRef" class="copy-block-glow" :style="{ background: props.gradient }"></div>
      <p ref="textRef">{{ content }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { gsap } from 'gsap'

interface Props {
  content: string
  gradient?: string
}

const props = withDefaults(defineProps<Props>(), {
  gradient: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(37,99,235,0.06) 50%, rgba(29,78,216,0) 100%)'
})

const glowRef = ref<HTMLElement>()

const handleMouseEnter = () => {
  if (!glowRef.value) return
  
  gsap.to(glowRef.value, {
    opacity: 1,
    scale: 1.1,
    duration: 0.5,
    ease: 'power2.out'
  })
}

const handleMouseLeave = () => {
  if (!glowRef.value) return
  
  gsap.to(glowRef.value, {
    opacity: 0,
    scale: 1,
    duration: 0.5,
    ease: 'power2.out'
  })
}
</script>

<style scoped>
.glow-copy-block-container {
  margin-bottom: 2rem;
}

.glow-copy-block {
    position: relative;
    padding: 1.5rem;
    border-radius: 1rem;
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  /* 暗色模式下的引用块样式 */
  .dark .glow-copy-block {
    background: rgba(0, 0, 0, 0.05);
  }

.glow-copy-block:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

/* 暗色模式下的hover样式 */
.dark .glow-copy-block:hover {
  box-shadow: 0 10px 25px rgba(255, 255, 255, 0.1);
}

.copy-block-glow {
  position: absolute;
  inset: 0;
  border-radius: 1rem;
  background: radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(37,99,235,0.06) 50%, rgba(29,78,216,0) 100%);
  filter: blur(15px);
  opacity: 0;
  pointer-events: none;
  z-index: 0;
  transition: opacity 0.3s ease;
}

.glow-copy-block p {
  position: relative;
  z-index: 1;
  margin: 0;
  font-size: 1.2rem;
  line-height: 1.6;
  color: inherit;
  font-family: 'Oswald', sans-serif;
  font-weight: 400;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .glow-copy-block {
    padding: 1rem;
  }
  
  .glow-copy-block p {
    font-size: 1rem;
  }
}
</style>