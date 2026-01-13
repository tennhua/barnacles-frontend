import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Calendar, Zap } from 'lucide-react';
import ElectricBorderCard, { ElectricVariant } from '@/components/ElectricBorderCard';
import type { Idea } from '@/types/idea';

interface IdeaCardProps {
  idea: Idea;
  index: number;
  variant?: 'default' | 'featured' | 'compact';
}

// Cycle through color variants based on index
const getVariant = (index: number): ElectricVariant => {
  const variants: ElectricVariant[] = ['silver', 'gold', 'blue', 'purple'];
  return variants[index % variants.length];
};

export function IdeaCard({ idea, index, variant = 'default' }: IdeaCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePosition({ x, y });
  };

  const rotateX = isHovered ? (mousePosition.y - 0.5) * -10 : 0;
  const rotateY = isHovered ? (mousePosition.x - 0.5) * 10 : 0;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric'
    });
  };

  const electricVariant = getVariant(index);

  if (variant === 'featured') {
    // 为前两张卡片设置特殊路由
    const getRoute = () => {
      if (index === 0) return '/home';
      if (index === 1) return '/animation';
      return `/ideas/${idea.id}`;
    };

    return (
      <Link to={getRoute()}>
        <div
          ref={cardRef}
          className="group relative cursor-pointer"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            animationDelay: `${index * 0.1}s`,
            transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${isHovered ? 1.02 : 1})`,
            transition: 'transform 0.3s ease'
          }}
        >
          <ElectricBorderCard 
            variant={electricVariant} 
            width="100%" 
            height="400px"
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 rounded-[22px] overflow-hidden"
              style={{
                backgroundImage: `url(${idea.thumbnail})`,
                transform: isHovered ? 'scale(1.1)' : 'scale(1)'
              }}
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent rounded-[22px]" />
            
            {/* Content */}
            <ElectricBorderCard.Top className="justify-end z-10">
              <div className="flex gap-2 mb-3 flex-wrap">
                {idea.tags.slice(0, 3).map(tag => (
                  <ElectricBorderCard.Badge key={tag}>
                    {tag}
                  </ElectricBorderCard.Badge>
                ))}
              </div>
              
              <ElectricBorderCard.Title className="mb-2">
                {idea.title}
              </ElectricBorderCard.Title>
              
              <ElectricBorderCard.Description className="line-clamp-2 mb-4">
                {idea.description}
              </ElectricBorderCard.Description>
              
              <div className="flex items-center gap-4 text-sm text-white/60">
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {idea.views.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {formatDate(idea.createdAt)}
                </span>
              </div>
            </ElectricBorderCard.Top>
            
            {/* Corner Accent */}
            <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center group-hover:animate-pulse z-10">
              <Zap className="w-4 h-4 text-white/80" />
            </div>
          </ElectricBorderCard>
        </div>
      </Link>
    );
  }

  // Default card variant with electric border
  return (
    <Link to={`/ideas/${idea.id}`}>
      <div
        ref={cardRef}
        className="group relative cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          animationDelay: `${index * 0.1}s`,
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: 'transform 0.3s ease'
        }}
      >
        <ElectricBorderCard 
          variant={electricVariant} 
          width="100%" 
          height="320px"
          className="electric-compact"
        >
          {/* Image */}
          <div className="absolute inset-0 rounded-[14px] overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500"
              style={{
                backgroundImage: `url(${idea.thumbnail})`,
                transform: isHovered ? 'scale(1.1)' : 'scale(1)'
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />
          </div>
          
          {/* Content */}
          <ElectricBorderCard.Top className="justify-end z-10">
            <div className="flex gap-2 mb-2 flex-wrap">
              {idea.tags.slice(0, 2).map(tag => (
                <ElectricBorderCard.Badge key={tag}>
                  {tag}
                </ElectricBorderCard.Badge>
              ))}
            </div>
            
            <ElectricBorderCard.Title>
              {idea.title}
            </ElectricBorderCard.Title>
            
            <ElectricBorderCard.Description className="line-clamp-2 mt-2">
              {idea.description}
            </ElectricBorderCard.Description>
            
            <div className="flex items-center justify-between text-xs text-white/50 mt-3">
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                {idea.views.toLocaleString()}
              </span>
              <span>{formatDate(idea.createdAt)}</span>
            </div>
          </ElectricBorderCard.Top>
        </ElectricBorderCard>
      </div>
    </Link>
  );
}
