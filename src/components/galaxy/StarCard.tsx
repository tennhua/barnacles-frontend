import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface StarCardProps {
  idea: {
    id: string;
    title: string;
    description: string;
  };
  position: [number, number, number];
  onNavigate: (path: string) => void;
}

export function StarCard({ idea, position, onNavigate }: StarCardProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Breathing glow effect
      const breathe = Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.3 + 0.7;
      const material = meshRef.current.material as THREE.MeshStandardMaterial;
      material.opacity = breathe;
      material.emissiveIntensity = breathe * 0.8;
    }
    
    // Gentle floating animation
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5 + position[0]) * 0.2;
    }
  });

  const handleClick = () => {
    onNavigate(`/ideas/${idea.id}`);
  };

  return (
    <group ref={groupRef} position={position}>
      {/* Main card - rectangular shape */}
      <mesh 
        ref={meshRef} 
        onClick={handleClick}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'auto'}
      >
        <boxGeometry args={[1.2, 0.8, 0.05]} />
        <meshStandardMaterial
          color="#4a90d9"
          emissive="#2563eb"
          emissiveIntensity={0.5}
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Card border glow */}
      <mesh scale={[1.05, 1.05, 1]}>
        <boxGeometry args={[1.2, 0.8, 0.02]} />
        <meshBasicMaterial
          color="#60a5fa"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Label */}
      <Html
        position={[0, 0, 0.1]}
        center
        style={{
          pointerEvents: 'none',
          whiteSpace: 'nowrap'
        }}
      >
        <div className="text-center px-2 py-1" style={{ width: '100px' }}>
          <div className="font-bold text-xs text-blue-100 truncate">{idea.title}</div>
          <div className="text-[9px] text-blue-200/70 truncate">{idea.description}</div>
        </div>
      </Html>
    </group>
  );
}
