
'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { OnboardingForm } from '@/components/onboarding-form';
import { Logo } from '@/components/logo';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function HomePageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showOnboarding, setShowOnboarding] = useState(false);
  
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-journey') || PlaceHolderImages[0];


  useEffect(() => {
    const data = localStorage.getItem(LOCAL_STORAGE_KEYS.ONBOARDING_DATA);
    const isEditing = searchParams.get('edit') === 'true';

    if (isEditing) {
        setShowOnboarding(true);
        setTimeout(() => {
            document.getElementById('onboarding')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        return;
    }

    if (data && !isEditing) {
      router.replace('/dashboard');
    }
  }, [router, searchParams]);
  
  const handleGetStarted = () => {
    setShowOnboarding(true);
    setTimeout(() => {
      document.getElementById('onboarding')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="container mx-auto px-4 py-4">
        <Logo />
      </header>
      <main className="flex-1">
        <section className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 py-16 text-center md:grid-cols-2 md:py-24 md:text-left">
          <div className="flex flex-col items-center gap-6 md:items-start">
            <h1 className="text-4xl font-extrabold tracking-tighter md:text-6xl">
              From Who You Are → To What You Can Become.
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              CareerTwin is your personalized AI co-pilot for navigating the complexities of career choices. Tell us about yourself, and we&apos;ll craft a unique roadmap just for you.
            </p>
             <Button size="lg" onClick={handleGetStarted} className="w-full md:w-auto">
                Get Started
            </Button>
          </div>
          <div className="relative h-64 w-full md:h-auto md:w-full md:aspect-video">
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="rounded-xl object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
          </div>
        </section>

        {showOnboarding && (
            <section id="onboarding" className="w-full bg-muted/50 animate-in fade-in-50 duration-500">
              <div className="container mx-auto max-w-4xl px-4 py-24">
                  <div className="p-6 md:p-8 bg-card rounded-lg shadow-sm border">
                    <h2 className="mb-6 text-center text-3xl font-bold">Create Your Career Twin</h2>
                    <OnboardingForm />
                  </div>
              </div>
            </section>
        )}
      </main>
      <footer className="container mx-auto p-4 text-center text-sm text-muted-foreground">
        <p>CareerTwin &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
