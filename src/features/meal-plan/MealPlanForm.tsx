import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { usePlannerStore } from '../favorites/plannerStore'
import type { RecipeSummary } from '../../entities/recipe/model/types'
import './MealPlanForm.scss'

const mealPlanSchema = z.object({
  date: z.string().min(1, 'Обери дату.'),
  mealType: z.enum(['Сніданок', 'Обід', 'Вечеря']),
})

type MealPlanFormData = z.infer<typeof mealPlanSchema>

const defaultDate = new Date().toISOString().slice(0, 10)

interface MealPlanFormProps {
  recipe: RecipeSummary
}

export function MealPlanForm({ recipe }: MealPlanFormProps) {
  const addMealToPlan = usePlannerStore((state) => state.addMealToPlan)
  const [success, setSuccess] = useState('')
  const { register, handleSubmit, formState: { errors }, reset } = useForm<MealPlanFormData>({
    resolver: zodResolver(mealPlanSchema),
    defaultValues: { date: defaultDate, mealType: 'Вечеря' },
  })
  const planMutation = useMutation({
    mutationFn: async (data: MealPlanFormData) => data,
    onSuccess: (data) => {
      addMealToPlan({ recipe, ...data })
      setSuccess('Рецепт додано до плану.')
      reset({ date: data.date, mealType: data.mealType })
    },
  })

  return (
    <form className="meal-plan-form" onSubmit={handleSubmit((data) => planMutation.mutate(data))}>
      <h2 className="meal-plan-form__title">Додати до плану</h2>
      <label className="meal-plan-form__field">
        <span>Дата</span>
        <input type="date" {...register('date')} />
        {errors.date && <span className="meal-plan-form__error">{errors.date.message}</span>}
      </label>
      <label className="meal-plan-form__field">
        <span>Прийом їжі</span>
        <select {...register('mealType')}>
          <option value="Сніданок">Сніданок</option>
          <option value="Обід">Обід</option>
          <option value="Вечеря">Вечеря</option>
        </select>
      </label>
      <button className="button button--primary" type="submit" disabled={planMutation.isPending}>
        {planMutation.isPending ? 'Додаємо...' : 'Додати'}
      </button>
      {success && <p className="meal-plan-form__success" role="status">{success}</p>}
    </form>
  )
}
