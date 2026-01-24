/**
 * useDragDrop Hook
 * Provides drag and drop utilities using dnd-kit.
 */

import { useState, useCallback } from 'react';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import { pixelToTime, timeToPixel, getDurationMinutes, addMinutesToDate } from '../utils/timeUtils';

export interface DragState {
  activeId: string | null;
  isDragging: boolean;
}

export interface UseDragDropReturn {
  dragState: DragState;
  handleDragStart: (event: DragStartEvent) => void;
  handleDragEnd: (event: DragEndEvent, onMove: (id: string, startTime: Date, endTime: Date) => void, baseDate: Date) => void;
}

/**
 * Calculate new start/end times after a drag operation.
 */
function calculateNewTimes(
  originalStart: Date,
  originalEnd: Date,
  deltaY: number,
  baseDate: Date
): { startTime: Date; endTime: Date } {
  // Convert current position to pixels, add delta, convert back to time
  const currentPixel = timeToPixel(originalStart);
  const newPixel = Math.max(0, currentPixel + deltaY);
  const newStart = pixelToTime(newPixel, baseDate);

  // Maintain the same duration
  const duration = getDurationMinutes(originalStart, originalEnd);
  const newEnd = addMinutesToDate(newStart, duration);

  return { startTime: newStart, endTime: newEnd };
}

/**
 * Hook for managing drag and drop state and calculations.
 */
export function useDragDrop(): UseDragDropReturn {
  const [dragState, setDragState] = useState<DragState>({
    activeId: null,
    isDragging: false,
  });

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setDragState({
      activeId: event.active.id as string,
      isDragging: true,
    });
  }, []);

  const handleDragEnd = useCallback(
    (
      event: DragEndEvent,
      onMove: (id: string, startTime: Date, endTime: Date) => void,
      baseDate: Date
    ) => {
      const { active, delta } = event;
      const id = active.id as string;

      if (delta.y !== 0) {
        // Get the block's current data from the draggable element
        const blockData = active.data.current as {
          startTime: Date;
          endTime: Date;
        } | undefined;

        if (blockData) {
          const { startTime, endTime } = calculateNewTimes(
            blockData.startTime,
            blockData.endTime,
            delta.y,
            baseDate
          );
          onMove(id, startTime, endTime);
        }
      }

      setDragState({
        activeId: null,
        isDragging: false,
      });
    },
    []
  );

  return {
    dragState,
    handleDragStart,
    handleDragEnd,
  };
}

export default useDragDrop;
