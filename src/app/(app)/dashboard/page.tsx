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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import type { RoadmapResult } from '@/lib/types';
import { DollarSign, BarChart, FileText, Briefcase, BrainCircuit } from 'lucide-react';

function DashboardSkeleton() {
    return (
        <div className="space-y-4">
            <Skeleton className="h-10 w-1/3" />
            <Skeleton className="h-6 w-2/3" />
            <div className="space-y-4 pt-4">
                {[1, 2, 3].map((i) => (
                    <Card key={i}>
                        <CardHeader>
                            <Skeleton className="h-8 w-1/2" />
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-5/6" />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

export default function DashboardPage() {
  const [roadmap, setRoadmap] = useState<RoadmapResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const data = localStorage.getItem(LOCAL_STORAGE_KEYS.ROADMAP_RESULT);
    if (!data) {
      router.push('/');
    } else {
      setRoadmap(JSON.parse(data));
      setIsLoading(false);
    }
  }, [router]);

  if (isLoading) {
    return <DashboardSkeleton />;
  }
  
  if (!roadmap) {
    return null;
  }

  const Section = ({ icon, title, content }: { icon: React.ReactNode; title: string; content: string }) => (
    <div className="flex items-start gap-4 rounded-lg bg-muted/50 p-4">
        <div className="text-primary">{icon}</div>
        <div>
            <h4 className="font-semibold">{title}</h4>
            <p className="text-muted-foreground">{content}</p>
        </div>
    </div>
  );

  return (
    <div className="animate-in fade-in-50">
        <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Your Personalized Career Roadmap</h1>
            <p className="text-muted-foreground">Here are 3-5 career paths tailored to your profile. Explore each one to find your best fit.</p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
            {roadmap.careerPaths.map((path, index) => (
                <AccordionItem value={`item-${index}`} key={index} className="rounded-lg border bg-card shadow-sm">
                    <AccordionTrigger className="px-6 text-lg font-semibold hover:no-underline">
                        {path.path}
                    </AccordionTrigger>
                    <AccordionContent className="px-6">
                        <div className="space-y-6">
                            <Section icon={<BrainCircuit size={20} />} title="Why this path?" content={path.reasoning} />
                            <Section icon={<BarChart size={20} />} title="Skill Gap Analysis" content={path.skillGapAnalysis} />
                            <Section icon={<FileText size={20} />} title="Learning Roadmap" content={path.learningRoadmap} />
                            <Section icon={<Briefcase size={20} />} title="Suggested Projects" content={path.suggestedProjects} />
                            <Section icon={<DollarSign size={20} />} title="Salary & Demand Insights" content={path.salaryDemandInsights} />
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    </div>
  );
}
