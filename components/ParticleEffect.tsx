
import React, { useEffect, useState, useRef } from 'react';
import { Particle } from '../types';
import { EXPLOSION_COLORS } from '../constants';

interface ParticleEffectProps {
  x: number;
  y: number;
  onComplete: () => void;
}

const ParticleEffect: React.FC<ParticleEffectProps> = ({ x, y, onComplete }) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const requestRef = useRef<number>();

  useEffect(() => {
    const initialParticles: Particle[] = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x,
      y,
      color: EXPLOSION_COLORS[Math.floor(Math.random() * EXPLOSION_COLORS.length)],
      size: Math.random() * 4 + 2,
      velocity: {
        x: (Math.random() - 0.5) * 10,
        y: (Math.random() - 0.5) * 10
      },
      life: 1.0
    }));
    setParticles(initialParticles);

    const animate = () => {
      setParticles(prev => {
        const next = prev
          .map(p => ({
            ...p,
            x: p.x + p.velocity.x,
            y: p.y + p.velocity.y,
            life: p.life - 0.02
          }))
          .filter(p => p.life > 0);
        
        if (next.length === 0) {
          onComplete();
          return [];
        }
        return next;
      });
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current!);
  }, [x, y, onComplete]);

  return (
    <>
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: p.life,
            boxShadow: `0 0 10px ${p.color}`
          }}
        />
      ))}
    </>
  );
};

export default ParticleEffect;
