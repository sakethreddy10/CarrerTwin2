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
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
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
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
            </div>
            <Skeleton className="h-64 w-full" />
        </div>
    );
}

const StatCard = ({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) => (
    <Card>
        <CardContent className="p-4 flex items-center gap-4">
            <div className="bg-muted p-3 rounded-lg">
                {icon}
            </div>
            <div>
                <p className="text-sm text-muted-foreground">{title}</p>
                <p className="text-2xl font-bold">{value}</p>
            </div>
        </CardContent>
    </Card>
);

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
  const userName = "Saketh"; // Placeholder for username

  return (
    <div className="animate-in fade-in-50 space-y-6">
        <header className="flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-bold">CareerTwin</h1>
                <p className="text-muted-foreground">Welcome back, {userName}</p>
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

        <Tabs defaultValue="overview">
            <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="skill-readiness" disabled>Skill Readiness</TabsTrigger>
                <TabsTrigger value="micro-goals" disabled>Micro Goals</TabsTrigger>
                <TabsTrigger value="job-matches" disabled>Job Matches</TabsTrigger>
                <TabsTrigger value="learning-path" disabled>Learning Path</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="mt-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <StatCard icon={<Target className="text-primary" />} title="Career Match" value="75%" />
                    <StatCard icon={<BarChart className="text-primary" />} title="Skill Readiness" value="75%" />
                    <StatCard icon={<CheckCircle className="text-primary" />} title="Goals Completed" value="1/3" />
                    <StatCard icon={<Briefcase className="text-primary" />} title="Job Matches" value="3" />
                </div>

                <Card className="mt-6">
                    <CardHeader>
                       <CardTitle>Your Primary Career Path</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-bold text-primary">{primaryPath.path}</h3>
                                <p className="text-muted-foreground max-w-lg mt-1">{primaryPath.suggestedProjects.split('.')[0]}.</p>
                            </div>
                            <div className="text-right">
                                <p className="text-3xl font-bold text-primary">75%</p>
                                <p className="text-sm text-muted-foreground">Match Score</p>
                            </div>
                        </div>

                        <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                            <div className="flex items-start gap-3">
                                <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5"/>
                                <div>
                                    <h4 className="font-semibold text-blue-800 dark:text-blue-300">Why This Path Fits You</h4>
                                    <p className="text-sm text-blue-700 dark:text-blue-400/80">{primaryPath.reasoning}</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                                <CardContent className="p-4 text-center">
                                    <p className="text-sm font-medium text-green-800 dark:text-green-300">Salary Range</p>
                                    <p className="text-lg font-bold text-green-900 dark:text-green-200">{primaryPath.salaryDemandInsights.split(' ')[1] || '₹8-15 LPA'}</p>
                                </CardContent>
                            </Card>
                             <Card className="bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800">
                                <CardContent className="p-4 text-center">
                                    <p className="text-sm font-medium text-orange-800 dark:text-orange-300">Market Demand</p>
                                    <p className="text-lg font-bold text-orange-900 dark:text-orange-200">{primaryPath.salaryDemandInsights.includes('High') ? 'High' : 'Medium'}</p>
                                </CardContent>
                            </Card>
                             <Card className="bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
                                <CardContent className="p-4 text-center">
                                    <p className="text-sm font-medium text-purple-800 dark:text-purple-300">Growth</p>
                                    <p className="text-lg font-bold text-purple-900 dark:text-purple-200">Growing</p>
                                </CardContent>
                            </Card>
                        </div>

                    </CardContent>
                </Card>

                 <div className="mt-6">
                    <h2 className="text-xl font-bold tracking-tight">Other Suggested Paths</h2>
                     <Accordion type="single" collapsible className="w-full space-y-4 mt-4">
                        {roadmap.careerPaths.slice(1).map((path, index) => (
                            <AccordionItem value={`item-${index}`} key={index} className="rounded-lg border bg-card shadow-sm">
                                <AccordionTrigger className="px-6 text-lg font-semibold hover:no-underline">
                                    {path.path}
                                </AccordionTrigger>
                                <AccordionContent className="px-6">
                                    <div className="space-y-6">
                                        <div className="flex items-start gap-4 rounded-lg bg-muted/50 p-4">
                                            <div className="text-primary"><BrainCircuit size={20} /></div>
                                            <div>
                                                <h4 className="font-semibold">Why this path?</h4>
                                                <p className="text-muted-foreground">{path.reasoning}</p>
                                            </div>
                                        </div>
                                         <div className="flex items-start gap-4 rounded-lg bg-muted/50 p-4">
                                            <div className="text-primary"><BarChart size={20} /></div>
                                            <div>
                                                <h4 className="font-semibold">Skill Gap Analysis</h4>
                                                <p className="text-muted-foreground">{path.skillGapAnalysis}</p>
                                            </div>
                                        </div>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>


            </TabsContent>
        </Tabs>
    </div>
  );
}
