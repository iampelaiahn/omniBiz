'use client';
import React, { Suspense } from 'react';
import { DashboardHeader } from '@/components/dashboard/header';

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  return (
      <div className="flex flex-col min-h-screen w-full">
        <DashboardHeader />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            {children}
        </main>
      </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  )
}
