'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CornerDownLeft, Bot, User } from 'lucide-react';
import { getCareerChatResponse } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import type { OnboardingData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader } from '@/components/ui/loader';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';

export type Message = {
  role: 'user' | 'model';
  content: string;
};

const formSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});

export default function ChatPage() {
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const data = localStorage.getItem(LOCAL_STORAGE_KEYS.ONBOARDING_DATA);
    if (!data) {
      router.push('/');
    } else {
      setOnboardingData(JSON.parse(data));
      setMessages([
        {
            role: 'model',
            content: "Hello! I'm your AI career advisor. How can I help you today? Feel free to ask me anything about your career path.",
        }
      ]);
    }
  }, [router]);

  useEffect(() => {
    if (scrollAreaRef.current) {
        // A bit of a hack to scroll to the bottom.
        setTimeout(() => {
            const viewport = scrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]');
            if (viewport) {
                viewport.scrollTop = viewport.scrollHeight;
            }
        }, 100);
    }
}, [messages]);


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: '',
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

    const userMessage: Message = { role: 'user', content: values.message };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);
    form.reset();

    const result = await getCareerChatResponse(newMessages, onboardingData);
    setIsLoading(false);

    if (result.success && result.data) {
      const modelMessage: Message = { role: 'model', content: result.data.response };
      setMessages([...newMessages, modelMessage]);
    } else {
      toast({
        variant: 'destructive',
        title: 'AI Response Failed',
        description: result.error,
      });
       // remove the user message if the API call fails
      setMessages(messages);
    }
  }

  return (
    <div className="flex h-[calc(100vh-100px)] flex-col animate-in fade-in-50">
        <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full" ref={scrollAreaRef}>
                <div className="p-4 sm:p-6 space-y-6">
                    {messages.map((message, index) => (
                    <div
                        key={index}
                        className={cn(
                        'flex items-start gap-4',
                        message.role === 'user' ? 'justify-end' : ''
                        )}
                    >
                        {message.role === 'model' && (
                        <Avatar className="h-9 w-9 border">
                            <AvatarFallback><Bot size={20}/></AvatarFallback>
                        </Avatar>
                        )}
                        <div
                        className={cn(
                            'max-w-md rounded-xl px-4 py-3 text-sm',
                            message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        )}
                        >
                        {message.content}
                        </div>
                        {message.role === 'user' && (
                        <Avatar className="h-9 w-9 border">
                             <AvatarFallback><User size={20}/></AvatarFallback>
                        </Avatar>
                        )}
                    </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-start gap-4">
                            <Avatar className="h-9 w-9 border">
                                <AvatarFallback><Bot size={20}/></AvatarFallback>
                            </Avatar>
                            <div className="max-w-md rounded-xl px-4 py-3 text-sm bg-muted flex items-center">
                                <Loader className="h-4 w-4" />
                            </div>
                        </div>
                    )}
                </div>
            </ScrollArea>
        </div>
        <div className="border-t bg-background p-4">
            <form onSubmit={form.handleSubmit(onSubmit)} className="relative flex items-center gap-2">
                <Textarea
                    {...form.register('message')}
                    placeholder="Ask a question about your career..."
                    className="min-h-1 flex-1 resize-none pr-16"
                    rows={1}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        form.handleSubmit(onSubmit)();
                        }
                    }}
                    disabled={isLoading || !onboardingData}
                />
                <Button
                    type="submit"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2"
                    disabled={isLoading || !onboardingData}
                >
                    <CornerDownLeft size={16} />
                </Button>
            </form>
        </div>
    </div>
  );
}
