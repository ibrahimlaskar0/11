"use client";

import { useState, useCallback, useRef, useEffect } from 'react';

/**
 * Hook for handling file uploads with drag and drop
 */
export function useFileUpload(options?: {
  accept?: string[];
  maxSize?: number; // in bytes
  onError?: (error: string) => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = useCallback((file: File): boolean => {
    const { accept = [], maxSize = 100 * 1024 * 1024, onError } = options || {};
    
    if (maxSize && file.size > maxSize) {
      const error = `File size must be less than ${(maxSize / 1024 / 1024).toFixed(0)}MB`;
      setError(error);
      onError?.(error);
      return false;
    }
    
    if (accept.length > 0) {
      const fileExtension = `.${file.name.split('.').pop()?.toLowerCase()}`;
      const mimeType = file.type;
      const isAccepted = accept.some(type => 
        type === mimeType || 
        type === fileExtension ||
        (type.endsWith('/*') && mimeType.startsWith(type.slice(0, -1)))
      );
      
      if (!isAccepted) {
        const error = 'File type not supported';
        setError(error);
        onError?.(error);
        return false;
      }
    }
    
    return true;
  }, [options]);

  const handleFile = useCallback((file: File) => {
    setError(null);
    if (!validateFile(file)) return;
    
    setFile(file);
    
    // Create preview
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(file);
    } else if (file.type.startsWith('video/')) {
      setPreview(URL.createObjectURL(file));
    }
  }, [validateFile]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  }, [handleFile]);

  const handleInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  }, [handleFile]);

  const clear = useCallback(() => {
    if (preview && preview.startsWith('blob:')) {
      URL.revokeObjectURL(preview);
    }
    setFile(null);
    setPreview(null);
    setError(null);
  }, [preview]);

  return {
    file,
    preview,
    isDragging,
    error,
    handleDrag,
    handleDrop,
    handleInput,
    handleFile,
    clear,
  };
}

/**
 * Hook for simulating analysis progress
 */
export function useAnalysisProgress(steps: string[] = ['preprocess', 'features', 'artifacts', 'neural', 'probability']) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(steps[0]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const start = useCallback(() => {
    setIsAnalyzing(true);
    setProgress(0);
    setCurrentStep(steps[0]);
    
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 15;
        
        // Update step based on progress
        const stepIndex = Math.min(
          Math.floor((newProgress / 100) * steps.length),
          steps.length - 1
        );
        setCurrentStep(steps[stepIndex]);
        
        if (newProgress >= 100) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
          }
          return 100;
        }
        return newProgress;
      });
    }, 300);
  }, [steps]);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setIsAnalyzing(false);
  }, []);

  const reset = useCallback(() => {
    stop();
    setProgress(0);
    setCurrentStep(steps[0]);
  }, [stop, steps]);

  const complete = useCallback(() => {
    stop();
    setProgress(100);
    setCurrentStep(steps[steps.length - 1]);
  }, [stop, steps]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    progress,
    currentStep,
    isAnalyzing,
    start,
    stop,
    reset,
    complete,
  };
}

/**
 * Hook for managing local storage state
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
}

/**
 * Hook for debounced values
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
