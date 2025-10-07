'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Cpu, Home, Settings, Zap, ChevronRight, Wrench } from 'lucide-react';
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

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <PageLayout footerCustomText="Emergency Recovery Mode">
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
                  <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    HDL AI Proteus
                  </span>
                </Link>
                
                <div className="flex items-center gap-3">
                  <ThemeToggle />
                  <Button 
                    onClick={() => window.location.href = '/'}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/25 transition-all"
                  >
                    <Home className="mr-2 w-4 h-4" />
                    Home
                  </Button>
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
                  <Badge className="bg-red-500/10 text-red-500 border-red-500/30 px-6 py-2 text-sm font-medium shadow-lg glow-border">
                    <Wrench className="w-4 h-4 mr-2" />
                    Critical System Error
                  </Badge>
                </motion.div>

                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-500 to-red-400 animate-gradient glow-text">
                    <Settings className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 text-red-500 animate-spin" style={{ animationDuration: '3s' }} />
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                    System{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-primary animate-gradient">
                      Failure
                    </span>
                  </h1>

                  <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    A critical error has occurred in the HDL AI Proteus system. Our automatic 
                    recovery systems are attempting to restore normal operation.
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
                    className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl shadow-primary/30 group"
                  >
                    <Zap className="mr-2 w-5 h-5 group-hover:animate-pulse" />
                    Restart System
                    <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="border-primary/30 text-primary hover:bg-primary/10"
                    onClick={() => window.location.href = '/'}
                  >
                    <Home className="mr-2 w-5 h-5" />
                    Emergency Home
                  </Button>
                </motion.div>

                {/* Error Details */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="mt-16 glass rounded-3xl p-8 border-red-500/20 max-w-2xl mx-auto"
                >
                  <div className="text-sm text-muted-foreground mb-4">System Diagnostic Report:</div>
                  <div className="font-mono text-sm bg-muted/30 rounded-lg p-4 border border-border/30 text-left">
                    <div className="text-red-400">CRITICAL: {error?.name || 'SystemFailure'}</div>
                    <div className="text-muted-foreground">Error: {error?.message || 'Global application error'}</div>
                    <div className="text-muted-foreground">Type: Global Error Handler</div>
                    <div className="text-muted-foreground">Time: {new Date().toLocaleString()}</div>
                    <div className="text-yellow-400 mt-2">Status: Attempting automatic recovery...</div>
                    <div className="text-green-400">Recommendation: Restart system or reload application</div>
                  </div>
                </motion.div>

                {/* Recovery Instructions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="mt-8 text-sm text-muted-foreground"
                >
                  <p className="mb-3">🔧 <strong>Recovery Procedures:</strong></p>
                  <div className="grid md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
                    <div className="glass rounded-lg p-4 border-border/30">
                      <h4 className="font-semibold mb-2 text-yellow-400">Quick Fix</h4>
                      <ul className="space-y-1 text-xs">
                        <li>• Click &quot;Restart System&quot;</li>
                        <li>• Refresh your browser</li>
                        <li>• Check internet connection</li>
                      </ul>
                    </div>
                    <div className="glass rounded-lg p-4 border-border/30">
                      <h4 className="font-semibold mb-2 text-blue-400">Advanced</h4>
                      <ul className="space-y-1 text-xs">
                        <li>• Clear browser cache</li>
                        <li>• Disable browser extensions</li>
                        <li>• Contact system administrator</li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </CenteredContent>
          </PageContent>
        </PageLayout>
      </body>
    </html>
  );
}