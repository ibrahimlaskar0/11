"use client";

import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  CheckCircle, 
  Eye,
  Grid,
  Sun,
  Shapes,
  MessageSquare,
  Waves,
  Info
} from 'lucide-react';
import ProbabilityMeter from '@/components/ui/ProbabilityMeter';
import ProgressBar from '@/components/ui/ProgressBar';
import Button from '@/components/ui/Button';

export interface ForensicSignal {
  name: string;
  score: number;
  icon: React.ReactNode;
  description: string;
}

export interface AnalysisResult {
  probability: number;
  confidence: 'low' | 'medium' | 'high';
  signals: ForensicSignal[];
  verdict: 'likely-real' | 'uncertain' | 'likely-ai';
  summary: string;
}

interface ResultsPanelProps {
  result: AnalysisResult;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  onShowHeatmap: () => void;
  showingHeatmap: boolean;
}

const defaultSignals: ForensicSignal[] = [
  { 
    name: "Texture Consistency", 
    score: 0, 
    icon: <Grid className="w-5 h-5" />,
    description: "Analyzes micro-texture patterns for artificial uniformity"
  },
  { 
    name: "Frequency Artifacts", 
    score: 0, 
    icon: <Waves className="w-5 h-5" />,
    description: "Detects spectral anomalies typical of GAN generation"
  },
  { 
    name: "Lighting Physics", 
    score: 0, 
    icon: <Sun className="w-5 h-5" />,
    description: "Validates physical consistency of light and shadows"
  },
  { 
    name: "Geometry & Symmetry", 
    score: 0, 
    icon: <Shapes className="w-5 h-5" />,
    description: "Checks for unnatural geometric perfection"
  },
  { 
    name: "Semantic Anomalies", 
    score: 0, 
    icon: <MessageSquare className="w-5 h-5" />,
    description: "Identifies logical inconsistencies in image content"
  },
];

export default function ResultsPanel({
  result,
  mediaUrl,
  mediaType,
  onShowHeatmap,
  showingHeatmap,
}: ResultsPanelProps) {
  const signals = result.signals.length > 0 ? result.signals : defaultSignals;
  
  const confidenceColors = {
    low: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20',
    medium: 'text-primary bg-primary/10 border-primary/20',
    high: 'text-safe bg-safe/10 border-safe/20',
  };

  const verdictConfig = {
    'likely-real': {
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'text-safe',
      bgColor: 'bg-safe/10',
      borderColor: 'border-safe/20',
      label: 'Likely Authentic',
    },
    'uncertain': {
      icon: <Info className="w-6 h-6" />,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/20',
      label: 'Uncertain',
    },
    'likely-ai': {
      icon: <AlertTriangle className="w-6 h-6" />,
      color: 'text-danger',
      bgColor: 'bg-danger/10',
      borderColor: 'border-danger/20',
      label: 'Likely AI-Generated',
    },
  };

  const verdict = verdictConfig[result.verdict];

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Left: Media Preview */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="glass-panel p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Eye className="w-5 h-5 text-primary" />
          Media Preview
        </h3>

        <div className="relative rounded-xl overflow-hidden bg-black/50">
          <div className="aspect-video flex items-center justify-center">
            {mediaType === 'image' ? (
              <img
                src={mediaUrl}
                alt="Analyzed media"
                className="max-w-full max-h-full object-contain"
              />
            ) : (
              <video
                src={mediaUrl}
                controls
                className="max-w-full max-h-full"
              />
            )}

            {/* Heatmap overlay */}
            {showingHeatmap && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 pointer-events-none"
              >
                {/* Simulated heatmap overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-danger/30 via-transparent to-danger/20" />
                <div className="absolute top-1/4 left-1/3 w-32 h-32 bg-danger/40 rounded-full blur-xl" />
                <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-yellow-500/30 rounded-full blur-xl" />
              </motion.div>
            )}
          </div>
        </div>

        {/* Heatmap toggle */}
        <div className="mt-4">
          <Button
            onClick={onShowHeatmap}
            variant={showingHeatmap ? 'primary' : 'secondary'}
            size="sm"
            className="w-full"
          >
            {showingHeatmap ? 'Hide Artifact Map' : 'Show Artifact Map'}
          </Button>
        </div>

        {/* Disclaimer */}
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
          <p className="text-yellow-500/80 text-xs">
            ⚠️ Probabilistic assessment — not definitive proof. For research and forensic assistance use only.
          </p>
        </div>
      </motion.div>

      {/* Right: Detection Report */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        {/* Probability Score */}
        <div className="glass-panel p-6">
          <div className="flex flex-col items-center">
            <ProbabilityMeter value={result.probability} />
            
            {/* Verdict badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              className={`mt-6 flex items-center gap-2 px-4 py-2 rounded-full border ${verdict.bgColor} ${verdict.borderColor}`}
            >
              <span className={verdict.color}>{verdict.icon}</span>
              <span className={`font-medium ${verdict.color}`}>{verdict.label}</span>
            </motion.div>
          </div>
        </div>

        {/* Confidence Level */}
        <div className="glass-panel p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Confidence Level</h3>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="flex gap-1">
                {['low', 'medium', 'high'].map((level) => (
                  <div
                    key={level}
                    className={`
                      flex-1 h-3 rounded-full transition-all
                      ${result.confidence === level ? (
                        level === 'low' ? 'bg-yellow-500' :
                        level === 'medium' ? 'bg-primary' : 'bg-safe'
                      ) : 'bg-gray-800'}
                      ${['medium', 'high'].includes(result.confidence) && level === 'low' ? 'bg-gray-600' : ''}
                      ${result.confidence === 'high' && level === 'medium' ? 'bg-gray-600' : ''}
                    `}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>Low</span>
                <span>Medium</span>
                <span>High</span>
              </div>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${confidenceColors[result.confidence]}`}>
              {result.confidence.charAt(0).toUpperCase() + result.confidence.slice(1)}
            </span>
          </div>
        </div>

        {/* Forensic Signals */}
        <div className="glass-panel p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Forensic Signals Breakdown</h3>
          <div className="space-y-4">
            {signals.map((signal, index) => (
              <motion.div
                key={signal.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    {signal.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-white">{signal.name}</span>
                      <span 
                        className={`text-sm font-bold ${
                          signal.score > 70 ? 'text-danger' : 
                          signal.score > 40 ? 'text-yellow-500' : 'text-safe'
                        }`}
                      >
                        {signal.score}%
                      </span>
                    </div>
                  </div>
                </div>
                <ProgressBar 
                  value={signal.score} 
                  showValue={false}
                  size="sm"
                  color={signal.score > 70 ? 'danger' : signal.score > 40 ? 'primary' : 'safe'}
                />
                <p className="text-xs text-gray-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {signal.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="glass-panel p-6">
          <h3 className="text-lg font-semibold text-white mb-3">Analysis Summary</h3>
          <p className="text-gray-400 text-sm leading-relaxed">{result.summary}</p>
        </div>
      </motion.div>
    </div>
  );
}
