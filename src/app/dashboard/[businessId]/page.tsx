
'use client';

import { useMemo } from 'react';
import { notFound, useParams } from 'next/navigation';
import { businessTypes } from '@/lib/business-types';
import { Card, CardContent } from '@/components/ui/card';

export default function BusinessDetailsPage() {
  const params = useParams();
  const businessId = params.businessId as string;
  const business = useMemo(() => businessTypes.find(b => b.id === businessId), [businessId]);

  if (!business) {
    notFound();
  }

  const BusinessIcon = business.icon;

  return (
    <div>
        <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-md bg-primary/10">
                <BusinessIcon className="w-8 h-8 text-primary" />
            </div>
            <div>
                <h1 className="text-3xl font-bold font-headline">{business.name}</h1>
                <p className="text-muted-foreground">
                    Management module for your {business.name.toLowerCase()} business.
                </p>
            </div>
        </div>
        <Card className="mt-8">
            <CardContent className="border-2 border-dashed rounded-lg p-20 flex flex-col items-center justify-center text-center text-muted-foreground">
                <BusinessIcon className="w-16 h-16 mb-4" />
                <h2 className="text-xl font-semibold mb-2">{business.name} Module</h2>
                <p>This space is dedicated to managing your {business.name.toLowerCase()} operations. Advanced features and business-specific KPIs will be available here soon.</p>
            </CardContent>
        </Card>
    </div>
  );
}
