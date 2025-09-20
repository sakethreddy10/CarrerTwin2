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
import { DollarSign, BarChart, FileText, Briefcase, BrainCircuit, Target, CheckCircle, TrendingUp, Info, Lightbulb, GraduationCap, DraftingCompass, Edit, MessageSquare } from 'lucide-react';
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

const splitPoints = (text: string) => {
    if (!text) return [];
    // Split by newline and then by numbered list items
    return text.split(/\n|\d+\.\s/).filter(p => p.trim().length > 0);
};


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

  const handleStartOver = () => {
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
        <header className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Your Career Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, {userName}. Here's your personalized roadmap.</p>
            </div>
            <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
                <Button asChild variant="outline">
                    <Link href="/?edit=true">
                        <Edit className="mr-2 h-4 w-4"/>
                        Edit Profile
                    </Link>
                </Button>
                <Button asChild>
                    <Link href="/chat">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Career Chat
                    </Link>
                </Button>
                <button onClick={handleStartOver} className="text-sm font-medium text-muted-foreground hover:text-foreground">
                    Start Over
                </button>
            </div>
        </header>

        <Card className="bg-gradient-to-br from-primary/10 via-card to-card border-2 border-primary/20 shadow-lg">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                        <Target className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <CardDescription>Your Primary Recommended Path</CardDescription>
                        <CardTitle className="text-2xl">{primaryPath.path}</CardTitle>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <div className="flex items-start gap-3 rounded-lg bg-muted/50 p-4">
                         <div className="text-primary pt-1"><BrainCircuit size={20} /></div>
                        <div>
                             <h4 className="font-semibold text-base">Why this path?</h4>
                            <p className="text-muted-foreground mt-1">{primaryPath.reasoning}</p>
                        </div>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="space-y-4 rounded-lg bg-muted/50 p-4">
                        <div className="flex items-center gap-3">
                            <BarChart size={20} className="text-primary"/>
                            <h4 className="font-semibold text-base">Skill Gap Analysis</h4>
                        </div>
                        <p className="text-muted-foreground text-sm">{primaryPath.skillGapAnalysis}</p>
                    </div>
                     <div className="space-y-4 rounded-lg bg-muted/50 p-4">
                        <div className="flex items-center gap-3">
                            <TrendingUp size={20} className="text-primary"/>
                            <h4 className="font-semibold text-base">Market Insights</h4>
                        </div>
                        <p className="text-muted-foreground text-sm">{primaryPath.salaryDemandInsights}</p>
                    </div>
                </div>
                 <div className="space-y-4 rounded-lg bg-muted/50 p-4">
                    <div className="flex items-center gap-3">
                        <DraftingCompass size={20} className="text-primary"/>
                        <h4 className="font-semibold text-base">Next Steps: Suggested Projects</h4>
                    </div>
                    <ul className="list-disc list-inside text-muted-foreground text-sm space-y-2">
                        {splitPoints(primaryPath.suggestedProjects).map((project, i) => (
                            <li key={i}>{project.replace(/^- /, '')}</li>
                        ))}
                    </ul>
                </div>
                 <div className="space-y-4 rounded-lg bg-muted/50 p-4">
                    <div className="flex items-center gap-3">
                        <GraduationCap size={20} className="text-primary"/>
                        <h4 className="font-semibold text-base">Learning Roadmap</h4>
                    </div>
                    <ul className="list-disc list-inside text-muted-foreground text-sm space-y-2">
                        {splitPoints(primaryPath.learningRoadmap).map((step, i) => (
                            <li key={i}>{step.replace(/^- /, '')}</li>
                        ))}
                    </ul>
                </div>

            </CardContent>
        </Card>

        <div>
            <h2 className="text-2xl font-bold tracking-tight">Other Suggested Paths</h2>
            <p className="text-muted-foreground">Explore these alternative directions that also align with your profile.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                {roadmap.careerPaths.slice(1).map((path, index) => (
                    <Card key={index} className="shadow-sm hover:shadow-md transition-shadow">
                        <CardHeader>
                            <CardTitle className="text-xl">{path.path}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="flex items-start gap-3">
                                <div className="text-primary pt-1 flex-shrink-0"><Lightbulb size={18} /></div>
                                <div>
                                    <h4 className="font-semibold">Reasoning</h4>
                                    <p className="text-muted-foreground text-sm">{path.reasoning}</p>

                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="text-primary pt-1 flex-shrink-0"><BarChart size={18} /></div>
                                <div>
                                    <h4 className="font-semibold">Skill Gap</h4>
                                    <p className="text-muted-foreground text-sm">{path.skillGapAnalysis}</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-3">
                                <div className="text-primary pt-1 flex-shrink-0"><FileText size={18} /></div>
                                <div>
                                    <h4 className="font-semibold">Learning Plan</h4>
                                    <ul className="list-disc list-inside text-muted-foreground text-sm space-y-1">
                                        {splitPoints(path.learningRoadmap).map((p, i) => (
                                            <li key={i}>{p.replace(/^- /, '')}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    </div>
  );
}
