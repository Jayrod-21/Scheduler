/**
 * useCategories Hook
 * Manages category state with CRUD operations backed by IndexedDB (Dexie).
 */

import { useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import type { Category, SubCategory } from '../types';
import { db } from '../db';
import { generatePrefixedId } from '../utils/idUtils';

export interface UseCategoriesReturn {
  categories: Category[];
  isLoading: boolean;
  addCategory: (name: string, color: string) => Category;
  updateCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
  addSubCategory: (categoryId: string, name: string, color?: string) => SubCategory | null;
  deleteSubCategory: (categoryId: string, subCategoryId: string) => void;
  getCategoryById: (id: string) => Category | undefined;
  getCategoryColor: (categoryId: string, subCategoryId?: string) => string;
}

/**
 * Hook for managing categories with IndexedDB persistence.
 */
export function useCategories(): UseCategoriesReturn {
  const liveCategories = useLiveQuery(() => db.categories.toArray(), []);
  const categories = liveCategories ?? [];
  const isLoading = liveCategories === undefined;

  const addCategory = useCallback(
    (name: string, color: string): Category => {
      const newCategory: Category = {
        id: generatePrefixedId('cat'),
        name,
        color,
        subCategories: [],
      };
      db.categories.add(newCategory);
      return newCategory;
    },
    []
  );

  const updateCategory = useCallback((category: Category) => {
    db.categories.put(category);
  }, []);

  const deleteCategory = useCallback((id: string) => {
    db.categories.delete(id);
  }, []);

  const addSubCategory = useCallback(
    (categoryId: string, name: string, color?: string): SubCategory | null => {
      const newSubCategory: SubCategory = {
        id: generatePrefixedId('sub'),
        name,
        color,
      };

      // Fire-and-forget async read-modify-write
      (async () => {
        const category = await db.categories.get(categoryId);
        if (category) {
          await db.categories.put({
            ...category,
            subCategories: [...category.subCategories, newSubCategory],
          });
        }
      })();

      // Optimistically return the subcategory
      // The caller gets an immediate response; useLiveQuery will re-render when DB updates
      return newSubCategory;
    },
    []
  );

  const deleteSubCategory = useCallback(
    (categoryId: string, subCategoryId: string) => {
      (async () => {
        const category = await db.categories.get(categoryId);
        if (category) {
          await db.categories.put({
            ...category,
            subCategories: category.subCategories.filter(
              (s) => s.id !== subCategoryId
            ),
          });
        }
      })();
    },
    []
  );

  const getCategoryById = useCallback(
    (id: string): Category | undefined => {
      return categories.find((c) => c.id === id);
    },
    [categories]
  );

  const getCategoryColor = useCallback(
    (categoryId: string, subCategoryId?: string): string => {
      const category = categories.find((c) => c.id === categoryId);
      if (!category) return '#E0E0E0'; // Default gray

      if (subCategoryId) {
        const subCategory = category.subCategories.find(
          (s) => s.id === subCategoryId
        );
        if (subCategory?.color) {
          return subCategory.color;
        }
      }

      return category.color;
    },
    [categories]
  );

  return {
    categories,
    isLoading,
    addCategory,
    updateCategory,
    deleteCategory,
    addSubCategory,
    deleteSubCategory,
    getCategoryById,
    getCategoryColor,
  };
}

export default useCategories;
