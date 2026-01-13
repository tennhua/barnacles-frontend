<template>
  <div class="idea-edit-page">
    <div class="page-header">
      <h1 class="page-title">编辑想法</h1>
    </div>
    
    <div class="page-content">
      <el-skeleton :rows="5" animated v-if="loading" />
      
      <el-form v-else :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入想法标题" />
        </el-form-item>
        
        <el-form-item label="描述" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="4" />
        </el-form-item>
        
        <el-form-item label="标签" prop="tags">
          <el-select v-model="form.tags" multiple filterable allow-create placeholder="选择标签">
            <el-option v-for="tag in popularTags" :key="tag" :label="tag" :value="tag" />
          </el-select>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="handleSubmit">保存修改</el-button>
          <el-button @click="$router.back()">取消</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useIdeaStore } from '@/stores/idea'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const ideaStore = useIdeaStore()
const formRef = ref()
const loading = ref(true)

const form = reactive({
  title: '',
  description: '',
  tags: [] as string[]
})

const popularTags = ['前端', '设计', '动画', '工具', '创意', '实验', '组件', '效果']

const rules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  description: [{ required: true, message: '请输入描述', trigger: 'blur' }]
}

onMounted(async () => {
  const ideaId = route.params['id'] as string
  if (ideaId) {
    try {
      await ideaStore.loadIdeaById(ideaId)
      if (ideaStore.currentIdea) {
        Object.assign(form, ideaStore.currentIdea)
      }
    } catch (error) {
      console.error('加载想法失败:', error)
    } finally {
      loading.value = false
    }
  }
})

const handleSubmit = async () => {
  if (!formRef.value) return
  
  try {
    const valid = await formRef.value.validate()
    if (!valid) return
    
    const ideaId = route.params['id'] as string
    await ideaStore.updateIdea(ideaId, form)
    
    ElMessage.success('修改成功！' as any)
    router.push(`/ideas/${ideaId}`)
  } catch (error) {
    console.error('更新失败:', error)
    ElMessage.error('更新失败，请重试' as any)
  }
}
</script>

<style scoped>
.idea-edit-page {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.page-header {
  background: white;
  padding: 20px;
  border-bottom: 1px solid #e9ecef;
}

.page-title {
  margin: 0;
  font-size: 1.5rem;
}

.page-content {
  max-width: 600px;
  margin: 0 auto;
  padding: 40px 20px;
}
</style>