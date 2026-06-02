/**
 * SchedulerContext
 * Central state management for the scheduler app.
 */

import React, { createContext, useState, useCallback, useMemo } from 'react';
import type { Category, SubCategory, TimeBlock, CalendarView } from '../types';
import { useTimeBlocks, useCategories } from '../hooks';

/* ============================================================
   CONTEXT TYPES
   ============================================================ */

export type TabId = 'home' | 'calendar' | 'tasks' | 'settings';

export interface SchedulerContextValue {
  // Date State
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;

  // View State
  currentView: CalendarView;
  setCurrentView: (view: CalendarView) => void;

  // Tab State
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;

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
  // Date, view, and tab state
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentView, setCurrentView] = useState<CalendarView>('daily');
  const [activeTab, setActiveTab] = useState<TabId>('calendar');

  // Use custom hooks for categories and time blocks
  const {
    categories,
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
    addBlock,
    updateBlock,
    deleteBlock,
    moveBlock,
    resizeBlock,
    getBlocksForDate,
  } = useTimeBlocks();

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
      // Date
      selectedDate,
      setSelectedDate,

      // View
      currentView,
      setCurrentView,

      // Tab
      activeTab,
      setActiveTab,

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
      selectedDate,
      currentView,
      activeTab,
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
