import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { useIdeas } from '@/hooks/useIdeas';
import { EnhancedUpload } from '@/components/EnhancedUpload';

const POPULAR_TAGS = ['前端', '设计', '动画', '工具', '创意', '实验', '组件', '效果'];

interface UploadResult {
  id: string;
  previewUrl: string;
  files: Array<{
    name: string;
    type: 'html' | 'css' | 'js' | 'image' | 'other';
    size: number;
    isEntry: boolean;
  }>;
  entryFile: string;
  uploadTime: string;
}

const IdeaUpload = () => {
  const navigate = useNavigate();
  const { addIdea } = useIdeas();
  const [form, setForm] = useState({
    title: '',
    description: '',
    tags: [] as string[],
  });
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleTagToggle = (tag: string) => {
    setForm(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  const handleUploadSuccess = (result: UploadResult) => {
    setUploadResult(result);
    toast.success('文件上传成功');
  };

  const handleUploadError = (error: string) => {
    toast.error(`上传失败: ${error}`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.title || !form.description) {
      toast.error('请填写标题和描述');
      return;
    }

    if (!uploadResult) {
      toast.error('请先上传项目文件');
      return;
    }

    setUploading(true);
    
    try {
      const created = addIdea({
        title: form.title,
        description: form.description,
        tags: form.tags,
        thumbnail: '/images/placeholder.txt',
        files: uploadResult.files.map(file => ({
          id: `file-${file.name}`,
          name: file.name,
          type: file.type,
          size: file.size,
          url: '',
          content: '',
          isEntry: file.isEntry
        })),
        previewUrl: uploadResult.previewUrl
      });

      toast.success('想法上传成功');
      navigate(`/ideas/${created.id}`);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '上传失败';
      toast.error(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        
        <div className="relative container px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">分享你的灵感</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            上传<span className="gradient-text">想法</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            分享您的即兴创意想法
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="container px-6 py-12">
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-8">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-base">标题</Label>
            <Input
              id="title"
              placeholder="请输入想法标题"
              value={form.title}
              onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
              maxLength={50}
              className="bg-card border-border/50"
            />
            <p className="text-xs text-muted-foreground text-right">{form.title.length}/50</p>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-base">描述</Label>
            <Textarea
              id="description"
              placeholder="请描述您的想法"
              value={form.description}
              onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
              maxLength={200}
              rows={4}
              className="bg-card border-border/50 resize-none"
            />
            <p className="text-xs text-muted-foreground text-right">{form.description.length}/200</p>
          </div>

          {/* Tags */}
          <div className="space-y-3">
            <Label className="text-base">标签</Label>
            <div className="flex flex-wrap gap-2">
              {POPULAR_TAGS.map(tag => (
                <Badge
                  key={tag}
                  variant={form.tags.includes(tag) ? 'default' : 'outline'}
                  className={`cursor-pointer transition-all hover:scale-105 ${
                    form.tags.includes(tag) ? 'primary-gradient text-primary-foreground border-0' : ''
                  }`}
                  onClick={() => handleTagToggle(tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* File Upload */}
          <div className="space-y-3">
            <Label className="text-base">项目文件</Label>
            <EnhancedUpload
              onUploadSuccess={handleUploadSuccess}
              onUploadError={handleUploadError}
              maxFiles={10}
              accept=".html,.css,.js,.zip,.jpg,.jpeg,.png,.gif,.webp,.svg"
            />
          </div>

          {/* Submit */}
          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              disabled={uploading}
              className="flex-1 primary-gradient text-primary-foreground border-0"
            >
              {uploading ? '上传中...' : '上传想法'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
            >
              取消
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default IdeaUpload;
