'use client';

import { useState, useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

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
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getPersonalizedRecommendations } from '@/lib/actions';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import { Loader } from '@/components/ui/loader';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Input } from './ui/input';

const formSchema = z.object({
  academicBackground: z.string().min(10, 'Please provide more details about your academic background.'),
  interests: z.string().min(10, 'Please tell us more about your interests.'),
  personalityTraits: z.string().min(10, 'Describe your personality traits in a bit more detail.'),
  currentSkills: z.string().min(3, 'Please list at least one skill, separated by commas.'),
  mistakes: z.string().min(10, 'Sharing your common mistakes helps us personalize your plan.'),
  targetedJobRoles: z.string().min(3, 'Please enter at least one target job role, separated by commas.'),
});

const formSteps = [
  {
    name: 'academicBackground' as const,
    label: 'Academic Background',
    placeholder: 'e.g., Final year Computer Science student, strong in math but weak in theory...',
    description: 'First, tell us about your educational journey.',
    isTextarea: true,
  },
  {
    name: 'interests' as const,
    label: 'Interests & Hobbies',
    placeholder: 'e.g., Love gaming, building small web projects, fascinated by space...',
    description: "What do you enjoy doing in your free time?",
    isTextarea: true,
  },
  {
    name: 'personalityTraits' as const,
    label: 'Personality Traits',
    placeholder: 'e.g., Introverted, creative, logical thinker, but get bored easily...',
    description: 'How would you describe your personality?',
    isTextarea: true,
  },
   {
    name: 'currentSkills' as const,
    label: 'Current Skills',
    placeholder: 'e.g., React, Python, Figma, Public Speaking',
    description: 'List your current skills, separated by commas.',
    isTextarea: false,
  },
  {
    name: 'mistakes' as const,
    label: 'Common Mistakes or Weaknesses',
    placeholder: 'e.g., I procrastinate on difficult tasks, I\'m shy and avoid public speaking...',
    description: 'Being honest here helps us create a more effective plan.',
    isTextarea: true,
  },
  {
    name: 'targetedJobRoles' as const,
    label: 'Targeted Job Roles',
    placeholder: 'e.g., Software Engineer, Product Manager, Data Analyst...',
    description: 'List any job roles you are considering, separated by commas.',
    isTextarea: false,
  },
];

export function OnboardingForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      academicBackground: '',
      interests: '',
      personalityTraits: '',
      mistakes: '',
      targetedJobRoles: '',
      currentSkills: '',
    },
  });

  const triggerValidation = async (fieldName: keyof z.infer<typeof formSchema>) => {
    const isValid = await form.trigger(fieldName);
    if (isValid) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    const currentField = formSteps[currentStep].name;
    triggerValidation(currentField);
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(0, prev - 1));
  };
  
  useEffect(() => {
    const storedData = localStorage.getItem(LOCAL_STORAGE_KEYS.ONBOARDING_DATA);
    if(storedData) {
        try {
            const parsedData = JSON.parse(storedData);
            form.reset(parsedData);
        } catch(e) {
            console.error("Failed to parse onboarding data from localStorage", e)
        }
    }
  }, [form]);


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

  const progress = ((currentStep + 1) / formSteps.length) * 100;
  const currentFieldData = formSteps[currentStep];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Progress value={progress} className="w-full h-2" />
        
        <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <FormField
                control={form.control}
                name={currentFieldData.name}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">{currentFieldData.label}</FormLabel>
                     <FormDescription>
                      {currentFieldData.description}
                    </FormDescription>
                    <FormControl>
                      {currentFieldData.isTextarea ? (
                         <Textarea 
                            placeholder={currentFieldData.placeholder}
                            {...field} 
                            rows={6}
                            className="mt-4 text-base"
                        />
                      ) : (
                        <Input
                            placeholder={currentFieldData.placeholder}
                            {...field}
                            className="mt-4 text-base"
                        />
                      )}
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </motion.div>
        </AnimatePresence>

        <div className="flex justify-between items-center pt-4 flex-wrap gap-4">
            <Button type="button" variant="ghost" onClick={handlePrev} disabled={currentStep === 0 || isLoading}>
                <ArrowLeft className="mr-2 h-4 w-4"/>
                Back
            </Button>
            
            {currentStep < formSteps.length - 1 ? (
                <Button type="button" onClick={handleNext} disabled={isLoading}>
                    Next
                    <ArrowRight className="ml-2 h-4 w-4"/>
                </Button>
            ) : (
                <Button type="submit" size="lg" disabled={isLoading} className="w-full sm:w-auto">
                {isLoading && <Loader className="mr-2" />}
                {isLoading ? 'Generating Your Future...' : 'Build My Roadmap'}
                </Button>
            )}
        </div>
      </form>
    </Form>
  );
}
