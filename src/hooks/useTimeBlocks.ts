/**
 * useTimeBlocks Hook
 * Manages time block state with CRUD operations.
 */

import { useCallback } from 'react';
import type { TimeBlock } from '../types';
import { useLocalStorage } from './useLocalStorage';
import { generateId } from '../utils/idUtils';
import { STORAGE_KEYS } from '../types/constants';

export interface UseTimeBlocksReturn {
  timeBlocks: TimeBlock[];
  addBlock: (block: Omit<TimeBlock, 'id'>) => TimeBlock;
  updateBlock: (block: TimeBlock) => void;
  deleteBlock: (id: string) => void;
  moveBlock: (id: string, startTime: Date, endTime: Date) => void;
  resizeBlock: (id: string, endTime: Date) => void;
  getBlocksForDate: (date: Date) => TimeBlock[];
}

/**
 * Hook for managing time blocks with localStorage persistence.
 */
export function useTimeBlocks(): UseTimeBlocksReturn {
  const [timeBlocks, setTimeBlocks] = useLocalStorage<TimeBlock[]>(
    STORAGE_KEYS.TIME_BLOCKS,
    []
  );

  const addBlock = useCallback(
    (blockData: Omit<TimeBlock, 'id'>): TimeBlock => {
      const newBlock: TimeBlock = {
        ...blockData,
        id: generateId(),
      };
      setTimeBlocks((prev) => [...prev, newBlock]);
      return newBlock;
    },
    [setTimeBlocks]
  );

  const updateBlock = useCallback(
    (block: TimeBlock) => {
      setTimeBlocks((prev) =>
        prev.map((b) => (b.id === block.id ? block : b))
      );
    },
    [setTimeBlocks]
  );

  const deleteBlock = useCallback(
    (id: string) => {
      setTimeBlocks((prev) => prev.filter((b) => b.id !== id));
    },
    [setTimeBlocks]
  );

  const moveBlock = useCallback(
    (id: string, startTime: Date, endTime: Date) => {
      setTimeBlocks((prev) =>
        prev.map((b) =>
          b.id === id ? { ...b, startTime, endTime } : b
        )
      );
    },
    [setTimeBlocks]
  );

  const resizeBlock = useCallback(
    (id: string, endTime: Date) => {
      setTimeBlocks((prev) =>
        prev.map((b) => (b.id === id ? { ...b, endTime } : b))
      );
    },
    [setTimeBlocks]
  );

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
    addBlock,
    updateBlock,
    deleteBlock,
    moveBlock,
    resizeBlock,
    getBlocksForDate,
  };
}

export default useTimeBlocks;
