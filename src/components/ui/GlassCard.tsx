"use client";

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'primary' | 'secondary' | 'danger' | 'safe' | 'none';
}

export default function GlassCard({
  children,
  className = '',
  hover = false,
  glow = 'none',
}: GlassCardProps) {
  const glowStyles = {
    primary: 'hover:shadow-primary/20',
    secondary: 'hover:shadow-secondary/20',
    danger: 'hover:shadow-danger/20',
    safe: 'hover:shadow-safe/20',
    none: '',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      className={`
        glass-panel p-6
        ${hover ? 'card-hover cursor-pointer' : ''}
        ${glowStyles[glow]}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
