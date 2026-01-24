/**
 * ClockPicker Component
 * Visual clock-style time picker with hour and minute selection.
 */

import { useState, useRef, useCallback } from 'react';

interface ClockPickerProps {
  value: Date;
  onChange: (time: Date) => void;
  label?: string;
}

type ClockMode = 'hour' | 'minute';

export function ClockPicker({ value, onChange, label }: ClockPickerProps) {
  const [mode, setMode] = useState<ClockMode>('hour');
  const clockRef = useRef<HTMLDivElement>(null);

  const hours = value.getHours();
  const minutes = value.getMinutes();
  const isPM = hours >= 12;
  const displayHour = hours % 12 || 12;

  // Calculate angle for current time
  const hourAngle = ((displayHour % 12) / 12) * 360 - 90;
  const minuteAngle = (minutes / 60) * 360 - 90;

  // Handle clock click to set time
  const handleClockClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const clock = clockRef.current;
      if (!clock) return;

      const rect = clock.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const x = e.clientX - rect.left - centerX;
      const y = e.clientY - rect.top - centerY;

      // Calculate angle from center
      let angle = Math.atan2(y, x) * (180 / Math.PI) + 90;
      if (angle < 0) angle += 360;

      if (mode === 'hour') {
        // Convert angle to hour (1-12)
        let hour = Math.round(angle / 30);
        if (hour === 0) hour = 12;

        // Convert to 24-hour format
        let newHour = hour;
        if (isPM && hour !== 12) newHour = hour + 12;
        if (!isPM && hour === 12) newHour = 0;

        const newTime = new Date(value);
        newTime.setHours(newHour);
        onChange(newTime);

        // Automatically switch to minute mode
        setMode('minute');
      } else {
        // Convert angle to minutes (0-59)
        let minute = Math.round(angle / 6);
        if (minute === 60) minute = 0;

        const newTime = new Date(value);
        newTime.setMinutes(minute);
        onChange(newTime);
      }
    },
    [mode, value, onChange, isPM]
  );

  // Toggle AM/PM
  const togglePeriod = () => {
    const newTime = new Date(value);
    newTime.setHours(isPM ? hours - 12 : hours + 12);
    onChange(newTime);
  };

  // Generate hour numbers
  const hourNumbers = Array.from({ length: 12 }, (_, i) => i + 1);

  // Generate minute marks
  const minuteMarks = Array.from({ length: 12 }, (_, i) => i * 5);

  return (
    <div className="space-y-4">
      {/* Label */}
      {label && <label className="label">{label}</label>}

      {/* Time Display */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <button
          onClick={() => setMode('hour')}
          className={`text-3xl font-display font-medium transition-colors ${
            mode === 'hour' ? 'text-[var(--color-amber-dark)]' : 'text-[var(--color-ink-muted)]'
          }`}
        >
          {displayHour.toString().padStart(2, '0')}
        </button>
        <span className="text-3xl font-display" style={{ color: 'var(--color-ink-muted)' }}>:</span>
        <button
          onClick={() => setMode('minute')}
          className={`text-3xl font-display font-medium transition-colors ${
            mode === 'minute' ? 'text-[var(--color-amber-dark)]' : 'text-[var(--color-ink-muted)]'
          }`}
        >
          {minutes.toString().padStart(2, '0')}
        </button>
        <button
          onClick={togglePeriod}
          className="ml-2 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
          style={{
            backgroundColor: 'var(--color-amber-light)',
            color: 'var(--color-amber-dark)',
          }}
        >
          {isPM ? 'PM' : 'AM'}
        </button>
      </div>

      {/* Clock Face */}
      <div
        ref={clockRef}
        onClick={handleClockClick}
        className="relative w-56 h-56 mx-auto rounded-full cursor-pointer"
        style={{
          backgroundColor: 'var(--color-cream)',
          boxShadow: 'inset 0 2px 8px rgba(44, 36, 22, 0.1)',
        }}
      >
        {/* Center Dot */}
        <div
          className="absolute top-1/2 left-1/2 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full z-10"
          style={{ backgroundColor: 'var(--color-amber)' }}
        />

        {/* Hour Hand (when in hour mode) */}
        {mode === 'hour' && (
          <div
            className="absolute top-1/2 left-1/2 origin-left h-0.5 rounded-full z-5"
            style={{
              backgroundColor: 'var(--color-amber)',
              width: '60px',
              transform: `rotate(${hourAngle}deg)`,
            }}
          />
        )}

        {/* Minute Hand (when in minute mode) */}
        {mode === 'minute' && (
          <div
            className="absolute top-1/2 left-1/2 origin-left h-0.5 rounded-full z-5"
            style={{
              backgroundColor: 'var(--color-amber)',
              width: '80px',
              transform: `rotate(${minuteAngle}deg)`,
            }}
          />
        )}

        {/* Hour Numbers / Minute Marks */}
        {mode === 'hour'
          ? hourNumbers.map((hour) => {
              const angle = ((hour / 12) * 360 - 90) * (Math.PI / 180);
              const radius = 85;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              const isSelected = displayHour === hour;

              return (
                <div
                  key={hour}
                  className={`
                    absolute w-8 h-8 flex items-center justify-center rounded-full
                    text-sm font-medium transition-all
                    ${isSelected ? 'scale-110' : ''}
                  `}
                  style={{
                    left: `calc(50% + ${x}px - 16px)`,
                    top: `calc(50% + ${y}px - 16px)`,
                    backgroundColor: isSelected ? 'var(--color-amber)' : 'transparent',
                    color: isSelected ? 'white' : 'var(--color-ink)',
                  }}
                >
                  {hour}
                </div>
              );
            })
          : minuteMarks.map((minute) => {
              const angle = ((minute / 60) * 360 - 90) * (Math.PI / 180);
              const radius = 85;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              const isSelected = minutes >= minute && minutes < minute + 5;

              return (
                <div
                  key={minute}
                  className={`
                    absolute w-8 h-8 flex items-center justify-center rounded-full
                    text-sm font-medium transition-all
                    ${isSelected ? 'scale-110' : ''}
                  `}
                  style={{
                    left: `calc(50% + ${x}px - 16px)`,
                    top: `calc(50% + ${y}px - 16px)`,
                    backgroundColor: isSelected ? 'var(--color-amber)' : 'transparent',
                    color: isSelected ? 'white' : 'var(--color-ink)',
                  }}
                >
                  {minute.toString().padStart(2, '0')}
                </div>
              );
            })}
      </div>

      {/* Mode Toggle Hint */}
      <p className="text-center text-xs" style={{ color: 'var(--color-ink-muted)' }}>
        {mode === 'hour' ? 'Click on an hour' : 'Click to set minutes'}
      </p>
    </div>
  );
}

export default ClockPicker;
