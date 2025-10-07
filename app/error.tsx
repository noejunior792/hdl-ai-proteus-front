'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Cpu, Home, RefreshCw, Bug, ChevronRight, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeToggle } from '@/components/theme-toggle';
import ResistorAnimation from '@/components/ui/resistor-animation';
import { PageLayout, PageContent, CenteredContent } from '@/components/ui/page-layout';

const errorVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number]
    }
  }
};

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Application Error:', error);
  }, [error]);

  return (
    <PageLayout>
      {/* Background Elements */}
      <div className="absolute inset-0 circuit-bg opacity-50" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <ResistorAnimation />

      <PageContent>
        {/* Navigation */}
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="border-b border-border/50 backdrop-blur-md bg-background/80 sticky top-0 z-50"
        >
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.5 }}
                className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors"
              >
                <Cpu className="w-6 h-6 text-primary" />
              </motion.div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent-teal bg-clip-text text-transparent">
                HDL AI Proteus
              </span>
            </Link>
            
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link href="/">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/30 transition-all duration-300">
                  <Home className="mr-2 w-4 h-4" />
                  Home
                </Button>
              </Link>
            </div>
          </div>
        </motion.nav>

        {/* Error Content */}
        <CenteredContent>
          <motion.div
            variants={errorVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Badge className="bg-red-500/10 text-red-500 border-red-500/20 px-6 py-2 text-sm font-medium shadow-lg">
                <AlertCircle className="w-4 h-4 mr-2" />
                System Error
              </Badge>
            </motion.div>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-red-400 animate-gradient">
                <Bug className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 text-red-400" />
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Circuit{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-teal to-accent-purple animate-gradient">
                  Malfunction
                </span>
              </h1>

              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Oops! A short circuit occurred in our system. Our engineers are working to 
                restore the connection. Please try refreshing or return to the main dashboard.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button 
                size="lg" 
                onClick={reset}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 group"
              >
                <RefreshCw className="mr-2 w-5 h-5 group-hover:animate-spin" />
                Try Again
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Link href="/">
                <Button variant="outline" size="lg" className="border-primary/20 text-primary hover:bg-primary/10 transition-all duration-300">
                  <Home className="mr-2 w-5 h-5" />
                  Back to Home
                </Button>
              </Link>
            </motion.div>

            {/* Error Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-16 glass rounded-3xl p-8 border-red-500/15 max-w-2xl mx-auto"
            >
              <div className="text-sm text-muted-foreground mb-4">Error Debug Information:</div>
              <div className="font-mono text-sm bg-muted/20 rounded-lg p-4 border border-border/20 text-left">
                <div className="text-red-400">ERROR: {error.name || 'UnknownError'}</div>
                <div className="text-muted-foreground">Message: {error.message || 'An unexpected error occurred'}</div>
                {error.digest && (
                  <div className="text-muted-foreground">Digest: {error.digest}</div>
                )}
                <div className="text-muted-foreground">Timestamp: {new Date().toLocaleString()}</div>
                <div className="text-green-500 mt-2">Action: Try refreshing the page or contact support if the issue persists</div>
              </div>
              
              {process.env.NODE_ENV === 'development' && (
                <details className="mt-4">
                  <summary className="text-sm text-muted-foreground cursor-pointer hover:text-foreground">
                    View Stack Trace (Development Only)
                  </summary>
                  <pre className="mt-2 text-xs bg-muted/15 rounded p-3 overflow-auto max-h-40 text-left">
                    {error.stack}
                  </pre>
                </details>
              )}
            </motion.div>

            {/* Troubleshooting Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-8 text-sm text-muted-foreground"
            >
              <p className="mb-2">💡 <strong>Troubleshooting Tips:</strong></p>
              <ul className="text-left max-w-md mx-auto space-y-1">
                <li>• Check your internet connection</li>
                <li>• Clear your browser cache</li>
                <li>• Try refreshing the page</li>
                <li>• Verify your API configuration</li>
              </ul>
            </motion.div>
          </motion.div>
        </CenteredContent>
      </PageContent>
    </PageLayout>
  );
}