/**
 * App Component
 * Root component that sets up providers and main layout.
 */

import { SchedulerProvider } from './context/SchedulerContext';
import { AppShell } from './components/layout';
import { DailyView } from './components/calendar';
import { QuickCreate, BlockEditor } from './components/blocks';
import { useTheme } from './hooks';

function App() {
  useTheme();

  return (
    <SchedulerProvider>
      <AppShell>
        <DailyView />
      </AppShell>
      <QuickCreate />
      <BlockEditor />
    </SchedulerProvider>
  );
}

export default App;
