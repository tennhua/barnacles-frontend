import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import type { Idea } from '@/types/idea';

interface Card3DProps {
  idea: Idea;
  position: [number, number, number];
  onClick: () => void;
}

export function Card3D({ idea, position, onClick }: Card3DProps) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.2;
      
      // Always face the camera (billboarding)
      meshRef.current.lookAt(state.camera.position);
      
      // Scale on hover
      const targetScale = hovered ? 1.15 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  // Generate a unique color based on idea id
  const hue = (parseInt(idea.id) * 60) % 360;
  const cardColor = `hsl(${hue}, 70%, 50%)`;
  const glowColor = `hsl(${hue}, 80%, 60%)`;

  return (
    <group
      ref={meshRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Card background with glow */}
      <RoundedBox args={[3.2, 2.2, 0.15]} radius={0.15} smoothness={4}>
        <meshStandardMaterial
          color={hovered ? glowColor : cardColor}
          metalness={0.4}
          roughness={0.3}
          emissive={cardColor}
          emissiveIntensity={hovered ? 0.5 : 0.2}
        />
      </RoundedBox>

      {/* Inner dark panel */}
      <RoundedBox args={[2.9, 1.9, 0.08]} radius={0.12} smoothness={4} position={[0, 0, 0.08]}>
        <meshStandardMaterial
          color="#0a0a15"
          metalness={0.1}
          roughness={0.9}
        />
      </RoundedBox>

      {/* HTML content overlay */}
      <Html
        transform
        occlude
        position={[0, 0, 0.15]}
        style={{
          width: '200px',
          padding: '12px',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
        center
      >
        <div className="text-center">
          <h3 className="text-white font-bold text-sm mb-1 leading-tight">
            {idea.title}
          </h3>
          <p className="text-white/60 text-xs mb-2 line-clamp-2">
            {idea.description}
          </p>
          <div className="flex flex-wrap gap-1 justify-center mb-2">
            {idea.tags.slice(0, 2).map(tag => (
              <span 
                key={tag} 
                className="text-[10px] px-1.5 py-0.5 rounded-full"
                style={{ 
                  backgroundColor: `hsla(${hue}, 70%, 50%, 0.3)`,
                  color: `hsl(${hue}, 80%, 70%)`
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="text-white/40 text-[10px]">
            👁 {idea.views}
          </div>
        </div>
      </Html>

      {/* Glow effect when hovered */}
      {hovered && (
        <pointLight position={[0, 0, 1.5]} intensity={1} color={glowColor} distance={4} />
      )}
    </group>
  );
}
