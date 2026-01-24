/**
 * AppShell Component
 * Main layout wrapper with fixed header, scrollable content, and fixed bottom nav.
 */

import React from 'react';
import Header from './Header';
import WeekStrip from './WeekStrip';
import BottomNav from './BottomNav';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex flex-col h-screen app-bg">
      {/* Fixed Header */}
      <div className="flex-shrink-0">
        <Header />
        <WeekStrip />
      </div>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>

      {/* Fixed Bottom Nav */}
      <div className="flex-shrink-0">
        <BottomNav />
      </div>
    </div>
  );
}

export default AppShell;
