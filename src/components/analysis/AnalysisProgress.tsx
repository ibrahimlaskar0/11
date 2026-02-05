"use client";

import { motion } from 'framer-motion';
import { Loader2, Scan, Brain, Eye, Fingerprint, Cpu } from 'lucide-react';

interface AnalysisProgressProps {
  progress: number;
  currentStep: string;
}

const steps = [
  { icon: <Scan className="w-5 h-5" />, label: "Image Preprocessing", key: "preprocess" },
  { icon: <Eye className="w-5 h-5" />, label: "Visual Feature Extraction", key: "features" },
  { icon: <Fingerprint className="w-5 h-5" />, label: "Artifact Detection", key: "artifacts" },
  { icon: <Brain className="w-5 h-5" />, label: "Neural Analysis", key: "neural" },
  { icon: <Cpu className="w-5 h-5" />, label: "Probability Calculation", key: "probability" },
];

export default function AnalysisProgress({ progress, currentStep }: AnalysisProgressProps) {
  const currentIndex = steps.findIndex(s => s.key === currentStep);

  return (
    <div className="glass-panel p-8">
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4"
        >
          <Loader2 className="w-8 h-8 text-primary" />
        </motion.div>
        <h3 className="text-xl font-semibold text-white">Running Forensic Analysis</h3>
        <p className="text-gray-400 mt-1">Multi-layer deep inspection in progress...</p>
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-400">Progress</span>
          <span className="text-primary font-medium">{progress}%</span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-3">
        {steps.map((step, index) => {
          const isActive = index === currentIndex;
          const isComplete = index < currentIndex;
          const isPending = index > currentIndex;

          return (
            <motion.div
              key={step.key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`
                flex items-center gap-4 p-3 rounded-lg transition-all
                ${isActive ? 'bg-primary/10 border border-primary/20' : ''}
                ${isComplete ? 'opacity-60' : ''}
                ${isPending ? 'opacity-30' : ''}
              `}
            >
              <div
                className={`
                  w-10 h-10 rounded-lg flex items-center justify-center
                  ${isActive ? 'bg-primary text-white' : 'bg-gray-800 text-gray-400'}
                  ${isComplete ? 'bg-safe/20 text-safe' : ''}
                `}
              >
                {isActive ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    {step.icon}
                  </motion.div>
                ) : isComplete ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step.icon
                )}
              </div>
              <span className={`font-medium ${isActive ? 'text-white' : 'text-gray-400'}`}>
                {step.label}
              </span>
              {isActive && (
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="ml-auto text-primary text-sm"
                >
                  Processing...
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Scan animation */}
      <div className="mt-8 relative h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-primary to-transparent"
          animate={{ x: ['-100%', '500%'] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </div>
  );
}
