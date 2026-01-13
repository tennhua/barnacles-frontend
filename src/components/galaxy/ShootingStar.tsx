import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ShootingStarProps {
  onComplete: () => void;
}

export function ShootingStar({ onComplete }: ShootingStarProps) {
  const ref = useRef<THREE.Group>(null);
  const startTime = useRef(Date.now());
  const duration = 2000; // 2 seconds
  
  // Random start position at edge of view
  const startPos = useRef({
    x: (Math.random() - 0.5) * 30,
    y: 8 + Math.random() * 5,
    z: (Math.random() - 0.5) * 20
  });
  
  // Direction towards center-ish
  const direction = useRef({
    x: -startPos.current.x * 0.5 + (Math.random() - 0.5) * 10,
    y: -15,
    z: -startPos.current.z * 0.5
  });

  useFrame(() => {
    if (!ref.current) return;
    
    const elapsed = Date.now() - startTime.current;
    const progress = elapsed / duration;
    
    if (progress >= 1) {
      onComplete();
      return;
    }
    
    ref.current.position.x = startPos.current.x + direction.current.x * progress;
    ref.current.position.y = startPos.current.y + direction.current.y * progress;
    ref.current.position.z = startPos.current.z + direction.current.z * progress;
    
    // Fade out near end
    const opacity = progress < 0.7 ? 1 : 1 - (progress - 0.7) / 0.3;
    ref.current.children.forEach((child) => {
      if ((child as THREE.Mesh).material) {
        ((child as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = opacity;
      }
    });
  });

  return (
    <group ref={ref} position={[startPos.current.x, startPos.current.y, startPos.current.z]}>
      {/* Star head */}
      <mesh>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={1} />
      </mesh>
      
      {/* Tail */}
      {[...Array(10)].map((_, i) => {
        const scale = 1 - i * 0.08;
        const offset = i * 0.15;
        return (
          <mesh key={i} position={[offset * 0.3, offset, offset * 0.2]}>
            <sphereGeometry args={[0.05 * scale, 6, 6]} />
            <meshBasicMaterial 
              color="#88ccff" 
              transparent 
              opacity={0.8 - i * 0.07}
            />
          </mesh>
        );
      })}
    </group>
  );
}
