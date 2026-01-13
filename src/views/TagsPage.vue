<template>
  <div class="tags-page">
    <div class="page-header">
      <h1 class="page-title">标签</h1>
      <p class="page-description">按标签浏览想法</p>
    </div>
    
    <div class="page-content">
      <div class="tags-cloud">
        <el-tag
          v-for="tag in tags"
          :key="tag.name"
          :type="getTagType(tag.count)"
          size="large"
          class="tag-item"
          @click="handleTagClick(tag.name)"
        >
          {{ tag.name }} ({{ tag.count }})
        </el-tag>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useIdeaStore } from '@/stores/idea'

const router = useRouter()
const ideaStore = useIdeaStore()

// 使用store中的popularTags计算属性
const tags = computed(() => {
  return ideaStore.popularTags.map(tag => ({
    name: tag,
    count: ideaStore.ideas.filter((idea: any) => idea.tags.includes(tag)).length
  }))
})

const getTagType = (count: number) => {
  if (count > 10) return 'danger'
  if (count > 5) return 'warning'
  if (count > 2) return 'success'
  return 'info'
}

const handleTagClick = (tagName: string) => {
  router.push(`/ideas?tag=${encodeURIComponent(tagName)}`)
}

onMounted(async () => {
  try {
    await ideaStore.loadIdeas()
  } catch (error) {
    console.error('加载想法失败:', error)
  }
})
</script>

<style scoped>
.tags-page {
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

.tags-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: center;
}

.tag-item {
  cursor: pointer;
  transition: all 0.3s;
  font-size: 16px;
  padding: 12px 20px;
}

.tag-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

@media (max-width: 768px) {
  .tags-cloud {
    gap: 12px;
  }
  
  .tag-item {
    font-size: 14px;
    padding: 10px 16px;
  }
  
  .page-title {
    font-size: 2rem;
  }
}
</style>