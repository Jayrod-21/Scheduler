/**
 * WeekStrip Component
 * Horizontal week selector with swipe support and warm editorial styling.
 */

import { useScheduler, useGestures } from '../../hooks';
import {
  getWeekDays,
  formatDayNumber,
  formatDayName,
  areSameDay,
  isDateToday,
  prevWeek,
  nextWeek,
} from '../../utils/dateUtils';

export function WeekStrip() {
  const { selectedDate, setSelectedDate } = useScheduler();
  const weekDays = getWeekDays(selectedDate);

  const gestures = useGestures({
    onSwipeLeft: () => setSelectedDate(nextWeek(selectedDate)),
    onSwipeRight: () => setSelectedDate(prevWeek(selectedDate)),
  });

  return (
    <div
      className="surface-blur-60 border-b px-3 py-4" style={{ borderColor: 'var(--color-border)' }}
      {...gestures}
    >
      <div className="flex justify-between stagger-children">
        {weekDays.map((day) => {
          const isSelected = areSameDay(day, selectedDate);
          const isToday = isDateToday(day);

          return (
            <button
              key={day.toISOString()}
              onClick={() => setSelectedDate(day)}
              className={`
                day-button
                ${isSelected ? 'day-button-selected' : ''}
                ${isToday && !isSelected ? 'day-button-today' : ''}
              `}
            >
              <span
                className="text-[0.65rem] font-medium uppercase tracking-wide"
                style={{
                  color: isSelected ? 'rgba(255,255,255,0.8)' : 'var(--color-ink-muted)'
                }}
              >
                {formatDayName(day)}
              </span>
              <span
                className="text-lg font-semibold"
                style={{
                  color: isSelected ? 'white' : isToday ? 'var(--color-amber-dark)' : 'var(--color-ink)'
                }}
              >
                {formatDayNumber(day)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default WeekStrip;
