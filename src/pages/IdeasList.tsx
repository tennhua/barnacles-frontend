import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { IdeaCard } from '@/components/ideas/IdeaCard';
import { useIdeas } from '@/hooks/useIdeas';
const IdeasList = () => {
  const {
    ideas,
    filters,
    setFilters
  } = useIdeas();
  const [searchValue, setSearchValue] = useState('');
  const handleSearch = (value: string) => {
    setSearchValue(value);
    setFilters({
      ...filters,
      search: value
    });
  };
  return <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        
        <div className="relative container px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">探索创意世界</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            idea<span className="gradient-text text-primary-foreground bg-destructive">列表</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto mb-10">
            探索所有即兴创意想法
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container px-6 py-12">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input placeholder="搜索想法..." value={searchValue} onChange={e => handleSearch(e.target.value)} className="pl-10 bg-card border-border/50" />
          </div>
          <Button asChild className="primary-gradient text-primary-foreground border-0">
            <Link to="/upload">
              <Plus className="w-5 h-5 mr-2" />
              创建新想法
            </Link>
          </Button>
        </div>

        {/* Ideas Grid */}
        {ideas.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea, i) => <IdeaCard key={idea.id} idea={idea} index={i} />)}
          </div> : <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">暂无想法</h3>
            <p className="text-muted-foreground mb-6">快来创建第一个吧！</p>
            <Button asChild className="primary-gradient text-primary-foreground border-0">
              <Link to="/upload">创建想法</Link>
            </Button>
          </div>}
      </div>
    </div>;
};
export default IdeasList;
