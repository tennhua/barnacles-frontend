<template>
  <footer class="app-footer">
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-section">
          <h3 class="footer-title">藤壶</h3>
          <p class="footer-description">
            记录每一个即兴想法，让创意像藤壶一样附着在数字世界的礁石上
          </p>
        </div>
        
        <div class="footer-section">
          <h4 class="footer-subtitle">快速链接</h4>
          <ul class="footer-links">
            <li><router-link to="/" class="footer-link">首页</router-link></li>
            <li><router-link to="/ideas" class="footer-link">想法列表</router-link></li>
            <li><router-link to="/tags" class="footer-link">标签</router-link></li>
            <li><router-link to="/about" class="footer-link">关于</router-link></li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4 class="footer-subtitle">联系我们</h4>
          <p class="footer-contact">
            邮箱: contact@barnacles.com<br>
            地址: 数字创意空间
          </p>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p class="footer-copyright">
          © 2024 藤壶 - 个人即兴想法展示平台
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// 底部组件逻辑
</script>

<style scoped>
.app-footer {
  background-color: #f8f9fa;
  border-top: 1px solid #e9ecef;
  margin-top: auto;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px 20px;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  margin-bottom: 20px;
}

.footer-section h3,
.footer-section h4 {
  margin-bottom: 16px;
  color: #333;
}

.footer-description {
  color: #666;
  line-height: 1.6;
}

.footer-links {
  list-style: none;
  padding: 0;
}

.footer-links li {
  margin-bottom: 8px;
}

.footer-link {
  color: #666;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-link:hover {
  color: #409eff;
}

.footer-contact {
  color: #666;
  line-height: 1.6;
}

.footer-bottom {
  border-top: 1px solid #e9ecef;
  padding-top: 20px;
  text-align: center;
}

.footer-copyright {
  color: #999;
  font-size: 14px;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .footer-container {
    padding: 30px 15px 15px;
  }
}
</style>