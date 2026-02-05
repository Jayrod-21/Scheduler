/**
 * useCategories Hook
 * Manages category state with CRUD operations backed by the REST API.
 */

import { useState, useEffect, useCallback } from 'react';
import type { Category, SubCategory } from '../types';
import { api } from '../api/client';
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
 * Hook for managing categories with REST API persistence.
 */
export function useCategories(): UseCategoriesReturn {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch categories on mount
  useEffect(() => {
    api.get<Category[]>('/categories')
      .then((data) => setCategories(data))
      .catch((err) => console.error('Failed to load categories:', err))
      .finally(() => setIsLoading(false));
  }, []);

  const addCategory = useCallback(
    (name: string, color: string): Category => {
      const newCategory: Category = {
        id: generatePrefixedId('cat'),
        name,
        color,
        subCategories: [],
      };

      // Optimistic update
      setCategories((prev) => [...prev, newCategory]);

      // Persist to server
      api.post('/categories', { id: newCategory.id, name, color }).catch((err) => {
        console.error('Failed to add category:', err);
        setCategories((prev) => prev.filter((c) => c.id !== newCategory.id));
      });

      return newCategory;
    },
    []
  );

  const updateCategory = useCallback((category: Category) => {
    setCategories((prev) => prev.map((c) => (c.id === category.id ? category : c)));

    api.put(`/categories/${category.id}`, category).catch((err) => {
      console.error('Failed to update category:', err);
    });
  }, []);

  const deleteCategory = useCallback((id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));

    api.delete(`/categories/${id}`).catch((err) => {
      console.error('Failed to delete category:', err);
    });
  }, []);

  const addSubCategory = useCallback(
    (categoryId: string, name: string, color?: string): SubCategory | null => {
      const newSubCategory: SubCategory = {
        id: generatePrefixedId('sub'),
        name,
        color,
      };

      // Optimistic update
      setCategories((prev) =>
        prev.map((c) =>
          c.id === categoryId
            ? { ...c, subCategories: [...c.subCategories, newSubCategory] }
            : c
        )
      );

      // Persist via sub-resource endpoint
      api.post<Category>(`/categories/${categoryId}/subcategories`, { name, color })
        .then((updated) => {
          // Reconcile with server response
          setCategories((prev) => prev.map((c) => (c.id === categoryId ? updated : c)));
        })
        .catch((err) => {
          console.error('Failed to add subcategory:', err);
        });

      return newSubCategory;
    },
    []
  );

  const deleteSubCategory = useCallback(
    (categoryId: string, subCategoryId: string) => {
      // Optimistic update
      setCategories((prev) =>
        prev.map((c) =>
          c.id === categoryId
            ? { ...c, subCategories: c.subCategories.filter((s) => s.id !== subCategoryId) }
            : c
        )
      );

      api.delete(`/categories/${categoryId}/subcategories/${subCategoryId}`).catch((err) => {
        console.error('Failed to delete subcategory:', err);
      });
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
      if (!category) return '#E0E0E0';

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
