'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DebugHotelbedsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleDebug = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/debug-hotelbeds');
      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({ error: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-8">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Hotelbeds API Debug</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            onClick={handleDebug} 
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? 'Debugging...' : 'Debug API'}
          </Button>
          
          {result && (
            <div className="mt-4 p-4 bg-slate-100 rounded-lg">
              <h3 className="font-semibold mb-2">Debug Result:</h3>
              <pre className="text-sm overflow-auto whitespace-pre-wrap">
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

