/**
 * Header Component
 * Displays the current date and view controls with warm editorial styling.
 */

import { useScheduler } from '../../hooks';
import { formatHeaderDate, formatMonthYear, prevDay, nextDay, prevWeek, nextWeek, prevMonth, nextMonth } from '../../utils/dateUtils';
import { ZOOM_CONFIG } from '../../types/constants';

export function Header() {
  const { selectedDate, setSelectedDate, currentView, setCurrentView, activeTab, zoomIn, zoomOut, hourHeight } = useScheduler();

  // Navigation handlers based on current view
  const handlePrev = () => {
    switch (currentView) {
      case 'weekly':
        setSelectedDate(prevWeek(selectedDate));
        break;
      case 'monthly':
        setSelectedDate(prevMonth(selectedDate));
        break;
      default:
        setSelectedDate(prevDay(selectedDate));
    }
  };

  const handleNext = () => {
    switch (currentView) {
      case 'weekly':
        setSelectedDate(nextWeek(selectedDate));
        break;
      case 'monthly':
        setSelectedDate(nextMonth(selectedDate));
        break;
      default:
        setSelectedDate(nextDay(selectedDate));
    }
  };

  const handleToday = () => setSelectedDate(new Date());

  // Format date based on view
  const getDateDisplay = () => {
    switch (currentView) {
      case 'monthly':
        return formatMonthYear(selectedDate);
      default:
        return formatHeaderDate(selectedDate);
    }
  };

  // Only show header for calendar tab
  if (activeTab !== 'calendar') {
    return null;
  }

  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-[rgba(44,36,22,0.08)] px-4 py-4">
      {/* Date Navigation Row */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={handlePrev}
          className="touch-target btn-ghost rounded-full"
          aria-label="Previous"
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
          onClick={handleNext}
          className="touch-target btn-ghost rounded-full"
          aria-label="Next"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Date Display */}
      <h1 className="font-display text-2xl font-medium text-center mb-4" style={{ color: 'var(--color-ink)' }}>
        {getDateDisplay()}
      </h1>

      {/* View Toggle and Zoom Controls Row */}
      <div className="flex items-center justify-between gap-2">
        {/* Zoom Out Button */}
        <button
          onClick={zoomOut}
          disabled={hourHeight <= ZOOM_CONFIG.MIN_HOUR_HEIGHT}
          className="touch-target btn-ghost rounded-full disabled:opacity-30"
          aria-label="Zoom out"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
          </svg>
        </button>

        {/* View Toggle */}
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

        {/* Zoom In Button */}
        <button
          onClick={zoomIn}
          disabled={hourHeight >= ZOOM_CONFIG.MAX_HOUR_HEIGHT}
          className="touch-target btn-ghost rounded-full disabled:opacity-30"
          aria-label="Zoom in"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Header;
