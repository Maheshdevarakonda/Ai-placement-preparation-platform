import { motion } from 'framer-motion';
import { cn } from '../../utils';

export default function Card({
  children,
  className,
  hover = false,
  padding = true,
  onClick,
  ...props
}) {
  const Component = hover || onClick ? motion.div : 'div';
  const motionProps = hover || onClick
    ? {
        whileHover: { y: -4, transition: { duration: 0.2 } },
        whileTap: onClick ? { scale: 0.99 } : undefined,
      }
    : {};

  return (
    <Component
      onClick={onClick}
      className={cn(
        'glass-card',
        padding && 'p-6',
        hover && 'cursor-pointer hover:shadow-2xl hover:shadow-primary-500/10 transition-shadow duration-300',
        onClick && 'cursor-pointer',
        className
      )}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  );
}
