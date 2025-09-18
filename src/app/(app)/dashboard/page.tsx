'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import type { OnboardingData, RoadmapResult } from '@/lib/types';
import { DollarSign, BarChart, FileText, Briefcase, BrainCircuit, Target, CheckCircle, TrendingUp, Info } from 'lucide-react';
import Link from 'next/link';

function DashboardSkeleton() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-64 mt-2" />
                </div>
                <div className="flex items-center gap-4">
                    <Skeleton className="h-10 w-28" />
                    <Skeleton className="h-6 w-16" />
                </div>
            </div>
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-64 w-full mt-6" />
            <Skeleton className="h-32 w-full mt-6" />
        </div>
    );
}

export default function DashboardPage() {
  const [roadmap, setRoadmap] = useState<RoadmapResult | null>(null);
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const roadmapData = localStorage.getItem(LOCAL_STORAGE_KEYS.ROADMAP_RESULT);
    const userData = localStorage.getItem(LOCAL_STORAGE_KEYS.ONBOARDING_DATA);

    if (!roadmapData || !userData) {
      router.push('/');
    } else {
      setRoadmap(JSON.parse(roadmapData));
      setOnboardingData(JSON.parse(userData));
      setIsLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    Object.values(LOCAL_STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
    });
    router.push('/');
  };

  if (isLoading || !roadmap || !onboardingData) {
    return <DashboardSkeleton />;
  }
  
  const primaryPath = roadmap.careerPaths[0];
  const userName = "User"; // Placeholder for username

  return (
    <div className="animate-in fade-in-50 space-y-8">
        <header className="flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Your Career Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, {userName}. Here's your personalized roadmap.</p>
            </div>
            <div className="flex items-center gap-4">
                <Button asChild>
                    <Link href="/chat">Career Chat</Link>
                </Button>
                <button onClick={handleLogout} className="text-sm font-medium text-muted-foreground hover:text-foreground">
                    Logout
                </button>
            </div>
        </header>

        <Card className="bg-gradient-to-br from-primary/10 via-card to-card">
            <CardHeader>
                <CardTitle className="text-2xl">Your Primary Recommended Path</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="text-xl font-bold text-primary">{primaryPath.path}</h3>
                    <p className="text-muted-foreground max-w-3xl mt-1">{primaryPath.reasoning}</p>
                </div>
                
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-4">
                        <h4 className="font-semibold text-lg">Skill Gap Analysis</h4>
                        <p className="text-muted-foreground">{primaryPath.skillGapAnalysis}</p>
                    </div>
                     <div className="space-y-4">
                        <h4 className="font-semibold text-lg">Market Insights</h4>
                        <p className="text-muted-foreground">{primaryPath.salaryDemandInsights}</p>
                    </div>
                </div>
                 <div className="space-y-4">
                    <h4 className="font-semibold text-lg">Next Steps: Suggested Projects</h4>
                    <p className="text-muted-foreground">{primaryPath.suggestedProjects}</p>
                </div>
                 <div className="space-y-4">
                    <h4 className="font-semibold text-lg">Learning Roadmap</h4>
                    <p className="text-muted-foreground">{primaryPath.learningRoadmap}</p>
                </div>

            </CardContent>
        </Card>

        <div>
            <h2 className="text-2xl font-bold tracking-tight">Other Suggested Paths</h2>
            <p className="text-muted-foreground">Explore these alternative directions that also align with your profile.</p>
            <Accordion type="single" collapsible className="w-full space-y-4 mt-4">
                {roadmap.careerPaths.slice(1).map((path, index) => (
                    <AccordionItem value={`item-${index}`} key={index} className="rounded-lg border bg-card shadow-sm">
                        <AccordionTrigger className="px-6 text-lg font-semibold hover:no-underline">
                            {path.path}
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6">
                            <div className="space-y-6">
                                <div className="flex items-start gap-4 rounded-lg bg-muted/50 p-4">
                                    <div className="text-primary pt-1"><BrainCircuit size={20} /></div>
                                    <div>
                                        <h4 className="font-semibold">Why this path?</h4>
                                        <p className="text-muted-foreground text-sm">{path.reasoning}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 rounded-lg bg-muted/50 p-4">
                                    <div className="text-primary pt-1"><BarChart size={20} /></div>
                                    <div>
                                        <h4 className="font-semibold">Skill Gap Analysis</h4>
                                        <p className="text-muted-foreground text-sm">{path.skillGapAnalysis}</p>
                                    </div>
                                </div>
                                 <div className="flex items-start gap-4 rounded-lg bg-muted/50 p-4">
                                    <div className="text-primary pt-1"><FileText size={20} /></div>
                                    <div>
                                        <h4 className="font-semibold">Learning Roadmap</h4>
                                        <p className="text-muted-foreground text-sm">{path.learningRoadmap}</p>
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    </div>
  );
}
