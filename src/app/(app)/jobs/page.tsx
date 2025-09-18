import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';

export default function JobsPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center animate-in fade-in-50">
        <Briefcase className="mb-4 h-16 w-16 text-muted-foreground" />
        <h1 className="text-3xl font-bold tracking-tight">Job Market Integration</h1>
        <p className="mt-2 text-muted-foreground">Coming Soon!</p>
        <p className="mt-4 max-w-md text-sm text-muted-foreground">
            We&apos;re working on integrating real-time job postings from platforms like LinkedIn and Naukri. Soon, you&apos;ll be able to see which jobs match your skills and get insights into market demand.
        </p>
    </div>
  );
}
