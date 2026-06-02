/**
 * DailyView Component
 * The main daily calendar view with time grid and blocks overlay.
 */

import React, { useCallback } from 'react';
import {
  DndContext,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { useScheduler } from '../../hooks';
import { TimeGrid } from './TimeGrid';
import { TimeBlock } from './TimeBlock';
import { TIME_CONFIG } from '../../types/constants';
import { setTime, getDurationMinutes, addMinutesToDate } from '../../utils/timeUtils';
import { toDate } from '../../utils/dateUtils';

export function DailyView() {
  const {
    selectedDate,
    getBlocksForDate,
    moveBlock,
    openQuickCreate,
    setEditingBlock,
  } = useScheduler();

  const blocksForDay = getBlocksForDate(selectedDate);

  // Configure DnD sensors
  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint: {
      distance: 5,
    },
  });

  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: {
      delay: 200,
      tolerance: 5,
    },
  });

  const sensors = useSensors(mouseSensor, touchSensor);

  // Handle time grid click to create new block
  const handleTimeClick = useCallback(
    (e: React.MouseEvent, hour: number) => {
      // Calculate exact click position within the hour
      const target = e.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      const clickY = e.clientY - rect.top;
      const minuteOffset = Math.round((clickY / TIME_CONFIG.HOUR_HEIGHT) * 60);

      const clickTime = setTime(selectedDate, hour, minuteOffset);
      openQuickCreate(clickTime);
    },
    [selectedDate, openQuickCreate]
  );

  // Handle drag end
  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, delta } = event;
      const blockId = active.id as string;

      if (delta.y !== 0) {
        const blockData = active.data.current as {
          startTime: Date;
          endTime: Date;
        };

        if (blockData) {
          // Calculate new position
          const deltaMinutes = (delta.y / TIME_CONFIG.HOUR_HEIGHT) * 60;
          const newStart = new Date(toDate(blockData.startTime).getTime() + deltaMinutes * 60000);
          const duration = getDurationMinutes(toDate(blockData.startTime), toDate(blockData.endTime));
          const newEnd = addMinutesToDate(newStart, duration);

          moveBlock(blockId, newStart, newEnd);
        }
      }
    },
    [moveBlock]
  );

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="relative" style={{ backgroundColor: 'var(--color-surface)' }}>
        {/* Time Grid Background */}
        <TimeGrid onTimeClick={handleTimeClick} />

        {/* Time Blocks Overlay */}
        {blocksForDay.map((block) => (
          <TimeBlock
            key={block.id}
            block={block}
            onEdit={() => setEditingBlock(block)}
          />
        ))}
      </div>
    </DndContext>
  );
}

export default DailyView;
