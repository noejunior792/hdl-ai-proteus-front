import { create, persist } from '@bentoo/state-man';
import { metricsCollector } from './metrics';

// Logging utility for state management monitoring
const StateLogger = {
  enabled: process.env.NODE_ENV === 'development',
  
  log: (operation: string, data: any) => {
    if (!StateLogger.enabled) return;
    console.log(`[StateMan] ${operation}:`, data);
  },
  
  info: (operation: string, data: any) => {
    if (!StateLogger.enabled) return;
    console.info(`[StateMan] ${operation}:`, data);
  },
  
  warn: (operation: string, data: any) => {
    if (!StateLogger.enabled) return;
    console.warn(`[StateMan] ${operation}:`, data);
  },
  
  error: (operation: string, data: any) => {
    if (!StateLogger.enabled) return;
    console.error(`[StateMan] ${operation}:`, data);
  },
  
  // Log state statistics
  logStats: (state: AppState) => {
    if (!StateLogger.enabled) return;
    
    const stats = {
      theme: state.theme,
      isGenerating: state.isGenerating,
      timestamp: new Date().toISOString(),
      storageSize: StateLogger.getStorageSize(),
    };
    
    console.table(stats);
  },
  
  // Get localStorage usage stats
  getStorageSize: (): string => {
    if (typeof window === 'undefined') return 'N/A (SSR)';
    
    try {
      const data = localStorage.getItem('hdl-ai-store');
      if (!data) return '0 bytes';
      
      const sizeInBytes = new Blob([data]).size;
      if (sizeInBytes < 1024) return `${sizeInBytes} bytes`;
      if (sizeInBytes < 1024 * 1024) return `${(sizeInBytes / 1024).toFixed(2)} KB`;
      return `${(sizeInBytes / (1024 * 1024)).toFixed(2)} MB`;
    } catch {
      return 'Error calculating size';
    }
  },
  
  // Check localStorage persistence
  checkPersistence: (): boolean => {
    if (typeof window === 'undefined') return false;
    
    try {
      const testKey = '__storage_test__';
      localStorage.setItem(testKey, 'test');
      localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  },
};

export interface AppState {
  theme: 'light' | 'dark' | 'system';
  isGenerating: boolean;
}

// Initial state
const initialState: AppState = {
  theme: 'system',
  isGenerating: false,
};

// Helper to deserialize state with Date conversion
const deserialize = (data: string): AppState => {
  try {
    const parsed = JSON.parse(data);
    return {
      ...parsed,
      theme: parsed.theme || 'system',
      isGenerating: parsed.isGenerating || false,
    };
  } catch (error) {
    console.warn('Failed to deserialize state, using initial state:', error);
    return initialState;
  }
};

// Custom localStorage wrapper with enhanced logging
const localStorageWrapper: Storage = {
  getItem: (key: string): string | null => {
    if (typeof window === 'undefined') {
      StateLogger.warn('localStorage.getItem', 'Called on server side');
      return null;
    }
    
    try {
      const value = localStorage.getItem(key);
      StateLogger.log('localStorage.getItem', {
        key,
        hasValue: !!value,
        size: value ? new Blob([value]).size + ' bytes' : '0 bytes',
        success: true,
      });
      return value;
    } catch (error) {
      StateLogger.error('localStorage.getItem', { key, error: error instanceof Error ? error.message : String(error) });
      return null;
    }
  },
  
  setItem: (key: string, value: string): void => {
    if (typeof window === 'undefined') {
      StateLogger.warn('localStorage.setItem', 'Called on server side');
      return;
    }
    
    try {
      localStorage.setItem(key, value);
      StateLogger.log('localStorage.setItem', {
        key,
        size: new Blob([value]).size + ' bytes',
        success: true,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      StateLogger.error('localStorage.setItem', { 
        key, 
        error: error instanceof Error ? error.message : String(error),
        dataSize: new Blob([value]).size + ' bytes',
      });
    }
  },
  
  removeItem: (key: string): void => {
    if (typeof window === 'undefined') {
      StateLogger.warn('localStorage.removeItem', 'Called on server side');
      return;
    }
    
    try {
      localStorage.removeItem(key);
      StateLogger.log('localStorage.removeItem', { key, success: true });
    } catch (error) {
      StateLogger.error('localStorage.removeItem', { key, error: error instanceof Error ? error.message : String(error) });
    }
  },
  
  clear: (): void => {
    if (typeof window === 'undefined') {
      StateLogger.warn('localStorage.clear', 'Called on server side');
      return;
    }
    try {
      localStorage.clear();
      StateLogger.log('localStorage.clear', { success: true });
    } catch (error) {
      StateLogger.error('localStorage.clear', { error: error instanceof Error ? error.message : String(error) });
    }
  },
  
  key: (index: number): string | null => {
    if (typeof window === 'undefined') return null;
    try {
      return localStorage.key(index);
    } catch (error) {
      StateLogger.error('localStorage.key', { index, error: error instanceof Error ? error.message : String(error) });
      return null;
    }
  },
  
  get length(): number {
    if (typeof window === 'undefined') return 0;
    try {
      return localStorage.length;
    } catch (error) {
      StateLogger.error('localStorage.length', { error: error instanceof Error ? error.message : String(error) });
      return 0;
    }
  }
};

// Main app state store with enhanced persistence
export const useAppState = create(
  persist({
    name: 'hdl-ai-store',
    data: initialState,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  })
);

// Individual selector hooks for better performance
export const useTheme = () => {
  const { state } = useAppState();
  return state.theme;
};

export const useIsGenerating = () => {
  const { state } = useAppState();
  return state.isGenerating;
};

// Store instance for direct access
let storeInstance: any = null;

// Initialize store instance with logging
export const initializeStore = () => {
  if (typeof window !== 'undefined' && !storeInstance) {
    const store = useAppState();
    storeInstance = store;
    
    StateLogger.info('Store Initialized', {
      hasStoredData: !!localStorage.getItem('hdl-ai-store'),
      persistenceSupported: StateLogger.checkPersistence(),
      timestamp: new Date().toISOString(),
    });
    
    // Log initial stats
    try {
      StateLogger.logStats(store.state);
    } catch (error) {
      StateLogger.warn('Initial stats logging failed', { error });
    }
  }
  return storeInstance;
};

// Get current state safely with logging
const getCurrentState = (): AppState => {
  if (storeInstance?.state) {
    StateLogger.log('getCurrentState', 'Using store instance');
    return storeInstance.state;
  }
  
  StateLogger.warn('getCurrentState', 'Store instance not available, falling back to localStorage');
  
  // Try to get from localStorage as fallback
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('hdl-ai-store');
      if (stored) {
        const state = deserialize(stored);
        StateLogger.log('getCurrentState', 'Successfully restored from localStorage');
        return state;
      }
    } catch (error) {
      StateLogger.error('getCurrentState fallback', { error: error instanceof Error ? error.message : String(error) });
    }
  }
  
  StateLogger.warn('getCurrentState', 'No stored data found, using initial state');
  return initialState;
};

// Update state safely with comprehensive logging
const updateState = (newState: AppState): void => {
  const previousState = getCurrentState();
  
  // Record state update for metrics
  metricsCollector.recordStateUpdate();
  
  StateLogger.log('updateState', {
    hasStoreInstance: !!storeInstance,
    changes: {
      isGenerating: `${previousState.isGenerating} → ${newState.isGenerating}`,
      theme: `${previousState.theme} → ${newState.theme}`,
    },
  });
  
  if (storeInstance?.setState) {
    storeInstance.setState(newState);
    StateLogger.log('updateState', 'State updated via store instance');
  } else {
    // Fallback: save directly to localStorage
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('hdl-ai-store', JSON.stringify(newState));
        StateLogger.warn('updateState', 'State updated via localStorage fallback');
      } catch (error) {
        StateLogger.error('updateState fallback', { error: error instanceof Error ? error.message : String(error) });
      }
    }
  }
  
  // Log detailed stats after important changes
  if (previousState.theme !== newState.theme ||
      previousState.isGenerating !== newState.isGenerating) {
    StateLogger.logStats(newState);
  }
};

// Actions that work both inside and outside React components
export const actions = {
  setTheme: (theme: 'light' | 'dark' | 'system'): void => {
    const currentState = getCurrentState();
    
    StateLogger.info('ACTION: setTheme', {
      previousTheme: currentState.theme,
      newTheme: theme,
    });
    
    const newState = {
      ...currentState,
      theme,
    };
    updateState(newState);
    
    StateLogger.info('Theme Changed', {
      from: currentState.theme,
      to: theme,
    });
  },

  setIsGenerating: (isGenerating: boolean): void => {
    const currentState = getCurrentState();
    
    StateLogger.info('ACTION: setIsGenerating', {
      previousState: currentState.isGenerating,
      newState: isGenerating,
    });
    
    const newState = {
      ...currentState,
      isGenerating,
    };
    updateState(newState);
    
    StateLogger.info('Generation State Changed', {
      isGenerating,
      timestamp: new Date().toISOString(),
    });
  },

  clearStorage: (): void => {
    StateLogger.info('ACTION: clearStorage', {
      previousState: getCurrentState(),
    });
    
    if (typeof window !== 'undefined') {
      localStorage.removeItem('hdl-ai-store');
      StateLogger.info('Storage Cleared', 'All data removed from localStorage');
    }
  },

  exportState: (): string => {
    const currentState = getCurrentState();
    const serialized = JSON.stringify(currentState);
    StateLogger.info('ACTION: exportState', { 
      dataSize: serialized.length + ' chars'
    });
    return serialized;
  },

  importState: (stateJson: string): boolean => {
    try {
      const importedState = deserialize(stateJson);
      StateLogger.info('ACTION: importState', {
        dataSize: stateJson.length + ' chars'
      });
      updateState(importedState);
      StateLogger.info('State Import Successful', importedState);
      return true;
    } catch (error) {
      StateLogger.error('importState Failed', error);
      metricsCollector.recordError({
        timestamp: new Date(),
        type: 'State Import Error',
        message: error instanceof Error ? error.message : 'Unknown import error',
        context: { dataSize: stateJson.length },
        severity: 'medium',
        resolved: false,
      });
      return false;
    }
  },

  // Metrics actions
  getMetrics: async () => {
    const currentState = getCurrentState();
    return await metricsCollector.generateDetailedMetrics(currentState);
  },

  exportMetrics: async (format: 'csv' | 'json' = 'json') => {
    const currentState = getCurrentState();
    const data = format === 'csv' 
      ? await metricsCollector.exportMetricsAsCSV(await metricsCollector.generateDetailedMetrics(currentState))
      : await metricsCollector.exportMetricsAsJSON(await metricsCollector.generateDetailedMetrics(currentState));
    
    StateLogger.info('ACTION: exportMetrics', { format, dataSize: data.length + ' chars' });
    return data;
  },

  downloadMetrics: async (format: 'csv' | 'json' = 'json') => {
    if (typeof window === 'undefined') return;
    
    const currentState = getCurrentState();
    const metrics = await metricsCollector.generateDetailedMetrics(currentState);
    const data = format === 'csv' 
      ? metricsCollector.exportMetricsAsCSV(metrics)
      : metricsCollector.exportMetricsAsJSON(metrics);
    
    const mimeType = format === 'csv' ? 'text/csv' : 'application/json';
    const filename = `hdl-ai-metrics-${new Date().toISOString().split('T')[0]}.${format}`;
    
    const blob = new Blob([data], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    StateLogger.info('Metrics Downloaded', { format, filename, size: data.length });
  },
};

// Hook to initialize store when component mounts
export const useInitializeStore = () => {
  const store = useAppState();
  
  if (!storeInstance) {
    storeInstance = store;
  }
  
  return store;
};

// Development logging
if (process.env.NODE_ENV === 'development') {
  StateLogger.info('Store Module Loaded', {
    persistenceSupported: StateLogger.checkPersistence(),
    storageSize: StateLogger.getStorageSize(),
    timestamp: new Date().toISOString(),
  });
  
  // Add global utilities for debugging
  if (typeof window !== 'undefined') {
    (window as any).stateDebug = {
      getCurrentState,
      getStats: () => {
        const state = getCurrentState();
        StateLogger.logStats(state);
        return state;
      },
      clearStorage: () => {
        localStorageWrapper.removeItem('hdl-ai-store');
        StateLogger.info('Storage Cleared', 'localStorage data removed');
      },
      exportState: () => {
        const state = getCurrentState();
        const exported = actions.exportState();
        StateLogger.info('State Exported', { size: new Blob([exported]).size + ' bytes' });
        return exported;
      },
      actions,
    };
    
    StateLogger.info('Debug Utilities', 'Available at window.stateDebug');
  }
}