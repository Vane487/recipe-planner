export interface RecipeSummary {
  id: string
  title: string
  image: string
  category: string
  area: string
}

export interface Recipe extends RecipeSummary {
  instructions: string
  ingredients: string[]
  tags: string[]
  videoUrl: string | null
}

export interface Category {
  id: string
  name: string
  image: string
  description: string
}

export interface CustomRecipe {
  id: string
  title: string
  image: string
  category: string
  instructions: string
  ingredients: string[]
  createdAt: string
}

export interface RecipeFilters {
  search: string
  category: string
}
