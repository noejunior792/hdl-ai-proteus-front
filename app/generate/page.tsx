'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Cpu, ChevronLeft, Sparkles } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import ResistorAnimation from '@/components/ui/resistor-animation';
import { useIsGenerating, actions } from '@/lib/store';
import { ProviderConfigForm, ProviderConfig } from '@/components/generate/provider-config-form';
import { CircuitConfigForm, GenerationMetadata } from '@/components/generate/circuit-config-form';
import { GenerationResult } from '@/components/generate/generation-result';

export default function GeneratePage() {
  const isGenerating = useIsGenerating();
  const [providerConfig, setProviderConfig] = useState<ProviderConfig | null>(null);
  const [connectionTested, setConnectionTested] = useState(false);
  const [generatedFile, setGeneratedFile] = useState<Blob | null>(null);
  const [metadata, setMetadata] = useState<GenerationMetadata | null>(null);

  const handleGenerationStart = () => {
    setGeneratedFile(null);
    setMetadata(null);
  };

  const handleGenerationComplete = (blob: Blob, meta: GenerationMetadata) => {
    setGeneratedFile(blob);
    setMetadata(meta);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 text-foreground relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 circuit-bg opacity-40" />
      <div className="absolute inset-0 grid-pattern opacity-25" />
      <ResistorAnimation />

      <div className="relative z-10 flex flex-col h-screen">
        {/* Navigation */}
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="border-b border-border/50 backdrop-blur-md bg-background/80 sticky top-0 z-40"
        >
          <div className="px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.5 }}
                className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors"
              >
                <Cpu className="w-5 h-5 text-primary" />
              </motion.div>
              <span className="text-lg font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                HDL AI Proteus
              </span>
            </Link>

            <div className="flex items-center gap-3">
              {isGenerating && (
                <Badge variant="secondary" className="animate-pulse">
                  Generating...
                </Badge>
              )}

              <ThemeToggle />
              
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <ChevronLeft className="mr-2 w-4 h-4" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </motion.nav>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden">
          <div className="h-full flex">
            {/* Left Panel - Configuration */}
            <div className="w-full lg:w-1/2 xl:w-2/5 border-r border-border/30 bg-background/30 backdrop-blur-md">
              <div className="p-6 h-full overflow-y-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="space-y-8"
                >
                  <div className="text-center space-y-4">
                    <Badge className="bg-primary/10 text-primary border-primary/30 px-4 py-1 shadow-lg">
                      <Sparkles className="w-4 h-4 mr-2" />
                      HDL Generator
                    </Badge>
                    <h1 className="text-3xl font-bold">
                      Generate Your HDL Circuit
                    </h1>
                    <p className="text-muted-foreground">
                      Configure your AI provider and describe your circuit.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <ProviderConfigForm 
                      onConfigChange={setProviderConfig} 
                      onConnectionTest={setConnectionTested} 
                    />
                    <CircuitConfigForm
                      providerConfig={providerConfig}
                      connectionTested={connectionTested}
                      onGenerationStart={handleGenerationStart}
                      onGenerationComplete={handleGenerationComplete}
                      onGenerationError={() => {}}
                    />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right Panel - Results */}
            <div className="hidden lg:flex lg:w-1/2 xl:w-3/5 flex-col">
              <div className="flex-1 bg-background/20 backdrop-blur-md">
                <div className="p-6 h-full">
                  <GenerationResult generatedFile={generatedFile} metadata={metadata} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}