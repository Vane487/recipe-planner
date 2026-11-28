import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router'
import { recipeRepository } from '../entities/recipe/api/recipeRepository'
import { RecipeCard } from '../entities/recipe/ui/RecipeCard'
import { PageState } from '../shared/ui/PageState'
import { Pagination } from '../shared/ui/Pagination'
import './RecipesPage.scss'

const pageSize = 12

export function RecipesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('q') ?? ''
  const category = searchParams.get('category') ?? ''
  const sort = searchParams.get('sort') ?? 'title'
  const page = Math.max(1, Number(searchParams.get('page') ?? '1'))

  const categoriesQuery = useQuery({
    queryKey: ['categories'],
    queryFn: ({ signal }) => recipeRepository.getCategories(signal),
  })

  const recipesQuery = useQuery({
    queryKey: ['recipes', search, category],
    queryFn: ({ signal }) => recipeRepository.getRecipes({ search, category }, signal),
  })

  const recipes = useMemo(() => {
    const list = [...(recipesQuery.data ?? [])]
    return list.sort((first, second) => {
      if (sort === 'area') return first.area.localeCompare(second.area, 'uk')
      return first.title.localeCompare(second.title, 'uk')
    })
  }, [recipesQuery.data, sort])

  const totalPages = Math.max(1, Math.ceil(recipes.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const visibleRecipes = recipes.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  function updateParams(values: Record<string, string>): void {
    const next = new URLSearchParams(searchParams)
    Object.entries(values).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    next.set('page', '1')
    setSearchParams(next)
  }

  function submitSearch(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    updateParams({ q: String(formData.get('q') ?? '').trim() })
  }

  return (
    <section className="recipes-page">
      <div className="recipes-page__hero">
        <p className="recipes-page__eyebrow">THEMEALDB · REACT FINAL PROJECT</p>
        <h1 className="recipes-page__title">Знайди рецепт для свого дня</h1>
        <p className="recipes-page__text">Каталог рецептів, обране та персональний план харчування в одному місці.</p>
      </div>

      <form className="recipes-page__filters" onSubmit={submitSearch}>
        <label className="recipes-page__field">
          <span>Пошук</span>
          <input key={search} name="q" defaultValue={search} placeholder="Наприклад, pasta" />
        </label>
        <label className="recipes-page__field">
          <span>Категорія</span>
          <select value={category} onChange={(event) => updateParams({ category: event.target.value })}>
            <option value="">Усі категорії</option>
            {(categoriesQuery.data ?? []).map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
          </select>
        </label>
        <label className="recipes-page__field">
          <span>Сортування</span>
          <select value={sort} onChange={(event) => updateParams({ sort: event.target.value })}>
            <option value="title">За назвою</option>
            <option value="area">За кухнею</option>
          </select>
        </label>
        <button className="button button--primary" type="submit">Шукати</button>
      </form>

      {recipesQuery.isPending && <PageState title="Завантаження" text="Шукаємо смачні рецепти..." />}
      {recipesQuery.isError && <PageState title="Не вдалося завантажити" text="Перевір інтернет і спробуй ще раз." actionText="Повторити" onAction={() => void recipesQuery.refetch()} tone="error" />}
      {!recipesQuery.isPending && !recipesQuery.isError && recipes.length === 0 && (
        <PageState title="Нічого не знайдено" text="Спробуй інший запит або категорію." />
      )}
      {!recipesQuery.isPending && !recipesQuery.isError && recipes.length > 0 && (
        <>
          <p className="recipes-page__result" role="status">Знайдено: {recipes.length}</p>
          <div className="recipes-page__grid">
            {visibleRecipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}
          </div>
          <Pagination page={currentPage} totalPages={totalPages} onChange={(nextPage) => {
            const next = new URLSearchParams(searchParams)
            next.set('page', String(nextPage))
            setSearchParams(next)
          }} />
        </>
      )}
    </section>
  )
}
