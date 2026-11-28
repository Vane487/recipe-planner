import { useMemo } from 'react'
import { Link } from 'react-router'
import { usePlannerStore } from '../features/favorites/plannerStore'
import { PageState } from '../shared/ui/PageState'
import './MealPlanPage.scss'

export function MealPlanPage() {
  const mealPlan = usePlannerStore((state) => state.mealPlan)
  const removeMealFromPlan = usePlannerStore((state) => state.removeMealFromPlan)
  const sortedPlan = useMemo(() => [...mealPlan].sort((first, second) => first.date.localeCompare(second.date)), [mealPlan])

  return (
    <section className="meal-plan-page">
      <div>
        <p className="meal-plan-page__eyebrow">PERSISTED CLIENT STATE</p>
        <h1 className="meal-plan-page__title">План харчування</h1>
        <p className="meal-plan-page__text">Додай рецепт до плану зі сторінки деталей.</p>
      </div>
      {sortedPlan.length === 0 ? (
        <PageState title="План поки порожній" text="Відкрий рецепт і вибери дату та прийом їжі." />
      ) : (
        <div className="meal-plan-page__list">
          {sortedPlan.map((item) => (
            <article className="meal-plan-page__item" key={item.id}>
              <div>
                <p className="meal-plan-page__date">{item.date} · {item.mealType}</p>
                <h2 className="meal-plan-page__item-title">{item.recipe.title}</h2>
              </div>
              <div className="meal-plan-page__actions">
                <Link className="button" to={`/recipes/${item.recipe.id}`}>Рецепт</Link>
                <button className="button button--danger" type="button" onClick={() => removeMealFromPlan(item.id)}>Прибрати</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
