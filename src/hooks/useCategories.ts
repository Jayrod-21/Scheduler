/**
 * useCategories Hook
 * Manages category state with CRUD operations.
 */

import { useCallback } from 'react';
import type { Category, SubCategory } from '../types';
import { useLocalStorage } from './useLocalStorage';
import { generatePrefixedId } from '../utils/idUtils';
import { STORAGE_KEYS, DEFAULT_CATEGORIES } from '../types/constants';

export interface UseCategoriesReturn {
  categories: Category[];
  addCategory: (name: string, color: string) => Category;
  updateCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
  addSubCategory: (categoryId: string, name: string, color?: string) => SubCategory | null;
  deleteSubCategory: (categoryId: string, subCategoryId: string) => void;
  getCategoryById: (id: string) => Category | undefined;
  getCategoryColor: (categoryId: string, subCategoryId?: string) => string;
}

/**
 * Hook for managing categories with localStorage persistence.
 */
export function useCategories(): UseCategoriesReturn {
  const [categories, setCategories] = useLocalStorage<Category[]>(
    STORAGE_KEYS.CATEGORIES,
    DEFAULT_CATEGORIES
  );

  const addCategory = useCallback(
    (name: string, color: string): Category => {
      const newCategory: Category = {
        id: generatePrefixedId('cat'),
        name,
        color,
        subCategories: [],
      };
      setCategories((prev) => [...prev, newCategory]);
      return newCategory;
    },
    [setCategories]
  );

  const updateCategory = useCallback(
    (category: Category) => {
      setCategories((prev) =>
        prev.map((c) => (c.id === category.id ? category : c))
      );
    },
    [setCategories]
  );

  const deleteCategory = useCallback(
    (id: string) => {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    },
    [setCategories]
  );

  const addSubCategory = useCallback(
    (categoryId: string, name: string, color?: string): SubCategory | null => {
      const newSubCategory: SubCategory = {
        id: generatePrefixedId('sub'),
        name,
        color,
      };
      let added = false;
      setCategories((prev) =>
        prev.map((c) => {
          if (c.id === categoryId) {
            added = true;
            return {
              ...c,
              subCategories: [...c.subCategories, newSubCategory],
            };
          }
          return c;
        })
      );
      return added ? newSubCategory : null;
    },
    [setCategories]
  );

  const deleteSubCategory = useCallback(
    (categoryId: string, subCategoryId: string) => {
      setCategories((prev) =>
        prev.map((c) => {
          if (c.id === categoryId) {
            return {
              ...c,
              subCategories: c.subCategories.filter(
                (s) => s.id !== subCategoryId
              ),
            };
          }
          return c;
        })
      );
    },
    [setCategories]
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
