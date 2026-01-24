/**
 * QuickCreate Component
 * Fast modal for creating a new time block.
 */

import React, { useState, useMemo } from 'react';
import { useScheduler } from '../../hooks';
import { Modal, Button } from '../common';
import { CategoryPicker } from '../pickers';
import { formatTime } from '../../utils/timeUtils';
import { TIME_CONFIG } from '../../types/constants';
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
    durationMinutes: number;
  }) => void;
  onCancel: () => void;
}) {
  const defaultCategoryId = useMemo(
    () => (categories.length > 0 ? categories[0].id : null),
    [categories]
  );

  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState<string | null>(defaultCategoryId);
  const [subCategoryId, setSubCategoryId] = useState<string | undefined>();
  const [durationMinutes, setDurationMinutes] = useState<number>(TIME_CONFIG.DEFAULT_BLOCK_DURATION);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryId || !title.trim()) return;
    onSubmit({ title: title.trim(), categoryId, subCategoryId, durationMinutes });
  };

  const handleCategorySelect = (catId: string, subId?: string) => {
    setCategoryId(catId);
    setSubCategoryId(subId);
  };

  const durationOptions = [15, 30, 45, 60, 90, 120];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Time Display */}
      <div className="text-center text-gray-600 text-sm">
        Starting at <span className="font-medium">{formatTime(quickCreateTime)}</span>
      </div>

      {/* Title Input */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What are you working on?"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          autoFocus
        />
      </div>

      {/* Duration Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Duration
        </label>
        <div className="flex flex-wrap gap-2">
          {durationOptions.map((mins) => (
            <button
              key={mins}
              type="button"
              onClick={() => setDurationMinutes(mins)}
              className={`
                px-3 py-1.5 rounded-lg text-sm transition-colors
                ${durationMinutes === mins
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {mins < 60 ? `${mins}m` : `${mins / 60}h`}
            </button>
          ))}
        </div>
      </div>

      {/* Category Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Category
        </label>
        <CategoryPicker
          selectedCategoryId={categoryId}
          selectedSubCategoryId={subCategoryId}
          onSelect={handleCategorySelect}
        />
      </div>

      {/* Submit Button */}
      <div className="flex gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" disabled={!title.trim() || !categoryId} className="flex-1">
          Create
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
    durationMinutes: number;
  }) => {
    if (!quickCreateTime) return;

    const endTime = new Date(quickCreateTime.getTime() + data.durationMinutes * 60000);

    addBlock({
      title: data.title,
      categoryId: data.categoryId,
      subCategoryId: data.subCategoryId,
      startTime: quickCreateTime,
      endTime,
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
