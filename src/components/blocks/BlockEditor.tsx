/**
 * BlockEditor Component
 * Full editor modal for time blocks.
 */

import { useState, useMemo } from 'react';
import { useScheduler } from '../../hooks';
import { Modal, Button } from '../common';
import { CategoryPicker } from '../pickers';
import { formatTime24 } from '../../utils/timeUtils';
import { toDate } from '../../utils/dateUtils';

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
    startTime: string;
    endTime: string;
    notes: string;
  }) => void;
  onDelete: () => void;
}) {
  // Initialize state from editingBlock - this runs once when component mounts
  const initialValues = useMemo(() => ({
    title: editingBlock.title,
    categoryId: editingBlock.categoryId,
    subCategoryId: editingBlock.subCategoryId,
    startTime: formatTime24(toDate(editingBlock.startTime)),
    endTime: formatTime24(toDate(editingBlock.endTime)),
    notes: editingBlock.notes,
  }), [editingBlock]);

  const [title, setTitle] = useState(initialValues.title);
  const [categoryId, setCategoryId] = useState(initialValues.categoryId);
  const [subCategoryId, setSubCategoryId] = useState(initialValues.subCategoryId);
  const [startTime, setStartTime] = useState(initialValues.startTime);
  const [endTime, setEndTime] = useState(initialValues.endTime);
  const [notes, setNotes] = useState(initialValues.notes);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleSave = () => {
    onSave({ title, categoryId, subCategoryId, startTime, endTime, notes });
  };

  const handleCategorySelect = (catId: string, subId?: string) => {
    setCategoryId(catId);
    setSubCategoryId(subId);
  };

  return (
    <div className="space-y-4">
      {/* Title */}
      <div>
        <label htmlFor="edit-title" className="block text-sm font-medium text-gray-700 mb-1">
          Title
        </label>
        <input
          id="edit-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Time Range */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="start-time" className="block text-sm font-medium text-gray-700 mb-1">
            Start Time
          </label>
          <input
            id="start-time"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label htmlFor="end-time" className="block text-sm font-medium text-gray-700 mb-1">
            End Time
          </label>
          <input
            id="end-time"
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Category */}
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

      {/* Notes */}
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
          Notes
        </label>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
          placeholder="Add notes..."
        />
      </div>

      {/* Delete Confirmation */}
      {showDeleteConfirm ? (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-sm text-red-800 mb-2">Delete this block?</p>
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
              Delete
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShowDeleteConfirm(true)}
          className="text-sm text-red-600 hover:text-red-700"
        >
          Delete block
        </button>
      )}

      {/* Action Buttons */}
      <div className="flex gap-2 pt-2 border-t border-gray-200">
        <Button variant="secondary" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button onClick={handleSave} disabled={!title.trim()} className="flex-1">
          Save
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
    startTime: string;
    endTime: string;
    notes: string;
  }) => {
    if (!editingBlock) return;

    const baseDate = toDate(editingBlock.startTime);
    const [startHour, startMin] = data.startTime.split(':').map(Number);
    const [endHour, endMin] = data.endTime.split(':').map(Number);

    const newStartTime = new Date(baseDate);
    newStartTime.setHours(startHour, startMin, 0, 0);

    const newEndTime = new Date(baseDate);
    newEndTime.setHours(endHour, endMin, 0, 0);

    updateBlock({
      ...editingBlock,
      title: data.title,
      categoryId: data.categoryId,
      subCategoryId: data.subCategoryId,
      startTime: newStartTime,
      endTime: newEndTime,
      notes: data.notes,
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
