/**
 * CategoryManager Component
 * Full-page view for managing categories with add/edit/delete functionality.
 */

import { useState } from 'react';
import type { Category } from '../../types';
import { useScheduler } from '../../hooks';
import { CategoryEditor } from './CategoryEditor';

export function CategoryManager() {
  const { categories, addCategory, updateCategory, deleteCategory, timeBlocks } = useScheduler();
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const handleAddNew = () => {
    setEditingCategory(null);
    setIsEditorOpen(true);
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setIsEditorOpen(true);
  };

  const handleSave = (categoryData: Omit<Category, 'id'> & { id?: string }) => {
    if (categoryData.id) {
      // Update existing
      updateCategory({
        id: categoryData.id,
        name: categoryData.name,
        color: categoryData.color,
        subCategories: categoryData.subCategories,
      });
    } else {
      // Create new
      addCategory(categoryData.name, categoryData.color);
      // Note: subcategories need to be added separately since addCategory doesn't support them
      // This is a limitation we'd need to fix in the useCategories hook for full support
    }
  };

  const handleDelete = (id: string) => {
    deleteCategory(id);
  };

  // Count blocks using each category
  const getBlockCount = (categoryId: string) => {
    return timeBlocks.filter((block) => block.categoryId === categoryId).length;
  };

  return (
    <div className="flex-1 overflow-auto p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-medium" style={{ color: 'var(--color-ink)' }}>
            Categories
          </h1>
          <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
            {categories.length} {categories.length === 1 ? 'category' : 'categories'}
          </p>
        </div>
        <button
          onClick={handleAddNew}
          className="flex items-center gap-2 px-4 py-2 rounded-xl btn-primary"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add
        </button>
      </div>

      {/* Categories List */}
      <div className="space-y-3">
        {categories.map((category) => {
          const blockCount = getBlockCount(category.id);

          return (
            <button
              key={category.id}
              onClick={() => handleEdit(category)}
              className="w-full p-4 rounded-2xl text-left transition-all hover:shadow-md"
              style={{
                backgroundColor: 'white',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div className="flex items-start gap-4">
                {/* Color Indicator */}
                <div
                  className="w-12 h-12 rounded-xl flex-shrink-0"
                  style={{ backgroundColor: category.color }}
                />

                {/* Category Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-medium text-base" style={{ color: 'var(--color-ink)' }}>
                      {category.name}
                    </h3>
                    <svg
                      className="w-5 h-5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      style={{ color: 'var(--color-ink-muted)' }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>

                  <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--color-ink-muted)' }}>
                    <span>{blockCount} blocks</span>
                    {category.subCategories.length > 0 && (
                      <>
                        <span>•</span>
                        <span>{category.subCategories.length} subcategories</span>
                      </>
                    )}
                  </div>

                  {/* Subcategories Preview */}
                  {category.subCategories.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {category.subCategories.slice(0, 4).map((sub) => (
                        <span
                          key={sub.id}
                          className="px-2 py-0.5 text-xs rounded-full"
                          style={{
                            backgroundColor: sub.color || category.color,
                            color: 'var(--color-ink)',
                            opacity: 0.8,
                          }}
                        >
                          {sub.name}
                        </span>
                      ))}
                      {category.subCategories.length > 4 && (
                        <span
                          className="px-2 py-0.5 text-xs rounded-full"
                          style={{
                            backgroundColor: 'var(--color-cream-dark)',
                            color: 'var(--color-ink-muted)',
                          }}
                        >
                          +{category.subCategories.length - 4}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Empty State */}
      {categories.length === 0 && (
        <div
          className="rounded-2xl p-8 text-center"
          style={{
            backgroundColor: 'white',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div className="mb-4">
            <svg
              className="w-12 h-12 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              style={{ color: 'var(--color-ink-muted)' }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
              />
            </svg>
          </div>
          <h3 className="font-display text-lg font-medium mb-2" style={{ color: 'var(--color-ink)' }}>
            No Categories
          </h3>
          <p className="text-sm mb-4" style={{ color: 'var(--color-ink-muted)' }}>
            Create categories to organize your time blocks.
          </p>
          <button onClick={handleAddNew} className="btn btn-primary">
            Create First Category
          </button>
        </div>
      )}

      {/* Category Editor Modal */}
      <CategoryEditor
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        category={editingCategory}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default CategoryManager;
