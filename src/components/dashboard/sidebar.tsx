'use client';
import { useSearchParams, usePathname } from 'next/navigation';
import Link from 'next/link';
import { Sidebar, SidebarHeader, SidebarTrigger, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarGroupLabel, SidebarFooter } from '@/components/ui/sidebar';
import { businessTypes } from '@/lib/business-types';
import { Home, ShoppingBag, BrainCircuit, Settings, TabletSmartphone, Library, Share2 } from 'lucide-react';

function OmniBizLogo() {
  return (
    <div className="flex items-center gap-2 group-data-[state=collapsed]/sidebar-wrapper:hidden">
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <Library className="h-6 w-6" />
      </div>
      <h1 className="text-xl font-bold font-headline">OmniBiz</h1>
    </div>
  );
}

export function DashboardSidebar() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const businessesParam = searchParams.get('businesses');
  const selectedBusinesses = businessesParam ? businessesParam.split(',') : [];

  const businessLinks = businessTypes.filter(bt => selectedBusinesses.includes(bt.id));
  const otherParams = new URLSearchParams(searchParams.toString());

  const isActive = (href: string) => {
    // Check for exact match or if it's a child route
    return pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
  };
  
  const createLink = (path: string) => ({
    pathname: path,
    query: otherParams.toString(),
  });

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center justify-between">
            <OmniBizLogo />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === '/dashboard'} tooltip={{children: "Dashboard"}}>
              <Link href={createLink('/dashboard')}>
                <Home /><span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        
        {businessLinks.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Businesses</SidebarGroupLabel>
            <SidebarMenu>
              {businessLinks.map((business) => (
                <SidebarMenuItem key={business.id}>
                  <SidebarMenuButton asChild isActive={isActive(`/dashboard/${business.id}`)} tooltip={{children: business.name}}>
                    <Link href={createLink(`/dashboard/${business.id}`)}>
                      <business.icon /><span>{business.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        )}

        <SidebarGroup>
          <SidebarGroupLabel>Growth & Tools</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive('/dashboard/marketplace')} tooltip={{children: "Marketplace"}}>
                    <Link href={createLink('/dashboard/marketplace')}>
                        <ShoppingBag /><span>Marketplace</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive('/dashboard/vendor-app')} tooltip={{children: "Vendor App"}}>
                    <Link href={createLink('/dashboard/vendor-app')}>
                        <TabletSmartphone /><span>Vendor App</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive('/dashboard/social-commerce')} tooltip={{children: "Social Commerce"}}>
                    <Link href={createLink('/dashboard/social-commerce')}>
                        <Share2 /><span>Social Commerce</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive('/dashboard/ai-insights')} tooltip={{children: "AI Insights"}}>
                    <Link href={createLink('/dashboard/ai-insights')}>
                        <BrainCircuit /><span>AI Insights</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="mt-auto flex flex-col gap-2 p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive('/dashboard/settings')} tooltip={{children: "Settings"}}>
              <Link href={createLink('/dashboard/settings')}>
                <Settings /><span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center justify-center p-2">
            <SidebarTrigger />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

    