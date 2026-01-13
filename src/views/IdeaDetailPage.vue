<template>
  <div class="idea-detail-page">
    <div v-if="loading" class="loading-container">
      <el-skeleton :rows="5" animated />
    </div>
    
    <div v-else-if="idea" class="idea-content">
      <div class="idea-header">
        <el-button 
          type="text" 
          @click="$router.back()" 
          class="back-button"
        >
          <el-icon><ArrowLeft /></el-icon>
          返回
        </el-button>
        
        <h1 class="idea-title">{{ idea.title }}</h1>
        <p class="idea-description">{{ idea.description }}</p>
        
        <div class="idea-meta">
          <div class="meta-item">
            <el-icon><Calendar /></el-icon>
            <span>{{ formatDate(idea.createdAt) }}</span>
          </div>
          <div class="meta-item">
            <el-icon><View /></el-icon>
            <span>{{ idea.views }} 次浏览</span>
          </div>
        </div>
        
        <div class="idea-tags">
          <el-tag
            v-for="tag in idea.tags"
            :key="tag"
            type="info"
            size="small"
            class="tag-item"
          >
            {{ tag }}
          </el-tag>
        </div>
      </div>
      
      <div class="idea-preview">
        <div class="preview-container">
          <iframe
            v-if="idea.previewUrl"
            :src="idea.previewUrl"
            class="preview-frame"
            frameborder="0"
            sandbox="allow-scripts allow-same-origin"
          ></iframe>
          <div v-else class="no-preview">
            <el-icon size="64" color="#ccc">
              <Picture />
            </el-icon>
            <p>暂无预览</p>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else class="not-found">
      <el-result
        icon="warning"
        title="想法不存在"
        sub-title="抱歉，您要查看的想法不存在或已被删除"
      >
        <template #extra>
          <el-button type="primary" @click="$router.push('/ideas')">
            返回想法列表
          </el-button>
        </template>
      </el-result>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useIdeaStore } from '@/stores/idea'
import type { Idea } from '@/types'

const route = useRoute()
const ideaStore = useIdeaStore()
const idea = ref<Idea | null>(null)
const loading = ref(true)

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('zh-CN')
}

onMounted(async () => {
  const ideaId = route.params['id'] as string
  if (ideaId) {
    try {
      await ideaStore.loadIdeaById(ideaId)
      idea.value = ideaStore.currentIdea
    } catch (error) {
      console.error('加载想法详情失败:', error)
    } finally {
      loading.value = false
    }
  }
})
</script>

<style scoped>
.idea-detail-page {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.loading-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.idea-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.back-button {
  margin-bottom: 20px;
  color: #666;
}

.idea-header {
  background: white;
  padding: 30px;
  border-radius: 8px;
  margin-bottom: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.idea-title {
  font-size: 2rem;
  margin-bottom: 16px;
  color: #333;
}

.idea-description {
  font-size: 1.1rem;
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
}

.idea-meta {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #999;
  font-size: 14px;
}

.idea-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-item {
  margin-right: 8px;
}

.idea-preview {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.preview-container {
  width: 100%;
  height: 600px;
  position: relative;
}

.preview-frame {
  width: 100%;
  height: 100%;
  border: none;
}

.no-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #999;
}

.not-found {
  max-width: 600px;
  margin: 100px auto;
  padding: 20px;
}

@media (max-width: 768px) {
  .idea-content {
    padding: 15px;
  }
  
  .idea-header {
    padding: 20px;
  }
  
  .idea-title {
    font-size: 1.5rem;
  }
  
  .idea-meta {
    flex-direction: column;
    gap: 10px;
  }
  
  .preview-container {
    height: 400px;
  }
}
</style>