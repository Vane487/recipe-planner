import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Link } from 'react-router'
import { CustomRecipeForm, type CustomRecipeFormData } from '../features/custom-recipes/CustomRecipeForm'
import { usePlannerStore } from '../features/favorites/plannerStore'
import { PageState } from '../shared/ui/PageState'
import type { CustomRecipe } from '../entities/recipe/model/types'
import './MyRecipesPage.scss'

export function MyRecipesPage() {
  const customRecipes = usePlannerStore((state) => state.customRecipes)
  const addCustomRecipe = usePlannerStore((state) => state.addCustomRecipe)
  const updateCustomRecipe = usePlannerStore((state) => state.updateCustomRecipe)
  const removeCustomRecipe = usePlannerStore((state) => state.removeCustomRecipe)
  const [editingRecipe, setEditingRecipe] = useState<CustomRecipe | undefined>()
  const [success, setSuccess] = useState('')

  const recipeMutation = useMutation({
    mutationFn: async (data: CustomRecipeFormData) => data,
    onSuccess: (data) => {
      const base = {
        title: data.title,
        category: data.category,
        ingredients: data.ingredientsText.split(',').map((item) => item.trim()).filter(Boolean),
        instructions: data.instructions,
      }
      if (editingRecipe) {
        updateCustomRecipe({ ...editingRecipe, ...base })
        setSuccess('Рецепт оновлено.')
      } else {
        addCustomRecipe(base)
        setSuccess('Власний рецепт збережено.')
      }
      setEditingRecipe(undefined)
    },
  })

  return (
    <section className="my-recipes-page">
      <div className="my-recipes-page__heading">
        <div>
          <p className="my-recipes-page__eyebrow">CLIENT-OWNED DATA</p>
          <h1 className="my-recipes-page__title">Мої рецепти</h1>
          <p className="my-recipes-page__text">Ці рецепти зберігаються локально у твоєму браузері через Zustand.</p>
        </div>
      </div>
      <CustomRecipeForm recipe={editingRecipe} isPending={recipeMutation.isPending} onSubmit={(data) => recipeMutation.mutate(data)} onCancelEdit={() => setEditingRecipe(undefined)} />
      {success && <PageState title="Готово" text={success} tone="success" />}
      {customRecipes.length === 0 ? (
        <PageState title="Поки немає власних рецептів" text="Заповни форму вище — це друга форма проєкту з Zod-валідацією." />
      ) : (
        <div className="my-recipes-page__list">
          {customRecipes.map((recipe) => (
            <article className="my-recipes-page__card" key={recipe.id}>
              <div>
                <p className="my-recipes-page__meta">{recipe.category} · {recipe.createdAt}</p>
                <h2 className="my-recipes-page__card-title">{recipe.title}</h2>
              </div>
              <div className="my-recipes-page__actions">
                <Link className="button button--primary" to={`/recipes/${recipe.id}`}>Деталі</Link>
                <button className="button" type="button" onClick={() => setEditingRecipe(recipe)}>Редагувати</button>
                <button className="button button--danger" type="button" onClick={() => removeCustomRecipe(recipe.id)}>Видалити</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
