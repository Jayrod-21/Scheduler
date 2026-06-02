/**
 * TimeBlock Component
 * A draggable, resizable time block on the calendar.
 */

import React, { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import type { TimeBlock as TimeBlockType } from '../../types';
import { useScheduler } from '../../hooks';
import { timeToPixel, durationToPixels, formatTimeRange } from '../../utils/timeUtils';
import { toDate } from '../../utils/dateUtils';
import { TIME_CONFIG } from '../../types/constants';

interface TimeBlockProps {
  block: TimeBlockType;
  onEdit?: () => void;
}

export function TimeBlock({ block, onEdit }: TimeBlockProps) {
  const { getCategoryColor, resizeBlock } = useScheduler();
  const [isResizing, setIsResizing] = useState(false);

  const startTime = toDate(block.startTime);
  const endTime = toDate(block.endTime);

  const top = timeToPixel(startTime);
  const height = Math.max(durationToPixels(startTime, endTime), 30); // Min height

  const color = getCategoryColor(block.categoryId, block.subCategoryId);

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: block.id,
    data: { startTime, endTime },
  });

  const style: React.CSSProperties = {
    top,
    height,
    backgroundColor: color,
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    opacity: isDragging ? 0.8 : 1,
  };

  // Handle resize drag
  const handleResizeStart = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    setIsResizing(true);

    const startY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const initialHeight = height;

    const handleMove = (moveEvent: MouseEvent | TouchEvent) => {
      const currentY = 'touches' in moveEvent
        ? (moveEvent as TouchEvent).touches[0].clientY
        : (moveEvent as MouseEvent).clientY;
      const deltaY = currentY - startY;
      const newHeight = Math.max(
        initialHeight + deltaY,
        (TIME_CONFIG.MIN_BLOCK_DURATION / 60) * TIME_CONFIG.HOUR_HEIGHT
      );

      // Calculate new end time
      const durationMinutes = (newHeight / TIME_CONFIG.HOUR_HEIGHT) * 60;
      const newEndTime = new Date(startTime.getTime() + durationMinutes * 60000);
      resizeBlock(block.id, newEndTime);
    };

    const handleEnd = () => {
      setIsResizing(false);
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseup', handleEnd);
      document.removeEventListener('touchmove', handleMove);
      document.removeEventListener('touchend', handleEnd);
    };

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseup', handleEnd);
    document.addEventListener('touchmove', handleMove);
    document.addEventListener('touchend', handleEnd);
  };

  return (
    <div
      ref={setNodeRef}
      className={`
        absolute left-16 right-2 rounded-lg shadow-sm border border-black/10
        cursor-grab active:cursor-grabbing
        transition-shadow hover:shadow-md
        ${isDragging ? 'z-30 shadow-lg' : 'z-10'}
        ${isResizing ? 'z-30' : ''}
      `}
      style={style}
      onClick={onEdit}
      {...attributes}
      {...listeners}
    >
      {/* Block Content */}
      <div className="p-2 h-full flex flex-col overflow-hidden">
        <div className="font-medium text-sm truncate" style={{ color: 'var(--color-ink)' }}>
          {block.title}
        </div>
        {height > 50 && (
          <div className="text-xs mt-0.5" style={{ color: 'var(--color-ink-light)' }}>
            {formatTimeRange(startTime, endTime)}
          </div>
        )}
      </div>

      {/* Resize Handle */}
      <div
        className="absolute bottom-0 left-0 right-0 h-3 cursor-ns-resize group"
        onMouseDown={handleResizeStart}
        onTouchStart={handleResizeStart}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-black/20 group-hover:bg-black/40" />
      </div>
    </div>
  );
}

export default TimeBlock;
