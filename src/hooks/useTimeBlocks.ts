/**
 * useTimeBlocks Hook
 * Manages time block state with CRUD operations backed by the REST API.
 */

import { useState, useEffect, useCallback } from 'react';
import type { TimeBlock } from '../types';
import { api } from '../api/client';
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
 * Hook for managing time blocks with REST API persistence.
 */
export function useTimeBlocks(): UseTimeBlocksReturn {
  const [timeBlocks, setTimeBlocks] = useState<TimeBlock[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch all time blocks on mount
  useEffect(() => {
    api.get<TimeBlock[]>('/time-blocks')
      .then((data) => setTimeBlocks(data))
      .catch((err) => console.error('Failed to load time blocks:', err))
      .finally(() => setIsLoading(false));
  }, []);

  const addBlock = useCallback(
    (blockData: Omit<TimeBlock, 'id'>): TimeBlock => {
      const newBlock: TimeBlock = {
        ...blockData,
        id: generateId(),
      };

      // Optimistic update
      setTimeBlocks((prev) => [...prev, newBlock]);

      // Persist to server
      api.post('/time-blocks', newBlock).catch((err) => {
        console.error('Failed to add block:', err);
        setTimeBlocks((prev) => prev.filter((b) => b.id !== newBlock.id));
      });

      return newBlock;
    },
    []
  );

  const updateBlock = useCallback((block: TimeBlock) => {
    setTimeBlocks((prev) => prev.map((b) => (b.id === block.id ? block : b)));

    api.put(`/time-blocks/${block.id}`, block).catch((err) => {
      console.error('Failed to update block:', err);
    });
  }, []);

  const deleteBlock = useCallback((id: string) => {
    setTimeBlocks((prev) => prev.filter((b) => b.id !== id));

    api.delete(`/time-blocks/${id}`).catch((err) => {
      console.error('Failed to delete block:', err);
    });
  }, []);

  const moveBlock = useCallback(
    (id: string, startTime: Date, endTime: Date) => {
      // Optimistic update
      setTimeBlocks((prev) =>
        prev.map((b) => (b.id === id ? { ...b, startTime, endTime } : b))
      );

      api.patch(`/time-blocks/${id}`, { startTime, endTime }).catch((err) => {
        console.error('Failed to move block:', err);
      });
    },
    []
  );

  const resizeBlock = useCallback((id: string, endTime: Date) => {
    setTimeBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, endTime } : b))
    );

    api.patch(`/time-blocks/${id}`, { endTime }).catch((err) => {
      console.error('Failed to resize block:', err);
    });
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
