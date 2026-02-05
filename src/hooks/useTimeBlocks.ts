/**
 * useTimeBlocks Hook
 * Manages time block state with CRUD operations backed by IndexedDB (Dexie).
 */

import { useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import type { TimeBlock } from '../types';
import { db } from '../db';
import { generateId } from '../utils/idUtils';

export interface UseTimeBlocksReturn {
  timeBlocks: TimeBlock[];
  isLoading: boolean;
  addBlock: (block: Omit<TimeBlock, 'id'>) => TimeBlock;
  updateBlock: (block: TimeBlock) => void;
  deleteBlock: (id: string) => void;
  moveBlock: (id: string, startTime: Date, endTime: Date) => void;
  resizeBlock: (id: string, endTime: Date) => void;
  getBlocksForDate: (date: Date) => TimeBlock[];
}

/**
 * Hook for managing time blocks with IndexedDB persistence.
 */
export function useTimeBlocks(): UseTimeBlocksReturn {
  const liveBlocks = useLiveQuery(() => db.timeBlocks.toArray(), []);
  const timeBlocks = liveBlocks ?? [];
  const isLoading = liveBlocks === undefined;

  const addBlock = useCallback(
    (blockData: Omit<TimeBlock, 'id'>): TimeBlock => {
      const newBlock: TimeBlock = {
        ...blockData,
        id: generateId(),
      };
      db.timeBlocks.add(newBlock);
      return newBlock;
    },
    []
  );

  const updateBlock = useCallback((block: TimeBlock) => {
    db.timeBlocks.put(block);
  }, []);

  const deleteBlock = useCallback((id: string) => {
    db.timeBlocks.delete(id);
  }, []);

  const moveBlock = useCallback(
    (id: string, startTime: Date, endTime: Date) => {
      db.timeBlocks.update(id, { startTime, endTime });
    },
    []
  );

  const resizeBlock = useCallback((id: string, endTime: Date) => {
    db.timeBlocks.update(id, { endTime });
  }, []);

  const getBlocksForDate = useCallback(
    (date: Date): TimeBlock[] => {
      const targetDate = new Date(date);
      targetDate.setHours(0, 0, 0, 0);
      const nextDate = new Date(targetDate);
      nextDate.setDate(nextDate.getDate() + 1);

      return timeBlocks.filter((block) => {
        const blockStart = new Date(block.startTime);
        return blockStart >= targetDate && blockStart < nextDate;
      });
    },
    [timeBlocks]
  );

  return {
    timeBlocks,
    isLoading,
    addBlock,
    updateBlock,
    deleteBlock,
    moveBlock,
    resizeBlock,
    getBlocksForDate,
  };
}

export default useTimeBlocks;
