/**
 * TimeGrid Component
 * Displays hour lines and the current time indicator with warm editorial styling.
 */

import { useEffect, useState } from 'react';
import { TIME_CONFIG } from '../../types/constants';
import { getGridHours, formatHourLabel, timeToPixel } from '../../utils/timeUtils';

interface TimeGridProps {
  onTimeClick?: (e: React.MouseEvent, hour: number) => void;
}

export function TimeGrid({ onTimeClick }: TimeGridProps) {
  const hours = getGridHours();
  const [currentTimePosition, setCurrentTimePosition] = useState<number | null>(null);

  // Update current time indicator every minute
  useEffect(() => {
    const updateCurrentTime = () => {
      const now = new Date();
      const hour = now.getHours();

      if (hour >= TIME_CONFIG.START_HOUR && hour <= TIME_CONFIG.END_HOUR) {
        setCurrentTimePosition(timeToPixel(now));
      } else {
        setCurrentTimePosition(null);
      }
    };

    updateCurrentTime();
    const interval = setInterval(updateCurrentTime, 60000);

    return () => clearInterval(interval);
  }, []);

  const gridHeight = (TIME_CONFIG.END_HOUR - TIME_CONFIG.START_HOUR + 1) * TIME_CONFIG.HOUR_HEIGHT;

  return (
    <div
      className="relative"
      style={{ height: gridHeight }}
    >
      {/* Hour Lines */}
      {hours.map((hour) => {
        const top = (hour - TIME_CONFIG.START_HOUR) * TIME_CONFIG.HOUR_HEIGHT;

        return (
          <div
            key={hour}
            className="absolute left-0 right-0 flex items-start"
            style={{ top }}
          >
            {/* Hour Label */}
            <div className="w-14 flex-shrink-0 pr-2 text-right">
              <span className="hour-label -mt-2 block">
                {formatHourLabel(hour)}
              </span>
            </div>

            {/* Hour Line */}
            <div
              className="flex-1 hour-line cursor-pointer"
              style={{ height: TIME_CONFIG.HOUR_HEIGHT }}
              onClick={(e) => onTimeClick?.(e, hour)}
            />
          </div>
        );
      })}

      {/* Current Time Indicator */}
      {currentTimePosition !== null && (
        <div
          className="absolute left-14 right-0 flex items-center pointer-events-none z-20"
          style={{ top: currentTimePosition }}
        >
          <div className="now-indicator-dot -ml-1" />
          <div className="now-indicator-line" />
        </div>
      )}
    </div>
  );
}

export default TimeGrid;
