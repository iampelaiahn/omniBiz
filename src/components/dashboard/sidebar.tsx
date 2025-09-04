
'use client';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { 
    Home, 
    Settings, 
    HelpCircle,
    Library,
    ShoppingBag,
    TabletSmartphone,
    Share2,
    BrainCircuit,
    Rocket
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { Button } from '../ui/button';
import { businessTypes } from '@/lib/business-types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar, SidebarFooter, SidebarSeparator } from '../ui/sidebar';


const Logo = () => (
    <div className="flex items-center gap-2">
      <Library className="h-6 w-6 text-primary" />
      <span className="text-xl font-bold">OmniBiz</span>
    </div>
);

export function DashboardSidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selectedBusinesses = searchParams.get('businesses')?.split(',') || [];
  const { state } = useSidebar();

  const isActive = (href: string) => {
    if (href === '/dashboard') {
        return pathname === href;
    }
    return pathname.startsWith(href);
  };
  
  const createLink = (path: string) => {
    const params = new URLSearchParams(searchParams);
    return `${path}?${params.toString()}`;
  }
  
  const businesses = businessTypes.filter(b => selectedBusinesses.includes(b.id));

  return (
    <Sidebar collapsible="icon" className="border-r bg-sidebar">
        <SidebarHeader>
             <div className="flex items-center justify-between">
                <Logo />
             </div>
        </SidebarHeader>
        <SidebarContent>
            <SidebarMenu>
                <SidebarMenuItem>
                    <Link href={createLink('/dashboard')}>
                        <SidebarMenuButton isActive={isActive('/dashboard')} tooltip={{children: "Dashboard"}}>
                            <Home />
                            <span>Dashboard</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
                
                <SidebarGroup className="pt-0 pb-0">
                    {businesses.length > 0 && <SidebarGroupLabel>Businesses</SidebarGroupLabel>}
                    {businesses.map(business => {
                        const BusinessIcon = business.icon;
                        return (
                            <SidebarMenuItem key={business.id}>
                                <Link href={createLink(`/dashboard/${business.id}`)}>
                                     <SidebarMenuButton isActive={isActive(`/dashboard/${business.id}`)} tooltip={{children: business.name}}>
                                        <BusinessIcon />
                                        <span>{business.name}</span>
                                    </SidebarMenuButton>
                                </Link>
                            </SidebarMenuItem>
                        )
                    })}
                </SidebarGroup>

                 <SidebarGroup className="py-0">
                    <SidebarGroupLabel>Growth &amp; Tools</SidebarGroupLabel>
                    <SidebarMenuItem>
                        <Link href={createLink('/dashboard/marketplace')}>
                            <SidebarMenuButton isActive={isActive('/dashboard/marketplace')} tooltip={{children: "Marketplace"}}>
                                <ShoppingBag />
                                <span>Marketplace</span>
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                     <SidebarMenuItem>
                        <Link href={createLink('/dashboard/vendor-app')}>
                            <SidebarMenuButton isActive={isActive('/dashboard/vendor-app')} tooltip={{children: "Vendor App"}}>
                                <TabletSmartphone />
                                <span>Vendor App</span>
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                     <SidebarMenuItem>
                        <Link href={createLink('/dashboard/social-commerce')}>
                            <SidebarMenuButton isActive={isActive('/dashboard/social-commerce')} tooltip={{children: "Social Commerce"}}>
                                <Share2 />
                                <span>Social Commerce</span>
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                     <SidebarMenuItem>
                        <Link href={createLink('/dashboard/ai-insights')}>
                            <SidebarMenuButton isActive={isActive('/dashboard/ai-insights')} tooltip={{children: "AI Insights"}}>
                                <BrainCircuit />
                                <span>AI Insights</span>
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                </SidebarGroup>
            </SidebarMenu>
        </SidebarContent>
         <SidebarFooter className='gap-2'>
            <div className={cn("p-2", state === 'collapsed' && 'p-0')}>
              <Card className={cn(state === 'collapsed' ? "bg-transparent border-none" : "bg-primary/10 border-primary/20 text-center")}>
                <CardHeader className={cn("p-2", state === 'collapsed' && 'hidden')}>
                    <CardTitle className="text-xs font-medium text-primary">Upgrade to Pro</CardTitle>
                    <CardDescription className="text-xs">
                        Unlock all features.
                    </CardDescription>
                </CardHeader>
                <CardContent className={cn(state === 'collapsed' ? "p-0" : "p-2 pt-0")}>
                     <Button size={state === 'collapsed' ? 'icon' : 'sm'} className="w-full h-8 text-xs">
                        {state === 'collapsed' ? <Rocket/> : "Upgrade"}
                     </Button>
                </CardContent>
              </Card>
            </div>
            <SidebarSeparator/>
            <SidebarMenu>
                 <SidebarMenuItem>
                    <Link href={createLink('/dashboard/settings')}>
                        <SidebarMenuButton isActive={isActive('/dashboard/settings')} tooltip={{children: "Settings"}}>
                            <Settings />
                             <span>Settings</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                     <Link href="#">
                        <SidebarMenuButton tooltip={{children: "Support"}}>
                            <HelpCircle />
                            <span>Support</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
            </SidebarMenu>
            <div className="p-2 flex items-center gap-2">
                 <Avatar className="h-8 w-8">
                    <Image src="https://picsum.photos/100/100" alt="User" width={32} height={32} data-ai-hint="person face" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className={cn("flex flex-col", state === 'collapsed' && "hidden")}>
                    <p className="text-sm font-semibold">Olivia Martin</p>
                    <p className="text-xs text-muted-foreground">olivia.m@acme.com</p>
                </div>
            </div>
        </SidebarFooter>
    </Sidebar>
  );
}
