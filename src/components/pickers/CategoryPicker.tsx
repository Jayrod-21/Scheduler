/**
 * CategoryPicker Component
 * Select a category with warm editorial styling.
 */

import { useScheduler } from '../../hooks';

interface CategoryPickerProps {
  selectedCategoryId: string | null;
  selectedSubCategoryId?: string | null;
  onSelect: (categoryId: string, subCategoryId?: string) => void;
}

export function CategoryPicker({
  selectedCategoryId,
  selectedSubCategoryId,
  onSelect,
}: CategoryPickerProps) {
  const { categories, getCategoryById } = useScheduler();
  const selectedCategory = selectedCategoryId ? getCategoryById(selectedCategoryId) : null;

  return (
    <div className="space-y-4">
      {/* Category Grid */}
      <div className="grid grid-cols-2 gap-2">
        {categories.map((category) => {
          const isSelected = category.id === selectedCategoryId;

          return (
            <button
              key={category.id}
              onClick={() => onSelect(category.id)}
              className={`category-card ${isSelected ? 'category-card-selected' : ''}`}
            >
              <div
                className="category-dot"
                style={{ backgroundColor: category.color }}
              />
              <span
                className="text-sm font-medium truncate"
                style={{ color: 'var(--color-ink)' }}
              >
                {category.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Subcategory Selection */}
      {selectedCategory && selectedCategory.subCategories.length > 0 && (
        <div
          className="pt-3 border-t"
          style={{ borderColor: 'rgba(44, 36, 22, 0.08)' }}
        >
          <p className="label mb-2">Subcategory (optional)</p>
          <div className="flex flex-wrap gap-2">
            {selectedCategory.subCategories.map((sub) => {
              const isSubSelected = sub.id === selectedSubCategoryId;

              return (
                <button
                  key={sub.id}
                  onClick={() => onSelect(selectedCategory.id, sub.id)}
                  className={`subcategory-pill ${isSubSelected ? 'subcategory-pill-active' : ''}`}
                >
                  {sub.name}
                </button>
              );
            })}
            {selectedSubCategoryId && (
              <button
                onClick={() => onSelect(selectedCategory.id, undefined)}
                className="subcategory-pill"
                style={{ color: 'var(--color-ink-muted)' }}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default CategoryPicker;
