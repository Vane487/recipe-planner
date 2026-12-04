import { getJson } from '../../../shared/api/httpClient'
import type { Category, Recipe, RecipeFilters, RecipeSummary } from '../model/types'

interface MealDto {
  idMeal: string
  strMeal: string
  strMealThumb: string
  strCategory?: string | null
  strArea?: string | null
  strInstructions?: string | null
  strTags?: string | null
  strYoutube?: string | null
  [key: `strIngredient${number}`]: string | null | undefined
  [key: `strMeasure${number}`]: string | null | undefined
}

interface CategoryDto {
  idCategory: string
  strCategory: string
  strCategoryThumb: string
  strCategoryDescription: string
}

function toSummary(meal: MealDto): RecipeSummary {
  return {
    id: meal.idMeal,
    title: meal.strMeal,
    image: meal.strMealThumb,
    category: meal.strCategory ?? 'Інше',
    area: meal.strArea ?? 'Світова кухня',
  }
}

function getIngredients(meal: MealDto): string[] {
  const ingredients: string[] = []

  for (let index = 1; index <= 20; index += 1) {
    const ingredient = meal[`strIngredient${index}`]?.trim()
    const measure = meal[`strMeasure${index}`]?.trim()
    if (ingredient) ingredients.push(`${measure ?? ''} ${ingredient}`.trim())
  }

  return ingredients
}

function toRecipe(meal: MealDto): Recipe {
  return {
    ...toSummary(meal),
    instructions: meal.strInstructions ?? 'Опис рецепта відсутній.',
    ingredients: getIngredients(meal),
    tags: meal.strTags?.split(',').filter(Boolean) ?? [],
    videoUrl: meal.strYoutube ?? null,
  }
}

export const recipeRepository = {
  async getCategories(signal?: AbortSignal): Promise<Category[]> {
    const data = await getJson<{ categories: CategoryDto[] }>('/categories.php', signal)
    return data.categories.map((category) => ({
      id: category.idCategory,
      name: category.strCategory,
      image: category.strCategoryThumb,
      description: category.strCategoryDescription,
    }))
  },

  async getRecipes(filters: RecipeFilters, signal?: AbortSignal): Promise<RecipeSummary[]> {
    const trimmedSearch = filters.search.trim()
    const path = trimmedSearch
      ? `/search.php?s=${encodeURIComponent(trimmedSearch)}`
      : filters.category
        ? `/filter.php?c=${encodeURIComponent(filters.category)}`
        : '/search.php?s='

    const data = await getJson<{ meals: MealDto[] | null }>(path, signal)
    return (data.meals ?? []).map((meal) => ({
      ...toSummary(meal),
      category: meal.strCategory ?? filters.category ?? 'Інше',
    }))
  },

  async getById(id: string, signal?: AbortSignal): Promise<Recipe | null> {
    const data = await getJson<{ meals: MealDto[] | null }>(`/lookup.php?i=${encodeURIComponent(id)}`, signal)
    return data.meals?.[0] ? toRecipe(data.meals[0]) : null
  },
}
