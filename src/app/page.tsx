import Image from 'next/image';
import { OnboardingForm } from '@/components/onboarding-form';
import { Logo } from '@/components/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  return (
    <div className="flex min-h-screen flex-col">
      <header className="container mx-auto px-4 py-4">
        <Logo />
      </header>
      <main className="flex-1">
        <div className="container mx-auto flex flex-col items-center justify-center gap-12 px-4 py-16 text-center md:py-24">
          <div className="flex flex-col items-center gap-4">
            <h1 className="text-4xl font-extrabold tracking-tighter md:text-6xl font-headline">
              From Who You Are → To What You Can Become.
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              CareerTwin is your personalized AI co-pilot for navigating the complexities of career choices. Tell us about yourself, and we&apos;ll craft a unique roadmap just for you.
            </p>
          </div>
        </div>

        <section id="onboarding" className="w-full">
          <div className="container mx-auto max-w-4xl px-4 pb-24">
            <div className="rounded-xl border bg-card text-card-foreground shadow-2xl shadow-primary/10">
              <div className="p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold">Create Your Career Twin</h2>
                <OnboardingForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="container mx-auto p-4 text-center text-sm text-muted-foreground">
        <p>CareerTwin &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
