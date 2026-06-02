/**
 * Header Component
 * Displays the current date and view controls with warm editorial styling.
 */

import { useScheduler } from '../../hooks';
import { formatHeaderDate, prevDay, nextDay } from '../../utils/dateUtils';

export function Header() {
  const { selectedDate, setSelectedDate, currentView, setCurrentView } = useScheduler();

  const handlePrevDay = () => setSelectedDate(prevDay(selectedDate));
  const handleNextDay = () => setSelectedDate(nextDay(selectedDate));
  const handleToday = () => setSelectedDate(new Date());

  return (
    <header className="surface-blur-80 border-b px-4 py-4" style={{ borderColor: 'var(--color-border)' }}>
      {/* Date Navigation Row */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={handlePrevDay}
          className="touch-target btn-ghost rounded-full"
          aria-label="Previous day"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={handleToday}
          className="text-sm font-medium px-4 py-1.5 rounded-full transition-all"
          style={{
            color: 'var(--color-amber-dark)',
            backgroundColor: 'var(--color-amber-light)'
          }}
        >
          Today
        </button>

        <button
          onClick={handleNextDay}
          className="touch-target btn-ghost rounded-full"
          aria-label="Next day"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Date Display */}
      <h1 className="font-display text-2xl font-medium text-center mb-4" style={{ color: 'var(--color-ink)' }}>
        {formatHeaderDate(selectedDate)}
      </h1>

      {/* View Toggle */}
      <div className="flex justify-center">
        <div className="view-toggle">
          {(['daily', 'weekly', 'monthly'] as const).map((view) => (
            <button
              key={view}
              onClick={() => setCurrentView(view)}
              className={`view-toggle-item ${currentView === view ? 'view-toggle-item-active' : ''}`}
            >
              {view.charAt(0).toUpperCase() + view.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;
