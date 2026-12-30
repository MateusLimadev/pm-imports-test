import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { defaultCategories } from '../data/defaultCategories'
import type { Category } from '../types'

interface CategoryState {
  categories: Category[]
  save: (categories: Category[]) => void
}

export const useCategoryStore = create<CategoryState>()(
  persist(
    (set) => ({
      categories: defaultCategories,
      save: (categories) => set({ categories }),
    }),
    { name: 'pm-imports:categories' },
  ),
)
