import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Eye, Tag, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useIdeas } from '@/hooks/useIdeas';

const IdeaDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { allIdeas } = useIdeas();
  
  const idea = allIdeas.find(i => i.id === id);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!idea) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-destructive/10 flex items-center justify-center">
            <span className="text-4xl">⚠️</span>
          </div>
          <h1 className="text-2xl font-bold mb-2">想法不存在</h1>
          <p className="text-muted-foreground mb-6">抱歉，您要查看的想法不存在或已被删除</p>
          <Button asChild className="primary-gradient text-primary-foreground border-0">
            <Link to="/ideas">返回想法列表</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="relative overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${idea.thumbnail})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary/90 to-background" />
        
        <div className="relative container px-6 py-20">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-8 text-secondary-foreground hover:bg-secondary-foreground/10"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            返回
          </Button>
          
          <div className="max-w-3xl">
            <div className="flex gap-2 mb-4 flex-wrap">
              {idea.tags.map(tag => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="glass text-secondary-foreground"
                >
                  <Tag className="w-3 h-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-foreground mb-4">
              {idea.title}
            </h1>
            
            <p className="text-xl text-secondary-foreground/80 mb-8">
              {idea.description}
            </p>
            
            <div className="flex items-center gap-6 text-secondary-foreground/60">
              <span className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                {formatDate(idea.createdAt)}
              </span>
              <span className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                {idea.views.toLocaleString()} 次浏览
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="container px-6 py-12">
        <div className="bg-card rounded-3xl border border-border/50 overflow-hidden shadow-lg">
          <div className="aspect-video relative bg-muted">
            {idea.previewUrl ? (
              <iframe
                src={idea.previewUrl}
                className="w-full h-full"
                sandbox="allow-scripts allow-same-origin"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground">
                <div
                  className="w-full h-full bg-cover bg-center opacity-50"
                  style={{ backgroundImage: `url(${idea.thumbnail})` }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <ExternalLink className="w-16 h-16 mb-4 opacity-50" />
                  <p className="text-lg">预览区域</p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Related Ideas */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">相关想法</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {allIdeas
              .filter(i => i.id !== idea.id)
              .slice(0, 3)
              .map((relatedIdea) => (
                <Link
                  key={relatedIdea.id}
                  to={`/ideas/${relatedIdea.id}`}
                  className="group block"
                >
                  <div className="relative h-48 rounded-2xl overflow-hidden bg-card border border-border/50">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: `url(${relatedIdea.thumbnail})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-secondary-foreground font-semibold group-hover:text-primary transition-colors">
                        {relatedIdea.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdeaDetail;
