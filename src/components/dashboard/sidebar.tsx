
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
    LayoutGrid, 
    Settings, 
    HelpCircle,
    Library
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Image from 'next/image';

const navTopItems = [
  { icon: LayoutGrid, label: 'Dashboard', href: '/dashboard' },
];

const navBottomItems = [
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
  { icon: HelpCircle, label: 'Support', href: '#' },
];

const NavItem = ({ item, pathname }: { item: { icon: React.ElementType, label: string, href: string }, pathname: string }) => {
    const Icon = item.icon;
    const isActive = pathname === item.href;
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Link href={item.href}>
                    <div className={cn(
                        "flex items-center justify-center h-12 w-12 rounded-lg transition-colors",
                        isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    )}>
                        <Icon className="h-6 w-6" />
                    </div>
                </Link>
            </TooltipTrigger>
            <TooltipContent side="right">
                <p>{item.label}</p>
            </TooltipContent>
        </Tooltip>
    );
};


export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <TooltipProvider>
      <aside className="hidden md:flex flex-col items-center w-20 bg-background border-r py-4">
        <Link href="/dashboard" className="mb-6">
            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-primary-foreground">
              <Library className="h-6 w-6" />
            </div>
        </Link>
        <nav className="flex flex-col items-center gap-2">
          {navTopItems.map((item) => (
            <NavItem key={item.label} item={item} pathname={pathname} />
          ))}
        </nav>
        <div className="mt-auto flex flex-col items-center gap-2">
            {navBottomItems.map((item) => (
                <NavItem key={item.label} item={item} pathname={pathname} />
            ))}
             <div className="mt-2">
                <Avatar className="h-10 w-10">
                    <Image src="https://picsum.photos/100/100" alt="User" width={40} height={40} data-ai-hint="person face" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
             </div>
        </div>
      </aside>
    </TooltipProvider>
  );
}
