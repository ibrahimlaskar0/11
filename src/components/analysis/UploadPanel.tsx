"use client";

import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Image, Video, X, File, AlertCircle } from 'lucide-react';
import Button from '@/components/ui/Button';

interface UploadPanelProps {
  onFileSelect: (file: File) => void;
  onAnalyze: () => void;
  onClear: () => void;
  selectedFile: File | null;
  isAnalyzing: boolean;
  acceptedTypes?: 'image' | 'video' | 'both';
}

export default function UploadPanel({
  onFileSelect,
  onAnalyze,
  onClear,
  selectedFile,
  isAnalyzing,
  acceptedTypes = 'both',
}: UploadPanelProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const acceptedFormats = {
    image: '.jpg,.jpeg,.png,.webp,.gif,.bmp',
    video: '.mp4,.webm,.mov,.avi,.mkv',
    both: '.jpg,.jpeg,.png,.webp,.gif,.bmp,.mp4,.webm,.mov,.avi,.mkv',
  };

  const formatLabels = {
    image: 'JPG, PNG, WebP, GIF, BMP',
    video: 'MP4, WebM, MOV, AVI, MKV',
    both: 'JPG, PNG, WebP, MP4, WebM, MOV',
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const validateFile = (file: File): boolean => {
    const maxSize = 100 * 1024 * 1024; // 100MB
    if (file.size > maxSize) {
      setError('File size must be less than 100MB');
      return false;
    }

    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');

    if (acceptedTypes === 'image' && !isImage) {
      setError('Please upload an image file');
      return false;
    }

    if (acceptedTypes === 'video' && !isVideo) {
      setError('Please upload a video file');
      return false;
    }

    if (acceptedTypes === 'both' && !isImage && !isVideo) {
      setError('Please upload an image or video file');
      return false;
    }

    return true;
  };

  const processFile = (file: File) => {
    setError(null);
    if (!validateFile(file)) return;

    onFileSelect(file);

    // Create preview
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(file);
    } else if (file.type.startsWith('video/')) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  }, [acceptedTypes]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleClear = () => {
    setPreview(null);
    setError(null);
    onClear();
  };

  const isImage = selectedFile?.type.startsWith('image/');
  const isVideo = selectedFile?.type.startsWith('video/');

  return (
    <div className="glass-panel p-6">
      <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
        <Upload className="w-5 h-5 text-primary" />
        Upload Media
      </h2>

      <AnimatePresence mode="wait">
        {!selectedFile ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`
                drop-zone relative rounded-xl p-12 text-center cursor-pointer
                transition-all duration-300
                ${isDragging ? 'active border-primary bg-primary/5' : ''}
              `}
            >
              <input
                type="file"
                accept={acceptedFormats[acceptedTypes]}
                onChange={handleFileInput}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />

              <motion.div
                animate={isDragging ? { scale: 1.1 } : { scale: 1 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                  {acceptedTypes === 'video' ? (
                    <Video className="w-8 h-8 text-primary" />
                  ) : acceptedTypes === 'image' ? (
                    <Image className="w-8 h-8 text-primary" />
                  ) : (
                    <Upload className="w-8 h-8 text-primary" />
                  )}
                </div>

                <p className="text-white font-medium mb-2">
                  {isDragging ? 'Drop your file here' : 'Drag & drop or click to upload'}
                </p>
                <p className="text-gray-400 text-sm">
                  Supported formats: {formatLabels[acceptedTypes]}
                </p>
                <p className="text-gray-500 text-xs mt-2">Max file size: 100MB</p>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="relative rounded-xl overflow-hidden bg-gray-900">
              {/* Preview */}
              <div className="aspect-video flex items-center justify-center bg-black/50">
                {isImage && preview && (
                  <img
                    src={preview}
                    alt="Preview"
                    className="max-w-full max-h-full object-contain"
                  />
                )}
                {isVideo && preview && (
                  <video
                    src={preview}
                    controls
                    className="max-w-full max-h-full"
                  />
                )}
              </div>

              {/* Clear button */}
              <button
                onClick={handleClear}
                disabled={isAnalyzing}
                className="absolute top-4 right-4 p-2 rounded-lg bg-black/50 hover:bg-black/70 transition-colors disabled:opacity-50"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* File info */}
              <div className="p-4 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    {isImage ? (
                      <Image className="w-5 h-5 text-primary" />
                    ) : (
                      <Video className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">
                      {selectedFile.name}
                    </p>
                    <p className="text-gray-400 text-sm">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 rounded-lg bg-danger/10 border border-danger/20 flex items-center gap-2"
        >
          <AlertCircle className="w-5 h-5 text-danger flex-shrink-0" />
          <p className="text-danger text-sm">{error}</p>
        </motion.div>
      )}

      {/* Actions */}
      <div className="mt-6 flex gap-4">
        <Button
          onClick={onAnalyze}
          disabled={!selectedFile || isAnalyzing}
          variant="primary"
          className="flex-1"
        >
          {isAnalyzing ? 'Analyzing...' : 'Run Analysis'}
        </Button>
        <Button
          onClick={handleClear}
          disabled={!selectedFile || isAnalyzing}
          variant="ghost"
        >
          Clear
        </Button>
      </div>
    </div>
  );
}
