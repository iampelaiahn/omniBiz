'use client';
import { useSearchParams, usePathname } from 'next/navigation';
import Link from 'next/link';
import { businessTypes } from '@/lib/business-types';
import { Home, ShoppingBag, BrainCircuit, Settings, TabletSmartphone, Library, Share2, Package, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card'
import { Button } from '../ui/button';

interface DashboardSidebarProps {
    isSheet?: boolean;
}

export function DashboardSidebar({ isSheet = false }: DashboardSidebarProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const businessesParam = searchParams.get('businesses');
  const selectedBusinesses = businessesParam ? businessesParam.split(',') : [];

  const businessLinks = businessTypes.filter(bt => selectedBusinesses.includes(bt.id));
  const otherParams = new URLSearchParams(searchParams.toString());

  const isActive = (href: string) => {
    return pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
  };
  
  const createLink = (path: string) => {
    const params = new URLSearchParams(otherParams);
    return `${path}?${params.toString()}`;
  };

  const navClass = "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary";
  const activeNavClass = "bg-muted text-primary";

  const renderNavLinks = () => (
    <>
      <Link href={createLink('/dashboard')} className={cn(navClass, isActive('/dashboard') && activeNavClass)}>
        <Home className="h-4 w-4" />
        Dashboard
      </Link>
      {businessLinks.length > 0 && (
        <>
            <h3 className="px-3 pt-4 text-xs font-semibold text-muted-foreground">BUSINESSES</h3>
            {businessLinks.map((business) => (
                <Link key={business.id} href={createLink(`/dashboard/${business.id}`)} className={cn(navClass, isActive(`/dashboard/${business.id}`) && activeNavClass)}>
                    <business.icon className="h-4 w-4" />
                    {business.name}
                </Link>
            ))}
        </>
      )}

      <h3 className="px-3 pt-4 text-xs font-semibold text-muted-foreground">GROWTH & TOOLS</h3>
      <Link href={createLink('/dashboard/marketplace')} className={cn(navClass, isActive('/dashboard/marketplace') && activeNavClass)}>
        <ShoppingBag className="h-4 w-4" />
        Marketplace
      </Link>
      <Link href={createLink('/dashboard/vendor-app')} className={cn(navClass, isActive('/dashboard/vendor-app') && activeNavClass)}>
        <TabletSmartphone className="h-4 w-4" />
        Vendor App
      </Link>
       <Link href={createLink('/dashboard/social-commerce')} className={cn(navClass, isActive('/dashboard/social-commerce') && activeNavClass)}>
        <Share2 className="h-4 w-4" />
        Social Commerce
      </Link>
      <Link href={createLink('/dashboard/ai-insights')} className={cn(navClass, isActive('/dashboard/ai-insights') && activeNavClass)}>
        <BrainCircuit className="h-4 w-4" />
        AI Insights
        <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
            Pro
        </Badge>
      </Link>
    </>
  );

  if (isSheet) {
    return (
         <nav className="grid gap-2 text-lg font-medium p-4">
            {renderNavLinks()}
         </nav>
    )
  }

  return (
    <>
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Library className="h-6 w-6" />
              </div>
              <span className="">OmniBiz</span>
            </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {renderNavLinks()}
          </nav>
        </div>
         <div className="mt-auto p-4">
          <Card x-chunk="dashboard-02-chunk-0">
            <CardHeader className="p-2 pt-0 md:p-4">
              <CardTitle>Upgrade to Pro</CardTitle>
              <CardDescription>
                Unlock all features and get unlimited access to our support
                team.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
              <Button size="sm" className="w-full">
                Upgrade
              </Button>
            </CardContent>
          </Card>
        </div>
    </>
  );
}
