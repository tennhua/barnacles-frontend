import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card3D } from './Card3D';
import type { Idea } from '@/types/idea';

interface CardGalaxyProps {
  ideas: Idea[];
}

export function CardGalaxy({ ideas }: CardGalaxyProps) {
  const navigate = useNavigate();

  // Generate positions in a spherical/spiral galaxy pattern
  const positions = useMemo(() => {
    return ideas.map((_, index) => {
      const total = ideas.length;
      const goldenAngle = Math.PI * (3 - Math.sqrt(5)); // Golden angle for nice distribution
      
      const t = index / total;
      const angle = index * goldenAngle;
      const radius = 4 + t * 12; // Spiral outward
      
      // Create a 3D spiral galaxy shape
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = (Math.random() - 0.5) * 4 + Math.sin(angle * 2) * 2; // Wavy height
      
      return [x, y, z] as [number, number, number];
    });
  }, [ideas]);

  return (
    <group>
      {ideas.map((idea, index) => (
        <Card3D
          key={idea.id}
          idea={idea}
          position={positions[index]}
          onClick={() => navigate(`/ideas/${idea.id}`)}
        />
      ))}
      
      {/* Central glow */}
      <pointLight position={[0, 0, 0]} intensity={2} color="#4466ff" distance={20} />
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="#4466ff" transparent opacity={0.6} />
      </mesh>
      
      {/* Outer ambient lights */}
      <pointLight position={[15, 5, 15]} intensity={0.5} color="#ff4488" distance={30} />
      <pointLight position={[-15, -5, -15]} intensity={0.5} color="#44ff88" distance={30} />
    </group>
  );
}
