import { useState, useMemo, useEffect } from 'react';
import type { Idea, IdeaFilters } from '@/types/idea';

// Mock data for demonstration
const mockIdeas: Idea[] = [
  {
    id: '1',
    title: '字幕滚动效果',
    description: '随鼠标滚动而变化',
    tags: ['动画', '前端', '字体'],
    createdAt: '2024-01-15',
    views: 1234,
    thumbnail: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400'
  },
  {
    id: '2',
    title: '3D卡片翻转效果',
    description: 'CSS 3D变换实现的精美卡片翻转交互',
    tags: ['CSS', '3D', '交互'],
    createdAt: '2024-01-14',
    views: 856,
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400'
  },
  {
    id: '3',
    title: '声音可视化器',
    description: '实时音频频谱分析与动态可视化',
    tags: ['音频', '可视化', 'WebAudio'],
    createdAt: '2024-01-13',
    views: 2341,
    thumbnail: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=400'
  },
  {
    id: '4',
    title: '磁吸悬浮按钮',
    description: '具有磁性吸附效果的悬浮操作按钮',
    tags: ['组件', '交互', '动画'],
    createdAt: '2024-01-12',
    views: 567,
    thumbnail: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400'
  },
  {
    id: '5',
    title: '渐变色文字生成器',
    description: '动态生成渐变色文字的在线工具',
    tags: ['工具', '设计', 'CSS'],
    createdAt: '2024-01-11',
    views: 1890,
    thumbnail: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400'
  },
  {
    id: '6',
    title: '无限滚动瀑布流',
    description: '智能布局的瀑布流图片展示组件',
    tags: ['布局', '组件', '性能'],
    createdAt: '2024-01-10',
    views: 723,
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400'
  },
];

const allTags = ['前端', '设计', '动画', '工具', '创意', '实验', '组件', '效果', 'CSS', '3D', 'Canvas'];

export function useIdeas() {
  const [ideas, setIdeas] = useState<Idea[]>(() => {
    // 清除localStorage中的数据，确保使用最新的mock数据
    try {
      localStorage.removeItem('ideas');
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
    return mockIdeas;
  });
  const [filters, setFilters] = useState<IdeaFilters>({
    search: '',
    tags: [],
    category: ''
  });
  const [loading] = useState(false);

  // Rebuild ephemeral preview URLs from persisted HTML content
  useEffect(() => {
    setIdeas(prev => prev.map(idea => {
      const htmlFile = idea.files?.find(f => f.type === 'html' && f.content);
      if (htmlFile?.content) {
        try {
          const blob = new Blob([htmlFile.content], { type: 'text/html' });
          const url = URL.createObjectURL(blob);
          return { ...idea, previewUrl: url };
        } catch {
          return idea;
        }
      }
      return idea;
    }));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('ideas', JSON.stringify(ideas));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [ideas]);

  const filteredIdeas = useMemo(() => {
    return ideas.filter(idea => {
      const matchesSearch = !filters.search || 
        idea.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        idea.description.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchesTags = !filters.tags?.length ||
        filters.tags.some(tag => idea.tags.includes(tag));
      
      return matchesSearch && matchesTags;
    });
  }, [ideas, filters]);

  const popularTags = useMemo(() => {
    const tagCounts = new Map<string, number>();
    ideas.forEach(idea => {
      idea.tags.forEach(tag => {
        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
      });
    });
    return Array.from(tagCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([tag]) => tag);
  }, [ideas]);

  const stats = useMemo(() => ({
    totalIdeas: ideas.length,
    totalTags: allTags.length,
    totalViews: ideas.reduce((sum, idea) => sum + idea.views, 0),
    activeUsers: 128
  }), [ideas]);

  const addIdea = (input: Omit<Idea, 'id' | 'views' | 'createdAt'> & Partial<Pick<Idea, 'thumbnail' | 'previewUrl'>>) => {
    const id = String(Date.now());
    const createdAt = new Date().toISOString().slice(0, 10);
    const views = 0;
    const next: Idea = {
      id,
      title: input.title,
      description: input.description,
      tags: input.tags,
      category: input.category,
      author: input.author,
      authorId: input.authorId,
      createdAt,
      updatedAt: input.updatedAt,
      likes: input.likes,
      views,
      isPublic: input.isPublic ?? true,
      thumbnail: input.thumbnail,
      files: input.files,
      previewUrl: input.previewUrl,
      status: input.status ?? 'published'
    };
    setIdeas(prev => [next, ...prev]);
    return next;
  };

  return {
    ideas: filteredIdeas,
    allIdeas: ideas,
    filters,
    setFilters,
    loading,
    popularTags,
    allTags,
    stats,
    addIdea
  };
}
