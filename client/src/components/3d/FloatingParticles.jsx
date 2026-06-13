import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils';

export default function FloatingParticles({
  count = 30,
  className,
  color = 'primary',
}) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        size: Math.random() * 6 + 2,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        duration: Math.random() * 10 + 15,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.4 + 0.1,
      })),
    [count]
  );

  const colorClasses = {
    primary: 'bg-primary-500/30',
    purple: 'bg-purple-500/30',
    cyan: 'bg-cyan-500/30',
    mixed: '',
  };

  const getParticleColor = (index) => {
    if (color !== 'mixed') return colorClasses[color];
    const colors = ['bg-primary-500/30', 'bg-purple-500/30', 'bg-cyan-500/30'];
    return colors[index % colors.length];
  };

  return (
    <div className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={cn('absolute rounded-full blur-sm', getParticleColor(particle.id))}
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.left,
            top: particle.top,
            opacity: particle.opacity,
          }}
          animate={{
            y: [0, -30, 0, 20, 0],
            x: [0, 15, -10, 5, 0],
            scale: [1, 1.2, 0.9, 1.1, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="absolute top-1/2 right-1/3 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: '4s' }}
      />
    </div>
  );
}
