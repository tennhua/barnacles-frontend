import { Link } from 'react-router-dom';
import { Tag as TagIcon, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useIdeas } from '@/hooks/useIdeas';

const Tags = () => {
  const { allIdeas, popularTags } = useIdeas();

  const getTagCount = (tag: string) => {
    return allIdeas.filter(idea => idea.tags.includes(tag)).length;
  };

  const getTagSize = (count: number) => {
    if (count >= 5) return 'text-2xl px-6 py-3';
    if (count >= 3) return 'text-xl px-5 py-2.5';
    if (count >= 2) return 'text-lg px-4 py-2';
    return 'text-base px-3 py-1.5';
  };

  const getTagVariant = (count: number): 'default' | 'secondary' | 'outline' => {
    if (count >= 4) return 'default';
    if (count >= 2) return 'secondary';
    return 'outline';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        
        <div className="relative container px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <TagIcon className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">分类浏览</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            探索<span className="gradient-text">标签</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            按标签浏览想法
          </p>
        </div>
      </div>

      {/* Tags Cloud */}
      <div className="container px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center items-center">
            {popularTags.map((tag, i) => {
              const count = getTagCount(tag);
              const variant = getTagVariant(count);
              
              return (
                <Link key={tag} to={`/ideas?tag=${tag}`}>
                  <Badge
                    variant={variant}
                    className={`${getTagSize(count)} cursor-pointer transition-all hover:scale-110 hover:shadow-lg animate-scale-in ${
                      variant === 'default' ? 'primary-gradient text-primary-foreground border-0' : ''
                    }`}
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    {tag}
                    <span className="ml-2 opacity-70">({count})</span>
                  </Badge>
                </Link>
              );
            })}
          </div>

          {/* Empty State */}
          {popularTags.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">暂无标签</h3>
              <p className="text-muted-foreground">上传想法后标签将自动生成</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tags;
