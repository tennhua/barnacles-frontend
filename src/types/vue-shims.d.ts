// 类型声明文件，用于解决Vue组件中的模块导入问题
declare module '@/stores/idea' {
  import type { StoreDefinition } from 'pinia'
  
  interface IdeaStoreState {
    ideas: Array<{
      id: string;
      title: string;
      description: string;
      tags: string[];
      views: number;
      createdAt: string;
      updatedAt?: string;
      category?: string;
      previewUrl?: string;
    }>;
    currentIdea: {
      id: string;
      title: string;
      description: string;
      tags: string[];
      views: number;
      createdAt: string;
      updatedAt?: string;
      category?: string;
      previewUrl?: string;
    } | null;
    loading: boolean;
    error: string | null;
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
    filters: {
      search: string;
      tags: string[];
      category: string;
    };
  }

  interface IdeaStoreActions {
    loadIdeas: (params?: { page?: number; search?: string }) => Promise<void>;
    loadIdeaById: (id: string) => Promise<void>;
    createIdea: (formData: {
      title: string;
      description: string;
      tags: string[];
      category: string;
      isPublic: boolean;
      files: File[];
    }) => Promise<void>;
    updateIdea: (id: string, formData: {
      title: string;
      description: string;
      tags: string[];
      category: string;
      isPublic: boolean;
      files: File[];
    }) => Promise<void>;
    deleteIdea: (id: string) => Promise<void>;
    setFilters: (newFilters: { search?: string; tags?: string[]; category?: string }) => void;
    resetFilters: () => void;
  }

  interface IdeaStoreGetters {
    filteredIdeas: Array<{
      id: string;
      title: string;
      description: string;
      tags: string[];
      views: number;
      createdAt: string;
      updatedAt?: string;
      category?: string;
      previewUrl?: string;
    }>;
    popularTags: string[];
  }

  export const useIdeaStore: StoreDefinition<
    'idea',
    IdeaStoreState,
    IdeaStoreGetters,
    IdeaStoreActions
  >;
}

declare module '@/types' {
  export interface Idea {
    id: string;
    title: string;
    description: string;
    content?: string;
    tags: string[];
    category?: string;
    author?: string;
    authorId?: string;
    createdAt: string;
    updatedAt?: string;
    likes?: number;
    views: number;
    isPublic?: boolean;
    thumbnail?: string;
    files?: IdeaFile[];
    previewUrl?: string;
    status?: 'draft' | 'published' | 'archived';
  }
  
  export interface IdeaFile {
    id: string;
    name: string;
    type: 'html' | 'css' | 'js' | 'image' | 'other';
    size: number;
    url: string;
    content?: string;
  }
  
  export interface IdeaFormData {
    title: string;
    description: string;
    content?: string;
    tags: string[];
    category: string;
    isPublic: boolean;
    files: IdeaFile[];
  }
  
  export interface IdeaFilters {
    search?: string;
    tags?: string[];
    category?: string;
    author?: string;
    status?: string;
  }
  
  export interface PaginationParams {
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }
  
  export interface PaginationResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }
}