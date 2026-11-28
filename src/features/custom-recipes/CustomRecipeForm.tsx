import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import type { CustomRecipe } from '../../entities/recipe/model/types'
import './CustomRecipeForm.scss'

const customRecipeSchema = z.object({
  title: z.string().trim().min(3, 'Назва має містити щонайменше 3 символи.'),
  category: z.string().trim().min(2, 'Вкажи категорію.'),
  ingredientsText: z.string().trim().min(3, 'Додай хоча б один інгредієнт.'),
  instructions: z.string().trim().min(10, 'Опиши приготування трохи детальніше.'),
})

export type CustomRecipeFormData = z.infer<typeof customRecipeSchema>

interface CustomRecipeFormProps {
  recipe?: CustomRecipe
  isPending: boolean
  onSubmit: (data: CustomRecipeFormData) => void
  onCancelEdit: () => void
}

function getValues(recipe?: CustomRecipe): CustomRecipeFormData {
  return {
    title: recipe?.title ?? '',
    category: recipe?.category ?? '',
    ingredientsText: recipe?.ingredients.join(', ') ?? '',
    instructions: recipe?.instructions ?? '',
  }
}

export function CustomRecipeForm({ recipe, isPending, onSubmit, onCancelEdit }: CustomRecipeFormProps) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<CustomRecipeFormData>({
    resolver: zodResolver(customRecipeSchema),
    defaultValues: getValues(recipe),
  })

  useEffect(() => {
    reset(getValues(recipe))
  }, [recipe, reset])

  return (
    <form className="custom-recipe-form" onSubmit={handleSubmit(onSubmit)}>
      <div className="custom-recipe-form__heading">
        <h2 className="custom-recipe-form__title">{recipe ? 'Редагувати рецепт' : 'Додати свій рецепт'}</h2>
        {recipe && <button className="button" type="button" onClick={onCancelEdit}>Скасувати</button>}
      </div>
      <label className="custom-recipe-form__field">
        <span>Назва</span>
        <input {...register('title')} />
        {errors.title && <span className="custom-recipe-form__error">{errors.title.message}</span>}
      </label>
      <label className="custom-recipe-form__field">
        <span>Категорія</span>
        <input {...register('category')} placeholder="Наприклад, Сніданок" />
        {errors.category && <span className="custom-recipe-form__error">{errors.category.message}</span>}
      </label>
      <label className="custom-recipe-form__field">
        <span>Інгредієнти через кому</span>
        <textarea {...register('ingredientsText')} />
        {errors.ingredientsText && <span className="custom-recipe-form__error">{errors.ingredientsText.message}</span>}
      </label>
      <label className="custom-recipe-form__field">
        <span>Приготування</span>
        <textarea {...register('instructions')} />
        {errors.instructions && <span className="custom-recipe-form__error">{errors.instructions.message}</span>}
      </label>
      <button className="button button--primary" type="submit" disabled={isPending}>
        {isPending ? 'Зберігаємо...' : recipe ? 'Оновити рецепт' : 'Зберегти рецепт'}
      </button>
    </form>
  )
}
