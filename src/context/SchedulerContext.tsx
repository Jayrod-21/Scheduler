/**
 * SchedulerContext
 * Central state management for the scheduler app.
 */

import React, { createContext, useState, useCallback, useMemo } from 'react';
import type { Category, SubCategory, TimeBlock, CalendarView, TabId } from '../types';
import { ZOOM_CONFIG } from '../types/constants';
import { useTimeBlocks, useCategories } from '../hooks';

/* ============================================================
   CONTEXT TYPES
   ============================================================ */

export interface SchedulerContextValue {
  // Loading State
  isLoading: boolean;

  // Date State
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;

  // View State
  currentView: CalendarView;
  setCurrentView: (view: CalendarView) => void;

  // Tab State
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;

  // Zoom State
  hourHeight: number;
  zoomIn: () => void;
  zoomOut: () => void;
  resetZoom: () => void;

  // Categories
  categories: Category[];
  addCategory: (name: string, color: string) => Category;
  updateCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
  addSubCategory: (categoryId: string, name: string, color?: string) => SubCategory | null;
  deleteSubCategory: (categoryId: string, subCategoryId: string) => void;
  getCategoryById: (id: string) => Category | undefined;
  getCategoryColor: (categoryId: string, subCategoryId?: string) => string;

  // Time Blocks
  timeBlocks: TimeBlock[];
  addBlock: (block: Omit<TimeBlock, 'id'>) => TimeBlock;
  updateBlock: (block: TimeBlock) => void;
  deleteBlock: (id: string) => void;
  moveBlock: (id: string, startTime: Date, endTime: Date) => void;
  resizeBlock: (id: string, endTime: Date) => void;
  getBlocksForDate: (date: Date) => TimeBlock[];

  // Editing State
  editingBlock: TimeBlock | null;
  setEditingBlock: (block: TimeBlock | null) => void;

  // Quick Create State
  isQuickCreateOpen: boolean;
  quickCreateTime: Date | null;
  openQuickCreate: (time: Date) => void;
  closeQuickCreate: () => void;
}

/* ============================================================
   CONTEXT CREATION
   ============================================================ */

const SchedulerContext = createContext<SchedulerContextValue | null>(null);

/* ============================================================
   PROVIDER COMPONENT
   ============================================================ */

interface SchedulerProviderProps {
  children: React.ReactNode;
}

export function SchedulerProvider({ children }: SchedulerProviderProps) {
  // Date and view state
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentView, setCurrentView] = useState<CalendarView>('daily');

  // Tab state
  const [activeTab, setActiveTab] = useState<TabId>('calendar');

  // Zoom state
  const [hourHeight, setHourHeight] = useState<number>(ZOOM_CONFIG.DEFAULT_HOUR_HEIGHT);

  const zoomIn = useCallback(() => {
    setHourHeight((prev) => Math.min(prev + ZOOM_CONFIG.ZOOM_STEP, ZOOM_CONFIG.MAX_HOUR_HEIGHT));
  }, []);

  const zoomOut = useCallback(() => {
    setHourHeight((prev) => Math.max(prev - ZOOM_CONFIG.ZOOM_STEP, ZOOM_CONFIG.MIN_HOUR_HEIGHT));
  }, []);

  const resetZoom = useCallback(() => {
    setHourHeight(ZOOM_CONFIG.DEFAULT_HOUR_HEIGHT);
  }, []);

  // Use custom hooks for categories and time blocks
  const {
    categories,
    isLoading: isLoadingCategories,
    addCategory,
    updateCategory,
    deleteCategory,
    addSubCategory,
    deleteSubCategory,
    getCategoryById,
    getCategoryColor,
  } = useCategories();

  const {
    timeBlocks,
    isLoading: isLoadingBlocks,
    addBlock,
    updateBlock,
    deleteBlock,
    moveBlock,
    resizeBlock,
    getBlocksForDate,
  } = useTimeBlocks();

  const isLoading = isLoadingCategories || isLoadingBlocks;

  // Editing state
  const [editingBlock, setEditingBlock] = useState<TimeBlock | null>(null);

  // Quick create state
  const [isQuickCreateOpen, setIsQuickCreateOpen] = useState(false);
  const [quickCreateTime, setQuickCreateTime] = useState<Date | null>(null);

  const openQuickCreate = useCallback((time: Date) => {
    setQuickCreateTime(time);
    setIsQuickCreateOpen(true);
  }, []);

  const closeQuickCreate = useCallback(() => {
    setIsQuickCreateOpen(false);
    setQuickCreateTime(null);
  }, []);

  // Memoize context value
  const value = useMemo<SchedulerContextValue>(
    () => ({
      // Loading
      isLoading,

      // Date
      selectedDate,
      setSelectedDate,

      // View
      currentView,
      setCurrentView,

      // Tab
      activeTab,
      setActiveTab,

      // Zoom
      hourHeight,
      zoomIn,
      zoomOut,
      resetZoom,

      // Categories
      categories,
      addCategory,
      updateCategory,
      deleteCategory,
      addSubCategory,
      deleteSubCategory,
      getCategoryById,
      getCategoryColor,

      // Time Blocks
      timeBlocks,
      addBlock,
      updateBlock,
      deleteBlock,
      moveBlock,
      resizeBlock,
      getBlocksForDate,

      // Editing
      editingBlock,
      setEditingBlock,

      // Quick Create
      isQuickCreateOpen,
      quickCreateTime,
      openQuickCreate,
      closeQuickCreate,
    }),
    [
      isLoading,
      selectedDate,
      currentView,
      activeTab,
      hourHeight,
      zoomIn,
      zoomOut,
      resetZoom,
      categories,
      addCategory,
      updateCategory,
      deleteCategory,
      addSubCategory,
      deleteSubCategory,
      getCategoryById,
      getCategoryColor,
      timeBlocks,
      addBlock,
      updateBlock,
      deleteBlock,
      moveBlock,
      resizeBlock,
      getBlocksForDate,
      editingBlock,
      isQuickCreateOpen,
      quickCreateTime,
      openQuickCreate,
      closeQuickCreate,
    ]
  );

  return (
    <SchedulerContext.Provider value={value}>
      {children}
    </SchedulerContext.Provider>
  );
}

export default SchedulerContext;
