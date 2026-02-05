"use client";

import { motion } from 'framer-motion';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward,
  AlertTriangle,
  Eye,
  Volume2,
  Maximize,
  Mic,
  Activity
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import ProgressBar from '@/components/ui/ProgressBar';

interface FrameData {
  frame: number;
  probability: number;
  suspicious: boolean;
}

interface VideoAnalysisProps {
  videoUrl: string;
  frameData: FrameData[];
  lipSyncScore: number;
  blinkRate: number;
  facialMotionScore: number;
  temporalConsistency: FrameData[];
}

// Generate mock data if not provided
const generateMockFrameData = (): FrameData[] => {
  return Array.from({ length: 100 }, (_, i) => ({
    frame: i + 1,
    probability: Math.random() * 40 + (i > 30 && i < 60 ? 40 : 10),
    suspicious: i > 35 && i < 55,
  }));
};

export default function VideoAnalysisPanel({
  videoUrl,
  frameData = generateMockFrameData(),
  lipSyncScore = 72,
  blinkRate = 85,
  facialMotionScore = 68,
  temporalConsistency = generateMockFrameData(),
}: Partial<VideoAnalysisProps>) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const suspiciousFrames = frameData.filter(f => f.suspicious);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      const frameNum = Math.floor((videoRef.current.currentTime / videoRef.current.duration) * 100);
      setCurrentFrame(frameNum);
    }
  };

  const jumpToFrame = (frame: number) => {
    if (videoRef.current && duration > 0) {
      const time = (frame / 100) * duration;
      videoRef.current.currentTime = time;
      setCurrentFrame(frame);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Video Player */}
      <div className="glass-panel p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Eye className="w-5 h-5 text-primary" />
          Video Analysis
        </h3>

        <div className="relative rounded-xl overflow-hidden bg-black">
          {videoUrl ? (
            <video
              ref={videoRef}
              src={videoUrl}
              className="w-full aspect-video"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={() => {
                if (videoRef.current) {
                  setDuration(videoRef.current.duration);
                }
              }}
            />
          ) : (
            <div className="w-full aspect-video bg-gray-900 flex items-center justify-center">
              <p className="text-gray-500">No video loaded</p>
            </div>
          )}

          {/* Video controls */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
            {/* Timeline with markers */}
            <div className="relative mb-4">
              <div className="h-2 bg-gray-700 rounded-full">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
                />
              </div>
              {/* Suspicious frame markers */}
              {suspiciousFrames.map((frame) => (
                <button
                  key={frame.frame}
                  onClick={() => jumpToFrame(frame.frame)}
                  className="absolute top-0 w-2 h-2 -mt-0 transform -translate-x-1/2 timeline-marker"
                  style={{ left: `${frame.frame}%` }}
                  title={`Suspicious frame ${frame.frame}`}
                >
                  <div className="w-2 h-2 bg-danger rounded-full" />
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => jumpToFrame(Math.max(0, currentFrame - 10))}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <SkipBack className="w-5 h-5 text-white" />
                </button>
                <button
                  onClick={togglePlay}
                  className="p-3 bg-primary rounded-full hover:bg-primary/80 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 text-white" />
                  ) : (
                    <Play className="w-5 h-5 text-white" />
                  )}
                </button>
                <button
                  onClick={() => jumpToFrame(Math.min(100, currentFrame + 10))}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <SkipForward className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="text-white text-sm">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <Volume2 className="w-5 h-5 text-white" />
                </button>
                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <Maximize className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Suspicious frames list */}
        {suspiciousFrames.length > 0 && (
          <div className="mt-4 p-4 rounded-lg bg-danger/10 border border-danger/20">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-danger" />
              <span className="text-danger font-medium">
                {suspiciousFrames.length} Suspicious Frame Regions Detected
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {suspiciousFrames.slice(0, 10).map((frame) => (
                <button
                  key={frame.frame}
                  onClick={() => jumpToFrame(frame.frame)}
                  className="px-3 py-1 text-sm bg-danger/20 text-danger rounded-full hover:bg-danger/30 transition-colors"
                >
                  Frame {frame.frame}
                </button>
              ))}
              {suspiciousFrames.length > 10 && (
                <span className="px-3 py-1 text-sm text-gray-500">
                  +{suspiciousFrames.length - 10} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Analysis Metrics Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Lip Sync Score */}
        <GlassCard>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Mic className="w-5 h-5 text-primary" />
            </div>
            <h4 className="font-semibold text-white">Lip-Sync Confidence</h4>
          </div>
          <div className="text-3xl font-bold text-white mb-2">{lipSyncScore}%</div>
          <ProgressBar 
            value={lipSyncScore} 
            showValue={false} 
            color={lipSyncScore > 80 ? 'safe' : lipSyncScore > 50 ? 'primary' : 'danger'}
          />
          <p className="text-gray-500 text-sm mt-2">
            {lipSyncScore > 80 ? 'Audio-visual sync appears natural' : 
             lipSyncScore > 50 ? 'Some sync discrepancies detected' : 
             'Significant lip-sync anomalies'}
          </p>
        </GlassCard>

        {/* Blink Rate */}
        <GlassCard>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
              <Eye className="w-5 h-5 text-secondary" />
            </div>
            <h4 className="font-semibold text-white">Blink Rate Analysis</h4>
          </div>
          <div className="text-3xl font-bold text-white mb-2">{blinkRate}%</div>
          <ProgressBar 
            value={blinkRate} 
            showValue={false} 
            color={blinkRate > 70 ? 'safe' : blinkRate > 40 ? 'primary' : 'danger'}
          />
          <p className="text-gray-500 text-sm mt-2">
            {blinkRate > 70 ? 'Natural blink patterns detected' : 
             blinkRate > 40 ? 'Unusual blink frequency' : 
             'Abnormal or absent blinking'}
          </p>
        </GlassCard>

        {/* Facial Motion */}
        <GlassCard>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-danger/10 flex items-center justify-center">
              <Activity className="w-5 h-5 text-danger" />
            </div>
            <h4 className="font-semibold text-white">Facial Motion Score</h4>
          </div>
          <div className="text-3xl font-bold text-white mb-2">{facialMotionScore}%</div>
          <ProgressBar 
            value={facialMotionScore} 
            showValue={false} 
            color={facialMotionScore > 70 ? 'safe' : facialMotionScore > 40 ? 'primary' : 'danger'}
          />
          <p className="text-gray-500 text-sm mt-2">
            {facialMotionScore > 70 ? 'Natural facial expressions' : 
             facialMotionScore > 40 ? 'Some motion artifacts detected' : 
             'Unnatural facial movement patterns'}
          </p>
        </GlassCard>
      </div>

      {/* Temporal Consistency Graph */}
      <div className="glass-panel p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Temporal Consistency Score</h3>
        <p className="text-gray-400 text-sm mb-6">
          Frame-by-frame manipulation probability over time
        </p>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={temporalConsistency}>
              <defs>
                <linearGradient id="colorProb" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F8CFF" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4F8CFF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" />
              <XAxis 
                dataKey="frame" 
                stroke="#6B7280" 
                fontSize={12}
                tickLine={false}
              />
              <YAxis 
                stroke="#6B7280" 
                fontSize={12}
                tickLine={false}
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#111827', 
                  border: '1px solid rgba(79, 140, 255, 0.2)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#9CA3AF' }}
                itemStyle={{ color: '#4F8CFF' }}
                formatter={(value) => [`${Number(value).toFixed(1)}%`, 'Probability']}
                labelFormatter={(label) => `Frame ${label}`}
              />
              <Area
                type="monotone"
                dataKey="probability"
                stroke="#4F8CFF"
                strokeWidth={2}
                fill="url(#colorProb)"
              />
              {/* Threshold line */}
              <Line
                type="monotone"
                dataKey={() => 50}
                stroke="#FF4D4D"
                strokeDasharray="5 5"
                strokeWidth={1}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center gap-6 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-gray-400">Manipulation Probability</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 border-t-2 border-dashed border-danger" />
            <span className="text-gray-400">Threshold (50%)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
