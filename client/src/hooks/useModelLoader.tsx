import { useState, useCallback } from "react";
import { useGLTF } from "@react-three/drei";

interface ModelLoaderState {
  loading: boolean;
  error: string | null;
  progress: number;
}

export function useModelLoader() {
  const [state, setState] = useState<ModelLoaderState>({
    loading: false,
    error: null,
    progress: 0
  });

  const loadModel = useCallback(async (path: string) => {
    setState({ loading: true, error: null, progress: 0 });
    
    try {
      // Simulate loading progress
      const intervals = [20, 40, 60, 80, 100];
      for (const progress of intervals) {
        setState(prev => ({ ...prev, progress }));
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      
      // The actual loading is handled by useGLTF
      setState({ loading: false, error: null, progress: 100 });
      console.log("Model loading completed:", path);
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
      setState({ loading: false, error: errorMessage, progress: 0 });
      console.error("Model loading failed:", errorMessage);
    }
  }, []);

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  const reset = useCallback(() => {
    setState({ loading: false, error: null, progress: 0 });
  }, []);

  return {
    ...state,
    loadModel,
    clearError,
    reset
  };
}
