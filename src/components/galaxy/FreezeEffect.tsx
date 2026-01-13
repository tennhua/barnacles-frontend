import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FreezeEffectProps {
  isActive: boolean;
}

export function FreezeEffect({ isActive }: FreezeEffectProps) {
  const particlesRef = useRef<THREE.Points>(null);
  const opacityRef = useRef(0);
  
  // Create frozen particles
  const { positions, velocities, sizes } = useMemo(() => {
    const count = 200;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // Spread particles in a sphere around the solar system
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 3 + Math.random() * 12;
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      
      // Random slow drift velocities
      velocities[i * 3] = (Math.random() - 0.5) * 0.01;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.01;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
      
      sizes[i] = 0.05 + Math.random() * 0.1;
    }
    
    return { positions, velocities, sizes };
  }, []);

  useFrame((_, delta) => {
    if (!particlesRef.current) return;
    
    const material = particlesRef.current.material as THREE.PointsMaterial;
    
    // Smooth opacity transition
    const targetOpacity = isActive ? 0.8 : 0;
    opacityRef.current += (targetOpacity - opacityRef.current) * delta * 3;
    material.opacity = opacityRef.current;
    
    // Only animate particles when visible
    if (opacityRef.current > 0.01) {
      const posArray = particlesRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < posArray.length / 3; i++) {
        // Very slow drift when frozen
        posArray[i * 3] += velocities[i * 3] * (isActive ? 0.1 : 1);
        posArray[i * 3 + 1] += velocities[i * 3 + 1] * (isActive ? 0.1 : 1);
        posArray[i * 3 + 2] += velocities[i * 3 + 2] * (isActive ? 0.1 : 1);
      }
      
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Ice/frost particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={sizes.length}
            array={sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          color="#a8d8ff"
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
      
      {/* Glowing frost ring effect */}
      <mesh rotation={[Math.PI / 2, 0, 0]} visible={isActive}>
        <ringGeometry args={[0.5, 18, 64]} />
        <meshBasicMaterial
          color="#88ccff"
          transparent
          opacity={isActive ? 0.1 : 0}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Outer frost glow */}
      <mesh visible={isActive}>
        <sphereGeometry args={[18, 32, 32]} />
        <meshBasicMaterial
          color="#6699cc"
          transparent
          opacity={isActive ? 0.05 : 0}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
