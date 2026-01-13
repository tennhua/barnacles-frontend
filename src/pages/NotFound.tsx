import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Home, ArrowLeft, Compass, Upload, Tag, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';

const NotFound = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  const suggestions = [
    { to: '/ideas', icon: Compass, label: '浏览想法列表' },
    { to: '/upload', icon: Upload, label: '上传新想法' },
    { to: '/tags', icon: Tag, label: '查看标签分类' },
  ];

  return (
    <div className="min-h-screen mesh-gradient flex items-center justify-center p-6">
      <div className="max-w-lg w-full">
        <div className="bg-card rounded-3xl p-12 shadow-2xl border border-border/50 text-center animate-scale-in">
          {/* Icon */}
          <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-destructive/10 flex items-center justify-center animate-pulse-glow">
            <span className="text-5xl">🌊</span>
          </div>
          
          {/* Error Code */}
          <h1 className="text-8xl font-bold gradient-text mb-2">404</h1>
          <h2 className="text-2xl font-semibold text-foreground mb-4">页面未找到</h2>
          
          <p className="text-muted-foreground mb-10">
            抱歉，您访问的页面不存在或已被海浪卷走。
          </p>
          
          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Button asChild className="primary-gradient text-primary-foreground border-0">
              <Link to="/">
                <Home className="w-5 h-5 mr-2" />
                返回首页
              </Link>
            </Button>
            <Button variant="outline" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-5 h-5 mr-2" />
              返回上页
            </Button>
          </div>
          
          {/* Suggestions */}
          <div className="border-t border-border pt-8">
            <h3 className="text-sm font-medium text-muted-foreground mb-4">您可能想要：</h3>
            <div className="grid grid-cols-2 gap-3">
              {suggestions.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center gap-2 p-3 rounded-xl bg-muted/50 hover:bg-primary/10 transition-colors text-sm"
                >
                  <item.icon className="w-4 h-4 text-primary" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
