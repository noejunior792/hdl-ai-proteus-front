// Detailed metrics and analytics system for HDL AI Proteus
export interface GenerationMetrics {
  totalGenerations: number;
  successfulGenerations: number;
  failedGenerations: number;
  averageGenerationTime: number;
  totalCodeGenerated: number;
  lastGeneration: Date | null;
}

export interface StorageMetrics {
  totalSize: number;
  sizeFormatted: string;
  itemCount: number;
  compressionRatio: number;
  lastBackup: Date | null;
  corruptionDetected: boolean;
}

export interface PerformanceMetrics {
  loadTime: number;
  renderTime: number;
  memoryUsage: number;
  stateUpdates: number;
  cacheHits: number;
  cacheMisses: number;
}

export interface UsageMetrics {
  totalGenerations: number;
  mostUsedFeatures: string[];
  preferredTheme: string;
  sessionDuration: number;
  activeTime: number;
  idleTime: number;
}

export interface SystemMetrics {
  platform: string;
  userAgent: string;
  screenResolution: string;
  colorDepth: number;
  language: string;
  timezone: string;
  onlineStatus: boolean;
  storageQuota: number;
  storageUsed: number;
}

export interface DetailedMetrics {
  timestamp: Date;
  version: string;
  generation: GenerationMetrics;
  storage: StorageMetrics;
  performance: PerformanceMetrics;
  usage: UsageMetrics;
  system: SystemMetrics;
  errors: ErrorMetric[];
}

export interface ErrorMetric {
  timestamp: Date;
  type: string;
  message: string;
  stack?: string;
  context: Record<string, any>;
  severity: 'low' | 'medium' | 'high' | 'critical';
  resolved: boolean;
}

class MetricsCollector {
  private startTime: number = Date.now();
  private stateUpdates: number = 0;
  private errors: ErrorMetric[] = [];
  private performanceEntries: PerformanceEntry[] = [];

  constructor() {
    this.initializePerformanceMonitoring();
    this.initializeErrorTracking();
  }

  private initializePerformanceMonitoring(): void {
    if (typeof window !== 'undefined' && 'performance' in window) {
      // Monitor performance entries
      if ('PerformanceObserver' in window) {
        const observer = new PerformanceObserver((list) => {
          this.performanceEntries.push(...list.getEntries());
        });
        
        try {
          observer.observe({ entryTypes: ['navigation', 'resource', 'measure', 'mark'] });
        } catch (error) {
          console.warn('Performance monitoring not fully supported:', error);
        }
      }
    }
  }

  private initializeErrorTracking(): void {
    if (typeof window !== 'undefined') {
      // Global error handler
      window.addEventListener('error', (event) => {
        this.recordError({
          timestamp: new Date(),
          type: 'JavaScript Error',
          message: event.message,
          stack: event.error?.stack,
          context: {
            filename: event.filename,
            lineno: event.lineno,
            colno: event.colno,
          },
          severity: 'high',
          resolved: false,
        });
      });

      // Unhandled promise rejection handler
      window.addEventListener('unhandledrejection', (event) => {
        this.recordError({
          timestamp: new Date(),
          type: 'Unhandled Promise Rejection',
          message: event.reason?.toString() || 'Unknown promise rejection',
          stack: event.reason?.stack,
          context: {
            promise: event.promise,
          },
          severity: 'medium',
          resolved: false,
        });
      });
    }
  }

  recordError(error: ErrorMetric): void {
    this.errors.push(error);
    
    // Keep only last 100 errors
    if (this.errors.length > 100) {
      this.errors = this.errors.slice(-100);
    }
  }

  recordStateUpdate(): void {
    this.stateUpdates++;
  }

  getGenerationMetrics(): GenerationMetrics {
    // This would be enhanced with actual generation tracking
    return {
      totalGenerations: 0,
      successfulGenerations: 0,
      failedGenerations: 0,
      averageGenerationTime: 0,
      totalCodeGenerated: 0,
      lastGeneration: null,
    };
  }

  getStorageMetrics(): StorageMetrics {
    if (typeof window === 'undefined') {
      return {
        totalSize: 0,
        sizeFormatted: '0 bytes',
        itemCount: 0,
        compressionRatio: 0,
        lastBackup: null,
        corruptionDetected: false,
      };
    }

    try {
      const data = localStorage.getItem('hdl-ai-store');
      const totalSize = data ? new Blob([data]).size : 0;
      
      let sizeFormatted: string;
      if (totalSize < 1024) {
        sizeFormatted = `${totalSize} bytes`;
      } else if (totalSize < 1024 * 1024) {
        sizeFormatted = `${(totalSize / 1024).toFixed(2)} KB`;
      } else {
        sizeFormatted = `${(totalSize / (1024 * 1024)).toFixed(2)} MB`;
      }

      // Check for corruption
      let corruptionDetected = false;
      try {
        if (data) {
          JSON.parse(data);
        }
      } catch {
        corruptionDetected = true;
      }

      return {
        totalSize,
        sizeFormatted,
        itemCount: localStorage.length,
        compressionRatio: data ? data.length / totalSize : 0,
        lastBackup: null, // Could be implemented with actual backup system
        corruptionDetected,
      };
    } catch (error) {
      return {
        totalSize: 0,
        sizeFormatted: 'Error calculating size',
        itemCount: 0,
        compressionRatio: 0,
        lastBackup: null,
        corruptionDetected: true,
      };
    }
  }

  getPerformanceMetrics(): PerformanceMetrics {
    if (typeof window === 'undefined' || !('performance' in window)) {
      return {
        loadTime: 0,
        renderTime: 0,
        memoryUsage: 0,
        stateUpdates: this.stateUpdates,
        cacheHits: 0,
        cacheMisses: 0,
      };
    }

    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    const loadTime = navigation ? navigation.loadEventEnd - navigation.fetchStart : 0;
    const renderTime = navigation ? navigation.domContentLoadedEventEnd - navigation.fetchStart : 0;

    // Memory usage (if available)
    const memoryUsage = (performance as any).memory?.usedJSHeapSize || 0;

    return {
      loadTime,
      renderTime,
      memoryUsage,
      stateUpdates: this.stateUpdates,
      cacheHits: 0, // Could be implemented with actual cache monitoring
      cacheMisses: 0,
    };
  }

  getUsageMetrics(): UsageMetrics {
    // Mock feature usage analysis
    const mostUsedFeatures = ['hdl-generation', 'provider-config', 'theme-switching'];
    
    const sessionDuration = Date.now() - this.startTime;
    const activeTime = sessionDuration * 0.7; // Estimate 70% active time
    const idleTime = sessionDuration - activeTime;

    return {
      totalGenerations: 0, // Would be tracked in real implementation
      mostUsedFeatures,
      preferredTheme: 'system', // Could be derived from actual usage
      sessionDuration,
      activeTime,
      idleTime,
    };
  }

  getSystemMetrics(): SystemMetrics {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') {
      return {
        platform: 'Server',
        userAgent: 'N/A',
        screenResolution: 'N/A',
        colorDepth: 0,
        language: 'en',
        timezone: 'UTC',
        onlineStatus: true,
        storageQuota: 0,
        storageUsed: 0,
      };
    }

    const screenResolution = `${screen.width}x${screen.height}`;
    const colorDepth = screen.colorDepth;
    const language = navigator.language;
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const onlineStatus = navigator.onLine;

    return {
      platform: navigator.platform,
      userAgent: navigator.userAgent,
      screenResolution,
      colorDepth,
      language,
      timezone,
      onlineStatus,
      storageQuota: 0, // Could be implemented with Storage API
      storageUsed: 0,
    };
  }

  async generateDetailedMetrics(appState: any): Promise<DetailedMetrics> {
    return {
      timestamp: new Date(),
      version: '1.0.0', // Could be read from package.json
      generation: this.getGenerationMetrics(),
      storage: this.getStorageMetrics(),
      performance: this.getPerformanceMetrics(),
      usage: this.getUsageMetrics(),
      system: this.getSystemMetrics(),
      errors: [...this.errors],
    };
  }

  exportMetricsAsCSV(metrics: DetailedMetrics): string {
    const csvRows: string[] = [];
    
    // Header
    csvRows.push('Metric Type,Key,Value,Timestamp');
    
    // System metrics
    Object.entries(metrics.system).forEach(([key, value]) => {
      csvRows.push(`System,${key},"${value}",${metrics.timestamp.toISOString()}`);
    });
    
    // Performance metrics
    Object.entries(metrics.performance).forEach(([key, value]) => {
      csvRows.push(`Performance,${key},${value},${metrics.timestamp.toISOString()}`);
    });
    
    // Usage metrics
    Object.entries(metrics.usage).forEach(([key, value]) => {
      const val = Array.isArray(value) ? value.join(';') : value;
      csvRows.push(`Usage,${key},"${val}",${metrics.timestamp.toISOString()}`);
    });
    
    // Generation metrics
    Object.entries(metrics.generation).forEach(([key, value]) => {
      csvRows.push(`Generation,${key},${value},${metrics.timestamp.toISOString()}`);
    });
    
    return csvRows.join('\n');
  }

  exportMetricsAsJSON(metrics: DetailedMetrics): string {
    return JSON.stringify(metrics, null, 2);
  }
}

// Global metrics collector instance
export const metricsCollector = new MetricsCollector();

// Utility functions for easy access
export const generateMetricsReport = async (appState: any): Promise<DetailedMetrics> => {
  return metricsCollector.generateDetailedMetrics(appState);
};

export const exportMetricsCSV = async (appState: any): Promise<string> => {
  const metrics = await generateMetricsReport(appState);
  return metricsCollector.exportMetricsAsCSV(metrics);
};

export const exportMetricsJSON = async (appState: any): Promise<string> => {
  const metrics = await generateMetricsReport(appState);
  return metricsCollector.exportMetricsAsJSON(metrics);
};

export const downloadMetrics = async (appState: any, format: 'csv' | 'json' = 'json'): Promise<void> => {
  if (typeof window === 'undefined') return;
  
  const data = format === 'csv' 
    ? await exportMetricsCSV(appState)
    : await exportMetricsJSON(appState);
  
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
};

// React hook for metrics monitoring
export const useMetrics = () => {
  const recordError = (error: Omit<ErrorMetric, 'timestamp'>) => {
    metricsCollector.recordError({
      ...error,
      timestamp: new Date(),
    });
  };

  const recordStateUpdate = () => {
    metricsCollector.recordStateUpdate();
  };

  return {
    recordError,
    recordStateUpdate,
    generateReport: generateMetricsReport,
    exportCSV: exportMetricsCSV,
    exportJSON: exportMetricsJSON,
    download: downloadMetrics,
  };
};