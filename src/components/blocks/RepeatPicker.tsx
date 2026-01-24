/**
 * RepeatPicker Component
 * Select repeat/recurrence options for time blocks.
 */

import { useState } from 'react';
import type { RepeatRule, RepeatFrequency } from '../../types';
import { DAYS_SHORT } from '../../types/constants';

interface RepeatPickerProps {
  value: RepeatRule | null;
  onChange: (rule: RepeatRule | null) => void;
}

export function RepeatPicker({ value, onChange }: RepeatPickerProps) {
  const [showCustom, setShowCustom] = useState(value?.frequency === 'custom');

  const frequency = value?.frequency || 'none';
  const interval = value?.interval || 1;
  const daysOfWeek = value?.daysOfWeek || [];

  const handleFrequencyChange = (newFrequency: RepeatFrequency | 'none') => {
    if (newFrequency === 'none') {
      onChange(null);
      setShowCustom(false);
    } else if (newFrequency === 'custom') {
      setShowCustom(true);
      onChange({
        frequency: 'custom',
        interval: 1,
        daysOfWeek: [new Date().getDay()], // Default to current day
      });
    } else {
      setShowCustom(false);
      onChange({ frequency: newFrequency });
    }
  };

  const handleIntervalChange = (newInterval: number) => {
    if (value) {
      onChange({
        ...value,
        interval: Math.max(1, newInterval),
      });
    }
  };

  const handleDayToggle = (day: number) => {
    if (value && value.frequency === 'custom') {
      const newDays = daysOfWeek.includes(day)
        ? daysOfWeek.filter((d) => d !== day)
        : [...daysOfWeek, day].sort();

      // Ensure at least one day is selected
      if (newDays.length > 0) {
        onChange({
          ...value,
          daysOfWeek: newDays,
        });
      }
    }
  };

  // Format repeat rule for display
  const getRepeatSummary = (): string => {
    if (!value) return 'Does not repeat';

    switch (value.frequency) {
      case 'daily':
        return 'Repeats daily';
      case 'weekly':
        return 'Repeats weekly';
      case 'custom':
        const dayNames = (value.daysOfWeek || []).map((d) => DAYS_SHORT[d]).join(', ');
        if (value.interval === 1) {
          return `Every week on ${dayNames}`;
        }
        return `Every ${value.interval} weeks on ${dayNames}`;
      default:
        return 'Does not repeat';
    }
  };

  return (
    <div className="space-y-4">
      <label className="label">Repeat</label>

      {/* Frequency Options */}
      <div className="flex flex-wrap gap-2">
        {(['none', 'daily', 'weekly', 'custom'] as const).map((option) => {
          const isSelected = frequency === option || (option === 'none' && !value);
          const labels: Record<string, string> = {
            none: 'None',
            daily: 'Daily',
            weekly: 'Weekly',
            custom: 'Custom',
          };

          return (
            <button
              key={option}
              onClick={() => handleFrequencyChange(option)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isSelected ? 'duration-pill-active' : 'duration-pill'
              }`}
            >
              {labels[option]}
            </button>
          );
        })}
      </div>

      {/* Custom Options */}
      {showCustom && value?.frequency === 'custom' && (
        <div
          className="p-4 rounded-xl space-y-4"
          style={{ backgroundColor: 'var(--color-cream)' }}
        >
          {/* Interval */}
          <div className="flex items-center gap-3">
            <span className="text-sm" style={{ color: 'var(--color-ink-light)' }}>
              Every
            </span>
            <input
              type="number"
              min="1"
              max="52"
              value={interval}
              onChange={(e) => handleIntervalChange(parseInt(e.target.value) || 1)}
              className="input w-16 text-center py-1"
            />
            <span className="text-sm" style={{ color: 'var(--color-ink-light)' }}>
              week{interval !== 1 ? 's' : ''}
            </span>
          </div>

          {/* Days of Week */}
          <div>
            <p className="text-xs mb-2" style={{ color: 'var(--color-ink-muted)' }}>
              On these days:
            </p>
            <div className="flex gap-1">
              {DAYS_SHORT.map((dayName, index) => {
                const isSelected = daysOfWeek.includes(index);

                return (
                  <button
                    key={index}
                    onClick={() => handleDayToggle(index)}
                    className={`
                      w-9 h-9 rounded-full text-xs font-medium transition-all
                      ${isSelected ? 'bg-[var(--color-amber)] text-white' : 'bg-white text-[var(--color-ink-light)]'}
                    `}
                  >
                    {dayName.charAt(0)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Summary */}
      <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
        {getRepeatSummary()}
      </p>
    </div>
  );
}

export default RepeatPicker;
