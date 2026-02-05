"use client";

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Grid, Waves, Sun, Shapes, MessageSquare } from 'lucide-react';
import UploadPanel from '@/components/analysis/UploadPanel';
import AnalysisProgress from '@/components/analysis/AnalysisProgress';
import ResultsPanel, { AnalysisResult } from '@/components/analysis/ResultsPanel';
import VideoAnalysisPanel from '@/components/analysis/VideoAnalysisPanel';
import DemoMode from '@/components/analysis/DemoMode';
import GlassCard from '@/components/ui/GlassCard';

type AnalysisState = 'idle' | 'analyzing' | 'complete';

// Generate mock frame data
const generateFrameData = () => {
  return Array.from({ length: 100 }, (_, i) => ({
    frame: i + 1,
    probability: Math.random() * 40 + (i > 30 && i < 60 ? 40 : 10),
    suspicious: i > 35 && i < 55,
  }));
};

// Mock video analysis function
const mockVideoAnalysis = (): Promise<{
  result: AnalysisResult;
  frameData: ReturnType<typeof generateFrameData>;
  lipSyncScore: number;
  blinkRate: number;
  facialMotionScore: number;
}> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const probability = Math.floor(Math.random() * 40) + 45;
      resolve({
        result: {
          probability,
          confidence: probability > 70 ? 'high' : probability > 40 ? 'medium' : 'low',
          verdict: probability > 60 ? 'likely-ai' : probability > 40 ? 'uncertain' : 'likely-real',
          signals: [
            { name: "Texture Consistency", score: Math.floor(Math.random() * 40) + 50, icon: <Grid className="w-5 h-5" />, description: "Analyzes micro-texture patterns" },
            { name: "Frequency Artifacts", score: Math.floor(Math.random() * 50) + 40, icon: <Waves className="w-5 h-5" />, description: "Detects spectral anomalies" },
            { name: "Lighting Physics", score: Math.floor(Math.random() * 30) + 20, icon: <Sun className="w-5 h-5" />, description: "Validates light consistency" },
            { name: "Geometry & Symmetry", score: Math.floor(Math.random() * 40) + 30, icon: <Shapes className="w-5 h-5" />, description: "Checks geometric perfection" },
            { name: "Semantic Anomalies", score: Math.floor(Math.random() * 35) + 25, icon: <MessageSquare className="w-5 h-5" />, description: "Identifies logical inconsistencies" },
          ],
          summary: "Video analysis detected potential deepfake indicators including temporal inconsistencies in facial movements, lip-sync discrepancies, and unnatural blink patterns. Frame-by-frame analysis shows elevated manipulation probability between frames 35-55.",
        },
        frameData: generateFrameData(),
        lipSyncScore: Math.floor(Math.random() * 30) + 60,
        blinkRate: Math.floor(Math.random() * 40) + 50,
        facialMotionScore: Math.floor(Math.random() * 35) + 55,
      });
    }, 5000);
  });
};

export default function VideoAnalysisPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [analysisState, setAnalysisState] = useState<AnalysisState>('idle');
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('preprocess');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [mediaUrl, setMediaUrl] = useState<string>('');
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [videoData, setVideoData] = useState<{
    frameData: ReturnType<typeof generateFrameData>;
    lipSyncScore: number;
    blinkRate: number;
    facialMotionScore: number;
  } | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'temporal'>('overview');

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file);
    setAnalysisState('idle');
    setResult(null);
    setShowHeatmap(false);
    setVideoData(null);
    
    if (file.type.startsWith('video/')) {
      setMediaUrl(URL.createObjectURL(file));
    }
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!selectedFile) return;

    setAnalysisState('analyzing');
    setProgress(0);
    setCurrentStep('preprocess');

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 12;
        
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
    }, 350);

    const analysisResult = await mockVideoAnalysis();
    
    clearInterval(progressInterval);
    setProgress(100);
    setResult(analysisResult.result);
    setVideoData({
      frameData: analysisResult.frameData,
      lipSyncScore: analysisResult.lipSyncScore,
      blinkRate: analysisResult.blinkRate,
      facialMotionScore: analysisResult.facialMotionScore,
    });
    setAnalysisState('complete');
  }, [selectedFile]);

  const handleClear = useCallback(() => {
    setSelectedFile(null);
    setAnalysisState('idle');
    setProgress(0);
    setResult(null);
    setMediaUrl('');
    setShowHeatmap(false);
    setVideoData(null);
  }, []);

  const handleLoadSample = useCallback((type: 'real-image' | 'ai-image' | 'deepfake-video') => {
    // For demo purposes
    const mockFile = new File([''], 'sample-video.mp4', { type: 'video/mp4' });
    setSelectedFile(mockFile);
    setMediaUrl('');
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
            Video <span className="text-gradient-primary">Analysis</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Upload a video for deepfake detection with temporal analysis, lip-sync verification, and frame-by-frame examination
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
              acceptedTypes="video"
            />
            
            <DemoMode
              onLoadSample={handleLoadSample}
              isActive={demoMode}
              onToggle={() => setDemoMode(!demoMode)}
            />

            {/* Video-specific info */}
            <GlassCard>
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Video className="w-5 h-5 text-primary" />
                Video Analysis Features
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Frame-by-frame manipulation detection
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  Lip-sync confidence scoring
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-safe" />
                  Blink rate analysis
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-danger" />
                  Facial motion tracking
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                  Temporal consistency graphs
                </li>
              </ul>
            </GlassCard>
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
                    <Video className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">No Video Selected</h3>
                  <p className="text-gray-400">
                    Upload a video to begin deepfake analysis with temporal examination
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
                    {mediaUrl ? (
                      <video
                        src={mediaUrl}
                        controls
                        className="max-w-full max-h-full"
                      />
                    ) : (
                      <div className="text-center text-gray-500">
                        <Video className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p>Video preview will appear here</p>
                      </div>
                    )}
                  </div>
                  <p className="text-gray-400 text-center mt-4">
                    Click "Run Analysis" to start deepfake detection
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

              {analysisState === 'complete' && result && videoData && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Tab navigation */}
                  <div className="flex gap-2 p-1 glass-panel">
                    <button
                      onClick={() => setActiveTab('overview')}
                      className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                        activeTab === 'overview' 
                          ? 'bg-primary text-white' 
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      Overview & Signals
                    </button>
                    <button
                      onClick={() => setActiveTab('temporal')}
                      className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                        activeTab === 'temporal' 
                          ? 'bg-primary text-white' 
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      Temporal Analysis
                    </button>
                  </div>

                  {activeTab === 'overview' ? (
                    <ResultsPanel
                      result={result}
                      mediaUrl={mediaUrl}
                      mediaType="video"
                      onShowHeatmap={() => setShowHeatmap(!showHeatmap)}
                      showingHeatmap={showHeatmap}
                    />
                  ) : (
                    <VideoAnalysisPanel
                      videoUrl={mediaUrl}
                      frameData={videoData.frameData}
                      lipSyncScore={videoData.lipSyncScore}
                      blinkRate={videoData.blinkRate}
                      facialMotionScore={videoData.facialMotionScore}
                      temporalConsistency={videoData.frameData}
                    />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
