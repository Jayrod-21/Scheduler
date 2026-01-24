/**
 * MonthlyView Component
 * Shows a full month calendar grid with block indicators.
 */

import { useMemo } from 'react';
import { useScheduler } from '../../hooks';
import {
  getMonthStart,
  getWeekStart,
  addDays,
  isSameDay,
  isToday,
  isSameMonth,
  formatDayNumber,
} from '../../utils/dateUtils';
import { DAYS_SHORT } from '../../types/constants';

export function MonthlyView() {
  const { selectedDate, setSelectedDate, setCurrentView, timeBlocks, getCategoryById } = useScheduler();

  // Get calendar grid (6 weeks max)
  const calendarDays = useMemo(() => {
    const monthStart = getMonthStart(selectedDate);
    const calendarStart = getWeekStart(monthStart);

    const days: Date[] = [];
    for (let i = 0; i < 42; i++) {
      days.push(addDays(calendarStart, i));
    }
    return days;
  }, [selectedDate]);

  // Group days into weeks
  const weeks = useMemo(() => {
    const result: Date[][] = [];
    for (let i = 0; i < calendarDays.length; i += 7) {
      result.push(calendarDays.slice(i, i + 7));
    }
    return result;
  }, [calendarDays]);

  // Get blocks for each day
  const getBlocksForDay = (day: Date) => {
    return timeBlocks.filter((block) => isSameDay(new Date(block.startTime), day));
  };

  // Handle day click - switch to daily view
  const handleDayClick = (day: Date) => {
    setSelectedDate(day);
    setCurrentView('daily');
  };

  return (
    <div className="flex flex-col bg-white h-full">
      {/* Day Headers */}
      <div className="grid grid-cols-7 border-b" style={{ borderColor: 'rgba(44, 36, 22, 0.08)' }}>
        {DAYS_SHORT.map((dayName) => (
          <div
            key={dayName}
            className="py-2 text-center text-[0.65rem] font-medium uppercase tracking-wide"
            style={{ color: 'var(--color-ink-muted)' }}
          >
            {dayName}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 grid grid-rows-6">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="grid grid-cols-7 border-b" style={{ borderColor: 'rgba(44, 36, 22, 0.06)' }}>
            {week.map((day, dayIndex) => {
              const inCurrentMonth = isSameMonth(day, selectedDate);
              const selected = isSameDay(day, selectedDate);
              const today = isToday(day);
              const dayBlocks = getBlocksForDay(day);

              return (
                <button
                  key={dayIndex}
                  onClick={() => handleDayClick(day)}
                  className={`
                    relative flex flex-col p-1.5 border-r text-left transition-colors
                    ${selected ? 'bg-[var(--color-amber-light)]' : ''}
                    ${!inCurrentMonth ? 'opacity-40' : ''}
                    hover:bg-[var(--color-cream-dark)]
                  `}
                  style={{ borderColor: 'rgba(44, 36, 22, 0.06)', minHeight: '60px' }}
                >
                  {/* Day Number */}
                  <div
                    className={`
                      w-6 h-6 flex items-center justify-center rounded-full text-sm font-medium mb-1
                      ${today ? 'bg-[var(--color-now)] text-white' : ''}
                    `}
                    style={{
                      color: today ? 'white' : selected ? 'var(--color-amber-dark)' : 'var(--color-ink)',
                    }}
                  >
                    {formatDayNumber(day)}
                  </div>

                  {/* Block Indicators */}
                  <div className="flex-1 space-y-0.5 overflow-hidden">
                    {dayBlocks.slice(0, 3).map((block) => {
                      const category = getCategoryById(block.categoryId);
                      return (
                        <div
                          key={block.id}
                          className="text-[0.55rem] truncate px-1 py-0.5 rounded"
                          style={{
                            backgroundColor: category?.color || 'var(--color-cream-dark)',
                            color: 'var(--color-ink)',
                          }}
                        >
                          {block.title}
                        </div>
                      );
                    })}
                    {dayBlocks.length > 3 && (
                      <div
                        className="text-[0.5rem] px-1"
                        style={{ color: 'var(--color-ink-muted)' }}
                      >
                        +{dayBlocks.length - 3} more
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MonthlyView;
