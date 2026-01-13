import { useRef, useMemo, useState, useCallback } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { PlanetLabel } from './PlanetLabel';
import { StarCard } from './StarCard';
import { ShootingStar } from './ShootingStar';
import { FreezeEffect } from './FreezeEffect';

interface PlanetConfig {
  name: string;
  radius: number;
  distance: number;
  color: string;
  orbitSpeed: number;
  rotationSpeed: number;
  atmosphere?: string;
  atmosphereOpacity?: number;
  rings?: { inner: number; outer: number; color: string; opacity: number }[];
  tilt?: number;
  hasMoon?: boolean;
  stripes?: string[];
}

const PLANETS: PlanetConfig[] = [
  { 
    name: '水星', 
    radius: 0.15, 
    distance: 2.5, 
    color: '#8c8c8c', 
    orbitSpeed: 4.7, 
    rotationSpeed: 0.5,
    stripes: ['#a0a0a0', '#7a7a7a', '#8c8c8c']
  },
  { 
    name: '金星', 
    radius: 0.25, 
    distance: 3.5, 
    color: '#e8cda0', 
    orbitSpeed: 3.5, 
    rotationSpeed: -0.3,
    atmosphere: '#f5e6c8',
    atmosphereOpacity: 0.4,
    stripes: ['#e8cda0', '#d4b896', '#c9a882']
  },
  { 
    name: '地球', 
    radius: 0.28, 
    distance: 4.5, 
    color: '#4a90d9', 
    orbitSpeed: 3.0, 
    rotationSpeed: 1.0,
    atmosphere: '#88ccff',
    atmosphereOpacity: 0.3,
    hasMoon: true,
    tilt: 23.5
  },
  { 
    name: '火星', 
    radius: 0.2, 
    distance: 5.5, 
    color: '#c1440e', 
    orbitSpeed: 2.4, 
    rotationSpeed: 0.97,
    atmosphere: '#ffaa88',
    atmosphereOpacity: 0.15,
    stripes: ['#c1440e', '#a83a0c', '#8b3008']
  },
  { 
    name: '木星', 
    radius: 0.7, 
    distance: 7.5, 
    color: '#d4a574', 
    orbitSpeed: 1.3, 
    rotationSpeed: 2.4,
    stripes: ['#d4a574', '#c49464', '#e8c8a8', '#b08050', '#d4a574', '#a07040']
  },
  { 
    name: '土星', 
    radius: 0.6, 
    distance: 10, 
    color: '#f4d59e', 
    orbitSpeed: 0.97, 
    rotationSpeed: 2.2,
    tilt: 26.7,
    rings: [
      { inner: 1.2, outer: 1.5, color: '#a89070', opacity: 0.6 },
      { inner: 1.55, outer: 1.8, color: '#c9b896', opacity: 0.8 },
      { inner: 1.85, outer: 2.2, color: '#d4c4a8', opacity: 0.5 },
    ],
    stripes: ['#f4d59e', '#e8c88e', '#dcc080', '#f0d090']
  },
  { 
    name: '天王星', 
    radius: 0.4, 
    distance: 12.5, 
    color: '#b5e3e3', 
    orbitSpeed: 0.68, 
    rotationSpeed: -1.4,
    tilt: 97.8,
    atmosphere: '#c8f0f0',
    atmosphereOpacity: 0.25,
    rings: [
      { inner: 1.3, outer: 1.4, color: '#8ab4b4', opacity: 0.3 },
    ]
  },
  { 
    name: '海王星', 
    radius: 0.38, 
    distance: 14.5, 
    color: '#4b70dd', 
    orbitSpeed: 0.54, 
    rotationSpeed: 1.5,
    atmosphere: '#6688ff',
    atmosphereOpacity: 0.3,
    stripes: ['#4b70dd', '#3a5fc8', '#5a80ed']
  },
];

// Mock ideas for star cards
const IDEAS = [
  { id: '1', title: '流体粒子动画', description: '基于Canvas的流体粒子效果' },
  { id: '2', title: '3D卡片翻转效果', description: 'CSS 3D变换实现的卡片交互' },
  { id: '3', title: '声音可视化器', description: '实时音频频谱分析与可视化' },
  { id: '4', title: '磁吸悬浮按钮', description: '具有磁性吸附效果的按钮' },
  { id: '5', title: '渐变色文字生成器', description: '动态生成渐变色文字工具' },
  { id: '6', title: '无限滚动瀑布流', description: '智能布局的瀑布流组件' },
];

// Moon component for Earth
function Moon() {
  const moonRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y = state.clock.elapsedTime * 2;
    }
    if (moonRef.current) {
      moonRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={orbitRef}>
      <mesh ref={moonRef} position={[0.6, 0, 0]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial
          color="#c8c8c8"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.58, 0.62, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// Striped planet texture using canvas
function useStripedTexture(stripes: string[], segments: number = 8) {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d')!;
    
    const stripeHeight = canvas.height / segments;
    for (let i = 0; i < segments; i++) {
      ctx.fillStyle = stripes[i % stripes.length];
      ctx.fillRect(0, i * stripeHeight, canvas.width, stripeHeight);
      ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.1})`;
      ctx.fillRect(0, i * stripeHeight, canvas.width, stripeHeight);
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  }, [stripes, segments]);
}

interface PlanetProps {
  config: PlanetConfig;
  startAngle: number;
  isPaused: boolean;
  speedMultiplier: number;
  showLabels: boolean;
  onClick: (name: string) => void;
}

function Planet({ config, startAngle, isPaused, speedMultiplier, showLabels, onClick }: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const planetRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);
  const pausedAngle = useRef<number | null>(null);
  const [hovered, setHovered] = useState(false);
  
  const stripedTexture = useStripedTexture(config.stripes || [config.color], 12);
  const tiltRad = ((config.tilt || 0) * Math.PI) / 180;

  useFrame((state) => {
    if (groupRef.current) {
      let angle: number;
      if (isPaused) {
        if (pausedAngle.current === null) {
          pausedAngle.current = startAngle + state.clock.elapsedTime * config.orbitSpeed * 0.1 * speedMultiplier;
        }
        angle = pausedAngle.current;
      } else {
        pausedAngle.current = null;
        angle = startAngle + state.clock.elapsedTime * config.orbitSpeed * 0.1 * speedMultiplier;
      }
      groupRef.current.position.x = Math.cos(angle) * config.distance;
      groupRef.current.position.z = Math.sin(angle) * config.distance;
    }
    if (planetRef.current && !isPaused) {
      planetRef.current.rotation.y += config.rotationSpeed * 0.01 * speedMultiplier;
    }
    if (atmosphereRef.current && !isPaused) {
      atmosphereRef.current.rotation.y += config.rotationSpeed * 0.005 * speedMultiplier;
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onClick(config.name);
  };

  return (
    <group ref={groupRef}>
      <group rotation={[tiltRad, 0, 0]}>
        {/* Planet core - clickable */}
        <mesh 
          ref={planetRef}
          onClick={handleClick}
          onPointerOver={() => {
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'auto';
          }}
        >
          <sphereGeometry args={[config.radius, 64, 64]} />
          <meshStandardMaterial
            map={stripedTexture}
            metalness={0.1}
            roughness={0.7}
            emissive={hovered ? config.color : '#000000'}
            emissiveIntensity={hovered ? 0.3 : 0}
          />
        </mesh>

        {/* Atmosphere glow */}
        {config.atmosphere && (
          <mesh ref={atmosphereRef} scale={1.08}>
            <sphereGeometry args={[config.radius, 32, 32]} />
            <meshBasicMaterial
              color={config.atmosphere}
              transparent
              opacity={config.atmosphereOpacity || 0.2}
              side={THREE.BackSide}
            />
          </mesh>
        )}

        {/* Outer atmosphere haze */}
        {config.atmosphere && (
          <mesh scale={1.15}>
            <sphereGeometry args={[config.radius, 32, 32]} />
            <meshBasicMaterial
              color={config.atmosphere}
              transparent
              opacity={(config.atmosphereOpacity || 0.2) * 0.3}
              side={THREE.BackSide}
            />
          </mesh>
        )}

        {/* Rings */}
        {config.rings?.map((ring, index) => (
          <mesh key={index} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[config.radius * ring.inner, config.radius * ring.outer, 128]} />
            <meshStandardMaterial
              color={ring.color}
              side={THREE.DoubleSide}
              transparent
              opacity={ring.opacity}
              metalness={0.3}
              roughness={0.7}
            />
          </mesh>
        ))}

        {/* Moon for Earth */}
        {config.hasMoon && <Moon />}
        
        {/* Show label */}
        {showLabels && <PlanetLabel name={config.name} action="" />}
      </group>

      {/* Hover glow */}
      {hovered && (
        <mesh>
          <sphereGeometry args={[config.radius * 1.3, 16, 16]} />
          <meshBasicMaterial color={config.color} transparent opacity={0.15} />
        </mesh>
      )}

      <pointLight intensity={0.05} color={config.color} distance={2} />
    </group>
  );
}

function OrbitPath({ distance }: { distance: number }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[distance - 0.015, distance + 0.015, 128]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.12} side={THREE.DoubleSide} />
    </mesh>
  );
}

interface SunProps {
  onClick: () => void;
  isPaused: boolean;
  speedMultiplier: number;
}

function Sun({ onClick, isPaused, speedMultiplier }: SunProps) {
  const sunRef = useRef<THREE.Mesh>(null);
  const coronaRef = useRef<THREE.Mesh>(null);
  const flareRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!isPaused) {
      if (sunRef.current) {
        sunRef.current.rotation.y += 0.002 * speedMultiplier;
        const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.02;
        sunRef.current.scale.setScalar(scale);
      }
      if (coronaRef.current) {
        coronaRef.current.rotation.z += 0.001 * speedMultiplier;
        const scale = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.05;
        coronaRef.current.scale.setScalar(scale);
      }
      if (flareRef.current) {
        flareRef.current.rotation.z = state.clock.elapsedTime * 0.1 * speedMultiplier;
      }
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onClick();
  };

  return (
    <group>
      {/* Sun core - clickable */}
      <mesh 
        ref={sunRef}
        onClick={handleClick}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshStandardMaterial
          color="#fff5e0"
          emissive="#ff9500"
          emissiveIntensity={hovered ? 3.5 : 2.5}
        />
      </mesh>

      {/* Inner corona */}
      <mesh ref={coronaRef}>
        <sphereGeometry args={[1.35, 32, 32]} />
        <meshBasicMaterial 
          color="#ffcc00" 
          transparent 
          opacity={0.4}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Middle glow */}
      <mesh>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial color="#ffaa00" transparent opacity={0.25} />
      </mesh>

      {/* Outer glow */}
      <mesh>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshBasicMaterial color="#ff8800" transparent opacity={0.12} />
      </mesh>

      {/* Corona flares */}
      <group ref={flareRef}>
        {[...Array(8)].map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const length = 0.3 + Math.random() * 0.4;
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * 1.4,
                Math.sin(angle) * 1.4,
                0
              ]}
              rotation={[0, 0, angle]}
            >
              <planeGeometry args={[length, 0.08]} />
              <meshBasicMaterial 
                color="#ffcc44" 
                transparent 
                opacity={0.5}
                side={THREE.DoubleSide}
              />
            </mesh>
          );
        })}
      </group>

      {/* Volumetric light effect */}
      <mesh>
        <sphereGeometry args={[2.2, 32, 32]} />
        <meshBasicMaterial color="#ff6600" transparent opacity={0.05} />
      </mesh>

      {/* Sun lights */}
      <pointLight intensity={4} color="#ffd700" distance={35} decay={2} />
      <pointLight intensity={2} color="#ff8c00" distance={25} decay={2} />
      <pointLight intensity={1} color="#ffffff" distance={50} decay={2} />
    </group>
  );
}

interface SolarSystemProps {
  isPaused: boolean;
  onPausedChange: (paused: boolean) => void;
  onNavigate: (path: string) => void;
}

export function SolarSystem({ isPaused, onPausedChange, onNavigate }: SolarSystemProps) {
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [showLabels, setShowLabels] = useState(false);
  const [showCards, setShowCards] = useState(false);
  const [shootingStarKey, setShootingStarKey] = useState<number | null>(null);

  const handleSunClick = useCallback(() => {
    onNavigate('/');
  }, [onNavigate]);

  const handlePlanetClick = useCallback((name: string) => {
    switch (name) {
      case '水星':
        setShowLabels(prev => !prev);
        break;
      case '金星':
        onPausedChange(!isPaused);
        break;
      case '地球':
        setShowCards(prev => !prev);
        break;
      case '火星':
        setShootingStarKey(Date.now());
        break;
      case '木星':
        setSpeedMultiplier(prev => Math.min(prev + 0.25, 1.5));
        break;
      case '土星':
        setSpeedMultiplier(prev => Math.max(prev - 0.25, 0.1));
        break;
      case '天王星':
        // Reset all
        onPausedChange(false);
        setSpeedMultiplier(1);
        setShowLabels(false);
        setShowCards(false);
        setShootingStarKey(null);
        break;
      case '海王星':
        onNavigate('/upload');
        break;
    }
  }, [isPaused, onNavigate, onPausedChange]);

  // Generate card positions floating outside the solar system
  const cardPositions = useMemo(() => {
    return IDEAS.map((_, i) => {
      const angle = (i / IDEAS.length) * Math.PI * 2;
      const distance = 16 + (i % 2 === 0 ? 1.5 : 0); // Outside Neptune's orbit (~15)
      const y = (i % 3 - 1) * 1.5;
      return [
        Math.cos(angle) * distance,
        y,
        Math.sin(angle) * distance
      ] as [number, number, number];
    });
  }, []);

  return (
    <group>
      {/* Sun at center */}
      <Sun 
        onClick={handleSunClick} 
        isPaused={isPaused} 
        speedMultiplier={speedMultiplier} 
      />

      {/* Orbit paths */}
      {PLANETS.map((planet) => (
        <OrbitPath key={`orbit-${planet.name}`} distance={planet.distance} />
      ))}

      {/* Planets */}
      {PLANETS.map((planet, index) => (
        <Planet
          key={planet.name}
          config={planet}
          startAngle={(index / PLANETS.length) * Math.PI * 2}
          isPaused={isPaused}
          speedMultiplier={speedMultiplier}
          showLabels={showLabels}
          onClick={handlePlanetClick}
        />
      ))}

      {/* Star cards (shown when Earth is clicked) */}
      {showCards && IDEAS.map((idea, index) => (
        <StarCard 
          key={idea.id} 
          idea={idea} 
          position={cardPositions[index]} 
          onNavigate={onNavigate}
        />
      ))}

      {/* Shooting star (triggered by Mars click) */}
      {shootingStarKey && (
        <ShootingStar 
          key={shootingStarKey}
          onComplete={() => setShootingStarKey(null)} 
        />
      )}

      {/* Freeze effect (triggered by Venus click) */}
      <FreezeEffect isActive={isPaused} />
    </group>
  );
}
