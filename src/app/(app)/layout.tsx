'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Book, Briefcase, LayoutDashboard, Lightbulb, Bot, Settings, LogOut, Sun, Moon, MessageSquare } from 'lucide-react';
import { useTheme } from 'next-themes';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Sidebar,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/guidance', icon: Lightbulb, label: 'Personalized Guidance' },
  { href: '/simulator', icon: Bot, label: 'Career Simulator' },
  { href: '/chat', icon: MessageSquare, label: 'Career Chat' },
  { href: '/jobs', icon: Briefcase, label: 'Job Market' },
  { href: '/resources', icon: Book, label: 'Resources' },
];

const settingsNavItems = [
    { href: '/settings', icon: Settings, label: 'Settings' },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    Object.values(LOCAL_STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
    });
    router.push('/');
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
              <SidebarMenuItem key={item.href}>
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
             {settingsNavItems.map((item) => (
                <SidebarMenuItem key={item.href}>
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
                    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                    tooltip="Toggle Theme"
                 >
                    {mounted ? (
                        theme === 'light' ? <Moon /> : <Sun />
                    ) : (
                        <Moon />
                    )}
                    <span className="sr-only">Toggle Theme</span>
                    <span>Toggle Theme</span>
                 </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                 <SidebarMenuButton
                    variant='ghost'
                    className="w-full justify-start"
                    onClick={handleLogout}
                    tooltip="Logout"
                 >
                    <LogOut />
                    <span>Logout</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
           </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-background/95 px-4 lg:h-[60px] lg:px-6">
            <SidebarTrigger className="md:hidden" />
            <div className="flex-1">
                <h1 className="text-lg font-semibold">
                    {[...navItems, ...settingsNavItems].find(item => item.href === pathname)?.label || 'CareerTwin'}
                </h1>
            </div>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
