import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Loading',
    component: () => import('@/views/BarnaclesLoadingAnimation.vue'),
    meta: {
      title: '藤壶 - 加载中',
      keepAlive: false
    }
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/BarnaclesHomePage.vue'),
    meta: {
      title: '首页 - 藤壶',
      keepAlive: true
    }
  },
  {
    path: '/ideas',
    name: 'IdeaList',
    component: () => import('@/views/IdeaListPage.vue'),
    meta: {
      title: '想法列表 - 藤壶',
      keepAlive: true
    }
  },
  {
    path: '/ideas/:id',
    name: 'IdeaDetail',
    component: () => import('@/views/IdeaDetailPage.vue'),
    meta: {
      title: '想法详情 - 藤壶'
    },
    props: true
  },
  {
    path: '/upload',
    name: 'IdeaUpload',
    component: () => import('@/views/IdeaUploadPage.vue'),
    meta: {
      title: '上传想法 - 藤壶',
      requiresAuth: false
    }
  },
  {
    path: '/ideas/:id/edit',
    name: 'IdeaEdit',
    component: () => import('@/views/IdeaEditPage.vue'),
    meta: {
      title: '编辑想法 - 藤壶',
      requiresAuth: false
    },
    props: true
  },
  {
    path: '/tags',
    name: 'Tags',
    component: () => import('@/views/TagsPage.vue'),
    meta: {
      title: '标签管理 - 藤壶'
    }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/AboutPage.vue'),
    meta: {
      title: '关于 - 藤壶'
    }
  },
  {
    path: '/animation',
    name: 'Animation',
    component: () => import('@/views/CardScrollAnimation.vue'),
    meta: {
      title: '卡片动画 - 藤壶'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundPage.vue'),
    meta: {
      title: '页面未找到 - 藤壶'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(_to: any, _from: any, savedPosition: any) {
    // 返回顶部或保存的位置
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// 路由守卫
router.beforeEach((to: any, _from: any, next: any) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = to.meta.title as string
  }
  
  next()
})

export default router