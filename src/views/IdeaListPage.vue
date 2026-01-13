<template>
  <div class="idea-list-page">
    <div class="page-header">
      <h1 class="page-title">想法列表</h1>
      <p class="page-description">探索所有即兴创意想法</p>
    </div>
    
    <div class="page-content">
      <div class="filters-section">
        <el-input
          v-model="searchText"
          placeholder="搜索想法..."
          class="search-input"
          clearable
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        
        <el-button type="primary" @click="handleCreate">
          <el-icon><Plus /></el-icon>
          创建新想法
        </el-button>
      </div>
      
      <div class="ideas-grid">
        <div 
          v-for="idea in filteredIdeas" 
          :key="idea.id" 
          class="idea-card grid-item"
        >
          <div class="card-header">
            <h3 class="idea-title">{{ idea.title }}</h3>
            <span class="idea-views">{{ idea.views }} 浏览</span>
          </div>
          <div class="card-content">
            <p class="idea-preview">{{ idea.description.substring(0, 100) }}...</p>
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
      
      <div v-if="filteredIdeas.length === 0" class="empty-state">
        <el-empty description="暂无想法，快来创建第一个吧！">
          <el-button type="primary" @click="handleCreate">
            创建想法
          </el-button>
        </el-empty>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useIdeaStore } from '@/stores/idea'

interface Idea {
  id: string
  title: string
  description: string
  tags: string[]
  views: number
  createdAt: string
  updatedAt: string
}

const router = useRouter()
const ideaStore = useIdeaStore()
const searchText = ref('')

const filteredIdeas = computed(() => {
  if (!searchText.value) return ideaStore.ideas
  
  const searchLower = searchText.value.toLowerCase()
  return ideaStore.ideas.filter((idea: Idea) => 
    idea.title.toLowerCase().includes(searchLower) ||
    idea.description.toLowerCase().includes(searchLower)
  )
})

const handleCreate = () => {
  router.push('/upload')
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}
</script>

<style scoped>
.idea-list-page {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 60px 20px;
  text-align: center;
}

.page-title {
  font-size: 2.5rem;
  margin-bottom: 10px;
  font-weight: 600;
}

.page-description {
  font-size: 1.1rem;
  opacity: 0.9;
}

.page-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.filters-section {
  display: flex;
  gap: 20px;
  margin-bottom: 40px;
  align-items: center;
}

.search-input {
  flex: 1;
  max-width: 400px;
}

.ideas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
}

@media (max-width: 768px) {
  .filters-section {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-input {
    max-width: none;
  }
  
  .ideas-grid {
    grid-template-columns: 1fr;
  }
  
  .page-title {
    font-size: 2rem;
  }
}
</style>