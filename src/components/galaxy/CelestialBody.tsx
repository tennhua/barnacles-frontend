import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface CelestialBodyData {
  id: string;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  radius: number;
  color: string;
  type: 'planet' | 'asteroid' | 'comet';
  mass: number;
}

interface CelestialBodyProps {
  data: CelestialBodyData;
  onDestroy: (id: string) => void;
  onCollision: (id: string, otherId: string) => void;
  allBodies: CelestialBodyData[];
}

export function CelestialBody({ data, onDestroy, onCollision, allBodies }: CelestialBodyProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [isExploding, setIsExploding] = useState(false);
  const [explosionProgress, setExplosionProgress] = useState(0);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!meshRef.current || isExploding) return;

    // Update position based on velocity
    data.position.add(data.velocity.clone().multiplyScalar(delta));
    meshRef.current.position.copy(data.position);

    // Rotation animation
    meshRef.current.rotation.y += delta * (data.type === 'asteroid' ? 2 : 0.5);
    meshRef.current.rotation.x += delta * (data.type === 'asteroid' ? 0.5 : 0.1);

    // Check collisions with other bodies
    for (const other of allBodies) {
      if (other.id === data.id) continue;
      const distance = data.position.distanceTo(other.position);
      const minDistance = data.radius + other.radius;
      
      if (distance < minDistance) {
        onCollision(data.id, other.id);
      }
    }

    // Boundary check - wrap around or bounce
    const boundary = 30;
    if (Math.abs(data.position.x) > boundary) data.velocity.x *= -0.8;
    if (Math.abs(data.position.y) > boundary) data.velocity.y *= -0.8;
    if (Math.abs(data.position.z) > boundary) data.velocity.z *= -0.8;
  });

  // Explosion animation
  useEffect(() => {
    if (isExploding) {
      const interval = setInterval(() => {
        setExplosionProgress((prev) => {
          if (prev >= 1) {
            clearInterval(interval);
            onDestroy(data.id);
            return prev;
          }
          return prev + 0.05;
        });
      }, 16);
      return () => clearInterval(interval);
    }
  }, [isExploding, data.id, onDestroy]);

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (!isExploding) {
      setIsExploding(true);
    }
  };
  if (isExploding) {
    return (
      <group position={data.position}>
        {/* Explosion particles */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const spread = explosionProgress * 3;
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * spread,
                Math.sin(angle * 2) * spread * 0.5,
                Math.sin(angle) * spread,
              ]}
              scale={Math.max(0, 1 - explosionProgress) * data.radius * 0.3}
            >
              <sphereGeometry args={[1, 8, 8]} />
              <meshStandardMaterial
                color={data.color}
                emissive={data.color}
                emissiveIntensity={2 * (1 - explosionProgress)}
                transparent
                opacity={1 - explosionProgress}
              />
            </mesh>
          );
        })}
        {/* Central flash */}
        <pointLight
          intensity={10 * (1 - explosionProgress)}
          color={data.color}
          distance={5}
        />
      </group>
    );
  }

  return (
    <mesh
      ref={meshRef}
      position={data.position}
      onClick={handleClick}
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
      {data.type === 'asteroid' ? (
        <icosahedronGeometry args={[data.radius, 0]} />
      ) : data.type === 'comet' ? (
        <coneGeometry args={[data.radius, data.radius * 2, 8]} />
      ) : (
        <sphereGeometry args={[data.radius, 16, 16]} />
      )}
      <meshStandardMaterial
        color={hovered ? '#ffffff' : data.color}
        emissive={data.color}
        emissiveIntensity={hovered ? 0.8 : 0.3}
        metalness={data.type === 'asteroid' ? 0.8 : 0.2}
        roughness={data.type === 'asteroid' ? 0.6 : 0.3}
      />
      {/* Glow effect */}
      {(hovered || data.type === 'comet') && (
        <pointLight intensity={hovered ? 2 : 0.5} color={data.color} distance={3} />
      )}
    </mesh>
  );
}
