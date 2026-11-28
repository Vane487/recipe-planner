import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CustomRecipe, RecipeSummary } from '../../entities/recipe/model/types'

export interface MealPlanItem {
  id: string
  recipe: RecipeSummary
  date: string
  mealType: 'Сніданок' | 'Обід' | 'Вечеря'
}

interface PlannerStore {
  favorites: RecipeSummary[]
  mealPlan: MealPlanItem[]
  customRecipes: CustomRecipe[]
  isDarkTheme: boolean
  toggleFavorite: (recipe: RecipeSummary) => void
  addMealToPlan: (item: Omit<MealPlanItem, 'id'>) => void
  removeMealFromPlan: (id: string) => void
  addCustomRecipe: (recipe: Omit<CustomRecipe, 'id' | 'createdAt' | 'image'>) => void
  updateCustomRecipe: (recipe: CustomRecipe) => void
  removeCustomRecipe: (id: string) => void
  toggleTheme: () => void
}

function createId(): string {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export const usePlannerStore = create<PlannerStore>()(
  persist(
    (set) => ({
      favorites: [],
      mealPlan: [],
      customRecipes: [],
      isDarkTheme: false,
      toggleFavorite: (recipe) =>
        set((state) => ({
          favorites: state.favorites.some((item) => item.id === recipe.id)
            ? state.favorites.filter((item) => item.id !== recipe.id)
            : [recipe, ...state.favorites],
        })),
      addMealToPlan: (item) => set((state) => ({ mealPlan: [{ ...item, id: createId() }, ...state.mealPlan] })),
      removeMealFromPlan: (id) => set((state) => ({ mealPlan: state.mealPlan.filter((item) => item.id !== id) })),
      addCustomRecipe: (recipe) =>
        set((state) => ({
          customRecipes: [{ ...recipe, id: `custom-${createId()}`, image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', createdAt: new Date().toLocaleDateString('uk-UA') }, ...state.customRecipes],
        })),
      updateCustomRecipe: (recipe) =>
        set((state) => ({ customRecipes: state.customRecipes.map((item) => (item.id === recipe.id ? recipe : item)) })),
      removeCustomRecipe: (id) => set((state) => ({ customRecipes: state.customRecipes.filter((item) => item.id !== id) })),
      toggleTheme: () => set((state) => ({ isDarkTheme: !state.isDarkTheme })),
    }),
    { name: 'recipe-planner-store' },
  ),
)
