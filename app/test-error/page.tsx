'use client';

import { Button } from '@/components/ui/button';
import { useState } from 'react';
import Link from 'next/link';
import { Home, Bug, AlertTriangle } from 'lucide-react';

export default function TestErrorPage() {
  const [shouldError, setShouldError] = useState(false);

  if (shouldError) {
    throw new Error('This is a test error for demonstrating the error page!');
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="outline" size="sm">
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Error Page Testing</h1>
        </div>
        
        <p className="text-muted-foreground">
          Use the buttons below to test the different error pages and see how they look:
        </p>
        
        <div className="space-y-4">
          <Button 
            onClick={() => setShouldError(true)}
            variant="destructive"
            className="w-full justify-start"
            size="lg"
          >
            <Bug className="w-5 h-5 mr-3" />
            Trigger Runtime Error (error.tsx)
          </Button>
          
          <Button 
            onClick={() => window.location.href = '/this-page-does-not-exist'}
            variant="outline"
            className="w-full justify-start"
            size="lg"
          >
            <AlertTriangle className="w-5 h-5 mr-3" />
            Go to Non-existent Page (not-found.tsx)
          </Button>
        </div>

        <div className="mt-8 p-4 bg-muted/30 rounded-lg border border-border/30">
          <h3 className="font-semibold mb-2">Available Error Pages:</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• <code>error.tsx</code> - Handles runtime errors within the app</li>
            <li>• <code>not-found.tsx</code> - Handles 404 errors for missing pages</li>
            <li>• <code>global-error.tsx</code> - Handles critical application-wide errors</li>
          </ul>
        </div>
      </div>
    </div>
  );
}