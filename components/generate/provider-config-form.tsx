'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, CheckCircle2 } from 'lucide-react';

export type Provider = 'azure_openai' | 'openai' | 'gemini';

export interface ProviderConfig {
  provider: Provider;
  apiKey: string;
  azureEndpoint?: string;
  azureDeployment?: string;
  azureApiVersion?: string;
}

interface ProviderConfigFormProps {
  onConfigChange: (config: ProviderConfig) => void;
  onConnectionTest: (tested: boolean) => void;
}

export function ProviderConfigForm({ onConfigChange, onConnectionTest }: ProviderConfigFormProps) {
  const { toast } = useToast();
  const [provider, setProvider] = useState<Provider>('openai');
  const [apiKey, setApiKey] = useState('');
  const [azureEndpoint, setAzureEndpoint] = useState('');
  const [azureDeployment, setAzureDeployment] = useState('');
  const [azureApiVersion, setAzureApiVersion] = useState('');
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [connectionTested, setConnectionTested] = useState(false);

  const handleConfigChange = (newConfig: Partial<ProviderConfig>) => {
    const updatedConfig = { provider, apiKey, azureEndpoint, azureDeployment, azureApiVersion, ...newConfig };
    onConfigChange(updatedConfig);
    setConnectionTested(false);
    onConnectionTest(false);
  };

  const handleTestConnection = async () => {
    if (!apiKey) {
      toast({ title: 'API Key Required', description: 'Please enter your API key.', variant: 'destructive' });
      return;
    }
    if (provider === 'azure_openai' && (!azureEndpoint || !azureDeployment)) {
      toast({ title: 'Azure Config Required', description: 'Please enter Azure endpoint and deployment.', variant: 'destructive' });
      return;
    }

    setIsTestingConnection(true);
    try {
      const config: ProviderConfig = { provider, apiKey };
      if (provider === 'azure_openai') {
        config.azureEndpoint = azureEndpoint;
        config.azureDeployment = azureDeployment;
        config.azureApiVersion = azureApiVersion || '2024-02-15-preview';
      }

      const response = await fetch('/api/test-provider', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });

      const data = await response.json();
      if (response.ok) {
        setConnectionTested(true);
        onConnectionTest(true);
        toast({ title: 'Connection Successful', description: data.message || 'Provider configuration is valid.' });
      } else {
        toast({ title: 'Connection Failed', description: data.error || 'Failed to connect.', variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: 'Connection Error', description: 'An error occurred.', variant: 'destructive' });
    } finally {
      setIsTestingConnection(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
      <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white">1. AI Provider Configuration</CardTitle>
          <CardDescription className="text-slate-400">Select and configure your preferred AI provider.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="provider" className="text-slate-300">Provider</Label>
            <Select
              value={provider}
              onValueChange={(value) => {
                const newProvider = value as Provider;
                setProvider(newProvider);
                handleConfigChange({ provider: newProvider });
              }}
            >
              <SelectTrigger id="provider" className="bg-slate-800/50 border-slate-700 text-white"><SelectValue /></SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700">
                <SelectItem value="openai">OpenAI</SelectItem>
                <SelectItem value="azure_openai">Azure OpenAI</SelectItem>
                <SelectItem value="gemini">Google Gemini</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="apiKey" className="text-slate-300">API Key</Label>
            <Input
              id="apiKey"
              type="password"
              value={apiKey}
              onChange={(e) => { setApiKey(e.target.value); handleConfigChange({ apiKey: e.target.value }); }}
              placeholder="Enter your API key"
              className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
            />
          </div>

          {provider === 'azure_openai' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label htmlFor="azureEndpoint" className="text-slate-300">Azure Endpoint</Label>
                <Input
                  id="azureEndpoint"
                  type="text"
                  value={azureEndpoint}
                  onChange={(e) => { setAzureEndpoint(e.target.value); handleConfigChange({ azureEndpoint: e.target.value }); }}
                  placeholder="https://your-resource.openai.azure.com"
                  className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="azureDeployment" className="text-slate-300">Deployment Name</Label>
                <Input
                  id="azureDeployment"
                  type="text"
                  value={azureDeployment}
                  onChange={(e) => { setAzureDeployment(e.target.value); handleConfigChange({ azureDeployment: e.target.value }); }}
                  placeholder="your-deployment-name"
                  className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="azureApiVersion" className="text-slate-300">API Version (Optional)</Label>
                <Input
                  id="azureApiVersion"
                  type="text"
                  value={azureApiVersion}
                  onChange={(e) => { setAzureApiVersion(e.target.value); handleConfigChange({ azureApiVersion: e.target.value }); }}
                  placeholder="2024-02-15-preview"
                  className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
            </motion.div>
          )}

          <Button onClick={handleTestConnection} disabled={isTestingConnection} className="w-full bg-slate-700 hover:bg-slate-600 text-white">
            {isTestingConnection ? (
              <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Testing...</>
            ) : connectionTested ? (
              <><CheckCircle2 className="mr-2 w-4 h-4 text-green-400" /> Connection Verified</>
            ) : (
              'Test Connection'
            )}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
