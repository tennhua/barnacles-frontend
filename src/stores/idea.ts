import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Idea, IdeaFormData, PaginationParams, PaginationResponse, IdeaFilters } from '@/types'
import { ideaApi } from '@/api/idea.api'

export const useIdeaStore = defineStore('idea', () => {
  // 状态
  const ideas = ref<Idea[]>([])
  const currentIdea = ref<Idea | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const pagination = ref({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0
  })
  const filters = ref({
    search: '',
    tags: [] as string[],
    category: ''
  })

  // 计算属性
  const filteredIdeas = computed(() => {
    let filtered = ideas.value
    
    // 搜索过滤
    if (filters.value.search) {
      const searchLower = filters.value.search.toLowerCase()
      filtered = filtered.filter(idea => 
        idea.title.toLowerCase().includes(searchLower) ||
        idea.description.toLowerCase().includes(searchLower)
      )
    }
    
    // 标签过滤
    if (filters.value.tags.length > 0) {
      filtered = filtered.filter(idea => 
        filters.value.tags.every(tag => idea.tags.includes(tag))
      )
    }
    
    // 分类过滤
    if (filters.value.category) {
      filtered = filtered.filter(idea => idea.category === filters.value.category)
    }
    
    return filtered
  })

  const popularTags = computed(() => {
    const tagCounts: Record<string, number> = {}
    ideas.value.forEach(idea => {
      idea.tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1
      })
    })
    
    return Object.entries(tagCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([tag]) => tag)
  })

  // 操作
  const loadIdeas = async (params?: PaginationParams & IdeaFilters) => {
    loading.value = true
    error.value = null
    
    try {
      const response: PaginationResponse<Idea> = await ideaApi.getIdeas({
        page: params?.page || pagination.value.page,
        limit: params?.limit || pagination.value.limit,
        ...params
      })
      
      ideas.value = response.data
      pagination.value = {
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : '加载想法列表失败'
      console.error('加载想法列表失败:', err)
    } finally {
      loading.value = false
    }
  }

  const loadIdeaById = async (id: string) => {
    loading.value = true
    error.value = null
    
    try {
      currentIdea.value = await ideaApi.getIdeaById(id)
    } catch (err) {
      error.value = err instanceof Error ? err.message : '加载想法详情失败'
      console.error('加载想法详情失败:', err)
    } finally {
      loading.value = false
    }
  }

  const createIdea = async (formData: IdeaFormData) => {
    loading.value = true
    error.value = null
    
    try {
      const result = await ideaApi.createIdea(formData)
      ideas.value.unshift(result.idea)
      return result.idea
    } catch (err) {
      error.value = err instanceof Error ? err.message : '创建想法失败'
      console.error('创建想法失败:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const updateIdea = async (id: string, formData: Partial<IdeaFormData>) => {
    loading.value = true
    error.value = null
    
    try {
      const result = await ideaApi.updateIdea(id, formData)
      
      // 更新列表中的想法
      const index = ideas.value.findIndex(idea => idea.id === id)
      if (index !== -1) {
        ideas.value[index] = result.idea
      }
      
      // 更新当前想法
      if (currentIdea.value?.id === id) {
        currentIdea.value = result.idea
      }
      
      return result.idea
    } catch (err) {
      error.value = err instanceof Error ? err.message : '更新想法失败'
      console.error('更新想法失败:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const deleteIdea = async (id: string) => {
    loading.value = true
    error.value = null
    
    try {
      await ideaApi.deleteIdea(id)
      
      // 从列表中移除
      ideas.value = ideas.value.filter(idea => idea.id !== id)
      
      // 清除当前想法
      if (currentIdea.value?.id === id) {
        currentIdea.value = null
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : '删除想法失败'
      console.error('删除想法失败:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const setFilters = (newFilters: Partial<typeof filters.value>) => {
    filters.value = { ...filters.value, ...newFilters }
  }

  const clearFilters = () => {
    filters.value = {
      search: '',
      tags: [],
      category: ''
    }
  }

  const clearError = () => {
    error.value = null
  }

  return {
    // 状态
    ideas,
    currentIdea,
    loading,
    error,
    pagination,
    filters,
    
    // 计算属性
    filteredIdeas,
    popularTags,
    
    // 操作
    loadIdeas,
    loadIdeaById,
    createIdea,
    updateIdea,
    deleteIdea,
    setFilters,
    clearFilters,
    clearError
  }
})