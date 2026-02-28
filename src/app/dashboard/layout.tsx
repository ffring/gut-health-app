'use client';

import { useState, useEffect } from 'react';
import TopNav from '@/components/dashboard/TopNav';
import MobileNav from '@/components/dashboard/MobileNav';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [userName, setUserName] = useState('Пользователь');

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('gut_health_lead') || localStorage.getItem('gut_health_lead');
      if (stored) {
        const lead = JSON.parse(stored);
        if (lead.name) setUserName(lead.name);
      }
    } catch {
      // ignore
    }
  }, []);

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Top navigation — desktop & mobile */}
      <TopNav userName={userName} />

      {/* Page content */}
      <main className="flex-1 pb-20 md:pb-8">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 py-6 md:py-10">
          {children}
        </div>
      </main>

      {/* Mobile bottom nav */}
      <MobileNav />
    </div>
  );
}
