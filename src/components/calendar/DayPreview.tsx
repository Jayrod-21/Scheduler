/**
 * DayPreview Component
 * Slide-out panel showing adjacent day's schedule during drag operations.
 */

import { useMemo } from 'react';
import { useScheduler } from '../../hooks';
import { addDays } from '../../utils/dateUtils';
import { formatTime } from '../../utils/timeUtils';

interface DayPreviewProps {
  direction: 'left' | 'right' | null;
  onDropOnDay: (date: Date) => void;
}

export function DayPreview({ direction, onDropOnDay }: DayPreviewProps) {
  const { selectedDate, timeBlocks, getCategoryById } = useScheduler();

  // Calculate the preview date based on direction
  const previewDate = useMemo(() => {
    if (!direction) return null;
    return addDays(selectedDate, direction === 'right' ? 1 : -1);
  }, [selectedDate, direction]);

  // Get blocks for the preview date
  const previewBlocks = useMemo(() => {
    if (!previewDate) return [];
    return timeBlocks.filter((block) => {
      const blockDate = new Date(block.startTime);
      return (
        blockDate.getFullYear() === previewDate.getFullYear() &&
        blockDate.getMonth() === previewDate.getMonth() &&
        blockDate.getDate() === previewDate.getDate()
      );
    });
  }, [timeBlocks, previewDate]);

  if (!direction || !previewDate) return null;

  return (
    <div
      className={`
        fixed top-0 bottom-0 w-48 z-40 flex flex-col
        transition-transform duration-200 ease-out
        ${direction === 'right' ? 'right-0' : 'left-0'}
      `}
      style={{
        backgroundColor: 'var(--color-cream-dark)',
        boxShadow: direction === 'right'
          ? '-4px 0 16px rgba(44, 36, 22, 0.15)'
          : '4px 0 16px rgba(44, 36, 22, 0.15)',
      }}
      onClick={() => onDropOnDay(previewDate)}
    >
      {/* Header */}
      <div
        className="p-3 text-center border-b"
        style={{ borderColor: 'rgba(44, 36, 22, 0.1)' }}
      >
        <p className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--color-ink-muted)' }}>
          {direction === 'right' ? 'Next Day' : 'Previous Day'}
        </p>
        <p className="text-sm font-medium mt-1" style={{ color: 'var(--color-ink)' }}>
          {previewDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
        </p>
      </div>

      {/* Drop Zone */}
      <div
        className="flex-1 p-3 overflow-auto"
        style={{
          backgroundImage: 'repeating-linear-gradient(rgba(44, 36, 22, 0.05) 0px, rgba(44, 36, 22, 0.05) 1px, transparent 1px, transparent 40px)',
        }}
      >
        {previewBlocks.length === 0 ? (
          <div className="text-center py-8">
            <div
              className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center"
              style={{ backgroundColor: 'var(--color-amber-light)' }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--color-amber)' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <p className="text-xs" style={{ color: 'var(--color-ink-muted)' }}>
              Drop here to move
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {previewBlocks.slice(0, 6).map((block) => {
              const category = getCategoryById(block.categoryId);
              const startTime = new Date(block.startTime);

              return (
                <div
                  key={block.id}
                  className="p-2 rounded-lg text-xs"
                  style={{
                    backgroundColor: category?.color || 'var(--color-cream)',
                    borderLeft: `2px solid ${category?.color || 'var(--color-ink-muted)'}`,
                  }}
                >
                  <p className="font-medium truncate" style={{ color: 'var(--color-ink)' }}>
                    {block.title}
                  </p>
                  <p style={{ color: 'var(--color-ink-muted)' }}>
                    {formatTime(startTime)}
                  </p>
                </div>
              );
            })}
            {previewBlocks.length > 6 && (
              <p className="text-xs text-center" style={{ color: 'var(--color-ink-muted)' }}>
                +{previewBlocks.length - 6} more
              </p>
            )}
          </div>
        )}
      </div>

      {/* Drop Hint */}
      <div
        className="p-3 text-center border-t"
        style={{
          borderColor: 'rgba(44, 36, 22, 0.1)',
          backgroundColor: 'var(--color-amber-light)',
        }}
      >
        <p className="text-xs font-medium" style={{ color: 'var(--color-amber-dark)' }}>
          Release to drop here
        </p>
      </div>
    </div>
  );
}

export default DayPreview;
