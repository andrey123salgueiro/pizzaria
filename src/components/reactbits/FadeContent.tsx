import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface FadeContentProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FadeContent({ children, delay = 0, className = '' }: FadeContentProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
