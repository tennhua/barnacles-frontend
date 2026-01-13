// Idea相关类型定义
export interface Idea {
  id: string
  title: string
  description: string
  content?: string
  tags: string[]
  category?: string
  author?: string
  authorId?: string
  createdAt: string
  updatedAt?: string
  likes?: number
  views: number
  isPublic?: boolean
  thumbnail?: string
  files?: IdeaFile[]
  previewUrl?: string
  status?: 'draft' | 'published' | 'archived'
}

export interface IdeaFile {
  id: string
  name: string
  type: 'html' | 'css' | 'js' | 'image' | 'other'
  size: number
  url: string
  content?: string
}

export interface IdeaFormData {
  title: string
  description: string
  content?: string
  tags: string[]
  category: string
  isPublic: boolean
  files: IdeaFile[]
}

export interface IdeaFilters {
  search?: string
  tags?: string[]
  category?: string
  author?: string
  status?: string
}

export interface IdeaStats {
  totalIdeas: number
  totalLikes: number
  totalViews: number
  averageLikes: number
  averageViews: number
}

export interface CreateIdeaResponse {
  idea: Idea
  message: string
}

export interface UpdateIdeaResponse {
  idea: Idea
  message: string
}

export interface DeleteIdeaResponse {
  message: string
  deletedId: string
}

