'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getPersonalizedRecommendations } from '@/lib/actions';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import { Loader } from '@/components/ui/loader';

const formSchema = z.object({
  academicBackground: z.string().min(10, 'Please provide more details about your academic background.'),
  interests: z.string().min(10, 'Please tell us more about your interests.'),
  personalityTraits: z.string().min(10, 'Describe your personality traits in a bit more detail.'),
  mistakes: z.string().min(10, 'Sharing your common mistakes helps us personalize your plan.'),
});

export function OnboardingForm() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      academicBackground: '',
      interests: '',
      personalityTraits: '',
      mistakes: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const result = await getPersonalizedRecommendations(values);
    setIsLoading(false);

    if (result.success && result.data) {
      localStorage.setItem(LOCAL_STORAGE_KEYS.ONBOARDING_DATA, JSON.stringify(values));
      localStorage.setItem(LOCAL_STORAGE_KEYS.ROADMAP_RESULT, JSON.stringify(result.data.roadmap));
      localStorage.setItem(LOCAL_STORAGE_KEYS.GUIDANCE_RESULT, JSON.stringify(result.data.guidance));
      toast({
        title: 'Success!',
        description: 'Your personalized career roadmap is ready.',
      });
      router.push('/dashboard');
    } else {
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: result.error,
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <FormField
              control={form.control}
              name="academicBackground"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Academic Background</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Final year Computer Science student, strong in math but weak in theory..." {...field} rows={5} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="interests"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interests & Hobbies</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Love gaming, building small web projects, fascinated by space..." {...field} rows={5} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="personalityTraits"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Personality Traits</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Introverted, creative, logical thinker, but get bored easily..." {...field} rows={5} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="mistakes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Common Mistakes or Weaknesses</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., I procrastinate on difficult tasks, I'm shy and avoid public speaking..." {...field} rows={5} />
                  </FormControl>
                  <FormDescription>
                    Being honest here helps us create a more effective plan.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>
        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
          {isLoading ? <Loader className="mr-2" /> : null}
          {isLoading ? 'Generating Your Future...' : 'Build My Roadmap'}
        </Button>
      </form>
    </Form>
  );
}
