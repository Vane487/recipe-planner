import { Link } from 'react-router'
import { usePlannerStore } from '../../../features/favorites/plannerStore'
import type { RecipeSummary } from '../model/types'
import './RecipeCard.scss'

interface RecipeCardProps {
  recipe: RecipeSummary
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const favorites = usePlannerStore((state) => state.favorites)
  const toggleFavorite = usePlannerStore((state) => state.toggleFavorite)
  const isFavorite = favorites.some((item) => item.id === recipe.id)

  return (
    <article className="recipe-card">
      <img className="recipe-card__image" src={recipe.image} alt={recipe.title} />
      <div className="recipe-card__body">
        <p className="recipe-card__meta">{recipe.category} · {recipe.area}</p>
        <h2 className="recipe-card__title">{recipe.title}</h2>
        <div className="recipe-card__actions">
          <Link className="button button--primary" to={`/recipes/${recipe.id}`}>Деталі</Link>
          <button className="button" type="button" onClick={() => toggleFavorite(recipe)}>
            {isFavorite ? 'В обраному' : 'В обране'}
          </button>
        </div>
      </div>
    </article>
  )
}
