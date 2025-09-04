
'use client';
import React from 'react';
import { DashboardHeader } from '@/components/dashboard/header';
import { DashboardSidebar } from '@/components/dashboard/sidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
      <div className="flex min-h-screen w-full">
        <DashboardSidebar />
        <div className="flex flex-col flex-1">
            <DashboardHeader />
            <main className="flex-1 p-4 lg:p-6 bg-muted/40">
                {children}
            </main>
        </div>
      </div>
  );
}
