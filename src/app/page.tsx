
import { Suspense } from 'react';
import { HomePageClient } from '@/components/home-page-client';
import { Skeleton } from '@/components/ui/skeleton';

function HomePageSkeleton() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
       <header className="container mx-auto px-4 py-4">
        <Skeleton className="h-8 w-36" />
      </header>
       <main className="flex-1">
        <section className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 py-16 text-center md:grid-cols-2 md:py-24 md:text-left">
          <div className="flex flex-col items-center gap-6 md:items-start">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-8 w-4/5" />
            <Skeleton className="h-6 w-full max-w-2xl" />
            <Skeleton className="h-12 w-32" />
          </div>
          <div className="relative h-64 w-full md:h-auto md:w-full md:aspect-video">
             <Skeleton className="h-full w-full rounded-xl" />
          </div>
        </section>
      </main>
      <footer className="container mx-auto p-4 text-center text-sm text-muted-foreground">
        <Skeleton className="h-4 w-48 mx-auto" />
      </footer>
    </div>
  )
}


export default function Home() {
  return (
    <Suspense fallback={<HomePageSkeleton />}>
      <HomePageClient />
    </Suspense>
  );
}
