import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, Upload, Tag, Sparkles, Zap, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { cn } from '@/lib/utils';
import { useState, useEffect, useRef } from 'react';
import { useElectricEffect } from '@/hooks/useElectricEffect';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Dialog, DialogContent, DialogTrigger } from './ui/dialog';

const navItems = [
  { to: '/', label: '首页', icon: Home },
  { to: '/galaxy', label: '3D星系', icon: Sparkles },
  { to: '/ideas', label: '探索', icon: Compass },
  { to: '/upload', label: '上传', icon: Upload },
  { to: '/tags', label: '标签', icon: Tag },
];

export function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const { isElectricEnabled, toggleElectricEffect } = useElectricEffect();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Update scrolled state for background effect
      setScrolled(currentScrollY > 50);
      
      // Update visibility based on scroll direction
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        // Scrolling down & past threshold
        setVisible(false);
      } else {
        // Scrolling up
        setVisible(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 w-full z-50 px-0 py-3 animate-fade-in-nav transition-all duration-300",
        scrolled 
          ? "bg-background/80 backdrop-blur-xl shadow-md border-b border-border/20" 
          : "bg-background/60 border-b border-border/10",
        visible 
          ? "translate-y-0 opacity-100" 
          : "-translate-y-20 opacity-0"
      )}
    >
      <div className="max-w-5xl mx-auto px-3">
        <div className="rounded-full bg-card/60 backdrop-blur-xl border border-border/30 shadow-lg px-4 py-2.5">
          <div className="flex items-center justify-between gap-3">
            <nav className="hidden md:flex items-center gap-3">
              {navItems.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-200",
                    location.pathname === to
                      ? "bg-primary/12 text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{label}</span>
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Link to="/" className="flex items-center gap-3 group">
                <span className="text-2xl transition-transform duration-300 group-hover:scale-110">🪸</span>
                <span className="text-xl font-bold gradient-text">藤壶</span>
              </Link>
              <Sheet>
                <SheetTrigger asChild className="md:hidden">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full w-10 h-10 transition-all hover:bg-muted/40"
                  >
                    <Menu className="w-5 h-5" />
                    <span className="sr-only">打开菜单</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-8">
                      <Link to="/" className="flex items-center gap-2 group">
                        <span className="text-2xl">🪸</span>
                        <span className="text-xl font-bold gradient-text">藤壶</span>
                      </Link>
                    </div>
                    <nav className="flex flex-col gap-2">
                      {navItems.map(({ to, label, icon: Icon }) => (
                        <Link
                          key={to}
                          to={to}
                          className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-lg transition-all",
                            location.pathname === to
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                          )}
                        >
                          <Icon className="w-5 h-5" />
                          <span className="text-base font-medium">{label}</span>
                        </Link>
                      ))}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleElectricEffect}
                className={cn(
                  "rounded-full w-10 h-10 transition-all",
                  isElectricEnabled 
                    ? "text-primary bg-primary/15 shadow-sm" 
                    : "text-muted-foreground hover:bg-muted/40 hover:shadow-sm"
                )}
                title={isElectricEnabled ? "关闭电流效果" : "开启电流效果"}
              >
                <Zap className={cn("h-5 w-5", isElectricEnabled && "animate-pulse")} />
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
