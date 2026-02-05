"use client";

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ProbabilityMeterProps {
  value: number;
  size?: number;
  label?: string;
}

export default function ProbabilityMeter({
  value,
  size = 200,
  label = "AI-Generated Probability",
}: ProbabilityMeterProps) {
  const [animatedValue, setAnimatedValue] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedValue(value), 100);
    return () => clearTimeout(timer);
  }, [value]);

  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedValue / 100) * circumference;

  // Color based on probability
  const getColor = (prob: number) => {
    if (prob < 30) return '#2DFF7A'; // Safe green
    if (prob < 60) return '#FFB84D'; // Warning orange
    return '#FF4D4D'; // Danger red
  };

  const color = getColor(value);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background circle */}
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={strokeWidth}
          />
          {/* Animated progress circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{
              filter: `drop-shadow(0 0 10px ${color})`,
            }}
          />
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            key={value}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold"
            style={{ color }}
          >
            {animatedValue.toFixed(0)}%
          </motion.span>
          <span className="text-sm text-gray-400 mt-1">Probability</span>
        </div>
        
        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{
            boxShadow: [
              `0 0 20px ${color}33`,
              `0 0 40px ${color}66`,
              `0 0 20px ${color}33`,
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
      
      <p className="mt-4 text-lg font-medium text-gray-300">{label}</p>
      
      {/* Risk indicator */}
      <div className="flex items-center gap-2 mt-2">
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: color }}
        />
        <span className="text-sm" style={{ color }}>
          {value < 30 ? 'Likely Authentic' : value < 60 ? 'Uncertain' : 'Likely AI-Generated'}
        </span>
      </div>
    </div>
  );
}
