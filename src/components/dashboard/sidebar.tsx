
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
    LayoutGrid, 
    Settings, 
    HelpCircle,
    Library,
    ShoppingBag,
    TabletSmartphone,
    Share2,
    BrainCircuit
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Image from 'next/image';
import { Separator } from '../ui/separator';

const navTopItems = [
  { icon: LayoutGrid, label: 'Dashboard', href: '/dashboard' },
];

const growthToolsItems = [
    { icon: ShoppingBag, label: 'Marketplace', href: '/dashboard/marketplace' },
    { icon: TabletSmartphone, label: 'Vendor App', href: '/dashboard/vendor-app' },
    { icon: Share2, label: 'Social Commerce', href: '/dashboard/social-commerce' },
    { icon: BrainCircuit, label: 'AI Insights', href: '/dashboard/ai-insights' },
]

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
                        "flex items-center justify-center h-10 w-10 rounded-lg transition-colors",
                        isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    )}>
                        <Icon className="h-5 w-5" />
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
      <aside className="hidden md:flex flex-col items-center w-16 bg-background border-r h-full">
        <Link href="/dashboard" className="my-2">
            <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary text-primary-foreground">
              <Library className="h-5 w-5" />
            </div>
        </Link>
        <nav className="flex flex-col items-center gap-1">
          {navTopItems.map((item) => (
            <NavItem key={item.label} item={item} pathname={pathname} />
          ))}
        </nav>
        <Separator className="my-2" />
        <nav className="flex flex-col items-center gap-1">
            {growthToolsItems.map((item) => (
                <NavItem key={item.label} item={item} pathname={pathname} />
            ))}
        </nav>
        <div className="mt-auto flex flex-col items-center gap-1">
            {navBottomItems.map((item) => (
                <NavItem key={item.label} item={item} pathname={pathname} />
            ))}
             <div className="my-2">
                <Avatar className="h-8 w-8">
                    <Image src="https://picsum.photos/100/100" alt="User" width={32} height={32} data-ai-hint="person face" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
             </div>
        </div>
      </aside>
    </TooltipProvider>
  );
}
