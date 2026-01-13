<template>
  <div class="idea-upload-page">
    <div class="page-header">
      <h1 class="page-title">上传想法</h1>
      <p class="page-description">分享您的即兴创意想法</p>
    </div>
    
    <div class="page-content">
      <el-form 
        :model="form" 
        :rules="rules" 
        ref="formRef"
        label-width="100px"
        class="upload-form"
      >
        <el-form-item label="标题" prop="title">
          <el-input 
            v-model="form.title" 
            placeholder="请输入想法标题"
            maxlength="50"
            show-word-limit
          />
        </el-form-item>
        
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="4"
            placeholder="请描述您的想法"
            maxlength="200"
            show-word-limit
          />
        </el-form-item>
        
        <el-form-item label="标签" prop="tags">
          <el-select
            v-model="form.tags"
            multiple
            filterable
            allow-create
            default-first-option
            placeholder="选择或输入标签"
            style="width: 100%"
          >
            <el-option
              v-for="tag in popularTags"
              :key="tag"
              :label="tag"
              :value="tag"
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="项目文件" prop="files">
          <el-upload
            ref="uploadRef"
            class="upload-demo"
            drag
            multiple
            :auto-upload="false"
            :on-change="handleFileChange"
            :on-remove="handleFileRemove"
            :file-list="fileList"
            accept=".html,.css,.js,.zip"
          >
            <el-icon class="el-icon--upload"><upload-filled /></el-icon>
            <div class="el-upload__text">
              将HTML/CSS/JS文件拖到此处，或<em>点击上传</em>
            </div>
            <template #tip>
              <div class="el-upload__tip">
                支持单个HTML文件或包含HTML/CSS/JS的ZIP压缩包
              </div>
            </template>
          </el-upload>
        </el-form-item>
        
        <el-form-item>
          <el-button 
            type="primary" 
            :loading="uploading"
            @click="handleSubmit"
          >
            上传想法
          </el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useIdeaStore } from '@/stores/idea'
import { ElMessage } from 'element-plus'
import type { UploadFile, UploadFiles, UploadInstance } from 'element-plus'

const router = useRouter()
const ideaStore = useIdeaStore()
const formRef = ref()
const uploadRef = ref<UploadInstance>()

const form = reactive({
  title: '',
  description: '',
  tags: [] as string[],
  files: [] as File[],
  category: '前端',
  isPublic: true
})

const fileList = ref<UploadFile[]>([])
const uploading = ref(false)

const popularTags = ['前端', '设计', '动画', '工具', '创意', '实验', '组件', '效果']

const rules = {
  title: [
    { required: true, message: '请输入标题', trigger: 'blur' },
    { min: 2, max: 50, message: '标题长度在 2 到 50 个字符', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入描述', trigger: 'blur' },
    { min: 10, max: 200, message: '描述长度在 10 到 200 个字符', trigger: 'blur' }
  ],
  tags: [
    { required: true, message: '请至少选择一个标签', trigger: 'change' }
  ]
}

const handleFileChange = (_file: UploadFile, fileList: UploadFiles) => {
  form.files = fileList.map((f: UploadFile) => f.raw as File)
}

const handleFileRemove = (_file: UploadFile, fileList: UploadFiles) => {
  form.files = fileList.map((f: UploadFile) => f.raw as File)
}

const handleSubmit = async () => {
  if (!formRef.value) return
  
  try {
    const valid = await formRef.value.validate()
    if (!valid) return
    
    if (form.files.length === 0) {
      ElMessage.warning('请上传项目文件' as any)
      return
    }
      
      uploading.value = true
      
      // 创建IdeaFormData对象
      const ideaFormData = {
        title: form.title,
        description: form.description,
        tags: form.tags,
        category: form.category,
        isPublic: form.isPublic,
        files: form.files.map(file => ({
          id: Date.now().toString() + Math.random(),
          name: file.name,
          type: getFileType(file.name),
          size: file.size,
          url: URL.createObjectURL(file)
        }))
      }
      
      // 调用API上传
      await ideaStore.createIdea(ideaFormData)
      
      ElMessage.success('想法上传成功！' as any)
      router.push('/ideas')
      
    } catch (error) {
      console.error('上传失败:', error)
      ElMessage.error('上传失败，请重试' as any)
  } finally {
    uploading.value = false
  }
}

// 获取文件类型
const getFileType = (fileName: string): 'html' | 'css' | 'js' | 'image' | 'other' => {
  const ext = fileName.split('.').pop()?.toLowerCase()
  
  if (['html', 'htm'].includes(ext || '')) return 'html'
  if (ext === 'css') return 'css'
  if (ext === 'js') return 'js'
  if (['jpg', 'jpeg', 'png', 'gif', 'svg', 'webp'].includes(ext || '')) return 'image'
  
  return 'other'
}

const handleReset = () => {
  formRef.value?.resetFields()
  uploadRef.value?.clearFiles()
  form.files = []
}
</script>

<style scoped>
.idea-upload-page {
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
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
}

.upload-form {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

@media (max-width: 768px) {
  .upload-form {
    padding: 20px;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .page-content {
    padding: 20px 15px;
  }
}
</style>