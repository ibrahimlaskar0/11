"use client";

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Grid, Waves, Sun, Shapes, MessageSquare } from 'lucide-react';
import UploadPanel from '@/components/analysis/UploadPanel';
import AnalysisProgress from '@/components/analysis/AnalysisProgress';
import ResultsPanel, { AnalysisResult } from '@/components/analysis/ResultsPanel';
import DemoMode from '@/components/analysis/DemoMode';

type AnalysisState = 'idle' | 'analyzing' | 'complete';

// Mock analysis function - replace with actual API call
const mockAnalysis = (): Promise<AnalysisResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const probability = Math.floor(Math.random() * 60) + 30;
      resolve({
        probability,
        confidence: probability > 70 ? 'high' : probability > 40 ? 'medium' : 'low',
        verdict: probability > 60 ? 'likely-ai' : probability > 40 ? 'uncertain' : 'likely-real',
        signals: [
          { name: "Texture Consistency", score: Math.floor(Math.random() * 40) + 50, icon: <Grid className="w-5 h-5" />, description: "Analyzes micro-texture patterns for artificial uniformity" },
          { name: "Frequency Artifacts", score: Math.floor(Math.random() * 50) + 40, icon: <Waves className="w-5 h-5" />, description: "Detects spectral anomalies typical of GAN generation" },
          { name: "Lighting Physics", score: Math.floor(Math.random() * 30) + 20, icon: <Sun className="w-5 h-5" />, description: "Validates physical consistency of light and shadows" },
          { name: "Geometry & Symmetry", score: Math.floor(Math.random() * 40) + 30, icon: <Shapes className="w-5 h-5" />, description: "Checks for unnatural geometric perfection" },
          { name: "Semantic Anomalies", score: Math.floor(Math.random() * 35) + 25, icon: <MessageSquare className="w-5 h-5" />, description: "Identifies logical inconsistencies in image content" },
        ],
        summary: probability > 60 
          ? "Analysis indicates significant markers consistent with AI-generated imagery. Multiple frequency artifacts and texture inconsistencies were detected. The lighting physics show minor discrepancies that are often associated with generative models."
          : probability > 40
          ? "Analysis shows mixed signals. Some artifacts consistent with AI generation were detected, but the image also exhibits characteristics of authentic photographs. Additional verification is recommended."
          : "Analysis suggests this image is likely authentic. Natural texture patterns, consistent lighting physics, and minimal frequency artifacts were observed. The image appears to have genuine photographic characteristics.",
      });
    }, 4000);
  });
};

export default function AnalyzePage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [analysisState, setAnalysisState] = useState<AnalysisState>('idle');
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('preprocess');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [mediaUrl, setMediaUrl] = useState<string>('');
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [demoMode, setDemoMode] = useState(false);

  const steps = ['preprocess', 'features', 'artifacts', 'neural', 'probability'];

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file);
    setAnalysisState('idle');
    setResult(null);
    setShowHeatmap(false);
    
    // Create preview URL
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setMediaUrl(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!selectedFile) return;

    setAnalysisState('analyzing');
    setProgress(0);
    setCurrentStep('preprocess');

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 15;
        
        // Update step based on progress
        if (newProgress > 80) setCurrentStep('probability');
        else if (newProgress > 60) setCurrentStep('neural');
        else if (newProgress > 40) setCurrentStep('artifacts');
        else if (newProgress > 20) setCurrentStep('features');
        
        if (newProgress >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return newProgress;
      });
    }, 300);

    // Run analysis
    const analysisResult = await mockAnalysis();
    
    clearInterval(progressInterval);
    setProgress(100);
    setResult(analysisResult);
    setAnalysisState('complete');
  }, [selectedFile]);

  const handleClear = useCallback(() => {
    setSelectedFile(null);
    setAnalysisState('idle');
    setProgress(0);
    setResult(null);
    setMediaUrl('');
    setShowHeatmap(false);
  }, []);

  const handleLoadSample = useCallback((type: 'real-image' | 'ai-image' | 'deepfake-video') => {
    // In a real app, this would load actual sample files
    // For demo, we'll use placeholder images
    const sampleImages = {
      'real-image': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
      'ai-image': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800',
      'deepfake-video': 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800',
    };

    // Create a mock file
    const mockFile = new File([''], `sample-${type}.jpg`, { type: 'image/jpeg' });
    setSelectedFile(mockFile);
    setMediaUrl(sampleImages[type]);
    setAnalysisState('idle');
    setResult(null);
  }, []);

  return (
    <div className="min-h-screen cyber-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl sm:text-4xl font-display font-bold mb-4">
            Image <span className="text-gradient-primary">Analysis</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Upload an image to analyze for AI-generated content and manipulation artifacts
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left sidebar */}
          <div className="space-y-6">
            <UploadPanel
              onFileSelect={handleFileSelect}
              onAnalyze={handleAnalyze}
              onClear={handleClear}
              selectedFile={selectedFile}
              isAnalyzing={analysisState === 'analyzing'}
              acceptedTypes="image"
            />
            
            <DemoMode
              onLoadSample={handleLoadSample}
              isActive={demoMode}
              onToggle={() => setDemoMode(!demoMode)}
            />
          </div>

          {/* Main content area */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {analysisState === 'idle' && !selectedFile && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-panel p-12 text-center"
                >
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <svg className="w-12 h-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">No Image Selected</h3>
                  <p className="text-gray-400">
                    Upload an image or try a demo sample to begin forensic analysis
                  </p>
                </motion.div>
              )}

              {analysisState === 'idle' && selectedFile && (
                <motion.div
                  key="ready"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-panel p-6"
                >
                  <h3 className="text-lg font-semibold text-white mb-4">Ready to Analyze</h3>
                  <div className="aspect-video rounded-xl overflow-hidden bg-black/50 flex items-center justify-center">
                    {mediaUrl && (
                      <img
                        src={mediaUrl}
                        alt="Selected"
                        className="max-w-full max-h-full object-contain"
                      />
                    )}
                  </div>
                  <p className="text-gray-400 text-center mt-4">
                    Click "Run Analysis" to start forensic examination
                  </p>
                </motion.div>
              )}

              {analysisState === 'analyzing' && (
                <motion.div
                  key="analyzing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <AnalysisProgress progress={progress} currentStep={currentStep} />
                </motion.div>
              )}

              {analysisState === 'complete' && result && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <ResultsPanel
                    result={result}
                    mediaUrl={mediaUrl}
                    mediaType="image"
                    onShowHeatmap={() => setShowHeatmap(!showHeatmap)}
                    showingHeatmap={showHeatmap}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
