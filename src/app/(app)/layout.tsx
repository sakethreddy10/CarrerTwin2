'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Book, Briefcase, LayoutDashboard, Lightbulb, Bot, Settings, LogOut, MessageSquare, Users, Moon, Sun } from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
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

const settingsNavItems = [
    { href: '/settings', icon: Settings, label: 'Settings' },
];

function ContentLoader() {
  return (
    <div className="flex h-full w-full items-center justify-center">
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
    // Hide loader when path changes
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
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href} onClick={() => handleLinkClick(item.href)}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className='flex-col items-start gap-2'>
           <SidebarMenu>
             <SidebarMenuItem>
                 <SidebarMenuButton
                    variant='ghost'
                    className="w-full justify-start"
                    onClick={toggleTheme}
                    tooltip="Toggle Theme"
                 >
                     {mounted && (theme === 'light' ? <Moon /> : <Sun />)}
                     <span className="sr-only">Toggle Theme</span>
                     <span>Toggle Theme</span>
                </SidebarMenuButton>
             </SidebarMenuItem>
             {settingsNavItems.map((item) => (
                <SidebarMenuItem key={item.href} onClick={() => handleLinkClick(item.href)}>
                    <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.label}
                    >
                    <Link href={item.href}>
                        <item.icon />
                        <span>{item.label}</span>
                    </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
            <SidebarMenuItem>
                 <SidebarMenuButton
                    variant='ghost'
                    className="w-full justify-start"
                    onClick={handleStartOver}
                    tooltip="Start Over"
                 >
                    <LogOut />
                    <span>Start Over</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
           </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <main className="flex-1 p-4 sm:p-6">
            {isNavigating ? <ContentLoader /> : children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
