'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Cpu, Home, Search, AlertTriangle, ChevronRight } from 'lucide-react';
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

export default function NotFound() {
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
                <AlertTriangle className="w-4 h-4 mr-2" />
                404 - Page Not Found
              </Badge>
            </motion.div>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-red-400 animate-gradient">
                404
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Circuit{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-teal to-accent-purple animate-gradient">
                  Not Found
                </span>
              </h1>

              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Looks like this digital pathway has been disconnected. The page you&apos;re looking for 
                doesn&apos;t exist in our HDL circuit database.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 group">
                  <Home className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                  Back to Home
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              
              <Link href="/generate">
                <Button variant="outline" size="lg" className="border-primary/20 text-primary hover:bg-primary/10 transition-all duration-300">
                  <Search className="mr-2 w-5 h-5" />
                  Generate HDL
                </Button>
              </Link>
            </motion.div>

            {/* Error Visualization */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-16 glass rounded-3xl p-8 border-red-500/15 max-w-2xl mx-auto"
            >
              <div className="text-sm text-muted-foreground mb-4">Error Details:</div>
              <div className="font-mono text-sm bg-muted/20 rounded-lg p-4 border border-border/20">
                <div className="text-red-400">ERROR: ResourceNotFound</div>
                <div className="text-muted-foreground">Signal: HTTP_404</div>
                <div className="text-muted-foreground">Location: {typeof window !== 'undefined' ? window.location.pathname : '/unknown'}</div>
                <div className="text-green-500 mt-2">Suggestion: Check URL or return to main circuit</div>
              </div>
            </motion.div>
          </motion.div>
        </CenteredContent>
      </PageContent>
    </PageLayout>
  );
}