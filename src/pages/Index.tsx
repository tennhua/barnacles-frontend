import { Link } from 'react-router-dom';
import { Compass, Zap, Eye, Tag, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { IdeaCard } from '@/components/ideas/IdeaCard';
import ParticlesBackground from '@/components/ParticlesBackground';
import TextRotate from '@/components/TextRotate';
import { useIdeas } from '@/hooks/useIdeas';
import heroBackground from '@/assets/images/hero-background.webp';
const ROTATING_WORDS = ['灵感', '创意', '想法', '思考'];
const Index = () => {
  const {
    allIdeas,
    popularTags,
    stats
  } = useIdeas();
  const featuredIdeas = allIdeas.slice(0, 2);
  return <div className="min-h-screen bg-background relative overflow-hidden">
      <ParticlesBackground title="" subtitle="" className="!absolute !h-full" />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        {/* Background Image with transparency for particle visibility */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40" style={{
        backgroundImage: `url(${heroBackground})`
      }} />
        <div className="absolute inset-0 bg-background/70" />
        
        
        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-8 w-32 h-32 border border-foreground/10 rounded-full animate-pulse" style={{
        animationDuration: '3s'
      }} />
        <div className="absolute top-1/3 left-16 w-20 h-20 border border-foreground/5 rounded-full animate-pulse" style={{
        animationDuration: '4s',
        animationDelay: '1s'
      }} />
        <div className="absolute bottom-1/4 right-12 w-40 h-40 border border-foreground/10 rounded-full animate-pulse" style={{
        animationDuration: '3.5s'
      }} />
        <div className="absolute bottom-1/3 right-20 w-24 h-24 border border-foreground/5 rounded-full animate-pulse" style={{
        animationDuration: '4.5s',
        animationDelay: '0.5s'
      }} />
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-foreground/20 rounded-full animate-ping" style={{
        animationDuration: '2s'
      }} />
        <div className="absolute top-2/3 right-1/4 w-1.5 h-1.5 bg-foreground/15 rounded-full animate-ping" style={{
        animationDuration: '2.5s',
        animationDelay: '0.7s'
      }} />
        
        <div className="max-w-3xl mx-auto text-center relative z-10 animate-fade-in-hero">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-foreground/10 backdrop-blur-md border border-foreground/20 text-sm font-medium mb-8 mt-12 animate-fade-in-badge">
            <span className="w-2 h-2 bg-primary rounded-full mr-2 animate-pulse"></span>
            <span className="text-foreground/80">记录灵感的数字海洋</span>
          </div>
          
          {/* Heading with Text Rotation */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6 animate-fade-in-heading">
            <span className="text-foreground">记录每一个</span>
            <br />
            <span className="inline-flex items-center justify-center flex-wrap gap-2 mt-4 sm:mt-6 md:mt-8">
              <span className="text-foreground">即兴</span>
              <span className="px-2 sm:px-2 md:px-3 bg-foreground text-background overflow-hidden py-1 sm:py-1 md:py-2 rounded-lg shadow-lg">
                <TextRotate words={ROTATING_WORDS} interval={3000} />
              </span>
            </span>
          </h1>
          
          {/* Subheading */}
          <p className="text-base sm:text-xl md:text-2xl text-muted-foreground text-balance max-w-sm sm:max-w-3xl mx-auto mb-8 sm:mb-12 leading-relaxed px-4 sm:px-0 animate-fade-in-subheading font-light">
            藤壶是一个个人即兴想法展示平台，让您的创意想法像藤壶一样附着在数字世界的礁石上
          </p>
          
          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 sm:mb-12 animate-fade-in-buttons">
            <Button asChild size="lg" className="bg-foreground text-background rounded-full px-8 py-4 text-lg font-medium transition-all duration-300 hover:bg-foreground/90 hover:scale-105 hover:shadow-lg group">
              <Link to="/galaxy">
                进入3D星系
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-8 py-4 text-lg font-medium border-border hover:bg-accent transition-all duration-200 hover:scale-105 group bg-transparent">
              <Link to="/ideas">
                <Compass className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                探索想法
              </Link>
            </Button>
          </div>
          
        </div>
        
        {/* Scroll Indicator removed to缩短页面纵向占用 */}
      </section>

    
      {/* Combined: Stats + Featured */}
      <section className="py-6 relative z-10">
        <div className="container px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[{
            icon: Zap,
            value: stats.totalIdeas,
            label: '总想法数',
            color: 'primary'
          }, {
            icon: Tag,
            value: stats.totalTags,
            label: '标签数量',
            color: 'chart-1'
          }, {
            icon: Eye,
            value: stats.totalViews.toLocaleString(),
            label: '总浏览量',
            color: 'chart-2'
          }, {
            icon: Users,
            value: stats.activeUsers,
            label: '活跃用户',
            color: 'chart-3'
          }].map((stat, i) => <div key={stat.label} className="relative group p-4 rounded-xl bg-card border border-border/50 text-center transition-all animate-scale-in" style={{
            animationDelay: `${i * 0.1}s`
          }}>
                <stat.icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>)}
          </div>
          <div className="text-center mb-8">
            <h2 className="text-2xl mb-3 font-extralight font-mono md:text-xl">
              精选<span className="gradient-text text-[#e2dfdf]">想法</span>
            </h2>
            <p className="max-w-lg mx-auto text-sm font-mono font-extralight text-center text-[#8897bf]">发现有趣的即兴创意</p>
          </div>
          
          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Featured large card */}
            {featuredIdeas[0] && <div className="md:col-span-2 lg:col-span-2">
                <IdeaCard idea={featuredIdeas[0]} index={0} variant="featured" />
              </div>}
            
            {/* Regular card */}
            {featuredIdeas[1] && <div className="md:col-span-1 lg:col-span-1">
                <IdeaCard idea={featuredIdeas[1]} index={1} variant="featured" />
              </div>}
          </div>
          
          <div className="text-center mt-6">
            <Button asChild variant="outline" size="lg" className="hover:scale-105 transition-transform">
              <Link to="/ideas">
                查看更多想法
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Tags Section */}
      <section className="py-6 relative z-10 bg-card/50">
        <div className="container px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              热门<span className="gradient-text">标签</span>
            </h2>
            <p className="text-muted-foreground text-sm">探索不同主题的创意想法</p>
          </div>
          <div className="overflow-x-auto">
            <div className="flex gap-3 whitespace-nowrap max-w-full">
              {popularTags.map((tag, i) => (
                <Link key={tag} to={`/ideas?tag=${tag}`}>
                  <Badge
                    variant="outline"
                    className="px-3 py-1.5 text-sm cursor-pointer hover:bg-primary hover:text-primary-foreground transition-all"
                    style={{ transitionDuration: '150ms' }}
                  >
                    {tag}
                  </Badge>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-6 relative z-10">
        <div className="container px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              准备好分享你的<span className="gradient-text">灵感</span>了吗？
            </h2>
            <p className="text-muted-foreground mb-6 text-sm">
              让你的创意想法像藤壶一样，永久附着在数字世界中
            </p>
            <Button asChild size="lg" className="primary-gradient text-primary-foreground border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <Link to="/upload">
                <Zap className="w-5 h-5 mr-2" />
                立即上传
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>;
};
export default Index;
