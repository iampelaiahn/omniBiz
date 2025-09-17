'use client';
import React, { Suspense } from 'react';
import { DashboardHeader } from '@/components/dashboard/header';
import { DashboardSidebar } from '@/components/dashboard/sidebar';
import { SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-muted/40">
        <Suspense fallback={<div>Loading...</div>}>
          <DashboardSidebar />
        </Suspense>
        <div className="flex flex-col flex-1 h-screen overflow-hidden">
            <DashboardHeader />
            <main className="flex-1 p-4 sm:px-6 sm:py-0 md:gap-8 overflow-auto">
                <div className="py-6">
                    {children}
                </div>
            </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
