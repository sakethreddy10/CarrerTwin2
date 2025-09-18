import { Compass } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-foreground", className)}>
      <Compass className="h-6 w-6 text-primary" />
      <span className="text-xl font-bold">
        CareerTwin
      </span>
    </Link>
  );
}
