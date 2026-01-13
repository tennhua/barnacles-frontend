<template>
  <div class="home-page">
    <!-- 英雄区域 -->
    <section class="hero-section">
      <div class="hero-container">
        <div class="hero-content">
          <h1 class="hero-title">
            记录每一个
            <span class="highlight">即兴想法</span>
          </h1>
          <p class="hero-description">
            你来我往，此间以赤诚之心，承载每一份创作的重量与光芒
          </p>
          <div class="hero-actions">
            <el-button type="primary" size="large" @click="handleUpload">
              <el-icon><Upload /></el-icon>
              上传想法
            </el-button>
            <el-button size="large" @click="handleExplore">
              <el-icon><Collection /></el-icon>
              探索想法
            </el-button>
          </div>
        </div>
        <div class="hero-visual">
          <div class="floating-cards">
            <div v-for="i in 6" :key="i" class="floating-card" :style="getCardStyle(i)">
              <div class="card-content">
                <div class="card-icon">
                  <el-icon><Lightning /></el-icon>
                </div>
                <div class="card-text">创意想法 {{ i }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 特色想法区域 -->
    <section class="featured-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">精选想法</h2>
          <p class="section-description">发现最新最有趣的即兴创意</p>
        </div>
        
        <!-- 想法网格 -->
        <div v-if="featuredIdeas.length > 0" class="ideas-grid">
          <div 
            v-for="(idea, index) in featuredIdeas" 
            :key="idea.id" 
            class="idea-card"
          >
            <div class="card-header">
              <h3 class="idea-title">{{ idea.title }}</h3>
              <span class="idea-views">{{ idea.views }} 浏览</span>
            </div>
            <div class="card-content">
              <p class="idea-preview">{{ idea.content.substring(0, 100) }}...</p>
            </div>
            <div class="card-footer">
              <div class="idea-tags">
                <el-tag 
                  v-for="tag in idea.tags.slice(0, 3)" 
                  :key="tag" 
                  size="small"
                >
                  {{ tag }}
                </el-tag>
              </div>
              <span class="idea-date">{{ formatDate(idea.createdAt) }}</span>
            </div>
          </div>
        </div>
        
        <!-- 空状态 -->
        <div v-else class="empty-state">
          <el-empty description="暂无想法，快来上传第一个吧！">
            <el-button type="primary" @click="handleUpload">
              上传想法
            </el-button>
          </el-empty>
        </div>
        
        <!-- 加载更多 -->
        <div v-if="hasMoreIdeas" class="load-more">
          <el-button
            :loading="ideaStore.loading"
            @click="loadMoreIdeas"
            type="primary"
            plain
          >
            加载更多想法
          </el-button>
        </div>
      </div>
    </section>

    <!-- 统计信息 -->
    <section class="stats-section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-number">{{ totalIdeas }}</div>
            <div class="stat-label">总想法数</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">{{ totalTags }}</div>
            <div class="stat-label">标签数量</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">{{ totalViews }}</div>
            <div class="stat-label">总浏览量</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">{{ activeUsers }}</div>
            <div class="stat-label">活跃用户</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 热门标签 -->
    <section class="tags-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">热门标签</h2>
          <p class="section-description">探索不同主题的创意想法</p>
        </div>
        
        <div class="tags-cloud">
          <el-tag
            v-for="tag in popularTags"
            :key="tag"
            size="large"
            :type="getTagType(tag)"
            effect="light"
            class="tag-cloud-item"
            @click="handleTagClick(tag)"
          >
            {{ tag }}
          </el-tag>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useIdeaStore } from '@/stores/idea'

interface Idea {
  id: string
  title: string
  content: string
  tags: string[]
  views: number
  createdAt: string
  updatedAt: string
}

const router = useRouter()
const ideaStore = useIdeaStore()

// 响应式数据
const currentPage = ref(1)

// 计算属性
const featuredIdeas = computed(() => ideaStore.ideas.slice(0, 2))
const popularTags = computed(() => ideaStore.popularTags)
const hasMoreIdeas = computed(() => 
  ideaStore.pagination.totalPages > currentPage.value
)

// 统计信息（模拟数据）
const totalIdeas = computed(() => ideaStore.pagination.total)
const totalTags = computed(() => popularTags.value.length)
const totalViews = computed(() => 
  ideaStore.ideas.reduce((sum: number, idea: Idea) => sum + idea.views, 0)
)
const activeUsers = computed(() => 1) // 单用户系统

// 方法
const handleUpload = () => {
  router.push('/upload')
}

const handleExplore = () => {
  router.push('/ideas')
}

const loadMoreIdeas = async () => {
  if (hasMoreIdeas.value && !ideaStore.loading) {
    currentPage.value++
    await ideaStore.loadIdeas({ 
      page: currentPage.value,
      search: '',
      tags: [],
      category: ''
    })
  }
}

const handleTagClick = (tag: string) => {
  ideaStore.setFilters({ tags: [tag] })
  router.push('/ideas')
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

const getTagType = (tag: string) => {
  const types = ['primary', 'success', 'info', 'warning', 'danger']
  const index = tag.charCodeAt(0) % types.length
  return types[index]
}

const getCardStyle = (index: number) => {
  const delay = index * 0.1
  const translateY = Math.sin(Date.now() * 0.001 + index) * 10
  return {
    animationDelay: `${delay}s`,
    transform: `translateY(${translateY}px)`
  }
}

// 生命周期
onMounted(async () => {
  if (ideaStore.ideas.length === 0) {
    await ideaStore.loadIdeas()
  }
})
</script>

<style lang="scss" scoped>
.home-page {
  min-height: 100vh;
}

.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 80px 0;
  position: relative;
  overflow: hidden;
}

.hero-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.hero-content {
  z-index: 2;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 24px;
  
  .highlight {
    background: linear-gradient(45deg, #ffd700, #ff6b6b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.hero-description {
  font-size: 18px;
  line-height: 1.6;
  margin-bottom: 32px;
  opacity: 0.9;
}

.hero-actions {
  display: flex;
  gap: 16px;
}

.hero-visual {
  position: relative;
  height: 300px;
}

.floating-cards {
  position: relative;
  width: 100%;
  height: 100%;
}

.floating-card {
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 16px;
  animation: float 3s ease-in-out infinite;
  
  .card-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    color: white;
  }
  
  .card-icon {
    font-size: 24px;
  }
  
  .card-text {
    font-size: 12px;
    opacity: 0.8;
  }
  
  // 不同卡片的位置
  &:nth-child(1) { top: 10%; left: 10%; }
  &:nth-child(2) { top: 30%; right: 20%; }
  &:nth-child(3) { bottom: 20%; left: 15%; }
  &:nth-child(4) { top: 15%; right: 10%; }
  &:nth-child(5) { bottom: 10%; right: 25%; }
  &:nth-child(6) { top: 50%; left: 5%; }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.featured-section,
.tags-section {
  padding: 80px 0;
  background: white;
}

.stats-section {
  padding: 60px 0;
  background: #f8f9fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.section-header {
  text-align: center;
  margin-bottom: 48px;
}

.section-title {
  font-size: 36px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.section-description {
  font-size: 16px;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
}

.ideas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
}

.empty-state {
  text-align: center;
  padding: 60px 0;
}

.load-more {
  text-align: center;
  margin-top: 40px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 48px;
  font-weight: 700;
  color: #1890ff;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 16px;
  color: #666;
  font-weight: 500;
}

.tags-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}

.tag-cloud-item {
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
}

// 响应式设计
@media (max-width: 768px) {
  .hero-container {
    grid-template-columns: 1fr;
    gap: 40px;
    text-align: center;
  }
  
  .hero-title {
    font-size: 36px;
  }
  
  .hero-description {
    font-size: 16px;
  }
  
  .hero-actions {
    justify-content: center;
  }
  
  .hero-visual {
    height: 200px;
  }
  
  .section-title {
    font-size: 28px;
  }
  
  .ideas-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }
  
  .stat-number {
    font-size: 36px;
  }
}

@media (max-width: 480px) {
  .hero-section {
    padding: 60px 0;
  }
  
  .hero-title {
    font-size: 28px;
  }
  
  .hero-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>