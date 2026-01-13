import { Html } from '@react-three/drei';

interface PlanetLabelProps {
  name: string;
  action: string;
}

const PLANET_ACTIONS: Record<string, string> = {
  '太阳': '点击返回首页',
  '水星': '显示/隐藏操作指南',
  '金星': '暂停/继续旋转',
  '地球': '显示/隐藏想法卡片',
  '火星': '触发流星效果',
  '木星': '加速旋转 (最高1.5倍)',
  '土星': '减速旋转 (最低0.1倍)',
  '天王星': '重置所有效果',
  '海王星': '前往上传想法页面'
};

export function PlanetLabel({ name }: PlanetLabelProps) {
  return (
    <Html
      position={[0, 1.2, 0]}
      center
      style={{ pointerEvents: 'none' }}
    >
      <div className="bg-black/80 text-white text-xs px-3 py-2 rounded-lg backdrop-blur-sm border border-primary/30 animate-fade-in">
        <div className="font-bold text-primary">{name}</div>
        <div className="text-white/80 text-[11px] mt-1">{PLANET_ACTIONS[name]}</div>
      </div>
    </Html>
  );
}
