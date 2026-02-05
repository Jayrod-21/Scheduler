/**
 * App Component
 * Root component that sets up providers and main layout.
 */

import { useState, useEffect } from 'react';
import { SchedulerProvider } from './context/SchedulerContext';
import { useScheduler } from './hooks';
import { AppShell } from './components/layout';
import { DailyView, WeeklyView, MonthlyView } from './components/calendar';
import { QuickCreate, BlockEditor } from './components/blocks';
import { HomePage, TasksPage, SettingsPage } from './components/pages';
import { migrateFromLocalStorage, seedDefaultCategories } from './db';

// Run migration and seeding once at module load
const dbReady = migrateFromLocalStorage().then(() => seedDefaultCategories());

/**
 * Main content switcher based on active tab and view.
 */
function MainContent() {
  const { activeTab, currentView } = useScheduler();

  // Render page based on active tab
  switch (activeTab) {
    case 'home':
      return <HomePage />;

    case 'tasks':
      return <TasksPage />;

    case 'settings':
      return <SettingsPage />;

    case 'calendar':
    default:
      // Render calendar view based on currentView
      switch (currentView) {
        case 'weekly':
          return <WeeklyView />;
        case 'monthly':
          return <MonthlyView />;
        case 'daily':
        default:
          return <DailyView />;
      }
  }
}

function App() {
  const [isDbReady, setIsDbReady] = useState(false);

  useEffect(() => {
    dbReady.then(() => setIsDbReady(true));
  }, []);

  if (!isDbReady) return null;

  return (
    <SchedulerProvider>
      <AppShell>
        <MainContent />
      </AppShell>
      <QuickCreate />
      <BlockEditor />
    </SchedulerProvider>
  );
}

export default App;
