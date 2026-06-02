/**
 * AppShell Component
 * Main layout wrapper with fixed header, scrollable content, and fixed bottom nav.
 */

import React from 'react';
import Header from './Header';
import WeekStrip from './WeekStrip';
import BottomNav from './BottomNav';
import { useScheduler } from '../../hooks';
import { HomePage } from '../pages/HomePage';
import { TasksPage } from '../pages/TasksPage';
import { SettingsPage } from '../pages/SettingsPage';

interface AppShellProps {
  children: React.ReactNode;
}

function PageContent({ children }: { children: React.ReactNode }) {
  const { activeTab } = useScheduler();
  switch (activeTab) {
    case 'home': return <HomePage />;
    case 'tasks': return <TasksPage />;
    case 'settings': return <SettingsPage />;
    default: return <>{children}</>;
  }
}

export function AppShell({ children }: AppShellProps) {
  const { activeTab } = useScheduler();
  const showCalendarHeader = activeTab === 'calendar';

  return (
    <div className="flex flex-col h-screen app-bg">
      {/* Fixed Header - only on calendar tab */}
      {showCalendarHeader && (
        <div className="flex-shrink-0">
          <Header />
          <WeekStrip />
        </div>
      )}

      {/* Scrollable Content */}
      <main className="flex-1 overflow-auto">
        <PageContent>{children}</PageContent>
      </main>

      {/* Fixed Bottom Nav */}
      <div className="flex-shrink-0">
        <BottomNav />
      </div>
    </div>
  );
}

export default AppShell;
