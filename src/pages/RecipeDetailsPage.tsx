import { Link, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { recipeRepository } from '../entities/recipe/api/recipeRepository'
import { usePlannerStore } from '../features/favorites/plannerStore'
import { MealPlanForm } from '../features/meal-plan/MealPlanForm'
import { PageState } from '../shared/ui/PageState'
import type { Recipe } from '../entities/recipe/model/types'
import './RecipeDetailsPage.scss'

export function RecipeDetailsPage() {
  const { recipeId = '' } = useParams()
  const customRecipes = usePlannerStore((state) => state.customRecipes)
  const favorites = usePlannerStore((state) => state.favorites)
  const toggleFavorite = usePlannerStore((state) => state.toggleFavorite)
  const customRecipe = customRecipes.find((recipe) => recipe.id === recipeId)
  const recipeQuery = useQuery({
    queryKey: ['recipe', recipeId],
    queryFn: ({ signal }) => recipeRepository.getById(recipeId, signal),
    enabled: !customRecipe,
  })

  const recipe: Recipe | null = customRecipe
    ? { ...customRecipe, area: 'Мій рецепт', tags: ['Власний'], videoUrl: null }
    : recipeQuery.data ?? null

  if (recipeQuery.isPending && !customRecipe) return <PageState title="Завантаження" text="Відкриваємо рецепт..." />
  if (recipeQuery.isError) return <PageState title="Не вдалося завантажити рецепт" text="Спробуй ще раз." actionText="Повторити" onAction={() => void recipeQuery.refetch()} tone="error" />
  if (!recipe) return <PageState title="Рецепт не знайдено" text="Можливо, його вже немає в каталозі." />

  const isFavorite = favorites.some((item) => item.id === recipe.id)

  return (
    <section className="recipe-details">
      <Link className="button" to="/recipes">До каталогу</Link>
      <div className="recipe-details__hero">
        <img className="recipe-details__image" src={recipe.image} alt={recipe.title} />
        <div className="recipe-details__intro">
          <p className="recipe-details__meta">{recipe.category} · {recipe.area}</p>
          <h1 className="recipe-details__title">{recipe.title}</h1>
          <button className="button" type="button" onClick={() => toggleFavorite(recipe)}>
            {isFavorite ? 'Прибрати з обраного' : 'Додати в обране'}
          </button>
        </div>
      </div>
      <div className="recipe-details__grid">
        <article className="recipe-details__card">
          <h2 className="recipe-details__subtitle">Інгредієнти</h2>
          <ul className="recipe-details__list">
            {recipe.ingredients.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
        <MealPlanForm recipe={recipe} />
      </div>
      <article className="recipe-details__card">
        <h2 className="recipe-details__subtitle">Приготування</h2>
        <p className="recipe-details__instructions">{recipe.instructions}</p>
        {recipe.tags.length > 0 && <p className="recipe-details__tags">Теги: {recipe.tags.join(', ')}</p>}
      </article>
    </section>
  )
}
