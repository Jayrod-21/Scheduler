/**
 * WeeklyView Component
 * Shows a 7-day week view with time blocks across columns.
 */

import { useMemo } from 'react';
import { useScheduler } from '../../hooks';
import { getWeekStart, addDays, isSameDay, isToday, formatDayNumber, getDayName } from '../../utils/dateUtils';
import { TIME_CONFIG } from '../../types/constants';

export function WeeklyView() {
  const { selectedDate, setSelectedDate, timeBlocks, hourHeight, getCategoryColor, setEditingBlock } = useScheduler();

  // Get the week's date range
  const weekStart = useMemo(() => getWeekStart(selectedDate), [selectedDate]);
  const weekDays = useMemo(() => {
    const days: Date[] = [];
    for (let i = 0; i < 7; i++) {
      days.push(addDays(weekStart, i));
    }
    return days;
  }, [weekStart]);

  // Hours to display
  const hours = useMemo(() => {
    const h: number[] = [];
    for (let i = TIME_CONFIG.START_HOUR; i <= TIME_CONFIG.END_HOUR; i++) {
      h.push(i);
    }
    return h;
  }, []);

  // Group blocks by day
  const blocksByDay = useMemo(() => {
    return weekDays.map((day) => ({
      date: day,
      blocks: timeBlocks.filter((block) => isSameDay(new Date(block.startTime), day)),
    }));
  }, [weekDays, timeBlocks]);

  const gridHeight = (TIME_CONFIG.END_HOUR - TIME_CONFIG.START_HOUR + 1) * hourHeight;

  // Calculate block position
  const getBlockStyle = (startTime: Date | string, endTime: Date | string) => {
    const start = new Date(startTime);
    const end = new Date(endTime);

    const startHour = start.getHours() + start.getMinutes() / 60;
    const endHour = end.getHours() + end.getMinutes() / 60;

    const top = (startHour - TIME_CONFIG.START_HOUR) * hourHeight;
    const height = (endHour - startHour) * hourHeight;

    return {
      top: Math.max(0, top),
      height: Math.max(hourHeight / 4, height),
    };
  };

  return (
    <div className="flex flex-col bg-white">
      {/* Week Header - Day Names */}
      <div className="flex border-b" style={{ borderColor: 'rgba(44, 36, 22, 0.08)' }}>
        {/* Time column spacer */}
        <div className="w-12 flex-shrink-0" />

        {/* Day columns */}
        {weekDays.map((day, index) => {
          const selected = isSameDay(day, selectedDate);
          const today = isToday(day);

          return (
            <button
              key={index}
              onClick={() => setSelectedDate(day)}
              className={`flex-1 py-2 text-center transition-colors ${
                selected ? 'bg-[var(--color-amber-light)]' : ''
              }`}
            >
              <div
                className="text-[0.65rem] font-medium uppercase tracking-wide mb-0.5"
                style={{ color: 'var(--color-ink-muted)' }}
              >
                {getDayName(day).slice(0, 3)}
              </div>
              <div
                className={`text-lg font-medium ${today ? 'relative' : ''}`}
                style={{
                  color: selected ? 'var(--color-amber-dark)' : 'var(--color-ink)',
                }}
              >
                {formatDayNumber(day)}
                {today && !selected && (
                  <div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--color-now)' }}
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Time Grid */}
      <div className="flex-1 overflow-auto">
        <div className="flex relative" style={{ height: gridHeight }}>
          {/* Hour Labels */}
          <div className="w-12 flex-shrink-0">
            {hours.map((hour) => (
              <div
                key={hour}
                className="absolute left-0 w-12 pr-2 text-right"
                style={{ top: (hour - TIME_CONFIG.START_HOUR) * hourHeight }}
              >
                <span className="hour-label -mt-2 block">
                  {hour === 0 ? '12a' : hour < 12 ? `${hour}a` : hour === 12 ? '12p' : `${hour - 12}p`}
                </span>
              </div>
            ))}
          </div>

          {/* Day Columns */}
          {blocksByDay.map(({ date, blocks }, dayIndex) => {
            const selected = isSameDay(date, selectedDate);

            return (
              <div
                key={dayIndex}
                className={`flex-1 relative border-l ${selected ? 'bg-[rgba(212,168,83,0.05)]' : ''}`}
                style={{ borderColor: 'rgba(44, 36, 22, 0.06)' }}
              >
                {/* Hour lines */}
                {hours.map((hour) => (
                  <div
                    key={hour}
                    className="absolute left-0 right-0 hour-line"
                    style={{ top: (hour - TIME_CONFIG.START_HOUR) * hourHeight }}
                  />
                ))}

                {/* Time Blocks */}
                {blocks.map((block) => {
                  const { top, height } = getBlockStyle(block.startTime, block.endTime);
                  const color = getCategoryColor(block.categoryId, block.subCategoryId);
                  const isCompact = height < 40;

                  return (
                    <button
                      key={block.id}
                      onClick={() => setEditingBlock(block)}
                      className="absolute left-0.5 right-0.5 rounded-lg px-1 py-0.5 text-left overflow-hidden transition-all hover:shadow-md"
                      style={{
                        top,
                        height,
                        backgroundColor: color,
                        borderLeft: `2px solid ${color}`,
                        filter: 'brightness(0.95)',
                      }}
                    >
                      <div
                        className={`font-medium truncate ${isCompact ? 'text-[0.6rem]' : 'text-xs'}`}
                        style={{ color: 'var(--color-ink)' }}
                      >
                        {block.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default WeeklyView;
