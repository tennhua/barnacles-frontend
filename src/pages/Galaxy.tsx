import { Suspense, useState, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SolarSystem } from '@/components/galaxy/SolarSystem';

export default function Galaxy() {
  const [isPaused, setIsPaused] = useState(false);
  const navigate = useNavigate();

  const handlePausedChange = useCallback((paused: boolean) => {
    setIsPaused(paused);
  }, []);

  return (
    <div className="w-full h-screen relative overflow-hidden bg-black">

      <Canvas
        camera={{ position: [0, 5, 20], fov: 60 }}
        className="absolute inset-0 z-10"
        onCreated={({ gl }) => {
          gl.domElement.style.pointerEvents = 'auto';
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={0.6} />
          <pointLight position={[-10, -10, -10]} intensity={0.3} />
          
          {/* Stars in the background */}
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          {/* Solar System at center */}
          <SolarSystem isPaused={isPaused} onPausedChange={handlePausedChange} onNavigate={navigate} />

          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={5}
            maxDistance={50}
            autoRotate={!isPaused}
            autoRotateSpeed={0.3}
            rotateSpeed={0.5}
            zoomSpeed={1.2}
            panSpeed={0.8}
            target={[0, 0, 0]}
          />
        </Suspense>
      </Canvas>

      {/* UI Overlay - Top */}
      <div className="absolute top-4 left-4 z-20 pointer-events-auto">
        <Button asChild variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10">
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回首页
          </Link>
        </Button>
      </div>

      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none">
        <div className="flex items-center gap-2 justify-center mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <h1 className="text-2xl font-bold text-white">3D 太阳系</h1>
          <Sparkles className="w-5 h-5 text-primary" />
        </div>
        <p className="text-sm text-white/60">
          点击星球触发效果 • 拖拽旋转 • 滚轮缩放
        </p>
      </div>

      {/* Help overlay */}
      <div className="absolute bottom-4 right-4 z-20 pointer-events-none">
        <div className="glass rounded-lg px-4 py-3 text-white/60 text-xs space-y-1">
          <p>☀️ 太阳 - 返回首页</p>
          <p>☿️ 水星 - 显示说明</p>
          <p>♀️ 金星 - 暂停/继续</p>
          <p>🌍 地球 - 显示想法卡片</p>
          <p>♂️ 火星 - 流星效果</p>
          <p>♃ 木星 - 加速旋转</p>
          <p>♄ 土星 - 减速旋转</p>
          <p>⛢ 天王星 - 重置效果</p>
          <p>♆ 海王星 - 上传想法</p>
        </div>
      </div>
    </div>
  );
}
