'use client';

import { motion } from 'motion/react';
import type { FC, ReactNode } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  /** animate: play on mount; inView: play when scrolled into view */
  mode?: 'animate' | 'inView';
}

const Reveal: FC<RevealProps> = ({
  children,
  className,
  delay = 0,
  duration = 0.5,
  y = 18,
  mode = 'inView',
}) => {
  const transition = { duration, delay, ease };
  if (mode === 'animate') {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}>
        {children}
      </motion.div>
    );
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={transition}>
      {children}
    </motion.div>
  );
};

export default Reveal;
