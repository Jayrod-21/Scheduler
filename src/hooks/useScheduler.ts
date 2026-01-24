/**
 * useScheduler Hook
 * Consumes the SchedulerContext for component access.
 */

import { useContext } from 'react';
import SchedulerContext from '../context/SchedulerContext';
import type { SchedulerContextValue } from '../context/SchedulerContext';

export function useScheduler(): SchedulerContextValue {
  const context = useContext(SchedulerContext);
  if (!context) {
    throw new Error('useScheduler must be used within a SchedulerProvider');
  }
  return context;
}

export default useScheduler;
