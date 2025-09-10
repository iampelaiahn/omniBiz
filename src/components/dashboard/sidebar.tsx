

'use client';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { 
    Home, 
    Settings, 
    HelpCircle,
    ShoppingBag,
    TabletSmartphone,
    Share2,
    BrainCircuit,
    Rocket,
    PanelLeft
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { Button } from '../ui/button';
import { businessTypes } from '@/lib/business-types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar, SidebarFooter, SidebarSeparator, SidebarTrigger } from '../ui/sidebar';
import { Logo, LogoWithText } from '../logo';


export function DashboardSidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selectedBusinesses = searchParams.get('businesses')?.split(',') || [];
  const { state, toggleSidebar } = useSidebar();

  const isActive = (href: string) => {
    if (href === '/dashboard') {
        return pathname === href;
    }
    return pathname.startsWith(href);
  };
  
  const createLink = (path: string) => {
    const params = searchParams.toString();
    return `${path}?${params}`;
  }
  
  const businesses = businessTypes.filter(b => selectedBusinesses.includes(b.id));

  return (
    <Sidebar collapsible="icon" className="border-r bg-sidebar">
        <SidebarHeader>
             <div className="flex items-center justify-between">
                {state === 'expanded' && <LogoWithText />}
                 <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 hidden md:flex"
                    onClick={toggleSidebar}
                >
                    <PanelLeft />
                    <span className="sr-only">{state === 'expanded' ? 'Collapse' : 'Expand'} Sidebar</span>
                </Button>
             </div>
        </SidebarHeader>
        <SidebarContent>
            <SidebarMenu>
                <SidebarMenuItem>
                    <Link href={createLink('/dashboard')}>
                        <SidebarMenuButton isActive={isActive('/dashboard')} tooltip={{children: "Dashboard"}} className="ml-[7px]">
                            <Home />
                            <span>Dashboard</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
                
                <SidebarGroup className="py-0">
                    {businesses.length > 0 && <SidebarGroupLabel>Businesses</SidebarGroupLabel>}
                    {businesses.map(business => {
                        const BusinessIcon = business.icon;
                        let href;
                        let active;

                        switch (business.id) {
                            case 'retail_store':
                                href = createLink('/dashboard/retail-store');
                                active = isActive('/dashboard/retail-store');
                                break;
                            case 'freight_logistics':
                                href = createLink('/dashboard/freight-logistics');
                                active = isActive('/dashboard/freight-logistics');
                                break;
                            case 'beverage_shop':
                                href = createLink('/dashboard/beverage-shop');
                                active = isActive('/dashboard/beverage-shop');
                                break;
                             case 'food_outlet':
                                href = createLink('/dashboard/food-outlet');
                                active = isActive('/dashboard/food-outlet');
                                break;
                             case 'livestock_management':
                                href = createLink('/dashboard/livestock-management');
                                active = isActive('/dashboard/livestock-management');
                                break;
                            case 'service_provider':
                                href = createLink('/dashboard/service-provider');
                                active = isActive('/dashboard/service-provider');
                                break;
                            default:
                                href = createLink(`/dashboard/${business.id}`);
                                active = isActive(`/dashboard/${business.id}`);
                        }

                        return (
                            <SidebarMenuItem key={business.id}>
                                <Link href={href}>
                                     <SidebarMenuButton isActive={active} tooltip={{children: business.name}}>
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
                        <Link href={createLink('/dashboard/pos-manager')}>
                            <SidebarMenuButton isActive={isActive('/dashboard/pos-manager')} tooltip={{children: "POS Manager"}}>
                                <TabletSmartphone />
                                <span>POS Manager</span>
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

