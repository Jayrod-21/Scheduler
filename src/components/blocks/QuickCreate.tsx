/**
 * QuickCreate Component
 * Fast modal for creating a new time block with clock-style time pickers.
 */

import React, { useState, useMemo } from 'react';
import { useScheduler } from '../../hooks';
import { Modal, Button } from '../common';
import { CategoryPicker, ClockPicker } from '../pickers';
import { formatTime } from '../../utils/timeUtils';
import type { Category } from '../../types';

/**
 * Inner form component that resets when modal opens via key prop.
 */
function QuickCreateForm({
  quickCreateTime,
  categories,
  onSubmit,
  onCancel,
}: {
  quickCreateTime: Date;
  categories: Category[];
  onSubmit: (data: {
    title: string;
    categoryId: string;
    subCategoryId?: string;
    startTime: Date;
    endTime: Date;
  }) => void;
  onCancel: () => void;
}) {
  const defaultCategoryId = useMemo(
    () => (categories.length > 0 ? categories[0].id : null),
    [categories]
  );

  // Initialize end time 1 hour after start time
  const initialEndTime = useMemo(() => {
    const end = new Date(quickCreateTime);
    end.setHours(end.getHours() + 1);
    return end;
  }, [quickCreateTime]);

  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState<string | null>(defaultCategoryId);
  const [subCategoryId, setSubCategoryId] = useState<string | undefined>();
  const [startTime, setStartTime] = useState<Date>(quickCreateTime);
  const [endTime, setEndTime] = useState<Date>(initialEndTime);
  const [showStartClock, setShowStartClock] = useState(false);
  const [showEndClock, setShowEndClock] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryId || !title.trim()) return;
    onSubmit({ title: title.trim(), categoryId, subCategoryId, startTime, endTime });
  };

  const handleCategorySelect = (catId: string, subId?: string) => {
    setCategoryId(catId);
    setSubCategoryId(subId);
  };

  const handleStartTimeChange = (time: Date) => {
    setStartTime(time);
    // If end time is now before or equal to start time, adjust it
    if (endTime <= time) {
      const newEnd = new Date(time);
      newEnd.setHours(newEnd.getHours() + 1);
      setEndTime(newEnd);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Title Input */}
      <div>
        <label className="label">What are you working on?</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Block title..."
          className="input"
          autoFocus
        />
      </div>

      {/* Time Selection */}
      <div className="grid grid-cols-2 gap-3">
        {/* Start Time */}
        <div>
          <label className="label">Start Time</label>
          <button
            type="button"
            onClick={() => {
              setShowStartClock(!showStartClock);
              setShowEndClock(false);
            }}
            className={`w-full py-3 px-4 rounded-xl text-left font-medium transition-all ${
              showStartClock ? 'duration-pill-active' : 'duration-pill'
            }`}
          >
            {formatTime(startTime)}
          </button>
        </div>

        {/* End Time */}
        <div>
          <label className="label">End Time</label>
          <button
            type="button"
            onClick={() => {
              setShowEndClock(!showEndClock);
              setShowStartClock(false);
            }}
            className={`w-full py-3 px-4 rounded-xl text-left font-medium transition-all ${
              showEndClock ? 'duration-pill-active' : 'duration-pill'
            }`}
          >
            {formatTime(endTime)}
          </button>
        </div>
      </div>

      {/* Clock Pickers */}
      {showStartClock && (
        <div className="p-4 rounded-2xl" style={{ backgroundColor: 'white', boxShadow: 'var(--shadow-md)' }}>
          <ClockPicker value={startTime} onChange={handleStartTimeChange} />
        </div>
      )}

      {showEndClock && (
        <div className="p-4 rounded-2xl" style={{ backgroundColor: 'white', boxShadow: 'var(--shadow-md)' }}>
          <ClockPicker value={endTime} onChange={setEndTime} />
        </div>
      )}

      {/* Category Selection */}
      <div>
        <label className="label">Category</label>
        <CategoryPicker
          selectedCategoryId={categoryId}
          selectedSubCategoryId={subCategoryId}
          onSelect={handleCategorySelect}
        />
      </div>

      {/* Submit Buttons */}
      <div className="flex gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={!title.trim() || !categoryId} className="flex-1">
          Create Block
        </Button>
      </div>
    </form>
  );
}

export function QuickCreate() {
  const {
    isQuickCreateOpen,
    quickCreateTime,
    closeQuickCreate,
    addBlock,
    categories,
  } = useScheduler();

  const handleSubmit = (data: {
    title: string;
    categoryId: string;
    subCategoryId?: string;
    startTime: Date;
    endTime: Date;
  }) => {
    if (!quickCreateTime) return;

    addBlock({
      title: data.title,
      categoryId: data.categoryId,
      subCategoryId: data.subCategoryId,
      startTime: data.startTime,
      endTime: data.endTime,
      notes: '',
      todos: [],
      notifications: [],
      repeat: null,
    });

    closeQuickCreate();
  };

  // Generate a unique key when modal opens to reset the form
  const formKey = isQuickCreateOpen && quickCreateTime ? quickCreateTime.getTime() : 0;

  return (
    <Modal isOpen={isQuickCreateOpen} onClose={closeQuickCreate} title="New Block">
      {isQuickCreateOpen && quickCreateTime && (
        <QuickCreateForm
          key={formKey}
          quickCreateTime={quickCreateTime}
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={closeQuickCreate}
        />
      )}
    </Modal>
  );
}

export default QuickCreate;
