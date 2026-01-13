<template>
  <div class="not-found-page">
    <div class="error-container">
      <div class="error-content">
        <div class="error-icon">
          <el-icon class="icon"><Warning /></el-icon>
        </div>
        
        <h1 class="error-title">404</h1>
        <h2 class="error-subtitle">页面未找到</h2>
        
        <p class="error-description">
          抱歉，您访问的页面不存在或已被移动。
        </p>
        
        <div class="error-actions">
          <el-button type="primary" size="large" @click="goHome">
            <el-icon><HomeFilled /></el-icon>
            返回首页
          </el-button>
          
          <el-button size="large" @click="goBack">
            <el-icon><ArrowLeft /></el-icon>
            返回上页
          </el-button>
        </div>
        
        <div class="error-suggestions">
          <h3 class="suggestions-title">您可能想要：</h3>
          <ul class="suggestions-list">
            <li>
              <router-link to="/ideas" class="suggestion-link">
                浏览想法列表
              </router-link>
            </li>
            <li>
              <router-link to="/upload" class="suggestion-link">
                上传新想法
              </router-link>
            </li>
            <li>
              <router-link to="/tags" class="suggestion-link">
                查看标签分类
              </router-link>
            </li>
            <li>
              <router-link to="/about" class="suggestion-link">
                了解藤壶平台
              </router-link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/')
}

const goBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}
</script>

<style scoped>
.not-found-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.error-container {
  background: white;
  border-radius: 20px;
  padding: 60px 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  width: 100%;
  text-align: center;
}

.error-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.error-icon {
  margin-bottom: 30px;
}

.icon {
  font-size: 80px;
  color: #f56c6c;
}

.error-title {
  font-size: 120px;
  font-weight: 700;
  color: #f56c6c;
  margin: 0;
  line-height: 1;
}

.error-subtitle {
  font-size: 28px;
  font-weight: 600;
  color: #303133;
  margin: 10px 0 20px 0;
}

.error-description {
  font-size: 16px;
  color: #606266;
  line-height: 1.6;
  margin: 0 0 40px 0;
  max-width: 400px;
}

.error-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 40px;
  flex-wrap: wrap;
  justify-content: center;
}

.error-suggestions {
  border-top: 1px solid #f0f0f0;
  padding-top: 30px;
  width: 100%;
}

.suggestions-title {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 16px 0;
}

.suggestions-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.suggestion-link {
  color: #409eff;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s ease;
  display: block;
  padding: 8px 12px;
  border-radius: 6px;
  background: #f5f7fa;
}

.suggestion-link:hover {
  color: #66b1ff;
  background: #ecf5ff;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .error-container {
    padding: 40px 20px;
    margin: 20px;
  }
  
  .error-title {
    font-size: 80px;
  }
  
  .error-subtitle {
    font-size: 24px;
  }
  
  .error-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .suggestions-list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .error-title {
    font-size: 60px;
  }
  
  .error-subtitle {
    font-size: 20px;
  }
  
  .error-description {
    font-size: 14px;
  }
}
</style>