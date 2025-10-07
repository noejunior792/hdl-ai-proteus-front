'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Download, CheckCircle2 } from 'lucide-react';
import { GenerationMetadata } from './circuit-config-form';

interface GenerationResultProps {
  generatedFile: Blob | null;
  metadata: GenerationMetadata | null;
}

export function GenerationResult({ generatedFile, metadata }: GenerationResultProps) {
  if (!generatedFile || !metadata) return null;

  const handleDownload = () => {
    if (!generatedFile) return;
    const url = window.URL.createObjectURL(generatedFile);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${metadata.circuitName}.pdsprj`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
      <Alert className="bg-slate-800/50 border-slate-700">
        <CheckCircle2 className="h-4 w-4 text-cyan-400" />
        <AlertTitle className="text-white">3. Generation Complete</AlertTitle>
        <AlertDescription className="text-slate-400 space-y-3 pt-2">
          <div className="space-y-1">
            <p><strong>HDL Language:</strong> {metadata.hdlLanguage}</p>
            <p><strong>Provider:</strong> {metadata.provider}</p>
            <p>
              <strong>Compilation:</strong>{' '}
              {metadata.compilationSuccess ? (
                <span className="text-green-400">Success</span>
              ) : (
                <span className="text-yellow-400">Check output</span>
              )}
            </p>
          </div>
          <Button onClick={handleDownload} className="w-full bg-green-600 hover:bg-green-700 text-white">
            <Download className="mr-2 w-4 h-4" />
            Download {metadata.circuitName}.pdsprj
          </Button>
        </AlertDescription>
      </Alert>
    </motion.div>
  );
}
