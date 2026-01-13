<template>
  <header class="app-header">
    <div class="header-container">
      <!-- Logo和标题 -->
      <div class="header-brand">
        <router-link to="/" class="brand-link">
          <div class="logo">
            <el-icon size="32" color="#1890ff">
              <Collection />
            </el-icon>
          </div>
          <h1 class="app-title">藤壶</h1>
          <span class="app-subtitle">个人即兴想法展示平台</span>
        </router-link>
      </div>

      <!-- 搜索框 -->
      <div class="header-search">
        <el-input
          v-model="searchQuery"
          placeholder="搜索想法..."
          size="large"
          clearable
          @input="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </div>

      <!-- 导航菜单 -->
      <nav class="header-nav">
        <el-menu
          mode="horizontal"
          :default-active="activeMenu"
          background-color="transparent"
          text-color="#333"
          active-text-color="#1890ff"
          @select="handleMenuSelect"
        >
          <el-menu-item index="/">
            <el-icon><House /></el-icon>
            <span>首页</span>
          </el-menu-item>
          <el-menu-item index="/ideas">
            <el-icon><Collection /></el-icon>
            <span>想法列表</span>
          </el-menu-item>
          <el-menu-item index="/upload">
            <el-icon><Upload /></el-icon>
            <span>上传想法</span>
          </el-menu-item>
          <el-menu-item index="/tags">
            <el-icon><PriceTag /></el-icon>
            <span>标签</span>
          </el-menu-item>
        </el-menu>
      </nav>

      <!-- 移动端菜单按钮 -->
      <div class="mobile-menu-btn">
        <el-button
          type="link"
          @click="mobileMenuVisible = !mobileMenuVisible"
        >
          <el-icon size="24">
            <Menu />
          </el-icon>
        </el-button>
      </div>
    </div>

    <!-- 移动端菜单 -->
    <transition name="slide-down">
      <div v-show="mobileMenuVisible" class="mobile-menu">
        <el-menu
          mode="vertical"
          :default-active="activeMenu"
          @select="handleMobileMenuSelect"
        >
          <el-menu-item index="/">
            <el-icon><House /></el-icon>
            <span>首页</span>
          </el-menu-item>
          <el-menu-item index="/ideas">
            <el-icon><Collection /></el-icon>
            <span>想法列表</span>
          </el-menu-item>
          <el-menu-item index="/upload">
            <el-icon><Upload /></el-icon>
            <span>上传想法</span>
          </el-menu-item>
          <el-menu-item index="/tags">
            <el-icon><PriceTag /></el-icon>
            <span>标签</span>
          </el-menu-item>
        </el-menu>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useIdeaStore } from '@/stores/idea'

const route = useRoute()
const router = useRouter()
const ideaStore = useIdeaStore()

const searchQuery = ref('')
const mobileMenuVisible = ref(false)

// 计算当前激活的菜单项
const activeMenu = computed(() => route.path)

// 搜索处理
const handleSearch = () => {
  ideaStore.setFilters({ search: searchQuery.value })
}

// 菜单选择处理
const handleMenuSelect = (index: string) => {
  router.push(index)
}

const handleMobileMenuSelect = (index: string) => {
  router.push(index)
  mobileMenuVisible.value = false
}

// 监听路由变化，关闭移动端菜单
watch(() => route.path, () => {
  mobileMenuVisible.value = false
})
</script>

<style lang="scss" scoped>
.app-header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #e8e8e8;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.header-brand {
  flex-shrink: 0;
  
  .brand-link {
    display: flex;
    align-items: center;
    text-decoration: none;
    color: inherit;
    
    .logo {
      margin-right: 12px;
    }
    
    .app-title {
      font-size: 24px;
      font-weight: 600;
      color: #1890ff;
      margin: 0 8px 0 0;
      line-height: 1;
    }
    
    .app-subtitle {
      font-size: 14px;
      color: #666;
      margin-left: 8px;
    }
  }
}

.header-search {
  flex: 1;
  max-width: 400px;
  margin: 0 40px;
  
  :deep(.el-input__wrapper) {
    border-radius: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    
    &:hover {
      box-shadow: 0 2px 12px rgba(24, 144, 255, 0.2);
    }
  }
}

.header-nav {
  flex-shrink: 0;
  
  :deep(.el-menu--horizontal) {
    border-bottom: none;
    
    .el-menu-item {
      height: 60px;
      line-height: 60px;
      border-bottom: 2px solid transparent;
      
      &:hover {
        background: rgba(24, 144, 255, 0.05);
        border-bottom-color: #1890ff;
      }
      
      &.is-active {
        border-bottom-color: #1890ff;
      }
    }
  }
}

.mobile-menu-btn {
  display: none;
}

.mobile-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border-top: 1px solid #e8e8e8;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  
  :deep(.el-menu) {
    border-right: none;
  }
}

// 动画
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

// 响应式设计
@media (max-width: 768px) {
  .header-container {
    padding: 0 16px;
    height: 56px;
  }
  
  .header-search {
    margin: 0 16px;
    max-width: 200px;
  }
  
  .header-nav {
    display: none;
  }
  
  .mobile-menu-btn {
    display: block;
  }
  
  .app-title {
    font-size: 20px !important;
  }
  
  .app-subtitle {
    display: none;
  }
}

@media (max-width: 480px) {
  .header-search {
    display: none;
  }
}
</style>