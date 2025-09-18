'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getCareerSimulation } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import type { OnboardingData, SimulationResult } from '@/lib/types';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader } from '@/components/ui/loader';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from 'lucide-react';

const formSchema = z.object({
  currentCareerPath: z.string().min(3, 'Please enter a valid career path.'),
  desiredCareerPath: z.string().min(3, 'Please enter a valid career path.'),
});

export default function SimulatorPage() {
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const data = localStorage.getItem(LOCAL_STORAGE_KEYS.ONBOARDING_DATA);
    if (!data) {
      router.push('/');
    } else {
      setOnboardingData(JSON.parse(data));
    }
  }, [router]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentCareerPath: '',
      desiredCareerPath: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!onboardingData) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'User profile not found. Please complete onboarding.',
      });
      router.push('/');
      return;
    }

    setIsLoading(true);
    setSimulationResult(null);
    const result = await getCareerSimulation(values, onboardingData);
    setIsLoading(false);

    if (result.success && result.data) {
      setSimulationResult(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Simulation Failed',
        description: result.error,
      });
    }
  }

  return (
    <div className="animate-in fade-in-50 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Career Simulator</h1>
        <p className="text-muted-foreground">Curious about a career change? Test "what if" scenarios to see potential outcomes.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Run a Simulation</CardTitle>
          <CardDescription>Enter a current and desired career path to see what a switch might look like.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="currentCareerPath"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Path</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Software Engineer" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="desiredCareerPath"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Desired Path</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Product Manager" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isLoading || !onboardingData}>
                {isLoading && <Loader className="mr-2 h-4 w-4" />}
                {isLoading ? 'Simulating...' : 'Run Simulation'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <Alert>
            <Terminal className="h-4 w-4" />
            <AlertTitle>AI is thinking...</AlertTitle>
            <AlertDescription>
                Generating your career simulation. This may take a moment.
            </AlertDescription>
        </Alert>
      )}

      {simulationResult && (
        <Card className="animate-in fade-in-50">
          <CardHeader>
            <CardTitle>Simulation Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Potential Outcomes</h3>
              <p className="text-muted-foreground">{simulationResult.potentialOutcomes}</p>
            </div>
            <div>
              <h3 className="font-semibold">Required Skills</h3>
              <p className="text-muted-foreground">{simulationResult.requiredSkills}</p>
            </div>
            <div>
              <h3 className="font-semibold">Risks and Challenges</h3>
              <p className="text-muted-foreground">{simulationResult.risks}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
