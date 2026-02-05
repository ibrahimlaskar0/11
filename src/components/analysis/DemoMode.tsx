"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Beaker, Image, Video, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';

interface DemoModeProps {
  onLoadSample: (type: 'real-image' | 'ai-image' | 'deepfake-video') => void;
  isActive: boolean;
  onToggle: () => void;
}

const samples = [
  {
    type: 'real-image' as const,
    label: 'Authentic Image',
    description: 'A genuine photograph for comparison',
    icon: <Image className="w-6 h-6" />,
    color: 'text-safe',
    bgColor: 'bg-safe/10',
    borderColor: 'border-safe/20',
  },
  {
    type: 'ai-image' as const,
    label: 'AI-Generated Image',
    description: 'Image created by generative AI',
    icon: <Sparkles className="w-6 h-6" />,
    color: 'text-danger',
    bgColor: 'bg-danger/10',
    borderColor: 'border-danger/20',
  },
  {
    type: 'deepfake-video' as const,
    label: 'Deepfake Video',
    description: 'Face-swapped video sample',
    icon: <Video className="w-6 h-6" />,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    borderColor: 'border-primary/20',
  },
];

export default function DemoMode({ onLoadSample, isActive, onToggle }: DemoModeProps) {
  const [selectedSample, setSelectedSample] = useState<string | null>(null);

  const handleLoadSample = (type: 'real-image' | 'ai-image' | 'deepfake-video') => {
    setSelectedSample(type);
    onLoadSample(type);
  };

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Beaker className="w-5 h-5 text-secondary" />
          Demo Mode
        </h3>
        <button
          onClick={onToggle}
          className={`
            relative w-12 h-6 rounded-full transition-colors
            ${isActive ? 'bg-secondary' : 'bg-gray-700'}
          `}
        >
          <motion.div
            className="absolute top-1 w-4 h-4 rounded-full bg-white"
            animate={{ left: isActive ? '1.5rem' : '0.25rem' }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        </button>
      </div>

      {isActive && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-3"
        >
          <p className="text-gray-400 text-sm mb-4">
            Load pre-selected sample media to test the detection capabilities
          </p>

          {samples.map((sample) => (
            <motion.button
              key={sample.type}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleLoadSample(sample.type)}
              className={`
                w-full p-4 rounded-xl border transition-all text-left
                ${selectedSample === sample.type 
                  ? `${sample.bgColor} ${sample.borderColor}` 
                  : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                }
              `}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${sample.bgColor} flex items-center justify-center ${sample.color}`}>
                  {sample.icon}
                </div>
                <div>
                  <p className={`font-medium ${selectedSample === sample.type ? sample.color : 'text-white'}`}>
                    {sample.label}
                  </p>
                  <p className="text-gray-500 text-sm">{sample.description}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      )}
    </div>
  );
}
