

'use client';
import React from 'react';
import { DashboardHeader } from '@/components/dashboard/header';
import { DashboardSidebar } from '@/components/dashboard/sidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
      <div className="flex h-screen w-full bg-muted/40">
        <div className="flex flex-col items-center h-full py-4">
            <div className="h-[80vh]">
                <DashboardSidebar />
            </div>
        </div>
        <div className="flex flex-col flex-1 h-screen overflow-hidden">
            <DashboardHeader />
            <main className="flex-1 p-4 sm:px-6 sm:py-0 md:gap-8 overflow-auto">
                <div className="py-6">
                    {children}
                </div>
            </main>
        </div>
      </div>
  );
}
