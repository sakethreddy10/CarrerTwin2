'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Book, Briefcase, LayoutDashboard, Lightbulb, Bot, MessageSquare, Users, Moon, Sun, LogOut } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import { useTheme } from 'next-themes';
import { Loader } from '@/components/ui/loader';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/guidance', icon: Lightbulb, label: 'Personalized Guidance' },
  { href: '/simulator', icon: Bot, label: 'Career Simulator' },
  { href: '/chat', icon: MessageSquare, label: 'Career Chat' },
  { href: '/parents', icon: Users, label: 'For Parents'},
  { href: '/jobs', icon: Briefcase, label: 'Job Market' },
  { href: '/resources', icon: Book, label: 'Resources' },
];

function ContentLoader() {
  return (
    <div className="flex h-full w-full items-center justify-center pt-20">
      <Loader className="h-8 w-8 text-primary" />
    </div>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [isNavigating, setIsNavigating] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    setIsNavigating(false);
  }, [pathname]);

  const handleStartOver = () => {
    Object.values(LOCAL_STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
    });
    router.push('/');
  };

  const handleLinkClick = (href: string) => {
    if (pathname !== href) {
      setIsNavigating(true);
    }
  };
  
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <Logo />
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.href}
                variant="ghost"
                size="sm"
                asChild
                className={cn(
                  'text-muted-foreground transition-colors hover:text-foreground',
                  pathname === item.href && 'text-primary hover:text-primary'
                )}
                onClick={() => handleLinkClick(item.href)}
              >
                <Link href={item.href}>
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.label}
                </Link>
              </Button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {mounted && (theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />)}
              <span className="sr-only">Toggle Theme</span>
            </Button>
             <Button variant="ghost" size="icon" onClick={handleStartOver}>
                <LogOut className="h-5 w-5" />
                <span className="sr-only">Start Over</span>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1 pt-16">
        <div className="container mx-auto p-4 sm:p-6">
            {isNavigating ? <ContentLoader /> : children}
        </div>
      </main>
    </div>
  );
}
