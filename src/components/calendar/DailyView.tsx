/**
 * DailyView Component
 * The main daily calendar view with time grid and blocks overlay.
 */

import React, { useCallback, useState } from 'react';
import {
  DndContext,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent, DragMoveEvent } from '@dnd-kit/core';
import { useScheduler } from '../../hooks';
import { TimeGrid } from './TimeGrid';
import { TimeBlock } from './TimeBlock';
import { DayPreview } from './DayPreview';
import { setTime, getDurationMinutes, addMinutesToDate } from '../../utils/timeUtils';
import { toDate, addDays } from '../../utils/dateUtils';

// Edge detection threshold in pixels
const EDGE_THRESHOLD = 60;

export function DailyView() {
  const {
    selectedDate,
    setSelectedDate,
    getBlocksForDate,
    moveBlock,
    openQuickCreate,
    setEditingBlock,
    hourHeight,
    timeBlocks,
    updateBlock,
  } = useScheduler();

  const blocksForDay = getBlocksForDate(selectedDate);

  // State for edge drag preview
  const [edgeDirection, setEdgeDirection] = useState<'left' | 'right' | null>(null);
  const [draggingBlockId, setDraggingBlockId] = useState<string | null>(null);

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

  // Handle drag start
  const handleDragStart = useCallback((event: { active: { id: string | number } }) => {
    setDraggingBlockId(event.active.id as string);
  }, []);

  // Handle drag move - detect edge proximity
  const handleDragMove = useCallback((event: DragMoveEvent) => {
    const { activatorEvent } = event;
    if (!activatorEvent) return;

    // Get the current mouse/touch position
    const clientX = 'touches' in activatorEvent
      ? (activatorEvent as TouchEvent).touches[0].clientX
      : (activatorEvent as MouseEvent).clientX;

    const windowWidth = window.innerWidth;

    if (clientX < EDGE_THRESHOLD) {
      setEdgeDirection('left');
    } else if (clientX > windowWidth - EDGE_THRESHOLD) {
      setEdgeDirection('right');
    } else {
      setEdgeDirection(null);
    }
  }, []);

  // Handle time grid click to create new block
  const handleTimeClick = useCallback(
    (e: React.MouseEvent, hour: number) => {
      // Calculate exact click position within the hour
      const target = e.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      const clickY = e.clientY - rect.top;
      const minuteOffset = Math.round((clickY / hourHeight) * 60);

      const clickTime = setTime(selectedDate, hour, minuteOffset);
      openQuickCreate(clickTime);
    },
    [selectedDate, openQuickCreate, hourHeight]
  );

  // Handle drag end
  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, delta } = event;
      const blockId = active.id as string;

      // If dropping on edge preview, move to different day
      if (edgeDirection && draggingBlockId) {
        const block = timeBlocks.find((b) => b.id === draggingBlockId);
        if (block) {
          const newDate = addDays(selectedDate, edgeDirection === 'right' ? 1 : -1);
          const oldStart = toDate(block.startTime);
          const oldEnd = toDate(block.endTime);

          // Create new dates with same time but different day
          const newStart = new Date(newDate);
          newStart.setHours(oldStart.getHours(), oldStart.getMinutes(), 0, 0);

          const newEnd = new Date(newDate);
          newEnd.setHours(oldEnd.getHours(), oldEnd.getMinutes(), 0, 0);

          updateBlock({
            ...block,
            startTime: newStart,
            endTime: newEnd,
          });

          // Navigate to the new day
          setSelectedDate(newDate);
        }
      } else if (delta.y !== 0) {
        // Normal vertical drag - change time
        const blockData = active.data.current as {
          startTime: Date;
          endTime: Date;
        };

        if (blockData) {
          // Calculate new position
          const deltaMinutes = (delta.y / hourHeight) * 60;
          const newStart = new Date(toDate(blockData.startTime).getTime() + deltaMinutes * 60000);
          const duration = getDurationMinutes(toDate(blockData.startTime), toDate(blockData.endTime));
          const newEnd = addMinutesToDate(newStart, duration);

          moveBlock(blockId, newStart, newEnd);
        }
      }

      // Reset edge state
      setEdgeDirection(null);
      setDraggingBlockId(null);
    },
    [moveBlock, hourHeight, edgeDirection, draggingBlockId, timeBlocks, selectedDate, updateBlock, setSelectedDate]
  );

  // Handle dropping on the day preview
  const handleDropOnDay = useCallback((targetDate: Date) => {
    if (!draggingBlockId) return;

    const block = timeBlocks.find((b) => b.id === draggingBlockId);
    if (block) {
      const oldStart = toDate(block.startTime);
      const oldEnd = toDate(block.endTime);

      // Create new dates with same time but different day
      const newStart = new Date(targetDate);
      newStart.setHours(oldStart.getHours(), oldStart.getMinutes(), 0, 0);

      const newEnd = new Date(targetDate);
      newEnd.setHours(oldEnd.getHours(), oldEnd.getMinutes(), 0, 0);

      updateBlock({
        ...block,
        startTime: newStart,
        endTime: newEnd,
      });

      // Navigate to the new day
      setSelectedDate(targetDate);
    }

    // Reset edge state
    setEdgeDirection(null);
    setDraggingBlockId(null);
  }, [draggingBlockId, timeBlocks, updateBlock, setSelectedDate]);

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragMove={handleDragMove}
      onDragEnd={handleDragEnd}
    >
      <div className="relative bg-white">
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

      {/* Day Preview Panel */}
      <DayPreview
        direction={edgeDirection}
        onDropOnDay={handleDropOnDay}
      />
    </DndContext>
  );
}

export default DailyView;
