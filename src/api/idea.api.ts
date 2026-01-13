// Idea相关API接口
import type { Idea, IdeaFormData, IdeaFilters, PaginationParams, PaginationResponse } from '@/types'

// 模拟数据 - 在实际项目中应该替换为真实的API调用
const mockIdeas: Idea[] = [
  {
    id: '1',
    title: '字幕滚动效果',
    description: '随鼠标滚动而变化',
    tags: ['动画', '前端', '字体'],
    category: '前端开发',
    author: '张三',
    authorId: 'user1',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    likes: 42,
    views: 156,
    isPublic: true,
    thumbnail: '/api/placeholder/300/200',
    previewUrl: 'https://example.com/preview/1',
    status: 'published'
  },
  {
    id: '2',
    title: 'CSS动画效果库',
    description: '收集了50+种实用的CSS动画效果，可以直接应用于项目中。',
    tags: ['CSS', '动画', '效果库'],
    category: '前端开发',
    author: '李四',
    authorId: 'user2',
    createdAt: '2024-01-14T14:20:00Z',
    updatedAt: '2024-01-14T14:20:00Z',
    likes: 28,
    views: 89,
    isPublic: true,
    thumbnail: '/api/placeholder/300/200',
    status: 'published'
  },
  {
    id: '3',
    title: 'JavaScript实用工具函数',
    description: '日常开发中常用的JavaScript工具函数集合，包含数组处理、日期格式化、字符串操作等。',
    tags: ['JavaScript', '工具函数', '实用'],
    category: '前端开发',
    author: '王五',
    authorId: 'user3',
    createdAt: '2024-01-13T09:15:00Z',
    updatedAt: '2024-01-13T09:15:00Z',
    likes: 35,
    views: 120,
    isPublic: true,
    thumbnail: '/api/placeholder/300/200',
    status: 'published'
  },
  {
    id: '4',
    title: 'Vue 3组件库设计',
    description: '学习如何从零开始设计一个Vue 3组件库，包含组件设计原则和最佳实践。',
    tags: ['Vue', '组件库', '设计模式'],
    category: '前端开发',
    author: '赵六',
    authorId: 'user4',
    createdAt: '2024-01-12T16:45:00Z',
    updatedAt: '2024-01-12T16:45:00Z',
    likes: 19,
    views: 67,
    isPublic: true,
    thumbnail: '/api/placeholder/300/200',
    status: 'published'
  },
  {
    id: '5',
    title: 'TypeScript类型体操',
    description: '深入理解TypeScript类型系统，通过实际案例学习高级类型技巧。',
    tags: ['TypeScript', '类型系统', '高级技巧'],
    category: '前端开发',
    author: '钱七',
    authorId: 'user5',
    createdAt: '2024-01-11T11:30:00Z',
    updatedAt: '2024-01-11T11:30:00Z',
    likes: 31,
    views: 98,
    isPublic: true,
    thumbnail: '/api/placeholder/300/200',
    status: 'published'
  }
]

// 模拟API延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const ideaApi = {
  // 获取想法列表
  async getIdeas(params?: PaginationParams & IdeaFilters): Promise<PaginationResponse<Idea>> {
    await delay(300)
    
    let filteredIdeas = [...mockIdeas]
    
    // 应用搜索过滤
    if (params?.search) {
      const searchLower = params.search.toLowerCase()
      filteredIdeas = filteredIdeas.filter(idea => 
        idea.title.toLowerCase().includes(searchLower) ||
        idea.description.toLowerCase().includes(searchLower)
      )
    }
    
    // 应用标签过滤
    if (params?.tags && params.tags.length > 0) {
      filteredIdeas = filteredIdeas.filter(idea => 
        params.tags?.some(tag => idea.tags.includes(tag))
      )
    }
    
    // 应用分类过滤
    if (params?.category) {
      filteredIdeas = filteredIdeas.filter(idea => idea.category === params.category)
    }
    
    const page = params?.page || 1
    const limit = params?.limit || 12
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    
    const paginatedIdeas = filteredIdeas.slice(startIndex, endIndex)
    
    return {
      data: paginatedIdeas,
      total: filteredIdeas.length,
      page,
      limit,
      totalPages: Math.ceil(filteredIdeas.length / limit)
    }
  },

  // 获取单个想法
  async getIdeaById(id: string): Promise<Idea> {
    await delay(200)
    
    const idea = mockIdeas.find(i => i.id === id)
    if (!idea) {
      throw new Error(`Idea with id ${id} not found`)
    }
    
    return idea
  },

  // 创建想法
  async createIdea(formData: IdeaFormData): Promise<{ idea: Idea; message: string }> {
    await delay(500)
    
    const newIdea: Idea = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      content: formData.content || '',
      tags: formData.tags,
      category: formData.category,
      author: '当前用户', // 实际项目中应该从用户信息获取
      authorId: 'current-user',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      likes: 0,
      views: 0,
      isPublic: formData.isPublic,
      status: 'published'
    }
    
    mockIdeas.unshift(newIdea)
    
    return {
      idea: newIdea,
      message: '想法创建成功'
    }
  },

  // 更新想法
  async updateIdea(id: string, formData: Partial<IdeaFormData>): Promise<{ idea: Idea; message: string }> {
    await delay(400)
    
    const index = mockIdeas.findIndex(i => i.id === id)
    if (index === -1) {
      throw new Error(`Idea with id ${id} not found`)
    }
    
    const updatedIdea: Idea = {
      ...mockIdeas[index],
      ...formData,
      updatedAt: new Date().toISOString()
    }
    
    mockIdeas[index] = updatedIdea
    
    return {
      idea: updatedIdea,
      message: '想法更新成功'
    }
  },

  // 删除想法
  async deleteIdea(id: string): Promise<{ message: string; deletedId: string }> {
    await delay(300)
    
    const index = mockIdeas.findIndex(i => i.id === id)
    if (index === -1) {
      throw new Error(`Idea with id ${id} not found`)
    }
    
    mockIdeas.splice(index, 1)
    
    return {
      message: '想法删除成功',
      deletedId: id
    }
  },

  // 点赞想法
  async likeIdea(id: string): Promise<{ likes: number; message: string }> {
    await delay(200)
    
    const idea = mockIdeas.find(i => i.id === id)
    if (!idea) {
      throw new Error(`Idea with id ${id} not found`)
    }
    
    idea.likes += 1
    
    return {
      likes: idea.likes,
      message: '点赞成功'
    }
  },

  // 取消点赞
  async unlikeIdea(id: string): Promise<{ likes: number; message: string }> {
    await delay(200)
    
    const idea = mockIdeas.find(i => i.id === id)
    if (!idea) {
      throw new Error(`Idea with id ${id} not found`)
    }
    
    idea.likes = Math.max(0, idea.likes - 1)
    
    return {
      likes: idea.likes,
      message: '取消点赞成功'
    }
  },

  // 增加浏览量
  async incrementViews(id: string): Promise<{ views: number }> {
    await delay(100)
    
    const idea = mockIdeas.find(i => i.id === id)
    if (!idea) {
      throw new Error(`Idea with id ${id} not found`)
    }
    
    idea.views += 1
    
    return {
      views: idea.views
    }
  }
}