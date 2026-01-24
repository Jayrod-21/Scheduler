/**
 * BlockEditor Component
 * Full editor modal for time blocks with clock pickers and repeat options.
 */

import { useState, useMemo } from 'react';
import { useScheduler } from '../../hooks';
import { Modal, Button } from '../common';
import { CategoryPicker, ClockPicker } from '../pickers';
import { RepeatPicker } from './RepeatPicker';
import { NotesEditor } from './NotesEditor';
import { formatTime } from '../../utils/timeUtils';
import { toDate } from '../../utils/dateUtils';
import type { RepeatRule, TodoItem } from '../../types';

/**
 * Inner form component that resets when editingBlock changes via key prop.
 */
function BlockEditorForm({
  editingBlock,
  onClose,
  onSave,
  onDelete,
}: {
  editingBlock: NonNullable<ReturnType<typeof useScheduler>['editingBlock']>;
  onClose: () => void;
  onSave: (data: {
    title: string;
    categoryId: string;
    subCategoryId?: string;
    startTime: Date;
    endTime: Date;
    notes: string;
    todos: TodoItem[];
    repeat: RepeatRule | null;
  }) => void;
  onDelete: () => void;
}) {
  // Initialize state from editingBlock
  const initialValues = useMemo(() => ({
    title: editingBlock.title,
    categoryId: editingBlock.categoryId,
    subCategoryId: editingBlock.subCategoryId,
    startTime: toDate(editingBlock.startTime),
    endTime: toDate(editingBlock.endTime),
    notes: editingBlock.notes,
    todos: editingBlock.todos,
    repeat: editingBlock.repeat,
  }), [editingBlock]);

  const [title, setTitle] = useState(initialValues.title);
  const [categoryId, setCategoryId] = useState(initialValues.categoryId);
  const [subCategoryId, setSubCategoryId] = useState(initialValues.subCategoryId);
  const [startTime, setStartTime] = useState<Date>(initialValues.startTime);
  const [endTime, setEndTime] = useState<Date>(initialValues.endTime);
  const [notes, setNotes] = useState(initialValues.notes);
  const [todos, setTodos] = useState<TodoItem[]>(initialValues.todos);
  const [repeat, setRepeat] = useState<RepeatRule | null>(initialValues.repeat);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showStartClock, setShowStartClock] = useState(false);
  const [showEndClock, setShowEndClock] = useState(false);

  const handleSave = () => {
    onSave({ title, categoryId, subCategoryId, startTime, endTime, notes, todos, repeat });
  };

  const handleCategorySelect = (catId: string, subId?: string) => {
    setCategoryId(catId);
    setSubCategoryId(subId);
  };

  const handleStartTimeChange = (time: Date) => {
    // Preserve the date, only change the time
    const newStart = new Date(startTime);
    newStart.setHours(time.getHours(), time.getMinutes(), 0, 0);
    setStartTime(newStart);

    // Adjust end time if needed
    if (endTime <= newStart) {
      const newEnd = new Date(newStart);
      newEnd.setHours(newEnd.getHours() + 1);
      setEndTime(newEnd);
    }
  };

  const handleEndTimeChange = (time: Date) => {
    // Preserve the date, only change the time
    const newEnd = new Date(endTime);
    newEnd.setHours(time.getHours(), time.getMinutes(), 0, 0);
    setEndTime(newEnd);
  };

  return (
    <div className="space-y-5">
      {/* Title */}
      <div>
        <label className="label">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input"
          placeholder="Block title..."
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
        <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-cream)', boxShadow: 'var(--shadow-sm)' }}>
          <ClockPicker value={startTime} onChange={handleStartTimeChange} />
        </div>
      )}

      {showEndClock && (
        <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-cream)', boxShadow: 'var(--shadow-sm)' }}>
          <ClockPicker value={endTime} onChange={handleEndTimeChange} />
        </div>
      )}

      {/* Category */}
      <div>
        <label className="label">Category</label>
        <CategoryPicker
          selectedCategoryId={categoryId}
          selectedSubCategoryId={subCategoryId}
          onSelect={handleCategorySelect}
        />
      </div>

      {/* Repeat */}
      <RepeatPicker value={repeat} onChange={setRepeat} />

      {/* Notes and Todos */}
      <NotesEditor
        notes={notes}
        todos={todos}
        onNotesChange={setNotes}
        onTodosChange={setTodos}
      />

      {/* Delete Section */}
      <div className="pt-4 border-t" style={{ borderColor: 'rgba(44, 36, 22, 0.08)' }}>
        {showDeleteConfirm ? (
          <div
            className="rounded-xl p-4 space-y-3"
            style={{ backgroundColor: 'rgba(196, 115, 108, 0.1)' }}
          >
            <p className="text-sm" style={{ color: 'var(--color-danger)' }}>
              Delete this block? This action cannot be undone.
            </p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={onDelete}
              >
                Delete Block
              </Button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="text-sm font-medium flex items-center gap-2"
            style={{ color: 'var(--color-danger)' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
            Delete Block
          </button>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-2">
        <Button variant="ghost" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSave} disabled={!title.trim()} className="flex-1">
          Save Changes
        </Button>
      </div>
    </div>
  );
}

export function BlockEditor() {
  const {
    editingBlock,
    setEditingBlock,
    updateBlock,
    deleteBlock,
  } = useScheduler();

  const handleClose = () => {
    setEditingBlock(null);
  };

  const handleSave = (data: {
    title: string;
    categoryId: string;
    subCategoryId?: string;
    startTime: Date;
    endTime: Date;
    notes: string;
    todos: TodoItem[];
    repeat: RepeatRule | null;
  }) => {
    if (!editingBlock) return;

    updateBlock({
      ...editingBlock,
      title: data.title,
      categoryId: data.categoryId,
      subCategoryId: data.subCategoryId,
      startTime: data.startTime,
      endTime: data.endTime,
      notes: data.notes,
      todos: data.todos,
      repeat: data.repeat,
    });

    handleClose();
  };

  const handleDelete = () => {
    if (editingBlock) {
      deleteBlock(editingBlock.id);
      handleClose();
    }
  };

  return (
    <Modal isOpen={!!editingBlock} onClose={handleClose} title="Edit Block" size="lg">
      {editingBlock && (
        <BlockEditorForm
          key={editingBlock.id}
          editingBlock={editingBlock}
          onClose={handleClose}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}
    </Modal>
  );
}

export default BlockEditor;
