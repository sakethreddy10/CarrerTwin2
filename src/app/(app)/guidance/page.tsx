'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import type { GuidanceResult } from '@/lib/types';
import { CheckCircle } from 'lucide-react';

function GuidanceSkeleton() {
    return (
        <div className="space-y-4">
            {[1, 2].map(i => (
                <Card key={i}>
                    <CardHeader>
                        <Skeleton className="h-8 w-1/3" />
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <Skeleton className="h-4 w-full" />
                             <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-5/6" />
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}

const splitPoints = (text: string) => {
    if (!text) return [];
    // Split by newline and then by numbered list items or hyphens
    return text.split(/\n|\d+\.\s|\-\s/).filter(p => p.trim().length > 0);
};

export default function GuidancePage() {
  const [guidance, setGuidance] = useState<GuidanceResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const data = localStorage.getItem(LOCAL_STORAGE_KEYS.GUIDANCE_RESULT);
    if (!data) {
      router.push('/');
    } else {
      setGuidance(JSON.parse(data));
      setIsLoading(false);
    }
  }, [router]);

  if (isLoading) {
    return <GuidanceSkeleton />;
  }

  if (!guidance) {
    return null;
  }

  return (
    <div className="animate-in fade-in-50">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Personalized Guidance</h1>
        <p className="text-muted-foreground">Here is personalized guidance to help you overcome your self-identified challenges.</p>
      </div>

      <div className="space-y-6">
        {guidance.guidance.map((item, index) => (
          <Card key={index} className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">{item.mistake}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="prose prose-sm max-w-none text-card-foreground dark:prose-invert">
                    <p className="text-muted-foreground">Actionable Guidance:</p>
                    <ul className="space-y-2 mt-2">
                        {splitPoints(item.actionableGuidance).map((g, i) => (
                           <li key={i} className="flex items-start gap-3">
                                <CheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-primary"/>
                                <span>{g.replace(/^- /, '')}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
