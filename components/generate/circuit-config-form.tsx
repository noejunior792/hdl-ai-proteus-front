'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import { ProviderConfig } from './provider-config-form';

interface CircuitConfigFormProps {
  providerConfig: ProviderConfig | null;
  connectionTested: boolean;
  onGenerationStart: () => void;
  onGenerationComplete: (blob: Blob, metadata: GenerationMetadata) => void;
  onGenerationError: () => void;
}

export interface GenerationMetadata {
  hdlLanguage: string;
  hdlType?: 'vhdl' | 'verilog';
  provider: string;
  compilationSuccess: boolean;
  circuitName: string;
  generatedCode?: string;
  originalPrompt?: string;
  components?: string[];
}

export function CircuitConfigForm({ 
  providerConfig, 
  connectionTested, 
  onGenerationStart,
  onGenerationComplete,
  onGenerationError
}: CircuitConfigFormProps) {
  const { toast } = useToast();
  const [circuitName, setCircuitName] = useState('');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!connectionTested) {
      toast({ title: 'Test Connection', description: 'Please test your provider connection first.', variant: 'destructive' });
      return;
    }
    if (!circuitName || !prompt) {
      toast({ title: 'Fields Required', description: 'Please provide a circuit name and description.', variant: 'destructive' });
      return;
    }

    setIsGenerating(true);
    onGenerationStart();

    try {
      const requestBody = { ...providerConfig, circuitName, prompt };
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      if (response.ok) {
        const blob = await response.blob();
        const metadata: GenerationMetadata = {
          hdlLanguage: response.headers.get('X-HDL-Language') || 'Unknown',
          provider: response.headers.get('X-Provider-Used') || 'Unknown',
          compilationSuccess: response.headers.get('X-Compilation-Success') === 'true',
          circuitName: circuitName,
        };
        onGenerationComplete(blob, metadata);
        toast({ title: 'Generation Successful', description: 'Your HDL circuit is ready.' });
      } else {
        const data = await response.json();
        toast({ title: 'Generation Failed', description: data.error || 'An error occurred.', variant: 'destructive' });
        onGenerationError();
      }
    } catch (error) {
      toast({ title: 'Generation Error', description: 'An unexpected error occurred.', variant: 'destructive' });
      onGenerationError();
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
      <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white">2. Circuit Configuration</CardTitle>
          <CardDescription className="text-slate-400">Describe the circuit you want to generate.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="circuitName" className="text-slate-300">Circuit Name</Label>
            <Input
              id="circuitName"
              type="text"
              value={circuitName}
              onChange={(e) => setCircuitName(e.target.value)}
              placeholder="e.g., my_4bit_counter"
              className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="prompt" className="text-slate-300">Circuit Description (Prompt)</Label>
            <Textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Create a 4-bit synchronous up counter in VHDL with a clock and reset signal."
              rows={8}
              className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
            />
          </div>
          <Button onClick={handleGenerate} disabled={isGenerating || !connectionTested} className="w-full bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/30 disabled:bg-slate-600 disabled:shadow-none">
            {isGenerating ? (
              <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Generating...</>
            ) : (
              <><Sparkles className="mr-2 w-4 h-4" /> Generate HDL</>
            )}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
