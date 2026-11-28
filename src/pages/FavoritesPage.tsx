import { RecipeCard } from '../entities/recipe/ui/RecipeCard'
import { usePlannerStore } from '../features/favorites/plannerStore'
import { PageState } from '../shared/ui/PageState'
import './FavoritesPage.scss'

export function FavoritesPage() {
  const favorites = usePlannerStore((state) => state.favorites)

  return (
    <section className="favorites-page">
      <div>
        <p className="favorites-page__eyebrow">ZUSTAND + LOCALSTORAGE</p>
        <h1 className="favorites-page__title">Обрані рецепти</h1>
      </div>
      {favorites.length === 0 ? (
        <PageState title="Тут поки порожньо" text="Додавай рецепти з каталогу — вони збережуться навіть після оновлення сторінки." />
      ) : (
        <div className="favorites-page__grid">
          {favorites.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}
        </div>
      )}
    </section>
  )
}
