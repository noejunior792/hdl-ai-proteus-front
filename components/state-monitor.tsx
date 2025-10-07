'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  Monitor, 
  Database, 
  Clock, 
  HardDrive, 
  Activity,
  RefreshCw,
  Download,
  Upload,
  Trash2,
  Eye,
  EyeOff
} from 'lucide-react';
import { useTheme, useIsGenerating, actions } from '@/lib/store';

interface StateStats {
  isGenerating: boolean;
  theme: string;
  timestamp: string;
  storageSize: string;
  persistenceSupported: boolean;
}

interface LogEntry {
  timestamp: string;
  operation: string;
  level: 'log' | 'info' | 'warn' | 'error';
  data: any;
}

export function StateMonitor() {
  const theme = useTheme();
  const isGenerating = useIsGenerating();
  
  const [isVisible, setIsVisible] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState<NodeJS.Timeout | null>(null);

  // Calculate stats
  const stats: StateStats = {
    isGenerating,
    theme,
    timestamp: new Date().toISOString(),
    storageSize: getStorageSize(),
    persistenceSupported: checkPersistence(),
  };

  // Get localStorage size
  function getStorageSize(): string {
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
  }

  // Check localStorage persistence
  function checkPersistence(): boolean {
    if (typeof window === 'undefined') return false;
    
    try {
      const testKey = '__storage_test__';
      localStorage.setItem(testKey, 'test');
      localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }

  // Intercept console logs related to StateMan
  useEffect(() => {
    if (!isVisible) return;

    const originalLog = console.log;
    const originalInfo = console.info;
    const originalWarn = console.warn;
    const originalError = console.error;

    const interceptLog = (level: LogEntry['level'], originalFn: any) => (...args: any[]) => {
      // Call original function
      originalFn.apply(console, args);
      
      // Check if it's a StateMan log
      if (args[0] && typeof args[0] === 'string' && args[0].includes('[StateMan]')) {
        const operation = args[0].replace('[StateMan] ', '').replace(':', '');
        setLogs(prev => [{
          timestamp: new Date().toISOString(),
          operation,
          level,
          data: args[1] || {}
        }, ...prev.slice(0, 49)]); // Keep only last 50 logs
      }
    };

    console.log = interceptLog('log', originalLog);
    console.info = interceptLog('info', originalInfo);
    console.warn = interceptLog('warn', originalWarn);
    console.error = interceptLog('error', originalError);

    return () => {
      console.log = originalLog;
      console.info = originalInfo;
      console.warn = originalWarn;
      console.error = originalError;
    };
  }, [isVisible]);

  // Auto refresh
  useEffect(() => {
    if (autoRefresh && isVisible) {
      const interval = setInterval(() => {
        // Force re-render to update stats
        setLogs(prev => [...prev]);
      }, 1000);
      setRefreshInterval(interval);
      return () => clearInterval(interval);
    } else if (refreshInterval) {
      clearInterval(refreshInterval);
      setRefreshInterval(null);
    }
  }, [autoRefresh, isVisible]);

  const exportState = () => {
    const exported = actions.exportState();
    const blob = new Blob([exported], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hdl-ai-state-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const clearStorage = () => {
    if (confirm('Are you sure you want to clear all stored data? This cannot be undone.')) {
      localStorage.removeItem('hdl-ai-store');
      window.location.reload();
    }
  };

  const getLevelColor = (level: LogEntry['level']) => {
    switch (level) {
      case 'error': return 'text-red-500';
      case 'warn': return 'text-yellow-500';
      case 'info': return 'text-blue-500';
      default: return 'text-muted-foreground';
    }
  };

  const getLevelBadgeVariant = (level: LogEntry['level']) => {
    switch (level) {
      case 'error': return 'destructive';
      case 'warn': return 'secondary';
      case 'info': return 'default';
      default: return 'outline';
    }
  };

  if (!isVisible) {
    return (
      <Button
        size="sm"
        variant="ghost"
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 z-50 bg-background/80 backdrop-blur-sm border"
      >
        <Monitor className="w-4 h-4 mr-2" />
        State Monitor
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-4 right-4 w-96 max-h-[80vh] z-50 bg-background/95 backdrop-blur-sm border shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm flex items-center gap-2">
            <Monitor className="w-4 h-4" />
            State Monitor
          </CardTitle>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setIsVisible(false)}
          >
            <EyeOff className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-1">
            <HardDrive className="w-3 h-3" />
            <span>Storage: {stats.storageSize}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>Theme: {stats.theme}</span>
          </div>
          <div className="flex items-center gap-1">
            <Activity className="w-3 h-3" />
            <span>Status: {stats.isGenerating ? 'Generating' : 'Idle'}</span>
          </div>
        </div>

        {/* Status Badges */}
        <div className="flex flex-wrap gap-1">
          <Badge variant={stats.persistenceSupported ? "default" : "destructive"} className="text-xs">
            Persistence: {stats.persistenceSupported ? 'OK' : 'Failed'}
          </Badge>
          <Badge variant={stats.isGenerating ? "default" : "secondary"} className="text-xs">
            {stats.isGenerating ? 'Generating' : 'Idle'}
          </Badge>
        </div>

        {/* Current Theme */}
        <div className="text-xs">
          <span className="font-medium">Current Theme:</span>
          <div className="mt-1 p-2 bg-muted rounded text-xs font-mono">
            {stats.theme}
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-1 flex-wrap">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setAutoRefresh(!autoRefresh)}
            className="text-xs h-7"
          >
            <RefreshCw className={`w-3 h-3 mr-1 ${autoRefresh ? 'animate-spin' : ''}`} />
            Auto
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={exportState}
            className="text-xs h-7"
          >
            <Download className="w-3 h-3 mr-1" />
            State
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => actions.downloadMetrics('json')}
            className="text-xs h-7"
          >
            <Download className="w-3 h-3 mr-1" />
            Metrics
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={clearStorage}
            className="text-xs h-7"
          >
            <Trash2 className="w-3 h-3 mr-1" />
            Clear
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              if (typeof window !== 'undefined') {
                console.log('=== DETAILED STATE REPORT ===');
                actions.getMetrics().then(metrics => {
                  console.log('Generation:', metrics.generation);
                  console.log('Storage:', metrics.storage);
                  console.log('Performance:', metrics.performance);
                  console.log('Usage:', metrics.usage);
                  console.log('System:', metrics.system);
                });
              }
            }}
            className="text-xs h-7"
          >
            <Eye className="w-3 h-3 mr-1" />
            Report
          </Button>
        </div>

        <Separator />

        {/* Recent Logs */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium">Recent Activity</span>
            <Badge variant="outline" className="text-xs">
              {logs.length} entries
            </Badge>
          </div>
          
          <ScrollArea className="h-32">
            <div className="space-y-1">
              {logs.length === 0 ? (
                <div className="text-xs text-muted-foreground text-center py-4">
                  No logs yet. Interact with the app to see activity.
                </div>
              ) : (
                logs.map((log, index) => (
                  <div key={index} className="text-xs p-1 rounded bg-muted/50">
                    <div className="flex items-center justify-between">
                      <Badge 
                        variant={getLevelBadgeVariant(log.level)} 
                        className="text-xs py-0 px-1"
                      >
                        {log.level}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="font-mono mt-1">
                      {log.operation}
                    </div>
                    {log.data && Object.keys(log.data).length > 0 && (
                      <div className="text-xs text-muted-foreground mt-1">
                        {JSON.stringify(log.data, null, 2).slice(0, 100)}
                        {JSON.stringify(log.data).length > 100 && '...'}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}