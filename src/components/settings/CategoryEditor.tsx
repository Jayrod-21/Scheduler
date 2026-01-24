/**
 * CategoryEditor Component
 * Modal for creating/editing categories with subcategory management.
 */

import { useState, useEffect } from 'react';
import type { Category, SubCategory } from '../../types';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { ColorPicker } from '../pickers/ColorPicker';
import { CATEGORY_COLORS } from '../../types/constants';
import { generateId } from '../../utils/idUtils';

interface CategoryEditorProps {
  isOpen: boolean;
  onClose: () => void;
  category: Category | null; // null for new category
  onSave: (category: Omit<Category, 'id'> & { id?: string }) => void;
  onDelete?: (id: string) => void;
}

export function CategoryEditor({
  isOpen,
  onClose,
  category,
  onSave,
  onDelete,
}: CategoryEditorProps) {
  const [name, setName] = useState('');
  const [color, setColor] = useState<string>(CATEGORY_COLORS.PERSONAL);
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [newSubName, setNewSubName] = useState('');
  const [editingSubId, setEditingSubId] = useState<string | null>(null);
  const [editingSubName, setEditingSubName] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Reset form when category changes
  useEffect(() => {
    if (category) {
      setName(category.name);
      setColor(category.color);
      setSubCategories([...category.subCategories]);
    } else {
      setName('');
      setColor(CATEGORY_COLORS.PERSONAL);
      setSubCategories([]);
    }
    setNewSubName('');
    setEditingSubId(null);
    setShowDeleteConfirm(false);
  }, [category, isOpen]);

  const handleSave = () => {
    if (!name.trim()) return;

    onSave({
      id: category?.id,
      name: name.trim(),
      color,
      subCategories,
    });
    onClose();
  };

  const handleAddSubCategory = () => {
    if (!newSubName.trim()) return;

    const newSub: SubCategory = {
      id: generateId(),
      name: newSubName.trim(),
    };
    setSubCategories([...subCategories, newSub]);
    setNewSubName('');
  };

  const handleUpdateSubCategory = (id: string) => {
    if (!editingSubName.trim()) return;

    setSubCategories(
      subCategories.map((sub) =>
        sub.id === id ? { ...sub, name: editingSubName.trim() } : sub
      )
    );
    setEditingSubId(null);
    setEditingSubName('');
  };

  const handleDeleteSubCategory = (id: string) => {
    setSubCategories(subCategories.filter((sub) => sub.id !== id));
  };

  const handleDelete = () => {
    if (category && onDelete) {
      onDelete(category.id);
      onClose();
    }
  };

  const isEditing = !!category;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Category' : 'New Category'}
      size="md"
    >
      <div className="space-y-6">
        {/* Category Name */}
        <div>
          <label className="label">Category Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Work, Personal, Study"
            className="input"
            autoFocus
          />
        </div>

        {/* Color Picker */}
        <div>
          <label className="label">Color</label>
          <ColorPicker selectedColor={color} onSelect={setColor} />
        </div>

        {/* Subcategories */}
        <div>
          <label className="label">Subcategories (Optional)</label>

          {/* Existing Subcategories */}
          {subCategories.length > 0 && (
            <div className="space-y-2 mb-3">
              {subCategories.map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center gap-2 p-2 rounded-lg"
                  style={{ backgroundColor: 'var(--color-cream)' }}
                >
                  {editingSubId === sub.id ? (
                    <>
                      <input
                        type="text"
                        value={editingSubName}
                        onChange={(e) => setEditingSubName(e.target.value)}
                        className="input flex-1 py-1"
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleUpdateSubCategory(sub.id);
                          if (e.key === 'Escape') setEditingSubId(null);
                        }}
                      />
                      <button
                        onClick={() => handleUpdateSubCategory(sub.id)}
                        className="p-1 rounded btn-ghost text-[var(--color-success)]"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </button>
                      <button
                        onClick={() => setEditingSubId(null)}
                        className="p-1 rounded btn-ghost"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="flex-1 text-sm" style={{ color: 'var(--color-ink)' }}>
                        {sub.name}
                      </span>
                      <button
                        onClick={() => {
                          setEditingSubId(sub.id);
                          setEditingSubName(sub.name);
                        }}
                        className="p-1 rounded btn-ghost"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDeleteSubCategory(sub.id)}
                        className="p-1 rounded btn-ghost text-[var(--color-danger)]"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Add New Subcategory */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newSubName}
              onChange={(e) => setNewSubName(e.target.value)}
              placeholder="Add subcategory..."
              className="input flex-1"
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddSubCategory();
              }}
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={handleAddSubCategory}
              disabled={!newSubName.trim()}
            >
              Add
            </Button>
          </div>
        </div>

        {/* Delete Category (for editing only) */}
        {isEditing && onDelete && (
          <div className="pt-4 border-t" style={{ borderColor: 'rgba(44, 36, 22, 0.08)' }}>
            {showDeleteConfirm ? (
              <div className="space-y-3">
                <p className="text-sm" style={{ color: 'var(--color-danger)' }}>
                  Are you sure you want to delete this category? Blocks using this category will keep their color but lose the category assignment.
                </p>
                <div className="flex gap-2">
                  <Button variant="danger" size="sm" onClick={handleDelete}>
                    Delete Category
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setShowDeleteConfirm(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <button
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
                Delete Category
              </button>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          <Button variant="ghost" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" className="flex-1" onClick={handleSave} disabled={!name.trim()}>
            {isEditing ? 'Save Changes' : 'Create Category'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default CategoryEditor;
