'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getParentalGuide } from '@/lib/actions';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import type { OnboardingData, RoadmapResult, ParentalGuideResult } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader } from '@/components/ui/loader';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Users, BookOpen, Lightbulb, MessageCircle, ArrowRight } from 'lucide-react';

export default function ParentsPage() {
    const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
    const [roadmap, setRoadmap] = useState<RoadmapResult | null>(null);
    const [guide, setGuide] = useState<ParentalGuideResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const userData = localStorage.getItem(LOCAL_STORAGE_KEYS.ONBOARDING_DATA);
        const roadmapData = localStorage.getItem(LOCAL_STORAGE_KEYS.ROADMAP_RESULT);
        if (!userData || !roadmapData) {
          router.push('/');
        } else {
          setOnboardingData(JSON.parse(userData));
          setRoadmap(JSON.parse(roadmapData));
        }
    }, [router]);

    const handleGenerateGuide = async () => {
        if (!onboardingData || !roadmap) return;
        
        setIsLoading(true);
        setGuide(null);

        const result = await getParentalGuide(onboardingData, roadmap.careerPaths[0]);
        setIsLoading(false);

        if (result.success && result.data) {
            setGuide(result.data);
        } else {
            // You can add a toast notification here for the error
            console.error(result.error);
        }
    };
    
    const splitPoints = (text: string) => {
        if (!text) return [];
        return text.split(/\n|\d+\.\s|\-\s/).filter(p => p.trim().length > 0);
    };

    return (
        <div className="animate-in fade-in-50 space-y-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Parental Support Guide</h1>
                <p className="text-muted-foreground">A personalized guide to help you support your child's career journey.</p>
            </div>

            {!guide && !isLoading && (
                 <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                             <Users className="h-10 w-10 text-primary" />
                        </div>
                       
                        <CardTitle className="mt-4">Understand and Support Your Child's Future</CardTitle>
                        <CardDescription className="max-w-prose mx-auto">
                            Generate a personalized guide based on your child's career roadmap. This report will provide insights into their recommended career path and offer actionable advice on how you can be their best supporter.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button size="lg" onClick={handleGenerateGuide} disabled={!onboardingData || !roadmap}>
                            Generate Parent's Guide
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </CardContent>
                </Card>
            )}

            {isLoading && (
                <Alert>
                    <Loader className="h-4 w-4" />
                    <AlertTitle>Building the Guide...</AlertTitle>
                    <AlertDescription>
                        The AI is creating a personalized support guide for you. This might take a moment.
                    </AlertDescription>
                </Alert>
            )}

            {guide && (
                 <div className="space-y-6 animate-in fade-in-50">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <BookOpen className="h-6 w-6 text-primary"/>
                                <CardTitle>Understanding the Path: {roadmap?.careerPaths[0].path}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{guide.careerOverview}</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <Lightbulb className="h-6 w-6 text-primary"/>
                                <CardTitle>Why It's a Great Fit for Your Child</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{guide.whyItFits}</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <Users className="h-6 w-6 text-primary"/>
                                <CardTitle>How You Can Help</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                {splitPoints(guide.supportStrategies).map((point, index) => (
                                    <li key={index}>{point.replace(/^- /, '')}</li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                             <div className="flex items-center gap-3">
                                <MessageCircle className="h-6 w-6 text-primary"/>
                                <CardTitle>Conversation Starters</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                             <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                {splitPoints(guide.communicationTips).map((point, index) => (
                                    <li key={index}>{point.replace(/^- /, '')}</li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                 </div>
            )}
        </div>
    );
}
