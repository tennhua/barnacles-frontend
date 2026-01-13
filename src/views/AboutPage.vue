<template>
  <div class="about-page">
    <div class="page-header">
      <h1 class="page-title">关于藤壶</h1>
      <p class="page-description">记录每一个即兴想法</p>
    </div>
    
    <div class="page-content">
      <div class="about-content">
        <div class="about-section">
          <h2>项目介绍</h2>
          <p>
            藤壶是一个个人即兴想法展示平台，旨在帮助创作者记录和分享他们的创意想法。
            就像藤壶附着在礁石上一样，我们希望您的创意想法也能在数字世界中找到自己的位置。
          </p>
        </div>
        
        <div class="about-section">
          <h2>功能特色</h2>
          <ul class="feature-list">
            <li>📝 支持HTML/CSS/JS项目上传</li>
            <li>🎨 实时预览和展示</li>
            <li>🏷️ 标签分类管理</li>
            <li>📱 响应式设计</li>
            <li>🔍 智能搜索</li>
          </ul>
        </div>
        
        <div class="about-section">
          <h2>技术栈</h2>
          <div class="tech-stack">
            <el-tag type="primary">Vue 3</el-tag>
            <el-tag type="success">TypeScript</el-tag>
            <el-tag type="warning">Vite</el-tag>
            <el-tag type="danger">Element Plus</el-tag>
            <el-tag type="info">Pinia</el-tag>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 关于页面逻辑
</script>

<style scoped>
.about-page {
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

.about-content {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.about-section {
  margin-bottom: 40px;
}

.about-section h2 {
  color: #333;
  margin-bottom: 16px;
  font-size: 1.5rem;
}

.about-section p {
  color: #666;
  line-height: 1.6;
  font-size: 1.1rem;
}

.feature-list {
  list-style: none;
  padding: 0;
}

.feature-list li {
  padding: 8px 0;
  font-size: 1.1rem;
  color: #666;
}

.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 768px) {
  .about-content {
    padding: 20px;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .tech-stack {
    justify-content: center;
  }
}
</style>