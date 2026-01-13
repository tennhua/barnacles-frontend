import { useState, useCallback, useMemo } from 'react';
import * as THREE from 'three';
import { CelestialBody, CelestialBodyData } from './CelestialBody';

const COLORS = {
  planet: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9', '#fd79a8', '#a29bfe'],
  asteroid: ['#636e72', '#b2bec3', '#7f8c8d', '#95a5a6', '#8e7cc3'],
  comet: ['#00d2d3', '#54a0ff', '#5f27cd', '#48dbfb', '#ff9ff3'],
};

function generateRandomBody(id: number): CelestialBodyData {
  const types: ('planet' | 'asteroid' | 'comet')[] = ['planet', 'asteroid', 'asteroid', 'asteroid', 'comet'];
  const type = types[Math.floor(Math.random() * types.length)];
  
  const colorArray = COLORS[type];
  const color = colorArray[Math.floor(Math.random() * colorArray.length)];
  
  const radius = type === 'planet' 
    ? 0.5 + Math.random() * 0.8 
    : type === 'comet' 
      ? 0.2 + Math.random() * 0.3 
      : 0.15 + Math.random() * 0.25;

  // Position in a ring around the center, avoiding the card area
  const angle = Math.random() * Math.PI * 2;
  const distance = 18 + Math.random() * 15; // Outer ring
  
  return {
    id: `celestial-${id}`,
    position: new THREE.Vector3(
      Math.cos(angle) * distance,
      (Math.random() - 0.5) * 10,
      Math.sin(angle) * distance
    ),
    velocity: new THREE.Vector3(
      (Math.random() - 0.5) * 2,
      (Math.random() - 0.5) * 0.5,
      (Math.random() - 0.5) * 2
    ),
    radius,
    color,
    type,
    mass: radius * radius * radius,
  };
}

interface CelestialFieldProps {
  count?: number;
}

export function CelestialField({ count = 25 }: CelestialFieldProps) {
  const [bodies, setBodies] = useState<CelestialBodyData[]>(() =>
    Array.from({ length: count }, (_, i) => generateRandomBody(i))
  );

  const handleDestroy = useCallback((id: string) => {
    setBodies((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const handleCollision = useCallback((id1: string, id2: string) => {
    setBodies((prev) => {
      const body1 = prev.find((b) => b.id === id1);
      const body2 = prev.find((b) => b.id === id2);
      
      if (!body1 || !body2) return prev;

      // Elastic collision response
      const normal = body1.position.clone().sub(body2.position).normalize();
      const relativeVelocity = body1.velocity.clone().sub(body2.velocity);
      const velocityAlongNormal = relativeVelocity.dot(normal);

      // Don't resolve if velocities are separating
      if (velocityAlongNormal > 0) return prev;

      const restitution = 0.8;
      const j = -(1 + restitution) * velocityAlongNormal / (1 / body1.mass + 1 / body2.mass);

      const impulse = normal.multiplyScalar(j);
      body1.velocity.add(impulse.clone().multiplyScalar(1 / body1.mass));
      body2.velocity.sub(impulse.clone().multiplyScalar(1 / body2.mass));

      // Separate the bodies to prevent sticking
      const overlap = (body1.radius + body2.radius) - body1.position.distanceTo(body2.position);
      if (overlap > 0) {
        const separation = normal.clone().multiplyScalar(overlap / 2);
        body1.position.add(separation);
        body2.position.sub(separation);
      }

      return [...prev];
    });
  }, []);

  // Memoize bodies array for collision detection
  const bodiesForCollision = useMemo(() => bodies, [bodies]);

  return (
    <group>
      {bodies.map((body) => (
        <CelestialBody
          key={body.id}
          data={body}
          onDestroy={handleDestroy}
          onCollision={handleCollision}
          allBodies={bodiesForCollision}
        />
      ))}
    </group>
  );
}
